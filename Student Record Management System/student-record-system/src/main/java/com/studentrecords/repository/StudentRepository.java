package com.studentrecords.repository;

import com.studentrecords.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository interface for Student entity
 * Provides CRUD operations and custom query methods
 */
@Repository
public interface StudentRepository extends MongoRepository<Student, String> {

    /**
     * Find a student by roll number
     *
     * @param rollNo the roll number of the student
     * @return Optional containing the student if found
     */
    Optional<Student> findByRollNo(String rollNo);

    /**
     * Find all students in a specific branch
     *
     * @param branch the branch name
     * @return list of students in that branch
     */
    List<Student> findByBranch(String branch);

    /**
     * Find students by name (partial match)
     *
     * @param name the name of the student
     * @return list of students with matching names
     */
    List<Student> findByNameContainingIgnoreCase(String name);
}
