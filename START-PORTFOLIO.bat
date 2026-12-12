@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (echo Install Node.js first from https://nodejs.org/ & pause & exit /b 1)
if not exist node_modules\vite\bin\vite.js (
  call npm.cmd ci
  if errorlevel 1 (echo npm ci failed; trying npm install... & call npm.cmd install)
  if errorlevel 1 (pause & exit /b 1)
)
call npm.cmd run dev -- --open
pause
