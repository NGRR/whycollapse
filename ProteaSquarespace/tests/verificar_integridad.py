"""Verificaciones locales de la referencia V4.1 y el respaldo parcial de Work."""

import argparse
import csv
import hashlib
import json
import re
import shutil
import subprocess
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit
from zipfile import BadZipFile, ZipFile


ROOT = Path(__file__).resolve().parents[2]
V41 = ROOT / "protea_vivo/v4.1"
BACKUP = ROOT / "ProteaSquarespace/backups/2026-12-07-pre-migracion"
BASE = "6c41118fcdfe6202d33e80569d84a07d12f58f5e"
PROTECTED = ("protea_vivo/v4.1", "protea_vivo/v4.2")
ANCHORS = (
    "observatorio", "colapso", "becoming-adaptive", "iao", "conferencias",
    "actualidad", "experiencia", "contacto-final", "comprender", "entrenar",
    "experimentar", "sostener", "protea-canvas", "protea-viva-canvas",
)
HERO_DIR = "components/hero/assets/"
HERO_LAYERS = {
    "bg_far.png", "bg_mid.png", "base_sharp.png", "network_far.png",
    "network_mid.png", "network_near.png", "glow_far.png", "glow_mid.png",
}
VIVA_TEXTURES = {
    "assets/img/protea-viva/stage-03-bud.webp",
    "assets/img/protea-viva/stage-05-petals.webp",
    "assets/img/protea-viva/stage-07-bloom.webp",
    "assets/img/protea-viva/final-frame.webp",
}
XML_SHA256 = "a47afb305234a92df41334b60f001042c186c02b551f95af8608d255e5d84fb2"
ZIP_SHA256 = "17592ed90841e075bba12944e071e5b7aa2d4c50da0abf5900ddc57f3b02ea05"
RECOVERY_FILES = (
    "css/core.css",
    "blog/articulos-texto.json",
    "paginas/paginas-texto.json",
    "recursos/adjuntos-exportados.csv",
    "recursos/integridad-cdn.csv",
)
CSS_URL = re.compile(r"""url\(\s*(['"]?)([^'")]+)\1\s*\)""")


