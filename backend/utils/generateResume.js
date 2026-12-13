const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

function escapeHtml(text) {
    return String(text || "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

function buildExperienceHtml(experience = []) {
    if (!Array.isArray(experience) || experience.length === 0) return "";

    const items = experience
        .map((exp) => {
            const dates = [exp.startDate, exp.endDate].filter(Boolean).join(" – ");
            const lines = String(exp.description || "")
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean);

            const bulletsHtml = lines.length
                ? `<ul>${lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`
                : "";

            return `
            <div class="item">
                <div class="item-header">
                    <span class="item-title">${escapeHtml(exp.company)}</span>
                    <span class="item-role">${escapeHtml(exp.position)}</span>
                    <span class="item-date">${escapeHtml(dates)}</span>
                </div>
                ${bulletsHtml}
            </div>`;
        })
        .join("");

    return `
        <section class="section">
            <h2 class="section-title">Work Experience</h2>
            ${items}
        </section>`;
}

function buildEducationHtml(education = []) {
    if (!Array.isArray(education) || education.length === 0) return "";

    const items = education
        .map((edu) => {
            const degreeText = [edu.degree, edu.branch].filter(Boolean).join(" in ");
            const degreeWithCgpa = edu.cgpa ? `${degreeText} (${edu.cgpa})` : degreeText;
            const years = [edu.startYear, edu.endYear].filter(Boolean).join(" – ");

            return `
            <div class="item">
                <div class="item-header">
                    <span class="item-title">${escapeHtml(edu.college)}</span>
                    <span class="item-role">${escapeHtml(degreeWithCgpa)}</span>
                    <span class="item-date">${escapeHtml(years)}</span>
                </div>
            </div>`;
        })
        .join("");

    return `
        <section class="section">
            <h2 class="section-title">Education</h2>
            ${items}
        </section>`;
}

function buildProjectsHtml(projects = []) {
    if (!Array.isArray(projects) || projects.length === 0) return "";

    const items = projects
        .map((proj) => {
            const techList = Array.isArray(proj.technologies)
                ? proj.technologies.join(", ")
                : proj.technologies || "";

            return `
            <div class="item">
                <div class="item-header">
                    <span class="item-title">${escapeHtml(proj.name)}</span>
                    <span class="item-role">${escapeHtml(techList)}</span>
                    <span class="item-date">${escapeHtml(proj.link)}</span>
                </div>
                ${proj.description ? `<ul><li>${escapeHtml(proj.description)}</li></ul>` : ""}
            </div>`;
        })
        .join("");

    return `
        <section class="section">
            <h2 class="section-title">Projects</h2>
            ${items}
        </section>`;
}

function buildCertificationsHtml(certifications = []) {
    if (!Array.isArray(certifications) || certifications.length === 0) return "";

    const items = certifications
        .map((cert) => `
            <div class="item">
                <div class="item-header">
                    <span class="item-title">${escapeHtml(cert.name)}</span>
                    <span class="item-role">${escapeHtml(cert.organization)}</span>
                    <span class="item-date">${escapeHtml(cert.year)}</span>
                </div>
            </div>`)
        .join("");

    return `
        <section class="section">
            <h2 class="section-title">Certifications</h2>
            ${items}
        </section>`;
}

function buildAchievementsHtml(achievements = []) {
    if (!Array.isArray(achievements) || achievements.length === 0) return "";

    const listItems = achievements
        .map((ach) => `<li>${escapeHtml(ach)}</li>`)
        .join("");

    return `
        <section class="section">
            <h2 class="section-title">Achievements</h2>
            <ul>${listItems}</ul>
        </section>`;
}

async function generateResume(resumeData, template) {
    // 1. Read HTML template
    const templatePath = path.join(
        __dirname,
        "../templates",
        `${template}.html`
    );
    let html = fs.readFileSync(templatePath, "utf-8");

    const info = resumeData.personalInfo || {};
    const fullName = info.fullName || info.name || "";
    const jobTitle =
        info.jobTitle ||
        resumeData.experience?.[0]?.position ||
        resumeData.title ||
        "";
    const location = info.address || info.location || "";
    const linksHtml = [info.linkedin, info.github, info.portfolio]
        .filter(Boolean)
        .map((link) => {
            const href = link.startsWith("http") ? link : `https://${link}`;
            return `<a href="${escapeHtml(href)}">${escapeHtml(link)}</a>`;
        })
        .join(" · ");

    const skillsHtml = (resumeData.skills || [])
        .map((skill) => `<span class="skill">${escapeHtml(skill)}</span>`)
        .join("");

    // 2. Replace placeholders
    html = html
        .replaceAll("{{name}}", escapeHtml(fullName))
        .replaceAll("{{jobTitle}}", escapeHtml(jobTitle))
        .replaceAll("{{email}}", escapeHtml(info.email))
        .replaceAll("{{phone}}", escapeHtml(info.phone))
        .replaceAll("{{location}}", escapeHtml(location))
        .replaceAll("{{links}}", linksHtml)
        .replaceAll("{{summary}}", escapeHtml(resumeData.summary))
        .replaceAll("{{skills}}", skillsHtml)
        .replaceAll("{{experience}}", buildExperienceHtml(resumeData.experience))
        .replaceAll("{{projects}}", buildProjectsHtml(resumeData.projects))
        .replaceAll("{{education}}", buildEducationHtml(resumeData.education))
        .replaceAll("{{certifications}}", buildCertificationsHtml(resumeData.certifications))
        .replaceAll("{{achievements}}", buildAchievementsHtml(resumeData.achievements));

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

        return pdf;
    } finally {
        await browser.close();
    }
}

module.exports = generateResume;
