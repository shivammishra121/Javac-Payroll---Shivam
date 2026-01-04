package com.javac.payroll.controllers;

import com.javac.payroll.models.User;
import com.javac.payroll.repositories.UserRepository;
import com.javac.payroll.security.JwtUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtils jwtUtils;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String email = request.getEmail();
        String password = request.getPassword();

        // Hardcoded admin fallback (parity with Node version)
        final String ADMIN_EMAIL = "admin@javac.com";
        final String ADMIN_PASSWORD = "admin123";

        if (ADMIN_EMAIL.equals(email) && ADMIN_PASSWORD.equals(password)) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login successful");

            Map<String, String> userMap = new HashMap<>();
            userMap.put("email", ADMIN_EMAIL);
            userMap.put("name", "JAVAC Admin");
            userMap.put("role", "ADMIN");

            response.put("user", userMap);
            response.put("token", jwtUtils.generateToken(ADMIN_EMAIL));

            return ResponseEntity.ok(response);
        }

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (!userOpt.isPresent() || !userOpt.get().getPassword().equals(password)) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid email or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        User user = userOpt.get();
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");

        Map<String, Object> userMap = new HashMap<>();
        userMap.put("id", user.getId());
        userMap.put("email", user.getEmail());
        userMap.put("name", user.getName());
        userMap.put("role", user.getRole());

        response.put("user", userMap);
        response.put("token", jwtUtils.generateToken(user.getEmail()));

        return ResponseEntity.ok(response);
    }
}
