import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import {
  TemplateCard,
  TemplatePreviewModal,
} from "../components/TemplateCard.jsx";
import { CURATED_TEMPLATES, HERO_PROFILES } from "../data/templates.js";
import "./Home.css";

function Home() {
  const [activeProfileKey, setActiveProfileKey] = useState("engineer");
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const activeProfile = useMemo(
    () =>
      HERO_PROFILES.find((p) => p.key === activeProfileKey) || HERO_PROFILES[0],
    [activeProfileKey],
  );

  const featuredResumes = useMemo(() => CURATED_TEMPLATES.slice(0, 6), []);

  return (
    <div className="gh-page">
      <Navbar />

      <main id="top" className="gh-container">
        {/* Hero */}
        <section className="gh-hero">
          <div>
            <div className="gh-kicker">
              <span className="gh-kicker-line" />
              <span>Curated Resume Architecture</span>
            </div>

            <h1 className="gh-hero-title">
              Resumes crafted to earn the{" "}
              <span className="gh-serif">second</span> look.
            </h1>

            <p className="gh-hero-sub">
              Thoughtfully typeset, parser-safe resume templates built from real
              hiring benchmarks—so your experience reads clearly to both ATS
              software and hiring leads.
            </p>

            <div className="gh-hero-ctas">
              <Link to="/templates" className="gh-btn gh-btn-primary gh-btn-lg">
                <span>Explore Library</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link to="/about" className="gh-btn gh-btn-outline gh-btn-lg">
                Why Typography Matters
              </Link>
            </div>

            <div className="gh-hero-specs">
              <div>
                <div className="gh-spec-val">6 sec</div>
                <div className="gh-spec-label">Designed for initial scan</div>
              </div>
              <div>
                <div className="gh-spec-val">100%</div>
                <div className="gh-spec-label">Single-layer text PDFs</div>
              </div>
              <div>
                <div className="gh-spec-val">A4 / US</div>
                <div className="gh-spec-label">Print &amp; screen calibrated</div>
              </div>
            </div>
          </div>

          {/* Framed Live Specimen */}
          <div className="gh-specimen-frame">
            <div className="gh-specimen-bar">
              <div
                className="gh-role-tabs"
                role="tablist"
                aria-label="Sample role preview"
              >
                {HERO_PROFILES.map((profile) => (
                  <button
                    key={profile.key}
                    type="button"
                    role="tab"
                    aria-selected={activeProfileKey === profile.key}
                    className={`gh-role-tab ${
                      activeProfileKey === profile.key ? "is-active" : ""
                    }`}
                    onClick={() => setActiveProfileKey(profile.key)}
                  >
                    {profile.tab}
                  </button>
                ))}
              </div>
              <span className="gh-verified-tag">{activeProfile.badge}</span>
            </div>

            <div className="gh-paper-sheet">
              <div className="gh-sheet-head">
                <div>
                  <div className="gh-sheet-name">{activeProfile.name}</div>
                  <div className="gh-sheet-role">{activeProfile.role}</div>
                </div>
                <div className="gh-sheet-contact">
                  <div>{activeProfile.contact}</div>
                  <div>linkedin.com/in/candidate</div>
                </div>
              </div>

              <div className="gh-sheet-block">
                <div className="gh-sheet-label">Experience</div>
                <div className="gh-sheet-exp-row">
                  <span>{activeProfile.role}</span>
                  <span className="gh-sheet-exp-meta">
                    {activeProfile.company}
                  </span>
                </div>
                <ul className="gh-sheet-bullets">
                  {activeProfile.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="gh-sheet-block">
                <div className="gh-sheet-label">Core Disciplines</div>
                <div className="gh-sheet-tags">
                  {activeProfile.skills.map((skill) => (
                    <span key={skill} className="gh-sheet-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="gh-specimen-foot">
              <span>{activeProfile.templateName}</span>
              <span>Vector PDF · Ready to apply</span>
            </div>
          </div>
        </section>

        {/* 6 Best Resumes Showcase */}
        <section id="templates" className="gh-section" style={{ borderBottom: "none" }}>
          <div className="gh-section-head">
            <div>
              <div className="gh-eyebrow">Signature Selection</div>
              <h2 className="gh-section-title">
                Six flagship layouts built to stand out.
              </h2>
              <p className="gh-section-desc">
                Our top-performing resume structures crafted for immediate
                recruiter readability and clean ATS parsing.
              </p>
            </div>

            <Link to="/templates" className="gh-btn gh-btn-outline">
              View All Listings →
            </Link>
          </div>

          <div className="gh-templates-grid">
            {featuredResumes.map((item) => (
              <TemplateCard
                key={item._id}
                item={item}
                onPreview={setSelectedTemplate}
              />
            ))}
          </div>
        </section>

        {/* Solid Ink Callout */}
        <section className="gh-callout-wrap">
          <div className="gh-callout">
            <div>
              <h2 className="gh-callout-title">
                Ready to present your work at its{" "}
                <span className="gh-serif">sharpest</span>?
              </h2>
              <p className="gh-callout-sub">
                Explore the full template library and pick a layout tailored for
                the role you&apos;re aiming for next.
              </p>
            </div>
            <Link to="/templates" className="gh-btn gh-btn-light gh-btn-lg">
              Browse Collection
            </Link>
          </div>
        </section>

        <Footer />
      </main>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </div>
  );
}

export default Home;
