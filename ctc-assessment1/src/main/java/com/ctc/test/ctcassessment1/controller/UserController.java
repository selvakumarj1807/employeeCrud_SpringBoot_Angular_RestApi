package com.ctc.test.ctcassessment1.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.ctc.test.ctcassessment1.core.User;
import com.ctc.test.ctcassessment1.service.UserService;

@RestController
@RequestMapping("user")
public class UserController {

	@Autowired
	private UserService userService;
	
	@GetMapping("/code/{code}")
	@ResponseBody
	public User get(@PathVariable String code) {
		System.out.println("@@@ UserController.get Start...");
		return userService.getUserByCode(code);
	}
	
	@PostMapping
	public List<User> create(@RequestBody List<User> userList) {
		System.out.println("@@@ UserController.create Start...");
		return userService.create(userList);
		//throw new RuntimeException("Test");
		//return null;;
	}
	
	@GetMapping("/fetch/all")
	@ResponseBody
	public List<User> fetchAll() {
		System.out.println("@@@ UserController.create Start...");
		return userService.fetchAll();
	}
	
	
}
