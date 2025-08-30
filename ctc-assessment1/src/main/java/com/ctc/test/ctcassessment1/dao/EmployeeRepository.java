package com.ctc.test.ctcassessment1.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ctc.test.ctcassessment1.core.Employee;


@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long>{

}
