package com.parksentinel.controller;

import com.parksentinel.model.User;
import com.parksentinel.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already registered!");
        }
        
        // Hashing omitted for mock simplicity, in real-world use password encoder.
        user.setRole("user");
        user.setQrCodeToken(UUID.randomUUID().toString());
        User savedUser = userRepository.save(user);
        
        return ResponseEntity.ok(savedUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(password)) {
            return ResponseEntity.status(401).body("Invalid email or password!");
        }

        User user = userOpt.get();
        String token = "mock-jwt-token-for-" + user.getEmail() + "-" + UUID.randomUUID().toString();

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("bikeNumber", user.getBikeNumber());
        response.put("role", user.getRole());
        response.put("qrCodeToken", user.getQrCodeToken());

        return ResponseEntity.ok(response);
    }
}
