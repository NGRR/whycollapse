"""Comprueba JavaScript local con Node.js sin ejecutar los scripts."""

import subprocess
from html.parser import HTMLParser

from verificar_integridad import PROTECTED, ROOT


JS_TYPES = {"", "module", "text/javascript", "application/javascript"}
JS_SUFFIXES = {".js", ".mjs", ".cjs"}


class InlineScripts(HTMLParser):
    def __init__(self):
        super().__init__()
        self.current = None
        self.scripts = []

    def handle_starttag(self, tag, attributes):
        if tag != "script":
            return
        attrs = dict(attributes)
        kind = (attrs.get("type") or "").strip().lower()
        if "src" not in attrs and kind in JS_TYPES:
            self.current = (self.getpos()[0], kind, [])

    def handle_data(self, data):
        if self.current is not None:
            self.current[2].append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.current is not None:
            self.scripts.append(self.current)
            self.current = None


def main():
    checked_files = 0
    checked_inline = 0
    for folder in (*PROTECTED, "ProteaSquarespace"):
        for path in sorted((ROOT / folder).rglob("*")):
            if not path.is_file():
                continue
            if path.suffix in JS_SUFFIXES:
                print(f"Comprobando {path.relative_to(ROOT)}", flush=True)
                subprocess.run(["node", "--check", str(path)], check=True)
                checked_files += 1
            elif path.suffix == ".html":
                parser = InlineScripts()
                parser.feed(path.read_text(encoding="utf-8"))
                parser.close()
                for line, kind, parts in parser.scripts:
                    print(f"Comprobando {path.relative_to(ROOT)}:{line}", flush=True)
                    input_type = "module" if kind == "module" else "commonjs"
                    subprocess.run(["node", "--check", f"--input-type={input_type}"],
                                   input="".join(parts), text=True, check=True)
                    checked_inline += 1
    print(f"OK: {checked_files} archivos JavaScript y {checked_inline} bloques inline.")


if __name__ == "__main__":
    main()
