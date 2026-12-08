"""Pruebas del verificador con archivos sintéticos y repositorios temporales."""

import hashlib
import subprocess
import sys
import tempfile
import unittest
from contextlib import redirect_stderr
from io import StringIO
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile

import verificar_integridad as verifier


class VerificarIntegridadTest(unittest.TestCase):
    def test_cli_rechaza_xml_y_zip_con_huellas_distintas(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            xml = root / "prueba.xml"
            xml.write_text("<prueba/>", encoding="utf-8")
            bundle = root / "prueba.zip"
            with ZipFile(bundle, "w") as archive:
                archive.writestr("1.webp", b"adjunto sintetico")
            result = subprocess.run(
                [sys.executable, verifier.__file__, "--xml", str(xml), "--zip-adjuntos", str(bundle)],
                capture_output=True, text=True,
            )

        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn("El SHA-256 del XML difiere", result.stderr)
        self.assertIn("El SHA-256 del ZIP difiere", result.stderr)

    def test_zip_detecta_un_adjunto_alterado_con_el_mismo_tamano(self):
        original = b"original"
        row = {"archivo": "1.webp", "bytes": str(len(original)),
               "sha256": hashlib.sha256(original).hexdigest()}
        with tempfile.TemporaryDirectory() as directory:
            bundle = Path(directory) / "prueba.zip"
            for payload, expected in ((original, []), (b"alterado", ["SHA-256 distinto para el adjunto 1.webp."])):
                with self.subTest(payload=payload):
                    with ZipFile(bundle, "w") as archive:
                        archive.writestr("adjuntos/1.webp", payload)
                    errors = []
                    with patch.object(verifier, "ZIP_SHA256", verifier.sha256(bundle)):
                        verifier.check_archive(bundle, {"1": row}, errors)
                    self.assertEqual(errors, expected)

    def test_rechaza_cambios_registrados_y_archivos_nuevos_en_versiones_protegidas(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            original = root / "protea_vivo/v4.1/prueba.txt"
            extra = root / "protea_vivo/v4.2/nuevo.txt"
            original.parent.mkdir(parents=True)
            extra.parent.mkdir(parents=True)
            original.write_text("texto inicial", encoding="utf-8")
            subprocess.run(["git", "init", "--quiet"], cwd=root, check=True)
            subprocess.run(["git", "add", "."], cwd=root, check=True)
            subprocess.run(
                ["git", "-c", "user.name=Prueba", "-c", "user.email=prueba@example.invalid",
                 "-c", "commit.gpgsign=false", "commit", "--quiet", "--message=Base sintética"],
                cwd=root, check=True,
            )
            base = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=root, text=True).strip()
            original.write_text("texto alterado", encoding="utf-8")
            subprocess.run(["git", "add", "."], cwd=root, check=True)
            extra.write_text("archivo nuevo", encoding="utf-8")
            stderr = StringIO()
            with (patch.object(verifier, "ROOT", root), patch.object(verifier, "BASE", base),
                  patch.object(verifier, "check_source"), patch.object(verifier, "check_backup"),
                  patch.object(sys, "argv", [verifier.__file__]), redirect_stderr(stderr)):
                self.assertEqual(verifier.main(), 1)

        self.assertIn("Versiones protegidas con diferencias", stderr.getvalue())
        self.assertIn("protea_vivo/v4.1/prueba.txt", stderr.getvalue())
        self.assertIn("protea_vivo/v4.2/nuevo.txt", stderr.getvalue())
