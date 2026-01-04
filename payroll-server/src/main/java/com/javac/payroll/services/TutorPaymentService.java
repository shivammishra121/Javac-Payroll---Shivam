package com.javac.payroll.services;

import com.javac.payroll.models.TutorPayment;
import com.javac.payroll.repositories.TutorPaymentRepository;
import com.javac.payroll.repositories.TutorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TutorPaymentService {

    @Autowired
    private TutorPaymentRepository tutorPaymentRepository;

    @Autowired
    private TutorRepository tutorRepository;

    public List<TutorPayment> getAllTutorPayments() {
        return tutorPaymentRepository.findAll();
    }

    public Optional<TutorPayment> createTutorPayment(Long tutorInternalId, TutorPayment payment) {
        return tutorRepository.findById(tutorInternalId).map(tutor -> {
            payment.setTutor(tutor);
            if (payment.getProcessedAt() == null) {
                payment.setProcessedAt(LocalDateTime.now());
            }
            return tutorPaymentRepository.save(payment);
        });
    }

    public boolean deleteTutorPayment(Long id) {
        return tutorPaymentRepository.findById(id).map(payment -> {
            tutorPaymentRepository.delete(payment);
            return true;
        }).orElse(false);
    }
}
