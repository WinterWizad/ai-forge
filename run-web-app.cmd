@echo off
title AI Forge - Web App
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js / npm was not found on this machine.
  echo  Install Node.js LTS, then run this launcher again.
  echo.
  pause
  exit /b 1
)

if not exist "package.json" (
  echo.
  echo  ============================================================
  echo   AiLevel web app is not built yet.
  echo  ============================================================
  echo.
  echo   This folder currently holds the AI Forge / AiLevel
  echo   product and engineering documents:
  echo.
  echo     ai-forge-product\   product documents
  echo     ai-forge-tech\      technical requirements
  echo.
  echo   Once the Next.js app is scaffolded here ^(package.json
  echo   present^), this launcher will run "npm run dev" and open
  echo   the web app automatically in your browser.
  echo.
  pause
  exit /b 0
)

if not exist "node_modules" (
  echo  Installing dependencies ^(first run^)...
  call npm install
  if errorlevel 1 ( echo  npm install failed. & pause & exit /b 1 )
)

echo  Starting AiLevel web app...
start "" "http://localhost:3000"
call npm run dev
pause
