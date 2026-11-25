@echo off
setlocal

cd /d "%~dp0"

where py >nul 2>&1
if %errorlevel%==0 (
  start "Lab Notebook local server" /D "%~dp0" py -m http.server 8000
) else (
  where python >nul 2>&1
  if errorlevel 1 (
    echo Python was not found. Install Python, then run this file again.
    pause
    exit /b 1
  )
  start "Lab Notebook local server" /D "%~dp0" python -m http.server 8000
)

timeout /t 2 /nobreak >nul
start "" "http://localhost:8000"
