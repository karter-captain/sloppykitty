#!/bin/sh
# Minimal static server for the afterglow / sloppykitty host.
# Usage: ./serve.sh   or   AFTERGLOW_PORT=8080 ./serve.sh

PORT=${AFTERGLOW_PORT:-8000}

python3 - "$PORT" <<'PY'
import http.server, socketserver, sys, os
port = int(sys.argv[1])
os.chdir(os.path.dirname(os.path.abspath(__file__)) or ".")
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()
    def log_message(self, fmt, *args):
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), fmt % args))
with socketserver.TCPServer(("0.0.0.0", port), H) as server:
    print("serving on http://0.0.0.0:%s  (Ctrl-C to stop)" % port, flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
