# Quick Start Guide

## System Requirements
- Java 17+
- Maven 3.6+
- MongoDB 4.0+

## 5-Minute Setup

### Step 1: Ensure MongoDB is Running
```bash
# Windows - MongoDB should be installed as a service
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

Verify MongoDB connection:
```bash
mongosh
> show databases
> exit()
```

### Step 2: Build the Project
```bash
cd student-record-system
mvn clean install
```

### Step 3: Run the Application
```bash
mvn spring-boot:run
```

**Success!** The application is now running at `http://localhost:8080`

---

## Testing the API

### Option 1: Using cURL (Command Line)

```bash
# Create a student
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","rollNo":"101","branch":"CSE"}'

# Get all students
curl -X GET http://localhost:8080/api/students

# Get student by ID (replace with actual ID)
curl -X GET http://localhost:8080/api/students/{id}

# Search by name
curl -X GET "http://localhost:8080/api/students/search?name=John"

# Update student
curl -X PUT http://localhost:8080/api/students/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"John Smith","rollNo":"101","branch":"ECE"}'

# Delete student
curl -X DELETE http://localhost:8080/api/students/{id}
```

### Option 2: Using Postman

1. Install [Postman](https://www.postman.com/downloads/)
2. Import the collection:
   - Click **Import** → Choose file → Select `Postman_Collection.json`
3. Create environment variable `{{studentId}}` with actual ID
4. Run requests from the collection

### Option 3: Using the Test Script

**Windows:**
```bash
test-api.bat
```

**macOS/Linux:**
```bash
bash test-api.sh
```

---

## Load Sample Data

### Method 1: Using MongoDB CLI
```bash
mongosh studentdb < sample-data.js
```

### Method 2: Using REST API

```bash
# Create multiple students
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Student 1","rollNo":"201","branch":"CSE"}'

curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Student 2","rollNo":"202","branch":"ECE"}'
```

---

## Project Structure

```
student-record-system/
├── src/main/java/com/studentrecords/
│   ├── StudentRecordSystemApplication.java  (Entry point)
│   ├── controller/StudentController.java     (REST APIs)
│   ├── service/StudentService.java           (Business logic)
│   ├── repository/StudentRepository.java     (Data access)
│   └── model/Student.java                    (Entity)
├── src/main/resources/
│   └── application.properties                (Configuration)
├── pom.xml                                    (Dependencies)
├── README.md                                  (Full documentation)
├── Postman_Collection.json                   (API testing)
├── sample-data.js                            (Sample records)
└── test-api.{sh,bat}                         (Test scripts)
```

---

## Key API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Create student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get by ID |
| GET | `/api/students/rollno/{rollNo}` | Get by roll number |
| GET | `/api/students/branch/{branch}` | Get by branch |
| GET | `/api/students/search?name={name}` | Search by name |
| GET | `/api/students/count` | Get total count |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |
| DELETE | `/api/students` | Delete all |

---

## Configuration

Edit `src/main/resources/application.properties`:

```properties
# MongoDB connection
spring.data.mongodb.uri=mongodb://localhost:27017/studentdb

# Server port
server.port=8080

# Logging
logging.level.com.studentrecords=DEBUG
```

---

## Troubleshooting

### MongoDB Connection Error
**Problem:** `MongoSocketOpenException`
**Solution:** 
1. Check if MongoDB is running: `mongosh`
2. Verify connection string in `application.properties`
3. Default: `mongodb://localhost:27017/studentdb`

### Port 8080 Already in Use
**Solution:** Change port in `application.properties`:
```properties
server.port=8081
```

### Build Failure
**Solution:** 
```bash
mvn clean
mvn install -DskipTests
```

### Java Version Error
**Solution:** Ensure Java 17+
```bash
java -version
```

---

## Next Steps

✅ System is ready to use
✅ API fully functional
✅ Database configured

**Optional Enhancements:**
- Add authentication (Spring Security)
- Implement pagination
- Add API documentation (Swagger)
- Deploy to cloud (AWS, Azure, Heroku)
- Add unit tests

---

## Support

For detailed documentation, see [README.md](README.md)

Need help? Check the logs:
```bash
tail -f target/app.log
```

**Happy coding!** 🚀
