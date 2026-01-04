package com.javac.payroll.repositories;

import com.javac.payroll.models.Tutor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TutorRepository extends JpaRepository<Tutor, Long> {
    Optional<Tutor> findByTutorId(String tutorId);

    Optional<Tutor> findByEmail(String email);
}
