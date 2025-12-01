#!/bin/bash

echo "========================================"
echo "  Rent A Solar - Starting Web Server"
echo "========================================"
echo ""
echo "Starting Python HTTP Server on port 8000..."
echo ""
echo "Once started, open your browser and go to:"
echo "  http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
echo "========================================"
echo ""

python3 -m http.server 8000

