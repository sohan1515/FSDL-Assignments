db.students.insertMany([
    {
        "_id": ObjectId(),
        "name": "Rajesh Kumar",
        "rollNo": "101",
        "branch": "Computer Science"
    },
    {
        "_id": ObjectId(),
        "name": "Priya Sharma",
        "rollNo": "102",
        "branch": "Computer Science"
    },
    {
        "_id": ObjectId(),
        "name": "Vikram Singh",
        "rollNo": "103",
        "branch": "Electronics"
    },
    {
        "_id": ObjectId(),
        "name": "Anjali Patel",
        "rollNo": "104",
        "branch": "Mechanical"
    },
    {
        "_id": ObjectId(),
        "name": "Arjun Verma",
        "rollNo": "105",
        "branch": "Civil"
    },
    {
        "_id": ObjectId(),
        "name": "Divya Gupta",
        "rollNo": "106",
        "branch": "Computer Science"
    }
]);

// View all students
db.students.find().pretty();

// Find students by branch
db.students.find({ branch: "Computer Science" }).pretty();

// Find student by roll number
db.students.findOne({ rollNo: "101" });

// Count total students
db.students.countDocuments();
