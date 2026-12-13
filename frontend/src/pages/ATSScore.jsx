import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";

const SAMPLE_RESUME = `Aarav Mehta — Senior Frontend Engineer
san francisco · aarav@example.com · github.com/aarav

EXPERIENCE
Senior Frontend Engineer, Stripe (2023 – Present)
- Architected real-time checkout telemetry dashboard serving 14M+ merchants with 42% faster TTI.
- Led TypeScript design-system migration across 18 micro-frontends, reducing UI regressions by 61%.
- Collaborated with product and backend teams to ship zero-downtime releases.

SKILLS
React, TypeScript, Next.js, GraphQL, Node.js, Performance Optimization

EDUCATION
B.Tech in Computer Science`;

function ATSScore() {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [targetKeywords, setTargetKeywords] = useState(
    "React, TypeScript, Next.js, GraphQL, Performance",
  );

  const analysis = useMemo(() => {
    const text = resumeText.trim();
    const lower = text.toLowerCase();

    const hasEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(text);
    const hasExperience = /(experience|work history|employment)/i.test(text);
    const hasSkills = /(skills|technologies|core stack)/i.test(text);
    const hasEducation = /(education|b\.tech|b\.s|m\.s|university|degree)/i.test(
      text,
    );
    const hasMetrics = /(\d+%|\d+\+|\$\d+|\d+x|\d+m|\d+k)/i.test(text);
    const wordCount = text ? text.split(/\s+/).length : 0;
    const goodLength = wordCount >= 45 && wordCount <= 850;

    const keywords = targetKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    const matchedKeywords = keywords.filter((k) =>
      lower.includes(k.toLowerCase()),
    );
    const keywordRatio =
      keywords.length > 0 ? matchedKeywords.length / keywords.length : 1;

    const checks = [
      { label: "Contact email detected", pass: hasEmail },
      { label: "Experience section header", pass: hasExperience },
      { label: "Skills / stack section", pass: hasSkills },
      { label: "Education credentials", pass: hasEducation },
      { label: "Quantified impact metrics (%, +, numbers)", pass: hasMetrics },
      { label: `Word density (${wordCount} words)`, pass: goodLength },
    ];

    const structurePoints = checks.filter((c) => c.pass).length * 10;
    const keywordPoints = Math.round(keywordRatio * 40);
    const score = text ? Math.min(100, structurePoints + keywordPoints) : 0;

    return {
      score,
      checks,
      matchedCount: matchedKeywords.length,
      totalKeywords: keywords.length,
    };
  }, [resumeText, targetKeywords]);

  return (
    <div className="gh-page">
      <Navbar />

      <main className="gh-container">
        <section className="gh-page-head">
          <div className="gh-eyebrow">ATS Readiness Check</div>
          <h1 className="gh-page-title">
            Measure parser clarity before you{" "}
            <span className="gh-serif">apply</span>.
          </h1>
          <p className="gh-section-desc">
            Paste your resume content and target role keywords to audit
            structure, quantified metrics, and keyword alignment.
          </p>
        </section>

        <section className="gh-two-col">
          <div className="gh-panel">
            <div className="gh-field">
              <label className="gh-field-label" htmlFor="ats-keywords">
                Target Role Keywords (comma-separated)
              </label>
              <input
                id="ats-keywords"
                type="text"
                className="gh-input"
                value={targetKeywords}
                onChange={(e) => setTargetKeywords(e.target.value)}
                placeholder="React, TypeScript, Node.js, PostgreSQL"
              />
            </div>

            <div className="gh-field" style={{ marginBottom: 0 }}>
              <label className="gh-field-label" htmlFor="ats-text">
                Resume Text
              </label>
              <textarea
                id="ats-text"
                className="gh-textarea"
                style={{ minHeight: 280 }}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text here..."
              />
            </div>
          </div>

          <div className="gh-panel">
            <div className="gh-score-box">
              <div>
                <div className="gh-eyebrow" style={{ marginBottom: 4 }}>
                  Estimated ATS Score
                </div>
                <div style={{ fontSize: 13.5, color: "#5e5d59" }}>
                  {analysis.matchedCount} of {analysis.totalKeywords} target
                  keywords matched
                </div>
              </div>
              <div className="gh-score-num">{analysis.score}/100</div>
            </div>

            <div className="gh-check-list">
              {analysis.checks.map((item) => (
                <div key={item.label} className="gh-check-row">
                  <span>{item.label}</span>
                  <span
                    className={`gh-check-status ${item.pass ? "pass" : "warn"}`}
                  >
                    {item.pass ? "PASS" : "MISSING"}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 22,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <Link to="/templates" className="gh-btn gh-btn-outline">
                Browse ATS Templates
              </Link>
              <Link to="/create" className="gh-btn gh-btn-primary">
                Refine in Editor
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}

export default ATSScore;
