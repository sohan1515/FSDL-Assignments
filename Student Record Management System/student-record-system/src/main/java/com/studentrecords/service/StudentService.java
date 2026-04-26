package com.studentrecords.service;

import com.studentrecords.model.Student;
import com.studentrecords.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for Student operations
 * Contains business logic for student management
 */
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    /**
     * Create a new student record
     *
     * @param student the student object to save
     * @return the saved student with generated ID
     */
    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    /**
     * Retrieve all students
     *
     * @return list of all students
     */
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    /**
     * Retrieve a student by ID
     *
     * @param id the student ID
     * @return Optional containing the student if found
     */
    public Optional<Student> getStudentById(String id) {
        return studentRepository.findById(id);
    }

    /**
     * Retrieve a student by roll number
     *
     * @param rollNo the roll number
     * @return Optional containing the student if found
     */
    public Optional<Student> getStudentByRollNo(String rollNo) {
        return studentRepository.findByRollNo(rollNo);
    }

    /**
     * Retrieve all students in a specific branch
     *
     * @param branch the branch name
     * @return list of students in that branch
     */
    public List<Student> getStudentsByBranch(String branch) {
        return studentRepository.findByBranch(branch);
    }

    /**
     * Search students by name
     *
     * @param name the name to search for
     * @return list of students matching the name
     */
    public List<Student> searchStudentsByName(String name) {
        return studentRepository.findByNameContainingIgnoreCase(name);
    }

    /**
     * Update an existing student record
     *
     * @param id the student ID
     * @param studentDetails the updated student details
     * @return Optional containing the updated student if found
     */
    public Optional<Student> updateStudent(String id, Student studentDetails) {
        Optional<Student> existingStudent = studentRepository.findById(id);

        if (existingStudent.isPresent()) {
            Student student = existingStudent.get();

            if (studentDetails.getName() != null && !studentDetails.getName().isEmpty()) {
                student.setName(studentDetails.getName());
            }
            if (studentDetails.getRollNo() != null && !studentDetails.getRollNo().isEmpty()) {
                student.setRollNo(studentDetails.getRollNo());
            }
            if (studentDetails.getBranch() != null && !studentDetails.getBranch().isEmpty()) {
                student.setBranch(studentDetails.getBranch());
            }

            return Optional.of(studentRepository.save(student));
        }

        return Optional.empty();
    }

    /**
     * Delete a student by ID
     *
     * @param id the student ID
     * @return true if deletion was successful, false otherwise
     */
    public boolean deleteStudent(String id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Delete all students
     */
    public void deleteAllStudents() {
        studentRepository.deleteAll();
    }

    /**
     * Get total count of students
     *
     * @return total number of students
     */
    public long getTotalStudentCount() {
        return studentRepository.count();
    }
}
