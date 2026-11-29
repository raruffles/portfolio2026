@echo off
cd /d "%~dp0"
echo.
echo ========================================================
echo   Servidor Local - Previas de Marcenaria (Porta 3004)
echo   Pasta: %~dp0
echo ========================================================
echo.

where powershell >nul 2>nul
if %errorlevel%==0 (
  echo Preparando pastas "referencia" em cada um dos 6 sites...
  powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0_configurar_referencias.ps1"
  echo.
)

where node >nul 2>nul
if %errorlevel%==0 (
  echo Iniciando servidor local em http://localhost:3004/ ...
  echo Mantenha esta janela aberta enquanto analisa os sites.
  start "" /b powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0_shared\wait-open-browser.ps1" 3004
  node "%~dp0_shared\static-server.cjs" 3004
  goto :end
)

where python >nul 2>nul
if %errorlevel%==0 (
  echo Iniciando via Python na porta 3004 ^(http://localhost:3004/^)...
  echo Mantenha esta janela aberta enquanto analisa os sites.
  start "" /b powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0_shared\wait-open-browser.ps1" 3004
  python -m http.server 3004
  goto :end
)

echo.
echo [AVISO] Node.js ^(npm^) e Python nao foram encontrados neste computador.
echo Abrindo diretamente o arquivo index.html no seu navegador...
start "" "%~dp0index.html"

:end
echo.
pause
