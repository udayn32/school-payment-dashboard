@echo off
echo Installing Frontend Dependencies...
echo.

echo Cleaning up old installations...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo.
    echo Installation failed! Trying alternative approach...
    echo.
    npm cache clean --force
    npm install --legacy-peer-deps
)

if %errorlevel% neq 0 (
    echo.
    echo Still having issues. Let's try with yarn...
    echo.
    npm install -g yarn
    yarn install
)

echo.
echo Frontend installation completed!
echo.
echo To start the development server, run:
echo npm run dev
echo.
pause
