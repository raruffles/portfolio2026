$ErrorActionPreference = "Stop"

$baseDir = $PSScriptRoot
$selluAssets = Join-Path $baseDir "Sellu\assets"
$sharedDir = Join-Path $baseDir "_shared"

if (-not (Test-Path -LiteralPath $selluAssets)) {
    Write-Host "[ERRO] Pasta nao encontrada: $selluAssets" -ForegroundColor Red
    exit 1
}
if (-not (Test-Path -LiteralPath $sharedDir)) {
    Write-Host "[ERRO] Pasta nao encontrada: $sharedDir" -ForegroundColor Red
    exit 1
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$ascii = [System.Text.Encoding]::ASCII

$sites = @(
    "pallin-moveis",
    "della-moveis",
    "desigual-design",
    "movelaria-portes",
    "pindalar-moveis",
    "gs-multisservicos",
    "decora-new-moveis"
)

$assetFiles = Get-ChildItem -LiteralPath $selluAssets -File
$sharedFiles = Get-ChildItem -LiteralPath $sharedDir -File

if ($assetFiles.Count -eq 0 -or $sharedFiles.Count -eq 0) {
    Write-Host "[ERRO] Arquivos de origem vazios em Sellu\assets ou _shared." -ForegroundColor Red
    exit 1
}

foreach ($site in $sites) {
    $siteDir = Join-Path $baseDir $site
    $indexPath = Join-Path $siteDir "index.html"
    if (-not (Test-Path -LiteralPath $indexPath)) {
        Write-Host "[AVISO] Ignorando $site (index.html nao encontrado)." -ForegroundColor Yellow
        continue
    }

    $refDir = Join-Path $siteDir "referencia"
    if (-not (Test-Path -LiteralPath $refDir)) {
        New-Item -ItemType Directory -Path $refDir -Force | Out-Null
    }

    foreach ($file in $assetFiles) {
        Copy-Item -LiteralPath $file.FullName -Destination (Join-Path $refDir $file.Name) -Force
    }
    foreach ($file in $sharedFiles) {
        Copy-Item -LiteralPath $file.FullName -Destination (Join-Path $refDir $file.Name) -Force
    }

    $allOk = $true
    foreach ($file in $assetFiles) {
        $destFile = Join-Path $refDir $file.Name
        if (-not (Test-Path -LiteralPath $destFile) -or ((Get-Item -LiteralPath $destFile).Length -eq 0)) {
            $allOk = $false
            Write-Host "[ERRO] Falha ao copiar $($file.Name) para $refDir" -ForegroundColor Red
        }
    }
    foreach ($file in $sharedFiles) {
        $destFile = Join-Path $refDir $file.Name
        if (-not (Test-Path -LiteralPath $destFile) -or ((Get-Item -LiteralPath $destFile).Length -eq 0)) {
            $allOk = $false
            Write-Host "[ERRO] Falha ao copiar $($file.Name) para $refDir" -ForegroundColor Red
        }
    }

    if (-not $allOk) {
        Write-Host "[AVISO] index.html de $site mantido sem alteracao devido a erro de copia." -ForegroundColor Yellow
        continue
    }

    $html = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)
    $updated = $html.Replace("../Sellu/assets/", "./referencia/").Replace("../_shared/", "./referencia/")
    if ($updated -ne $html) {
        [System.IO.File]::WriteAllText($indexPath, $updated, $utf8NoBom)
        Write-Host "[OK] $site -> pasta referencia/ criada e index.html atualizado." -ForegroundColor Green
    } else {
        Write-Host "[OK] $site -> pasta referencia/ sincronizada." -ForegroundColor Green
    }

    $pkgPath = Join-Path $siteDir "package.json"
    $pkgContent = @"
{
  "name": "$site-previa",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "node ./referencia/static-server.cjs 3004",
    "start": "node ./referencia/static-server.cjs 3004"
  }
}
"@
    [System.IO.File]::WriteAllText($pkgPath, $pkgContent, $utf8NoBom)

    $batPath = Join-Path $siteDir "ABRIR_PREVIA.bat"
    $batContent = @"
@echo off
cd /d "%~dp0"
echo Iniciando previa autocontida: $site (http://localhost:3004/)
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
"@
    [System.IO.File]::WriteAllText($batPath, $batContent.Replace("`r`n", "`n").Replace("`n", "`r`n"), $ascii)
}
