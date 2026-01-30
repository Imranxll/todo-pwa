@echo off
echo Testing Todo PWA...
echo.

echo 1. Running TypeScript check...
call npm run build > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Build failed!
    pause
    exit /b 1
)
echo ✅ Build successful!

echo.
echo 2. Checking required files...

if not exist "dist\index.html" (
    echo ❌ Missing index.html
    pause
    exit /b 1
)
echo ✅ index.html exists

if not exist "dist\manifest.webmanifest" (
    echo ❌ Missing manifest.webmanifest
    pause
    exit /b 1
)
echo ✅ manifest.webmanifest exists

if not exist "dist\sw.js" (
    echo ❌ Missing service worker
    pause
    exit /b 1
)
echo ✅ Service worker exists

if not exist "icon-192x192.svg" (
    echo ❌ Missing 192x192 icon
    pause
    exit /b 1
)
echo ✅ Icons exist

echo.
echo 🎉 All tests passed! Todo PWA is ready to use.
echo.
echo To start the app:
echo   - Development: Double-click start-dev.bat
echo   - Production: Double-click build-production.bat then serve the dist folder
echo.
pause