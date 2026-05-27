@echo off
cd /d "%~dp0"
echo Starting Hungry Tiger clone...
echo Keep this window open while using the website.
start "" powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:5502/'"
node server.js
pause
