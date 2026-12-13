import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";
import "./ATSScore.css";
import axios from "axios";

function ScoreGauge({ score }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  const strokeColor =
    safeScore >= 75 ? "#1f4e3d" : safeScore >= 50 ? "#141413" : "#9a3412";
  const verdict =
    safeScore >= 75
      ? "Strong Match"
      : safeScore >= 50
        ? "Moderate Match"
        : "Needs Work";

  return (
    <div className="ats-gauge-wrap">
      <svg className="ats-gauge-svg" width="180" height="180" viewBox="0 0 180 180">
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="#eceae3"
          strokeWidth="12"
        />
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="ats-gauge-center">
        <div className="ats-gauge-num">{safeScore}%</div>
        <div className="ats-gauge-sub">{verdict}</div>
      </div>
    </div>
  );
}

function ATSScore() {
  const [file, setFile] = useState(null);
  const [jd, setJD] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState(null);

  async function handleFileChange(e) {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
  }

  async function handleJdChange(e) {
    const jdValue = e.target.value;
    setJD(jdValue);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!file || !jd.trim()) {
      alert("Please select a resume and enter JD");
      return;
    }

    const formData = new FormData();
    formData.append("jd", jd);
    formData.append("file", file);

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:3000/api/resume/ats-score",
        formData,
      );

      setAnalysis(res.data?.result || null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  const matchedKeywords = Array.isArray(analysis?.matchedKeywords)
    ? analysis.matchedKeywords
    : [];
  const missingKeywords = Array.isArray(analysis?.missingKeywords)
    ? analysis.missingKeywords
    : [];
  const strengths = Array.isArray(analysis?.strengths)
    ? analysis.strengths
    : [];
  const weaknesses = Array.isArray(analysis?.weaknesses)
    ? analysis.weaknesses
    : [];
  const suggestions = Array.isArray(analysis?.suggestions)
    ? analysis.suggestions
    : [];

  const totalKeywords = matchedKeywords.length + missingKeywords.length;
  const keywordMatchPct =
    totalKeywords > 0
      ? Math.round((matchedKeywords.length / totalKeywords) * 100)
      : 0;
  const totalFeedback = strengths.length + weaknesses.length;
  const strengthPct =
    totalFeedback > 0
      ? Math.round((strengths.length / totalFeedback) * 100)
      : 0;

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
            Upload your PDF resume and paste the target job description to
            inspect keyword alignment, strengths, and actionable improvements.
          </p>
        </section>

        <section className="gh-two-col">
          <div className="gh-panel">
            <form onSubmit={handleSubmit}>
              <div className="gh-field">
                <label className="gh-field-label" htmlFor="file">
                  Upload Resume (PDF)
                </label>
                <input
                  type="file"
                  id="file"
                  name="file"
                  accept=".pdf,application/pdf"
                  className="gh-input"
                  onChange={handleFileChange}
                />
              </div>

              <div className="gh-field">
                <label className="gh-field-label" htmlFor="ats-text">
                  Job Description
                </label>
                <textarea
                  id="ats-text"
                  className="gh-textarea"
                  style={{ minHeight: 260 }}
                  value={jd}
                  onChange={handleJdChange}
                  placeholder="Paste your job description here..."
                />
              </div>

              <button
                type="submit"
                className="gh-btn gh-btn-primary"
                style={{ width: "100%" }}
                disabled={loading}
              >
                {loading ? "Analyzing Resume..." : "Check Score"}
              </button>

              {error && <div className="gh-status-msg err">{error}</div>}
            </form>
          </div>

          <div className="ats-results-stack">
            {!analysis ? (
              <div className="ats-empty-state">
                <div className="gh-eyebrow" style={{ marginBottom: 8 }}>
                  {loading ? "Running Analysis" : "Awaiting Resume"}
                </div>
                <h2 style={{ margin: "0 0 8px", fontSize: 20, color: "#141413" }}>
                  {loading
                    ? "Evaluating your resume against the JD..."
                    : "Your ATS score & charts will appear here"}
                </h2>
                <p style={{ margin: 0, fontSize: 14 }}>
                  Upload a PDF resume and paste a job description on the left to
                  view your visual score breakdown.
                </p>
              </div>
            ) : (
              <>
                <div className="gh-panel">
                  <div className="gh-eyebrow" style={{ marginBottom: 14 }}>
                    Overall Match Overview
                  </div>
                  <div className="ats-graphs-row">
                    <ScoreGauge score={analysis.atsScore} />

                    <div className="ats-bars-stack">
                      <div>
                        <div className="ats-bar-item-head">
                          <span>Overall ATS Score</span>
                          <span className="ats-bar-meta">
                            {analysis.atsScore} / 100
                          </span>
                        </div>
                        <div className="ats-bar-track">
                          <div
                            className="ats-bar-fill ink"
                            style={{ width: `${analysis.atsScore || 0}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="ats-bar-item-head">
                          <span>Keyword Coverage</span>
                          <span className="ats-bar-meta">
                            {matchedKeywords.length}/{totalKeywords} ({keywordMatchPct}%)
                          </span>
                        </div>
                        <div className="ats-bar-track">
                          <div
                            className="ats-bar-fill sage"
                            style={{ width: `${keywordMatchPct}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="ats-bar-item-head">
                          <span>Strength-to-Gap Ratio</span>
                          <span className="ats-bar-meta">
                            {strengths.length} strengths · {weaknesses.length} gaps
                          </span>
                        </div>
                        <div className="ats-bar-track">
                          <div
                            className="ats-bar-fill rust"
                            style={{ width: `${strengthPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ats-keywords-grid">
                  <div className="gh-panel">
                    <div className="gh-eyebrow">
                      Matched Keywords ({matchedKeywords.length})
                    </div>
                    <div className="ats-chip-list">
                      {matchedKeywords.length > 0 ? (
                        matchedKeywords.map((kw) => (
                          <span key={kw} className="ats-chip match">
                            {kw}
                          </span>
                        ))
                      ) : (
                        <span style={{ fontSize: 13, color: "#6f6e69" }}>
                          No matched keywords detected.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="gh-panel">
                    <div className="gh-eyebrow">
                      Missing Keywords ({missingKeywords.length})
                    </div>
                    <div className="ats-chip-list">
                      {missingKeywords.length > 0 ? (
                        missingKeywords.map((kw) => (
                          <span key={kw} className="ats-chip miss">
                            {kw}
                          </span>
                        ))
                      ) : (
                        <span style={{ fontSize: 13, color: "#6f6e69" }}>
                          No missing keywords flagged.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {analysis && (
          <section className="ats-insights-grid">
            <div className="gh-panel">
              <div className="gh-eyebrow">Strengths ({strengths.length})</div>
              <h3 style={{ margin: 0, fontSize: 18, color: "#141413" }}>
                What works well
              </h3>
              <ul className="ats-list">
                {strengths.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="gh-panel">
              <div className="gh-eyebrow">Weaknesses ({weaknesses.length})</div>
              <h3 style={{ margin: 0, fontSize: 18, color: "#141413" }}>
                Gaps to address
              </h3>
              <ul className="ats-list">
                {weaknesses.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="gh-panel">
              <div className="gh-eyebrow">
                Suggestions ({suggestions.length})
              </div>
              <h3 style={{ margin: 0, fontSize: 18, color: "#141413" }}>
                Recommended next edits
              </h3>
              <ul className="ats-list">
                {suggestions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Footer />
      </main>
    </div>
  );
}

export default ATSScore;
