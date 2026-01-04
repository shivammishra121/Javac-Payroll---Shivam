package com.javac.payroll.services;

import com.javac.payroll.dtos.PayslipDto;
import com.javac.payroll.models.Payslip;
import com.javac.payroll.repositories.EmployeeRepository;
import com.javac.payroll.repositories.PayslipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PayslipService {

    @Autowired
    private PayslipRepository payslipRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Payslip> getAllPayslips() {
        return payslipRepository.findAll();
    }

    public Optional<Payslip> createPayslip(PayslipDto dto) {
        return employeeRepository.findByEmployeeId(dto.getEmployeeId()).map(employee -> {
            Payslip payslip = new Payslip();
            payslip.setEmployee(employee);
            payslip.setWorkdays(dto.getWorkdays());
            payslip.setLop(dto.getLop());

            // Earnings
            payslip.setBasic(dto.getEarnings().getBasic());
            payslip.setHra(dto.getEarnings().getHra());
            payslip.setSpecialAllowance(dto.getEarnings().getSpecialAllowance());
            payslip.setShiftAllowance(dto.getEarnings().getShiftAllowance());
            payslip.setVariablePay(dto.getEarnings().getVariablePay());
            payslip.setElectricityAllowance(dto.getEarnings().getElectricityAllowance());

            // Deductions
            payslip.setPf(dto.getDeductions().getPf());
            payslip.setPt(dto.getDeductions().getPt());
            payslip.setInsurance(dto.getDeductions().getInsurance());
            payslip.setParentalInsurance(dto.getDeductions().getParentalInsurance());

            // Totals
            payslip.setTotalEarnings(dto.getTotals().getTotalEarnings());
            payslip.setTotalDeductions(dto.getTotals().getTotalDeductions());
            payslip.setNetPay(dto.getTotals().getNetPay());

            payslip.setProcessedAt(dto.getProcessedAt() != null ? dto.getProcessedAt() : LocalDateTime.now());

            return payslipRepository.save(payslip);
        });
    }

    public Optional<Payslip> updatePayslip(Long id, PayslipDto dto) {
        return payslipRepository.findById(id).map(payslip -> {
            payslip.setWorkdays(dto.getWorkdays());
            payslip.setLop(dto.getLop());

            // Earnings
            payslip.setBasic(dto.getEarnings().getBasic());
            payslip.setHra(dto.getEarnings().getHra());
            payslip.setSpecialAllowance(dto.getEarnings().getSpecialAllowance());
            payslip.setShiftAllowance(dto.getEarnings().getShiftAllowance());
            payslip.setVariablePay(dto.getEarnings().getVariablePay());
            payslip.setElectricityAllowance(dto.getEarnings().getElectricityAllowance());

            // Deductions
            payslip.setPf(dto.getDeductions().getPf());
            payslip.setPt(dto.getDeductions().getPt());
            payslip.setInsurance(dto.getDeductions().getInsurance());
            payslip.setParentalInsurance(dto.getDeductions().getParentalInsurance());

            // Totals
            payslip.setTotalEarnings(dto.getTotals().getTotalEarnings());
            payslip.setTotalDeductions(dto.getTotals().getTotalDeductions());
            payslip.setNetPay(dto.getTotals().getNetPay());

            if (dto.getProcessedAt() != null) {
                payslip.setProcessedAt(dto.getProcessedAt());
            }

            return payslipRepository.save(payslip);
        });
    }

    public boolean deletePayslip(Long id) {
        return payslipRepository.findById(id).map(payslip -> {
            payslipRepository.delete(payslip);
            return true;
        }).orElse(false);
    }
}
