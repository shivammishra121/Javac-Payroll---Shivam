package com.javac.payroll.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.fasterxml.jackson.annotation.JsonFormat;
import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "Payslip")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payslip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employeeId", nullable = false)
    private Employee employee;

    private Integer workdays = 30;
    private Integer lop = 0;

    // Earnings
    private Double basic = 0.0;
    private Double hra = 0.0;
    private Double specialAllowance = 0.0;
    private Double shiftAllowance = 0.0;
    private Double variablePay = 0.0;
    private Double electricityAllowance = 0.0;

    // Deductions
    private Double pf = 0.0;
    private Double pt = 0.0;
    private Double insurance = 0.0;
    private Double parentalInsurance = 0.0;

    // Totals
    private Double totalEarnings = 0.0;
    private Double totalDeductions = 0.0;
    private Double netPay = 0.0;

    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSSX")
    private LocalDateTime processedAt;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
