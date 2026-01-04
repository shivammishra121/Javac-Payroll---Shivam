package com.javac.payroll.controllers;

import com.javac.payroll.dtos.PayslipDto;
import com.javac.payroll.models.Payslip;
import com.javac.payroll.services.PayslipService;
import com.javac.payroll.services.PdfService;
import com.javac.payroll.repositories.PayslipRepository;
import com.javac.payroll.utils.PdfTemplateUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.javac.payroll.repositories.TutorPaymentRepository;
import com.javac.payroll.repositories.TutorRepository;
import com.javac.payroll.models.TutorPayment;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payslips")
@CrossOrigin(origins = "*")
public class PayslipController {

    @Autowired
    private PayslipService payslipService;

    @Autowired
    private PdfService pdfService;

    @Autowired
    private PayslipRepository payslipRepository;

    @Autowired
    private TutorRepository tutorRepository;

    @Autowired
    private TutorPaymentRepository tutorPaymentRepository;

    @GetMapping
    public ResponseEntity<List<Payslip>> getAllPayslips() {
        return ResponseEntity.ok(payslipService.getAllPayslips());
    }

    @PostMapping
    public ResponseEntity<?> createPayslip(@RequestBody PayslipDto dto) {
        return payslipService.createPayslip(dto)
                .map(payslip -> ResponseEntity.status(HttpStatus.CREATED).body(payslip))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).body(null));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updatePayslip(@PathVariable Long id, @RequestBody PayslipDto dto) {
        return payslipService.updatePayslip(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePayslip(@PathVariable Long id) {
        if (payslipService.deletePayslip(id)) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Payslip deleted successfully");
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getDashboardStats() {
        long tutorCount = tutorRepository.count();
        List<TutorPayment> payments = tutorPaymentRepository.findAll();

        long paymentCount = payments.size();
        double totalPayout = payments.stream().mapToDouble(TutorPayment::getNetPay).sum();

        Map<String, Object> stats = new HashMap<>();
        stats.put("tutorCount", tutorCount);
        stats.put("paymentCount", paymentCount);
        stats.put("totalPayout", totalPayout);

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> generatePdf(@PathVariable Long id) {
        return payslipRepository.findById(id).map(payslip -> {
            try {
                String html = PdfTemplateUtils.getPayslipHtml(payslip);
                byte[] pdf = pdfService.generatePdfFromHtml(html);

                return ResponseEntity.ok()
                        .header("Content-Type", "application/pdf")
                        .header("Content-Disposition",
                                "attachment; filename=payslip-" + payslip.getEmployee().getEmployeeId() + ".pdf")
                        .body(pdf);
            } catch (Exception e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new byte[0]);
            }
        }).orElse(ResponseEntity.notFound().build());
    }
}
