@echo off
cd /d "%~dp0"
echo Starting the sketch for computer and phone (same Wi-Fi network).
echo Open the "Phone on the same Wi-Fi" address on your phone. Press Ctrl+C to stop.
set SKETCH_HOST=0.0.0.0
node server.cjs
pause
