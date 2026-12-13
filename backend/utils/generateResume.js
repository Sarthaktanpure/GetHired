
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

async function generateResume(resumeData, template) {

    // 1. Read HTML template
    const templatePath = path.join(
        __dirname,
        "../templates",
        `${template}.html`
    );
    let html = fs.readFileSync(templatePath, "utf-8");

    // 2. Replace placeholders
    html = html
        .replaceAll("{{name}}", resumeData.personalInfo?.name || "")
        .replaceAll("{{jobTitle}}", resumeData.personalInfo?.jobTitle || "")
        .replaceAll("{{email}}", resumeData.personalInfo?.email || "")
        .replaceAll("{{phone}}", resumeData.personalInfo?.phone || "")
        .replaceAll("{{summary}}", resumeData.summary || "")
        .replaceAll("{{skills}}", (resumeData.skills || []).join(", "));

    // 3. Launch Chrome
    const browser = await puppeteer.launch({
        executablePath: "C:\\Users\\DELL\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe",
        headless: true
    });

    try {
        const page = await browser.newPage();

        // 4. Load HTML
        await page.setContent(html, {
            waitUntil: "networkidle0"
        });

        // 5. Generate PDF
        const pdf = await page.pdf({
            format: "A4",
            printBackground: true
        });

        // 6. Save PDF locally
        const pdfPath = path.join(__dirname, "../generated-resume.pdf");

        fs.writeFileSync(pdfPath, pdf);

        console.log("PDF saved at:", pdfPath);

        return pdf;

    } finally {
        await browser.close();
    }
}

module.exports = generateResume;
