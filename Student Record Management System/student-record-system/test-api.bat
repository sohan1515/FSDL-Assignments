@echo off
REM Sample Student Record Management System Test Script for Windows

setlocal enabledelayedexpansion
set "BASE_URL=http://localhost:8080/api/students"

echo.
echo ==========================================
echo Student Record Management System - API Test
echo ==========================================
echo.

REM Test 1: Create a student
echo 1. Creating a new student...
curl -X POST "%BASE_URL%" ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Rajesh Kumar\",\"rollNo\":\"101\",\"branch\":\"Computer Science\"}"
echo.
echo.

REM Test 2: Get all students
echo 2. Getting all students...
curl -X GET "%BASE_URL%"
echo.
echo.

REM Test 3: Get student by roll number
echo 3. Getting student by roll number (101)...
curl -X GET "%BASE_URL%/rollno/101"
echo.
echo.

REM Test 4: Search by name
echo 4. Searching students by name (Rajesh)...
curl -X GET "%BASE_URL%/search?name=Rajesh"
echo.
echo.

REM Test 5: Get total count
echo 5. Getting total student count...
curl -X GET "%BASE_URL%/count"
echo.
echo.

echo ==========================================
echo Test Complete!
echo ==========================================
pause
