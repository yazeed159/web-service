@echo off
rem ---------------------------------------------------------------------------
rem  push.bat -- build the minified site, then commit + push everything.
rem  Cloudflare serves the ./dist folder (see wrangler.jsonc), so dist is rebuilt
rem  from ./public on EVERY push and can never be out of date.
rem  Your source files in ./public are never changed by the build.
rem ---------------------------------------------------------------------------
cd /d "%~dp0.."

rem 1) first run only: install the build tools (esbuild etc.)
if not exist node_modules\esbuild (
  echo Installing build tools, one moment...
  call npm install || goto :fail
)

rem 2) rebuild the minified copy of the site into ./dist
echo Building minified site...
call npm run build:min || goto :fail

rem 3) commit + push (dist is committed on purpose so Cloudflare can serve it)
git add -A
git status --short
git commit -m "update %date% %time%"
git push
pause
exit /b 0

:fail
echo.
echo *** BUILD FAILED - nothing was pushed. Read the error above, fix it, and run again. ***
pause
exit /b 1
