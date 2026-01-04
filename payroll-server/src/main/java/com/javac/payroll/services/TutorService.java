package com.javac.payroll.services;

import com.javac.payroll.models.Tutor;
import com.javac.payroll.repositories.TutorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TutorService {

    @Autowired
    private TutorRepository tutorRepository;

    public List<Tutor> getAllTutors() {
        return tutorRepository.findAll();
    }

    public Tutor createTutor(Tutor tutor) {
        if (tutor.getJoiningDate() == null) {
            tutor.setJoiningDate(LocalDate.now());
        }
        return tutorRepository.save(tutor);
    }

    public Optional<Tutor> updateTutor(Long id, Tutor tutorDetails) {
        return tutorRepository.findById(id).map(tutor -> {
            tutor.setName(tutorDetails.getName());
            tutor.setEmail(tutorDetails.getEmail());
            tutor.setTutorId(tutorDetails.getTutorId());
            tutor.setDesignation(tutorDetails.getDesignation());
            tutor.setDepartment(tutorDetails.getDepartment());
            tutor.setLocation(tutorDetails.getLocation());
            if (tutorDetails.getJoiningDate() != null) {
                tutor.setJoiningDate(tutorDetails.getJoiningDate());
            }
            tutor.setBankName(tutorDetails.getBankName());
            tutor.setAccountNumber(tutorDetails.getAccountNumber());
            tutor.setPan(tutorDetails.getPan());
            tutor.setStatus(tutorDetails.getStatus());
            return tutorRepository.save(tutor);
        });
    }

    public boolean deleteTutor(Long id) {
        return tutorRepository.findById(id).map(tutor -> {
            tutorRepository.delete(tutor);
            return true;
        }).orElse(false);
    }
}
