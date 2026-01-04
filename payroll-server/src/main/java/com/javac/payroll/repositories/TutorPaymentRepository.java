package com.javac.payroll.repositories;

import com.javac.payroll.models.TutorPayment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TutorPaymentRepository extends JpaRepository<TutorPayment, Long> {
    List<TutorPayment> findByTutorId(Long tutorId);
}
