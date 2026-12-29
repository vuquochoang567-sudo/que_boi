"""Chạy trang thử trên mạng nội bộ bằng Python 3."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from ipaddress import ip_address
from pathlib import Path
import socket
import webbrowser

ROOT = Path(__file__).resolve().parent


class Preview(SimpleHTTPRequestHandler):
    def send_head(self):
        file = Path(self.translate_path(self.path)).resolve()
        if file == ROOT:
            self.path = "/index.html"
        elif file not in (ROOT / "index.html", ROOT / "style.css", ROOT / "app.js", ROOT / "config.js"):
            if ROOT / "assets" not in file.parents or not file.is_file():
                self.send_error(404)
                return None
        return super().send_head()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)


def local_ip():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        try:
            sock.connect(("192.0.2.1", 80))
            host = sock.getsockname()[0]
            if ip_address(host).is_private:
                return host
        except OSError:
            pass
    return "127.0.0.1"


if __name__ == "__main__":
    host = local_ip()
    url = f"http://{host}:8765/?tao-qr=1"
    with ThreadingHTTPServer((host, 8765), Preview) as server:
        print(url, flush=True)
        print("Giu cua so nay khi thu tren dien thoai. Nhan Ctrl+C de dung.")
        webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
