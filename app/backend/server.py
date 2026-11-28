#!/usr/bin/env python3
"""Return this host's name and primary IP address."""

import json
import socket
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 8080


def primary_ip():
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.connect(("8.8.8.8", 80))
            return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split("?", 1)[0]

        if path == "/api/system":
            body = json.dumps(
                {"name": socket.gethostname(), "ip": primary_ip()}
            ).encode()
            content_type = "application/json"
        elif path == "/":
            body = (
                "<!DOCTYPE html><html><body>"
                "<p>Backend is running.</p>"
                "<p>The page is served by the frontend.</p>"
                "<p>Host details: <a href=\"/api/system\">/api/system</a></p>"
                "</body></html>"
            ).encode()
            content_type = "text/html; charset=utf-8"
        else:
            self.send_error(404)
            return

        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    print(f"http://127.0.0.1:{PORT}", flush=True)
    server.serve_forever()
