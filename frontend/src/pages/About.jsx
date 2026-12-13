import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";

function About() {
  return (
    <div className="gh-page">
      <Navbar />

      <main className="gh-container">
        <section className="gh-page-head">
          <div className="gh-eyebrow">Design Standards &amp; Workflow</div>
          <h1 className="gh-page-title">
            Why <span className="gh-serif">quiet</span> typography outperforms
            visual noise.
          </h1>
          <p className="gh-section-desc">
            Every GetHired template is engineered around how applicant tracking
            systems parse text and how hiring managers scan a page in six
            seconds.
          </p>
        </section>

        {/* Craft Standards */}
        <section id="craft" className="gh-section">
          <div className="gh-section-head">
            <div>
              <div className="gh-eyebrow">Design Standards</div>
              <h2 className="gh-section-title">
                Three principles behind every layout.
              </h2>
            </div>
          </div>

          <div className="gh-pillars">
            <div className="gh-pillar">
              <div className="gh-pillar-num">01 / PARSING</div>
              <h3 className="gh-pillar-title">Zero-Loss ATS Flow</h3>
              <p className="gh-pillar-desc">
                No decorative text boxes, nested tables, or unreadable layers.
                Every template follows linear reading order so Greenhouse, Lever,
                and Workday extract every line accurately.
              </p>
            </div>
            <div className="gh-pillar">
              <div className="gh-pillar-num">02 / HIERARCHY</div>
              <h3 className="gh-pillar-title">Optical Margin Rhythm</h3>
              <p className="gh-pillar-desc">
                Generous line spacing, crisp section rules, and measured column
                widths let hiring managers scan roles, scope, and metrics in
                seconds without fatigue.
              </p>
            </div>
            <div className="gh-pillar">
              <div className="gh-pillar-num">03 / PRECISION</div>
              <h3 className="gh-pillar-title">Role-Calibrated Structure</h3>
              <p className="gh-pillar-desc">
                Engineering, design, data, and leadership resumes emphasize
                different signals. Each layout puts the right evidence forward.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section
          id="process"
          className="gh-section"
          style={{ borderBottom: "none" }}
        >
          <div className="gh-section-head">
            <div>
              <div className="gh-eyebrow">Simple Workflow</div>
              <h2 className="gh-section-title">
                Three steps to an interview-ready PDF.
              </h2>
            </div>
          </div>

          <div className="gh-process-list">
            <div className="gh-process-item">
              <div className="gh-process-step">STEP 01</div>
              <h3 className="gh-process-title">Choose your discipline</h3>
              <p className="gh-process-desc">
                Filter the collection by target role and inspect how each layout
                balances experience, impact, and core skills.
              </p>
            </div>
            <div className="gh-process-item">
              <div className="gh-process-step">STEP 02</div>
              <h3 className="gh-process-title">Preview the full structure</h3>
              <p className="gh-process-desc">
                Open any template specimen to verify page density, typographic
                hierarchy, and recruiter scannability before using it.
              </p>
            </div>
            <div className="gh-process-item">
              <div className="gh-process-step">STEP 03</div>
              <h3 className="gh-process-title">Apply with confidence</h3>
              <p className="gh-process-desc">
                Export crisp, portable PDFs that look identical across macOS,
                Windows, and every applicant tracking portal.
              </p>
            </div>
          </div>
        </section>

        <section className="gh-callout-wrap">
          <div className="gh-callout">
            <div>
              <h2 className="gh-callout-title">
                Ready to inspect our full{" "}
                <span className="gh-serif">collection</span>?
              </h2>
              <p className="gh-callout-sub">
                Browse role-specific templates or build your own structured
                resume directly in the editor.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/templates" className="gh-btn gh-btn-light gh-btn-lg">
                View Templates
              </Link>
              <Link
                to="/create"
                className="gh-btn gh-btn-outline gh-btn-lg"
                style={{
                  background: "transparent",
                  color: "#faf9f6",
                  borderColor: "rgba(250, 249, 246, 0.35)",
                }}
              >
                Create Resume
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}

export default About;
