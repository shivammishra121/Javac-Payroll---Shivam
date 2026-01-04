package com.javac.payroll.controllers;

import com.javac.payroll.models.TutorPayment;
import com.javac.payroll.services.TutorPaymentService;
import com.javac.payroll.services.PdfService;
import com.javac.payroll.repositories.TutorPaymentRepository;
import com.javac.payroll.utils.PdfTemplateUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/tutor-payments")
@CrossOrigin(origins = "*")
public class TutorPaymentController {

    @Autowired
    private TutorPaymentService tutorPaymentService;

    @Autowired
    private PdfService pdfService;

    @Autowired
    private TutorPaymentRepository tutorPaymentRepository;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TutorPaymentRequest {
        private String tutorId;
        private Double totalHours;
        private Double hourlyRate;
        private Double grossPay;
        private Double netPay;
        private String paymentMode;
        private String description;
        private String remarks;
    }

    @GetMapping
    public ResponseEntity<List<TutorPayment>> getAllTutorPayments() {
        return ResponseEntity.ok(tutorPaymentService.getAllTutorPayments());
    }

    @PostMapping
    public ResponseEntity<?> createTutorPayment(@RequestBody TutorPaymentRequest request) {
        TutorPayment payment = new TutorPayment();
        payment.setTotalHours(request.getTotalHours());
        payment.setHourlyRate(request.getHourlyRate());
        payment.setGrossPay(request.getGrossPay());
        payment.setNetPay(request.getNetPay());
        payment.setPaymentMode(request.getPaymentMode());
        payment.setDescription(request.getDescription());
        payment.setRemarks(request.getRemarks());

        Long tutorInternalId = Long.parseLong(request.getTutorId());

        return tutorPaymentService.createTutorPayment(tutorInternalId, payment)
                .map(saved -> ResponseEntity.status(HttpStatus.CREATED).body(saved))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTutorPayment(@PathVariable Long id) {
        if (tutorPaymentService.deleteTutorPayment(id)) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Record deleted successfully");
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> generateTutorPdf(@PathVariable Long id) {
        return tutorPaymentRepository.findById(id).map(payment -> {
            try {
                String html = PdfTemplateUtils.getTutorPayslipHtml(payment, "");
                byte[] pdf = pdfService.generatePdfFromHtml(html);

                return ResponseEntity.ok()
                        .header("Content-Type", "application/pdf")
                        .header("Content-Disposition",
                                "attachment; filename=tutor-slip-" + payment.getTutor().getTutorId() + ".pdf")
                        .body(pdf);
            } catch (Exception e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new byte[0]);
            }
        }).orElse(ResponseEntity.notFound().build());
    }
}
