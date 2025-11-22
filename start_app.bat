@echo off
echo Starting GetHired Application...
echo.
echo Please wait while the development server starts.
echo The application will open in your default browser shortly.
echo.

cd /d "%~dp0"

start "" "http://localhost:5173"
call npm run dev

pause
