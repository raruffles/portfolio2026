@echo off
cd /d "%~dp0"
echo Iniciando previa autocontida: decora-new-moveis (http://localhost:3004/)
where node >nul 2>nul
if %errorlevel%==0 (
  start "" /b powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0referencia\wait-open-browser.ps1" 3004
  node "%~dp0referencia\static-server.cjs" 3004
  goto :end
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" /b powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0referencia\wait-open-browser.ps1" 3004
  python -m http.server 3004
  goto :end
)
start "" "%~dp0index.html"
:end
pause
