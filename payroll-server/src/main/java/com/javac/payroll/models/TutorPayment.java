package com.javac.payroll.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "TutorPayment")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TutorPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "tutorId", nullable = false)
    private Tutor tutor;

    @Column(nullable = false)
    private Double totalHours;

    @Column(nullable = false)
    private Double hourlyRate;

    @Column(nullable = false)
    private Double grossPay;

    @Column(nullable = false)
    private Double netPay;

    @Column(nullable = false)
    private String paymentMode = "Bank Transfer";

    @Column(nullable = false)
    private String description = "Professional Tutoring Services";

    private String remarks;

    @CreationTimestamp
    private LocalDateTime processedAt;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
