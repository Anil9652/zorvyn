package com.zorvyn.finance.config;

import com.zorvyn.finance.entity.User;
import com.zorvyn.finance.enums.Role;
import com.zorvyn.finance.enums.UserStatus;
import com.zorvyn.finance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("\n========== DATABASE INITIALIZATION STARTED ==========");
        
        try {
            // Check if admin user already exists
            if (userRepository.existsByEmail("admin@zorvyn.com")) {
                System.out.println("✓ Admin user already exists in database");
                System.out.println("========== DATABASE INITIALIZATION COMPLETED ==========\n");
                return;
            }

            System.out.println("Creating admin user...");
            
            // Create Admin User
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@zorvyn.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .status(UserStatus.ACTIVE)
                    .build();
            userRepository.save(admin);
            System.out.println("✓ Admin user created successfully");

            System.out.println("\n--- ADMIN CREDENTIALS ---");
            System.out.println("Email:    admin@zorvyn.com");
            System.out.println("Password: admin123");
            System.out.println("\n✓ Database initialized with admin user!");
            System.out.println("========== DATABASE INITIALIZATION COMPLETED ==========\n");

        } catch (Exception e) {
            System.err.println("✗ ERROR during database initialization: " + e.getMessage());
            e.printStackTrace();
            System.out.println("========== DATABASE INITIALIZATION FAILED ==========\n");
            throw e;
        }
    }
}
