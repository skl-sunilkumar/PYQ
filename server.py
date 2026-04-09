#!/usr/bin/env python3
"""
Simple HTTP server for PYQ website
Serves the website and provides API endpoint for file listing
"""

import os
import json
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse
import sys

class PYQHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed_path = urlparse(self.path)
        
        # Handle API request for file listing
        if parsed_path.path == '/api/files':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            # Get all PDF files recursively from the pdf folder
            pdf_root = os.path.join(os.getcwd(), 'pdf')
            files = []
            if os.path.isdir(pdf_root):
                for root, _, filenames in os.walk(pdf_root):
                    for filename in filenames:
                        if filename.lower().endswith('.pdf'):
                            full_path = os.path.join(root, filename)
                            rel_path = os.path.relpath(full_path, os.getcwd()).replace('\\', '/')
                            files.append(rel_path)
            files.sort()
            
            response = {'files': files}
            self.wfile.write(json.dumps(response).encode())
            return
        
        # Default file serving
        if parsed_path.path == '/':
            parsed_path = parsed_path._replace(path='/index.html')
            self.path = parsed_path.path
        
        return super().do_GET()
    
    def do_OPTIONS(self):
        """Handle CORS preflight requests"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

def run_server(port=8000):
    """Start the HTTP server"""
    server_address = ('', port)
    httpd = HTTPServer(server_address, PYQHandler)
    
    print(f"""
╔════════════════════════════════════════╗
║      PYQ Website Server Started        ║
╚════════════════════════════════════════╝

📍 Open your browser and go to:
   http://localhost:{port}

📁 Place your PDF folders under the pdf/ directory in:
   {os.getcwd()}\pdf

🛑 Press Ctrl+C to stop the server
    """)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n✓ Server stopped.")
        httpd.server_close()
        sys.exit(0)

if __name__ == '__main__':
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"Invalid port: {sys.argv[1]}")
            sys.exit(1)
    
    run_server(port)
