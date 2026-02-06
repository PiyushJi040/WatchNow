@echo off
echo Starting Hotstar Clone Application...
echo.

echo Checking MongoDB connection...
echo Make sure MongoDB is running on localhost:27017
echo.

echo Starting Backend Server...
start cmd /k "cd backend && npm start"

timeout /t 5 /nobreak > nul

echo Starting Frontend Client...
start cmd /k "cd client && npm start"

echo.
echo Application is starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window (servers will continue running)
pause > nul
