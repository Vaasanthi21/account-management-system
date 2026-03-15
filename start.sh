#!/bin/bash

echo "========================================"
echo " Account Management System - Startup"
echo "========================================"
echo ""

# Check if we're in the right directory
if [ ! -f "backend/server.js" ]; then
    echo "Error: Please run this script from the project root directory"
    exit 1
fi

echo "Starting Backend Server..."
echo ""
cd backend
npm run dev &
BACKEND_PID=$!

sleep 3

echo "Starting Frontend Server..."
echo ""
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo " Servers Started!"
echo "========================================"
echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"

wait
