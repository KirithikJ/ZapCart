package com.example.zapcart.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@CrossOrigin(origins = "http://127.0.0.1:5500")  // Allow CORS from your frontend URL
public class AdminController {

    @PostMapping("/admin/login")
    public Map<String, String> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        // Hardcoded check for admin login
        if ("admin".equals(email) && "123".equals(password)) {
            return Map.of("status", "success");
        } else {
            return Map.of("status", "fail", "message", "Invalid credentials");
        }
    }
}
