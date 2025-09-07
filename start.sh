#!/bin/bash

echo "Starting School Payment and Dashboard Application..."
echo

echo "Starting Backend Server..."
cd backend
npm run start:dev &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 5

echo "Starting Frontend Server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo
echo "Both servers are starting..."
echo "Backend: http://localhost:3001"
echo "Frontend: http://localhost:3000"
echo

# Function to kill both processes
cleanup() {
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Trap CTRL+C
trap cleanup SIGINT

echo "Press CTRL+C to stop both servers"
wait
