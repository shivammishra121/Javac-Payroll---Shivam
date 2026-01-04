package com.javac.payroll.services;

import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;
import org.jsoup.Jsoup;
import org.jsoup.helper.W3CDom;
import org.springframework.stereotype.Service;
import org.w3c.dom.Document;

import java.io.ByteArrayOutputStream;

@Service
public class PdfService {

    public byte[] generatePdfFromHtml(String html) throws Exception {
        ByteArrayOutputStream os = new ByteArrayOutputStream();

        // Use Jsoup to parse HTML and ensure it's well-formed for XML transitions
        org.jsoup.nodes.Document jsoupDoc = Jsoup.parse(html, "UTF-8");
        jsoupDoc.outputSettings().syntax(org.jsoup.nodes.Document.OutputSettings.Syntax.xml);

        W3CDom w3cDom = new W3CDom();
        Document doc = w3cDom.fromJsoup(jsoupDoc);

        PdfRendererBuilder builder = new PdfRendererBuilder();
        builder.useFastMode();
        builder.withW3cDocument(doc, null);
        builder.toStream(os);
        builder.run();

        return os.toByteArray();
    }
}
