package com.javac.payroll.utils;

import com.javac.payroll.models.Payslip;
import com.javac.payroll.models.TutorPayment;

import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class PdfTemplateUtils {

    private static final DateTimeFormatter MONTH_YEAR_FORMAT = DateTimeFormatter.ofPattern("MMMM yyyy", Locale.ENGLISH);
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("dd-MM-yyyy");

    public static String getPayslipHtml(Payslip data) {
        String monthYear = data.getProcessedAt().format(MONTH_YEAR_FORMAT).toUpperCase();
        String joiningDate = data.getEmployee().getJoiningDate().format(DATE_FORMAT);

        return "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"/><style>" +
                "body { font-family: sans-serif; margin: 0; padding: 20px; color: #111827; }" +
                ".text-center { text-align: center; }" +
                ".mb-10 { margin-bottom: 20px; }" +
                ".border-b-4 { border-bottom: 4px solid #111827; }" +
                ".bg-dark { background-color: #111827; color: white; padding: 10px; }" +
                ".grid { display: block; }" + // Simplified for OpenHTMLtoPDF
                ".flex { display: block; }" +
                "table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }" +
                "th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }" +
                ".fin-header { background-color: #f8fafc; font-weight: bold; padding: 10px; text-align: center; border: 2px solid #111827; }"
                +
                ".net-pay-box { background-color: #111827; color: white; padding: 20px; margin-top: 20px; }" +
                "</style></head><body>" +
                "<div class=\"text-center mb-10 border-b-4\">" +
                "<h1>JAVAC TUTORIAL</h1>" +
                "<p>Mumbai, Maharashtra, India</p>" +
                "<div class=\"bg-dark\">PAYSLIP FOR " + monthYear + "</div>" +
                "</div>" +
                "<table>" +
                "<tr><td><strong>Employee Name</strong></td><td>" + data.getEmployee().getName() + "</td>" +
                "<td><strong>PAN Number</strong></td><td>"
                + (data.getEmployee().getPan() != null ? data.getEmployee().getPan() : "") + "</td></tr>" +
                "<tr><td><strong>Employee ID</strong></td><td>" + data.getEmployee().getEmployeeId() + "</td>" +
                "<td><strong>UAN</strong></td><td>"
                + (data.getEmployee().getUan() != null ? data.getEmployee().getUan() : "") + "</td></tr>" +
                "<tr><td><strong>Designation</strong></td><td>"
                + (data.getEmployee().getDesignation() != null ? data.getEmployee().getDesignation() : "") + "</td>" +
                "<td><strong>Bank Name</strong></td><td>"
                + (data.getEmployee().getBankName() != null ? data.getEmployee().getBankName() : "") + "</td></tr>" +
                "<tr><td><strong>Joining Date</strong></td><td>" + joiningDate + "</td>" +
                "<td><strong>Account No</strong></td><td>"
                + (data.getEmployee().getAccountNumber() != null ? data.getEmployee().getAccountNumber() : "")
                + "</td></tr>" +
                "</table>" +
                "<div class=\"fin-header\">Earnings &amp; Deductions</div>" +
                "<table>" +
                "<tr><th>Earnings</th><th>Amount</th><th>Deductions</th><th>Amount</th></tr>" +
                "<tr><td>Basic</td><td>" + data.getBasic() + "</td><td>PF</td><td>" + data.getPf() + "</td></tr>" +
                "<tr><td>HRA</td><td>" + data.getHra() + "</td><td>PT</td><td>" + data.getPt() + "</td></tr>" +
                "<tr><td>Special Allowance</td><td>" + data.getSpecialAllowance() + "</td><td>Insurance</td><td>"
                + data.getInsurance() + "</td></tr>" +
                "<tr><td>Total Earnings</td><td><strong>" + data.getTotalEarnings()
                + "</strong></td><td>Total Deductions</td><td><strong>" + data.getTotalDeductions()
                + "</strong></td></tr>" +
                "</table>" +
                "<div class=\"net-pay-box\">" +
                "<div>NET TAKE HOME: <strong>Rs. " + data.getNetPay() + "</strong></div>" +
                "</div>" +
                "</body></html>";
    }

    public static String getTutorPayslipHtml(TutorPayment data, String logoBase64) {
        String monthYear = data.getProcessedAt().format(MONTH_YEAR_FORMAT);
        String dateStr = data.getProcessedAt().format(DATE_FORMAT);

        return "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"/><style>" +
                "body { font-family: sans-serif; padding: 40px; }" +
                ".header { border-bottom: 2px solid #f97316; padding-bottom: 20px; margin-bottom: 20px; }" +
                "table { width: 100%; border-collapse: collapse; }" +
                "th { background: #0a214d; color: white; padding: 10px; }" +
                "td { border-bottom: 1px solid #eee; padding: 10px; }" +
                ".total-row { background: #111827; color: white; font-weight: bold; }" +
                "</style></head><body>" +
                "<div class=\"header\">" +
                "<h1>JAVAC TUTORIAL</h1>" +
                "<p>Mumbai, Maharashtra, India</p>" +
                "<p>Ph: +91 98765 43210 | Email: info@javactutorial.com</p>" +
                "<p>Receipt #: " + data.getTutor().getTutorId() + "-" + data.getId() + "</p>" +
                "<p>Date: " + dateStr + "</p>" +
                "</div>" +
                "<div>" +
                "<p><strong>Tutor Name:</strong> " + data.getTutor().getName() + "</p>" +
                "<p><strong>Period:</strong> " + monthYear + "</p>" +
                "</div>" +
                "<table>" +
                "<thead><tr><th>Description</th><th>Hours</th><th>Rate</th><th>Amount</th></tr></thead>" +
                "<tbody><tr>" +
                "<td>" + data.getDescription() + "</td>" +
                "<td>" + data.getTotalHours() + " hrs</td>" +
                "<td>Rs. " + data.getHourlyRate() + "/hr</td>" +
                "<td>Rs. " + data.getGrossPay() + "</td>" +
                "</tr></tbody>" +
                "<tfoot><tr class=\"total-row\"><td colspan=\"3\">Total Payable Amount</td><td>Rs. " + data.getNetPay()
                + "</td></tr></tfoot>" +
                "</table>" +
                "</body></html>";
    }
}
