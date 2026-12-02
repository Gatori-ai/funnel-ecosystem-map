@echo off
rem Double-click to start Project Mapping System on Windows. It opens the map in your browser.
rem The first start installs what it needs, which takes a minute. Keep this window open while
rem you use the map; close it to stop.
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Project Mapping System needs Node 20 or later. Install it from https://nodejs.org, then double-click this file again.
  pause
  exit /b 1
)
call npm start
pause
