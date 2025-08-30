package com.ctc.test.ctcassessment1.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("welcome")
public class HomeController {

	@GetMapping("/{name}")
	@ResponseBody
	public String get(@PathVariable String name) {
		System.out.println("@@@ HomeController Start...");
		return "Welcome "+name;
	}
}
