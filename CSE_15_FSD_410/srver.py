from http.server import HTTPServer, BaseHTTPRequestHandler

class MyServer(BaseHTTPRequestHandler):

    def do_POST(self):
        content_length = int(self.headers['Content-Length'])
        data = self.rfile.read(content_length)

        print("Received data:", data.decode())

        self.send_response(200)
        self.send_header("Content-type", "text/plain")
        self.end_headers()

        self.wfile.write(b"POST request received successfully")


server = HTTPServer(("localhost", 8000), MyServer)

print("Server started at http://localhost:8000")
server.serve_forever()