@echo off
echo Installing School Payment and Dashboard Application...
echo.

echo Step 1: Installing Backend Dependencies...
cd backend
npm install
if %errorlevel% neq 0 (
    echo Backend installation failed!
    pause
    exit /b 1
)

echo.
echo Step 2: Installing Frontend Dependencies...
cd ..\frontend
npm install
if %errorlevel% neq 0 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

echo.
echo Step 3: Setting up environment files...
cd ..\backend
if not exist .env (
    echo Creating backend .env file...
    copy .env.example .env >nul 2>&1
    if %errorlevel% neq 0 (
        echo Please create .env file manually in backend folder
    )
)

cd ..\frontend
if not exist .env (
    echo Creating frontend .env file...
    echo VITE_API_BASE_URL=http://localhost:3001/api > .env
)

echo.
echo ✅ Installation completed successfully!
echo.
echo Next steps:
echo 1. Configure backend/.env with your MongoDB URI and other settings
echo 2. Start backend: cd backend && npm run start:dev
echo 3. Start frontend: cd frontend && npm run dev
echo.
echo Backend will run on: http://localhost:3001
echo Frontend will run on: http://localhost:3000
echo.
pause
