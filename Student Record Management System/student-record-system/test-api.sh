#!/bin/bash
# Sample Student Record Management System Test Script

BASE_URL="http://localhost:8080/api/students"

echo "=========================================="
echo "Student Record Management System - API Test"
echo "=========================================="
echo ""

# Test 1: Create a student
echo "1. Creating a new student..."
RESPONSE=$(curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{"name":"Rajesh Kumar","rollNo":"101","branch":"Computer Science"}')
echo "Response: $RESPONSE"
STUDENT_ID=$(echo $RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)
echo "Student ID: $STUDENT_ID"
echo ""

# Test 2: Get all students
echo "2. Getting all students..."
curl -s -X GET "$BASE_URL" | json_pp
echo ""

# Test 3: Get student by ID
echo "3. Getting student by ID ($STUDENT_ID)..."
curl -s -X GET "$BASE_URL/$STUDENT_ID" | json_pp
echo ""

# Test 4: Get student by roll number
echo "4. Getting student by roll number (101)..."
curl -s -X GET "$BASE_URL/rollno/101" | json_pp
echo ""

# Test 5: Search by name
echo "5. Searching students by name (Rajesh)..."
curl -s -X GET "$BASE_URL/search?name=Rajesh" | json_pp
echo ""

# Test 6: Get total count
echo "6. Getting total student count..."
curl -s -X GET "$BASE_URL/count"
echo ""

# Test 7: Update student
echo "7. Updating student..."
curl -s -X PUT "$BASE_URL/$STUDENT_ID" \
  -H "Content-Type: application/json" \
  -d '{"name":"Rajesh Kumar Singh","rollNo":"101","branch":"Electronics"}' | json_pp
echo ""

# Test 8: Delete student
echo "8. Deleting student..."
curl -s -X DELETE "$BASE_URL/$STUDENT_ID"
echo ""

echo "=========================================="
echo "Test Complete!"
echo "=========================================="
