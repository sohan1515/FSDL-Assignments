# Student Record Management System

A comprehensive REST API for managing student records using Java Spring Boot and MongoDB.

## Features

- ✅ **Create** new student records
- ✅ **Read** student information by ID, Roll Number, or Branch
- ✅ **Update** existing student records
- ✅ **Delete** student records
- ✅ **Search** students by name
- ✅ **Filter** students by branch
- ✅ **Count** total students in the system

## Prerequisites

Before running this application, ensure you have the following installed:

- **Java 17** or higher
- **Maven 3.6+**
- **MongoDB 4.0+** (local or MongoDB Atlas)
- **Git** (optional)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd student-record-system
```

### 2. Configure MongoDB Connection

Edit `src/main/resources/application.properties`:

**For Local MongoDB:**
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/studentdb
```

**For MongoDB Atlas:**
```properties
spring.data.mongodb.uri=mongodb+srv://username:password@cluster.mongodb.net/studentdb?retryWrites=true&w=majority
```

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

Or using Java directly:

```bash
java -jar target/student-record-system-1.0.0.jar
```

The application will start on `http://localhost:8080`

## API Endpoints

### 1. Create a New Student
**POST** `/api/students`

```json
{
    "name": "John Doe",
    "rollNo": "101",
    "branch": "Computer Science"
}
```

**Response:** `201 Created` with created student object

---

### 2. Get All Students
**GET** `/api/students`

**Response:** `200 OK` with list of all students

---

### 3. Get Student by ID
**GET** `/api/students/{id}`

**Response:** `200 OK` with student details or `404 Not Found`

---

### 4. Get Student by Roll Number
**GET** `/api/students/rollno/{rollNo}`

**Response:** `200 OK` with student details or `404 Not Found`

---

### 5. Get Students by Branch
**GET** `/api/students/branch/{branch}`

**Response:** `200 OK` with list of students or `404 Not Found`

---

### 6. Search Students by Name
**GET** `/api/students/search?name={name}`

**Response:** `200 OK` with matching students or `404 Not Found`

---

### 7. Update a Student
**PUT** `/api/students/{id}`

```json
{
    "name": "Jane Doe",
    "rollNo": "101",
    "branch": "Electronics"
}
```

**Response:** `200 OK` with updated student or `404 Not Found`

---

### 8. Delete a Student
**DELETE** `/api/students/{id}`

**Response:** `200 OK` with success message or `404 Not Found`

---

### 9. Delete All Students
**DELETE** `/api/students`

**Response:** `200 OK` with success message

---

### 10. Get Total Student Count
**GET** `/api/students/count`

**Response:** `200 OK` with total count as a number

---

## Testing with cURL

### Create a Student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rajesh Kumar","rollNo":"101","branch":"CSE"}'
```

### Get All Students
```bash
curl -X GET http://localhost:8080/api/students
```

### Get Student by ID
```bash
curl -X GET http://localhost:8080/api/students/{id}
```

### Update a Student
```bash
curl -X PUT http://localhost:8080/api/students/{id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","rollNo":"101","branch":"ECE"}'
```

### Delete a Student
```bash
curl -X DELETE http://localhost:8080/api/students/{id}
```

### Search by Name
```bash
curl -X GET "http://localhost:8080/api/students/search?name=Rajesh"
```

### Get by Branch
```bash
curl -X GET http://localhost:8080/api/students/branch/CSE
```

## Project Structure

```
student-record-system/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/studentrecords/
│   │   │       ├── StudentRecordSystemApplication.java    (Main entry point)
│   │   │       ├── controller/
│   │   │       │   └── StudentController.java             (REST API endpoints)
│   │   │       ├── model/
│   │   │       │   └── Student.java                       (Student entity)
│   │   │       ├── repository/
│   │   │       │   └── StudentRepository.java             (Database access)
│   │   │       └── service/
│   │   │           └── StudentService.java                (Business logic)
│   │   └── resources/
│   │       └── application.properties                     (Configuration)
│   └── test/
│       └── java/                                          (Unit tests)
├── pom.xml                                                 (Maven configuration)
├── README.md                                               (This file)
└── .gitignore                                              (Git ignore rules)
```

## Architecture

The application follows a **layered architecture**:

1. **Controller Layer** - Handles HTTP requests/responses
2. **Service Layer** - Contains business logic
3. **Repository Layer** - Handles data access with MongoDB
4. **Model Layer** - Defines the Student entity

## Key Technologies

| Technology | Purpose |
|-----------|---------|
| Spring Boot 3.2 | Web framework |
| Spring Data MongoDB | Database abstraction |
| MongoDB | NoSQL database |
| Lombok | Reduce boilerplate code |
| Maven | Build tool |

## Dependencies

All dependencies are defined in `pom.xml`:

- `spring-boot-starter-web` - Web development
- `spring-boot-starter-data-mongodb` - MongoDB integration
- `lombok` - Code generation
- `spring-boot-devtools` - Development tools
- `spring-boot-starter-test` - Testing framework

## Configuration

### application.properties

- `spring.data.mongodb.uri` - MongoDB connection string
- `server.port` - Application port (default: 8080)
- `logging.level.*` - Logging levels

## Error Handling

The API returns appropriate HTTP status codes:

| Status | Meaning |
|--------|---------|
| 200 | OK - Request successful |
| 201 | Created - New resource created |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

## Development

### Build
```bash
mvn clean install
```

### Run Tests
```bash
mvn test
```

### Package JAR
```bash
mvn package
```

## MongoDB Setup

### Local MongoDB Setup

**Windows:**
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Start MongoDB service

**Mac (with Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### Verify MongoDB is Running

```bash
mongosh
```

Or for older versions:
```bash
mongo
```

## Future Enhancements

- [ ] Add authentication and authorization
- [ ] Add validation constraints
- [ ] Implement pagination and sorting
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Add unit and integration tests
- [ ] Add batch operations
- [ ] Add export functionality (PDF, CSV)
- [ ] Add student photo support
- [ ] Add department and course management
- [ ] Implement caching with Redis

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` command
- Check connection string in `application.properties`
- Verify firewall settings

### Port Already in Use
Change the port in `application.properties`:
```properties
server.port=8081
```

### Build Issues
```bash
mvn clean
mvn install
```

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact the development team.

## Contributing

Pull requests are welcome! Please ensure all tests pass before submitting.

---

**Happy Coding!** 🚀
