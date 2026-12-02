@echo off
rem Starts MediCare Hastanesi for development: API on http://localhost:4000 and the
rem web app on http://localhost:5173. The browser opens by itself once both are ready.
rem Close this window to stop both. Uses the portable Node.js in C:\Dev\tools\node when it exists.
title MediCare Hastanesi - close this window to stop the site
if exist "C:\Dev\tools\node\node.exe" set "PATH=C:\Dev\tools\node;%PATH%"
cd /d "%~dp0.."

where node >nul 2>nul || (
  echo Node.js was not found. Expected it in C:\Dev\tools\node.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing packages, this takes a minute the first time...
  call pnpm install || (pause & exit /b 1)
)

echo.
echo   Starting MediCare Hastanesi... the browser opens when the site is ready.
echo.
start "" /b node scripts\open-when-ready.mjs http://localhost:5173
call pnpm dev
echo.
echo   The site stopped. Read the messages above if this was not on purpose.
pause
