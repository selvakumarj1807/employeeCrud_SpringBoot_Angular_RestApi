package com.ctc.test.ctcassessment1.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.ctc.test.ctcassessment1.core.User;

@Repository
public interface UserDao extends JpaRepository<User, Long>{

	@Query("from User u where u.code=?1")
	public User findByUserCode(String userCode);
}
