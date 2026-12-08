"""Ejecuta las pruebas responsive del shell con Chromium y un servidor local."""

import json
import queue
import shutil
import subprocess
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from verificar_integridad import ROOT


class TestServer(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0"))
        if self.path != "/tests/resultado" or not 0 < length <= 8192:
            self.send_error(400)
            return
        self.server.results.put(json.loads(self.rfile.read(length)))
        self.send_response(204)
        self.end_headers()


def main():
    chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    if chrome is None:
        raise SystemExit("Se requiere Chrome o Chromium para las pruebas responsive.")

    handler = partial(TestServer, directory=ROOT / "ProteaSquarespace")
    with tempfile.TemporaryDirectory() as profile, ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        server.results = queue.Queue()
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        url = f"http://127.0.0.1:{server.server_port}/tests/sistema_visual.html"
        process = subprocess.Popen(
            [chrome, "--headless", "--no-sandbox", "--disable-dev-shm-usage", "--disable-background-networking",
             "--no-proxy-server", "--hide-scrollbars",
             "--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND",
             f"--user-data-dir={profile}", url],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        try:
            result = server.results.get(timeout=45)
        except queue.Empty as error:
            raise SystemExit("Chromium no devolvió resultados en 45 segundos.") from error
        finally:
            process.terminate()
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()
            server.shutdown()
            thread.join()

    print(*result["checks"], sep="\n")
    if result["estado"] != "aprobado":
        raise SystemExit("Falló la comprobación del sistema visual.")


if __name__ == "__main__":
    main()
