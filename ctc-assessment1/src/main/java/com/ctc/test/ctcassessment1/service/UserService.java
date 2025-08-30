package com.ctc.test.ctcassessment1.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ctc.test.ctcassessment1.core.User;
import com.ctc.test.ctcassessment1.dao.UserDao;

@Service
public class UserService {

	@Autowired
	private UserDao userDao;

	public User getUserByCode(String userCode) {
		return userDao.findByUserCode(userCode);
	}

	public List<User> create(List<User> user) {
		user = userDao.saveAll(user);
		return user;
	}

	public List<User> fetchAll() {
		List<User> userList = userDao.findAll();
		return userList;
	}
}
