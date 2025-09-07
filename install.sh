#!/bin/bash

echo "Installing School Payment and Dashboard Application..."
echo

echo "Step 1: Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Backend installation failed!"
    exit 1
fi

echo
echo "Step 2: Installing Frontend Dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "Frontend installation failed!"
    exit 1
fi

echo
echo "Step 3: Setting up environment files..."
cd ../backend
if [ ! -f .env ]; then
    echo "Creating backend .env file..."
    cp .env.example .env 2>/dev/null || echo "Please create .env file manually in backend folder"
fi

cd ../frontend
if [ ! -f .env ]; then
    echo "Creating frontend .env file..."
    echo "VITE_API_BASE_URL=http://localhost:3001/api" > .env
fi

echo
echo "✅ Installation completed successfully!"
echo
echo "Next steps:"
echo "1. Configure backend/.env with your MongoDB URI and other settings"
echo "2. Start backend: cd backend && npm run start:dev"
echo "3. Start frontend: cd frontend && npm run dev"
echo
echo "Backend will run on: http://localhost:3001"
echo "Frontend will run on: http://localhost:3000"
echo