class Home(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = Counter()
        self.references = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get("id"):
            self.ids[attrs["id"]] += 1
        for name in ("src", "href", "poster", "data-src"):
            if attrs.get(name):
                self.references.append((tag, attrs[name]))


def local_target(reference, origin):
    url = urlsplit(reference)
    if not url.path or url.scheme or url.netloc:
        return None
    return origin.parent / unquote(url.path)


def check_source(errors):
    index = V41 / "index.html"
    html = index.read_text(encoding="utf-8")
    home = Home()
    home.feed(html)
    expected = set(ANCHORS)
    expected.update(anchor for anchor, count in home.ids.items() if count > 1)
    errors.extend(f"ID ausente o duplicado: {anchor}" for anchor in sorted(expected)
                  if home.ids[anchor] != 1)

    styles = set()
    for tag, reference in home.references:
        url = urlsplit(reference)
        if tag == "a" and not url.path and not url.scheme and not url.netloc:
            if url.fragment and home.ids[unquote(url.fragment)] != 1:
                errors.append(f"Ancla sin destino único: {reference}")
        target = local_target(reference, index)
        if target is not None and not target.exists():
            errors.append(f"Ruta local ausente en index.html: {reference}")
        if tag == "link" and target is not None and target.suffix == ".css":
            if target.is_file():
                styles.add(target)
        if re.search(r"(?:components/eai/|/v4\.2/|protea-viva-config\.js)", url.path):
            errors.append(f"Referencia fuera del contrato de la home azul: {reference}")
    for style in sorted(styles):
        css = style.read_text(encoding="utf-8")
        css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
        for _, reference in CSS_URL.findall(css):
            target = local_target(reference.strip(), style)
            if target is not None and not target.is_file():
                errors.append(f"Recurso CSS ausente en {style.name}: {reference}")

    hero = (V41 / "assets/js/protea.js").read_text(encoding="utf-8")
    loader = (V41 / "v4-loader.js").read_text(encoding="utf-8")
    hero_layers = set(re.findall(r"'([a-z_]+\.png)'", hero))
    loader_layers = set(re.findall(r"'components/hero/assets/([a-z_]+\.png)'", loader))
    if f"ASSET_BASE = '{HERO_DIR}'" not in hero or hero_layers != HERO_LAYERS or loader_layers != HERO_LAYERS:
        errors.append("El motor y la precarga deben resolver las mismas ocho capas del hero.")

    config = re.search(r"window\.PROTEA_VIVA_CONFIG\s*=\s*\{(.*?)\n\s*\};", html, re.S)
    viva_source = html.find('src="assets/js/protea-viva-background.js')
    if not config or not 0 <= config.start() < viva_source:
        errors.append("La configuración inline de Protea Viva debe preceder al motor.")
    elif (not re.search(r"\bversion:\s*17\b", config[1])
          or set(re.findall(r'(?:\bpath|finalTexturePath)\s*:\s*"([^"]+)"', config[1])) != VIVA_TEXTURES):
        errors.append("La configuración efectiva de Protea Viva debe ser v17 con sus cuatro texturas.")

    for reference in sorted({HERO_DIR + layer for layer in HERO_LAYERS} | VIVA_TEXTURES):
        target = V41 / reference
        if not target.is_file() or not target.stat().st_size:
            errors.append(f"Capa o textura ausente o vacía: {reference}")


def read_index(path, count, errors):
    if path.suffix == ".json":
        rows = json.loads(path.read_text(encoding="utf-8"))
    else:
        with path.open(encoding="utf-8", newline="") as stream:
            rows = list(csv.DictReader(stream))
    index = {row["id"]: row for row in rows}
    if len(rows) != count or len(index) != count or "" in index:
        errors.append(f"{path.name} debe contener {count} registros con ID único.")
    return index


def check_backup(errors):
    articles = read_index(BACKUP / "blog/articulos-texto.json", 23, errors)
    pages = read_index(BACKUP / "paginas/paginas-texto.json", 14, errors)
    if any(not row["texto"].strip() for row in articles.values()):
        errors.append("Hay artículos exportados con texto vacío.")
    if {key for key, row in pages.items() if not row["texto"].strip()} != {"57", "58"}:
        errors.append("La cobertura de texto por página difiere de lo documentado (IDs 57 y 58).")

    exported = read_index(BACKUP / "recursos/adjuntos-exportados.csv", 22, errors)
    files = read_index(BACKUP / "recursos/integridad-cdn.csv", 22, errors)
    if exported.keys() != files.keys() or any(not row["url"].startswith("https://") for row in exported.values()):
        errors.append("Los IDs y URLs HTTPS de adjuntos deben corresponder al manifiesto de integridad.")
    for key, row in files.items():
        if (not re.fullmatch(r"[0-9a-fA-F]{64}", row["sha256"]) or int(row["bytes"]) <= 0
                or not re.fullmatch(re.escape(key) + r"\.(png|webp)", row["archivo"])):
            errors.append(f"Metadatos de integridad inválidos para el adjunto {key}.")

    css = BACKUP / "css/core.css"
    blob = subprocess.check_output(["git", "hash-object", str(css)], cwd=ROOT, text=True).strip()
    if blob != "e0690f5955d7b97b6d821d503e7c45e5ad0c03fe":
        errors.append("El CSS archivado del Core difiere del blob registrado por Work.")
    return files


def sha256(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def check_members(archive, files, errors, output):
    members = {}
    for entry in archive.infolist():
        if not entry.is_dir():
            members.setdefault(PurePosixPath(entry.filename).name, []).append(entry)
    for row in files.values():
        name = row["archivo"]
        matches = members.get(name, [])
        if len(matches) != 1 or matches[0].file_size != int(row["bytes"]):
            errors.append(f"Adjunto ausente, duplicado o de tamaño distinto: {name}")
            continue
        with archive.open(matches[0]) as stream:
            if output is None:
                digest = hashlib.file_digest(stream, "sha256").hexdigest()
            else:
                # El nombre validado del CSV fija el destino, sin usar la ruta interna del ZIP.
                target = output / name
                with target.open("xb") as restored:
                    shutil.copyfileobj(stream, restored)
                digest = sha256(target)
        if digest != row["sha256"].lower():
            errors.append(f"SHA-256 distinto para el adjunto {name}.")


def check_archive(path, files, errors, output=None):
    with path.open("rb") as source:
        if hashlib.file_digest(source, "sha256").hexdigest() != ZIP_SHA256:
            errors.append("El SHA-256 del ZIP difiere del respaldo verificado por Work.")
            return
        source.seek(0)
        with ZipFile(source) as archive:
            check_members(archive, files, errors, output)


def check_originals(xml, bundle, files, errors, output=None):
    if xml is not None:
        checked = xml
        if output is not None:
            checked = output / "blog" / "exportacion-original.xml"
            shutil.copyfile(xml, checked)
        if sha256(checked) != XML_SHA256:
            errors.append("El SHA-256 del XML difiere de la exportación original registrada.")
    if bundle is not None:
        media = None
        if output is not None:
            media = output / "recursos" / "adjuntos"
            media.mkdir()
        check_archive(bundle, files, errors, media)


def recover_offline(output, xml, bundle, files, errors):
    """Materializa los archivos recuperables en una carpeta nueva de acceso local."""
    output.mkdir(mode=0o700)
    complete = False
    try:
        for name in RECOVERY_FILES:
            source = BACKUP / name
            restored = output / name
            restored.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, restored)
            if sha256(restored) != sha256(source):
                errors.append(f"SHA-256 distinto al recuperar {name}.")
        check_originals(xml, bundle, files, errors, output)
        complete = not errors
    finally:
        if not complete:
            shutil.rmtree(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--xml", type=Path, help="XML original de Work, opcional.")
    parser.add_argument("--zip-adjuntos", type=Path, help="ZIP original de Work, opcional.")
    parser.add_argument("--recuperar-en", type=Path,
                        help="Materializa el respaldo comprobado en un directorio nuevo.")
    args = parser.parse_args()
    errors = []

    try:
        changed = subprocess.check_output(["git", "diff", "--name-only", BASE, "--", *PROTECTED],
                                          cwd=ROOT, text=True)
        untracked = subprocess.check_output(["git", "ls-files", "--others", "--exclude-standard",
                                             "--", *PROTECTED], cwd=ROOT, text=True)
        if changed or untracked:
            errors.append(f"Versiones protegidas con diferencias frente a {BASE}:\n{changed}{untracked}".rstrip())
        check_source(errors)
        files = check_backup(errors)
        if args.recuperar_en is None:
            check_originals(args.xml, args.zip_adjuntos, files, errors)
        elif not errors:
            recover_offline(args.recuperar_en, args.xml, args.zip_adjuntos, files, errors)
    except (OSError, ValueError, TypeError, KeyError, BadZipFile, subprocess.CalledProcessError) as error:
        errors.append(str(error))

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1

    print("OK: V4.1 y V4.2 intactas. Home azul: rutas, anclas, 8 capas y 4 texturas.")
    print("OK: respaldo Git: 23 artículos, 14 páginas, 22 adjuntos inventariados y CSS del Core.")
    print("XML original: SHA-256 verificado." if args.xml else "XML original: omitido sin --xml.")
    print("ZIP original: SHA-256 y adjuntos verificados." if args.zip_adjuntos
          else "ZIP original: omitido sin --zip-adjuntos.")
    if args.recuperar_en is not None:
        print(f"OK: archivos recuperados offline en {args.recuperar_en}. CMS sin intervención.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
