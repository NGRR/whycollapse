"""Ensayo offline con artefactos sintéticos y directorios temporales."""

import hashlib
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile

import verificar_integridad as verifier


class RecuperacionOfflineTest(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.source = self.root / "respaldo"
        self.output = self.root / "recuperado"
        self.xml = self.root / "prueba.xml"
        self.xml.write_bytes(b'<rss><channel><item><title>Prueba</title></item></channel></rss>')
        self.bundle = self.root / "prueba.zip"
        self.payload = b"recurso sintetico"
        self.digest = hashlib.sha256(self.payload).hexdigest()
        self.files = {
            key: {"archivo": f"{key}.webp", "bytes": str(len(self.payload)),
                  "sha256": self.digest}
            for key in ("39", "41")
        }
        media_rows = "".join(
            f"{key},{row['archivo']},{row['bytes']},{row['sha256']}\n"
            for key, row in self.files.items()
        )
        self.snapshot = {
            "css/core.css": b".prueba { color: blue; }\r\n",
            "blog/articulos-texto.json": b'[{"id":"1","texto":"Articulo de prueba"}]\n',
            "paginas/paginas-texto.json": b'[{"id":"2","texto":"Pagina de prueba"}]\n',
            "recursos/adjuntos-exportados.csv": (
                b"id,url\n39,https://example.invalid/a\n41,https://example.invalid/b\n"
            ),
            "recursos/integridad-cdn.csv": ("id,archivo,bytes,sha256\n" + media_rows).encode(),
        }
        for name, payload in self.snapshot.items():
            target = self.source / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(payload)
        self.enterContext(patch.object(verifier, "BACKUP", self.source))
        self.enterContext(patch.object(verifier, "XML_SHA256", verifier.sha256(self.xml)))

    def prepare_archive(self, entries):
        with ZipFile(self.bundle, "w") as archive:
            for name, payload in entries.items():
                archive.writestr(name, payload)

    def restore(self):
        errors = []
        with patch.object(verifier, "ZIP_SHA256", verifier.sha256(self.bundle)):
            verifier.recover_offline(self.output, self.xml, self.bundle, self.files, errors)
        return errors

    def test_recupera_archivos_y_conserva_ids_con_binario_identico(self):
        self.prepare_archive({
            "adjuntos/39.webp": self.payload, "adjuntos/41.webp": self.payload,
            "integridad.csv": b"metadatos del paquete",
        })
        self.assertEqual(self.restore(), [])
        expected = self.snapshot | {
            "blog/exportacion-original.xml": self.xml.read_bytes(),
            "recursos/adjuntos/39.webp": self.payload,
            "recursos/adjuntos/41.webp": self.payload,
        }
        actual = {
            path.relative_to(self.output).as_posix(): path.read_bytes()
            for path in self.output.rglob("*") if path.is_file()
        }
        self.assertEqual(actual, expected)

    def test_rechaza_adjunto_faltante_o_ambiguo_y_limpia_la_salida(self):
        for extra in ({}, {"41.webp": self.payload, "otra-carpeta/41.webp": self.payload}):
            with self.subTest(extra=extra):
                self.prepare_archive({"adjuntos/39.webp": self.payload} | extra)
                self.assertEqual(self.restore(), [
                    "Adjunto ausente, duplicado o de tamaño distinto: 41.webp",
                ])
                self.assertFalse(self.output.exists())

    def test_descarta_la_recuperacion_si_cambia_el_xml_o_el_adjunto(self):
        self.xml.write_bytes(b"<rss/>")
        self.prepare_archive({
            "39.webp": self.payload, "41.webp": b"x" * len(self.payload),
        })
        self.assertEqual(self.restore(), [
            "El SHA-256 del XML difiere de la exportación original registrada.",
            "SHA-256 distinto para el adjunto 41.webp.",
        ])
        self.assertFalse(self.output.exists())

    def test_respeta_un_destino_existente(self):
        self.output.mkdir()
        existing = self.output / "anterior.txt"
        existing.write_text("recuperación previa", encoding="utf-8")
        with self.assertRaises(FileExistsError):
            verifier.recover_offline(self.output, None, None, {}, [])
        self.assertEqual(existing.read_text(encoding="utf-8"), "recuperación previa")
