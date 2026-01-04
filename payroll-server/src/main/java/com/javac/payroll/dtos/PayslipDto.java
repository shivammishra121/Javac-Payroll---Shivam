package com.javac.payroll.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PayslipDto {
    private String employeeId;
    private Integer workdays;
    private Integer lop;
    private EarningsDto earnings;
    private DeductionsDto deductions;
    private TotalsDto totals;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSSX")
    private LocalDateTime processedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EarningsDto {
        private Double basic;
        private Double hra;
        private Double specialAllowance;
        private Double shiftAllowance;
        private Double variablePay;
        private Double electricityAllowance;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DeductionsDto {
        private Double pf;
        private Double pt;
        private Double insurance;
        private Double parentalInsurance;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TotalsDto {
        private Double totalEarnings;
        private Double totalDeductions;
        private Double netPay;
    }
}
