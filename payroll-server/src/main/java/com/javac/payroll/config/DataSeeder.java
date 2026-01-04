package com.javac.payroll.config;

import com.javac.payroll.models.User;
import com.javac.payroll.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        String adminEmail = "admin@javac.com";
        Optional<User> existingAdmin = userRepository.findByEmail(adminEmail);

        if (!existingAdmin.isPresent()) {
            System.out.println("Seeding initial admin user...");
            User admin = new User();
            admin.setEmail(adminEmail);
            admin.setPassword("admin123");
            admin.setName("JAVAC Admin");
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("Admin user seeded successfully.");
        }
    }
}
