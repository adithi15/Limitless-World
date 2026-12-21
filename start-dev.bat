@echo off
cd /d "%~dp0"
powershell -NoExit -ExecutionPolicy Bypass -Command "npm.cmd run dev -- --open 2>&1 | Tee-Object -FilePath dev.log"
