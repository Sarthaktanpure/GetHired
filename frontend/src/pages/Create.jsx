import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";
import "./Create.css";

const EMPTY_EDUCATION = {
  college: "",
  degree: "",
  branch: "",
  cgpa: "",
  startYear: "",
  endYear: "",
};

const EMPTY_EXPERIENCE = {
  company: "",
  position: "",
  description: "",
  startDate: "",
  endDate: "",
};

const EMPTY_PROJECT = {
  name: "",
  technologies: "",
  description: "",
  link: "",
};

const EMPTY_CERTIFICATION = {
  name: "",
  organization: "",
  year: "",
};

function Create() {
  const [title, setTitle] = useState("My Resume");
  const [template, setTemplate] = useState("modern");
  const [jobDescription, setJobDescription] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [summary, setSummary] = useState(
    "Frontend-focused software engineer with 4+ years building resilient web products, design systems, and low-latency customer dashboards.",
  );

  const [personalInfo, setPersonalInfo] = useState({
    fullName: "Aarav Mehta",
    email: "aarav.mehta@example.com",
    phone: "+1 (415) 555-0192",
    address: "San Francisco, CA",
    linkedin: "linkedin.com/in/aaravmehta",
    github: "github.com/aaravmehta",
    portfolio: "aarav.dev",
  });

  const [education, setEducation] = useState([
    {
      college: "National Institute of Technology",
      degree: "B.Tech",
      branch: "Computer Science & Engineering",
      cgpa: "8.9 / 10",
      startYear: "2018",
      endYear: "2022",
    },
  ]);

  const [experience, setExperience] = useState([
    {
      company: "Stripe",
      position: "Senior Frontend Engineer",
      description:
        "Architected real-time checkout telemetry dashboard serving 14M+ merchants with 42% faster TTI.",
      startDate: "2023",
      endDate: "Present",
    },
  ]);

  const [projects, setProjects] = useState([
    {
      name: "Pulse UI Design System",
      technologies: "React, TypeScript, CSS Variables",
      description:
        "Accessible component library adopted across 18 internal web applications.",
      link: "github.com/aaravmehta/pulse-ui",
    },
  ]);

  const [skillsText, setSkillsText] = useState(
    "React, TypeScript, Next.js, Node.js, GraphQL, PostgreSQL",
  );

  const [certifications, setCertifications] = useState([
    {
      name: "AWS Certified Developer – Associate",
      organization: "Amazon Web Services",
      year: "2024",
    },
  ]);

  const [achievementsText, setAchievementsText] = useState(
    "Winner, Stripe Internal HackWeek 2024\nPublished web performance guide with 25K+ developer reads",
  );

  function updatePersonal(field, value) {
    setPersonalInfo((prev) => ({ ...prev, [field]: value }));
  }

  function updateArrayItem(setter, index, field, value) {
    setter((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  }

  function addArrayItem(setter, templateItem) {
    setter((prev) => [...prev, { ...templateItem }]);
  }

  function removeArrayItem(setter, index) {
    setter((prev) => prev.filter((_, i) => i !== index));
  }

  const skills = skillsText
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const achievements = achievementsText
    .split("\n")
    .map((a) => a.trim())
    .filter(Boolean);

  const paperVariantClass =
    template === "editorial"
      ? "cr-paper-editorial"
      : template === "minimal"
        ? "cr-paper-minimal"
        : template === "classic"
          ? "cr-paper-classic"
          : "";

  async function handleSubmit(e) {
    e.preventDefault();
    setIsGenerating(true);
    setSubmitError("");
    setDownloadUrl("");
    const formattedProjects = projects.map((proj) => ({
      ...proj,
      technologies:
        typeof proj.technologies === "string"
          ? proj.technologies
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
          : proj.technologies,
    }));

    try {
      const response = await axios.post(
        "http://localhost:3000/api/resume/create",
        {
          title,
          personalInfo,
          summary,
          education,
          experience,
          projects: formattedProjects,
          skills,
          certifications,
          achievements,
          template,
          jobDescription,
        },
      );
      setDownloadUrl(response.data.data.pdfUrl);
    } catch (err) {
      setSubmitError(
        err.response?.data?.message ||
          "Could not create your resume. Please try again.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="gh-page">
      <Navbar />

      <main className="gh-container">
        <section className="gh-page-head">
          <div className="gh-eyebrow">Live Resume Composer</div>
          <h1 className="gh-page-title">
            Build your resume in clean{" "}
            <span className="gh-serif">editorial</span> form.
          </h1>
          <p className="gh-section-desc">
            Complete every section—personal details, education, experience,
            projects, skills, certifications, and achievements—and export as a
            clean PDF.
          </p>
        </section>

        <section className="cr-layout">
          {/* Left Form Column */}
          <div className="cr-form-stack">
            {/* Document Settings */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">
                  Resume Details &amp; Layout
                </h2>
              </div>

              <div className="cr-grid-2">
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="cr-title">
                    Resume Title
                  </label>
                  <input
                    id="cr-title"
                    className="gh-input"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="My Resume"
                  />
                </div>

                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="cr-template">
                    Template Style
                  </label>
                  <select
                    id="cr-template"
                    className="cr-select"
                    value={template}
                    onChange={(e) => setTemplate(e.target.value)}
                  >
                    <option value="modern">Modern</option>
                    <option value="editorial">Editorial</option>
                    <option value="minimal">Minimal</option>
                    <option value="classic">Classic</option>
                  </select>
                </div>
              </div>

              <div className="gh-field" style={{ marginBottom: 0 }}>
                <label className="gh-field-label" htmlFor="cr-jd">
                  Target Job Description (optional)
                </label>
                <textarea
                  id="cr-jd"
                  className="gh-textarea"
                  style={{ minHeight: 74 }}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste target job description for tailoring..."
                />
              </div>
            </div>

            {/* Personal Info */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Personal Information</h2>
              </div>

              <div className="cr-grid-2">
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="pi-name">
                    Full Name
                  </label>
                  <input
                    id="pi-name"
                    className="gh-input"
                    type="text"
                    value={personalInfo.fullName}
                    onChange={(e) => updatePersonal("fullName", e.target.value)}
                  />
                </div>
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="pi-email">
                    Email
                  </label>
                  <input
                    id="pi-email"
                    className="gh-input"
                    type="email"
                    value={personalInfo.email}
                    onChange={(e) => updatePersonal("email", e.target.value)}
                  />
                </div>
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="pi-phone">
                    Phone
                  </label>
                  <input
                    id="pi-phone"
                    className="gh-input"
                    type="text"
                    value={personalInfo.phone}
                    onChange={(e) => updatePersonal("phone", e.target.value)}
                  />
                </div>
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="pi-address">
                    Address / Location
                  </label>
                  <input
                    id="pi-address"
                    className="gh-input"
                    type="text"
                    value={personalInfo.address}
                    onChange={(e) => updatePersonal("address", e.target.value)}
                  />
                </div>
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="pi-linkedin">
                    LinkedIn
                  </label>
                  <input
                    id="pi-linkedin"
                    className="gh-input"
                    type="text"
                    value={personalInfo.linkedin}
                    onChange={(e) => updatePersonal("linkedin", e.target.value)}
                  />
                </div>
                <div className="gh-field">
                  <label className="gh-field-label" htmlFor="pi-github">
                    GitHub
                  </label>
                  <input
                    id="pi-github"
                    className="gh-input"
                    type="text"
                    value={personalInfo.github}
                    onChange={(e) => updatePersonal("github", e.target.value)}
                  />
                </div>
              </div>

              <div className="gh-field" style={{ marginBottom: 0 }}>
                <label className="gh-field-label" htmlFor="pi-portfolio">
                  Portfolio Website
                </label>
                <input
                  id="pi-portfolio"
                  className="gh-input"
                  type="text"
                  value={personalInfo.portfolio}
                  onChange={(e) => updatePersonal("portfolio", e.target.value)}
                />
              </div>
            </div>

            {/* Summary */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Professional Summary</h2>
              </div>
              <div className="gh-field" style={{ marginBottom: 0 }}>
                <textarea
                  className="gh-textarea"
                  style={{ minHeight: 86 }}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Concise summary of your role, experience, and core impact..."
                />
              </div>
            </div>

            {/* Experience */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Experience</h2>
                <button
                  type="button"
                  className="cr-mini-btn"
                  onClick={() => addArrayItem(setExperience, EMPTY_EXPERIENCE)}
                >
                  + Add Experience
                </button>
              </div>

              {experience.map((exp, idx) => (
                <div key={idx} className="cr-subitem">
                  <div className="cr-subitem-head">
                    <span>EXPERIENCE #{idx + 1}</span>
                    {experience.length > 1 && (
                      <button
                        type="button"
                        className="cr-mini-btn danger"
                        onClick={() => removeArrayItem(setExperience, idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="cr-grid-2">
                    <div className="gh-field">
                      <label className="gh-field-label">Company</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={exp.company}
                        onChange={(e) =>
                          updateArrayItem(
                            setExperience,
                            idx,
                            "company",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">Position</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={exp.position}
                        onChange={(e) =>
                          updateArrayItem(
                            setExperience,
                            idx,
                            "position",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">Start Date</label>
                      <input
                        className="gh-input"
                        type="text"
                        placeholder="e.g. Jan 2023"
                        value={exp.startDate}
                        onChange={(e) =>
                          updateArrayItem(
                            setExperience,
                            idx,
                            "startDate",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">End Date</label>
                      <input
                        className="gh-input"
                        type="text"
                        placeholder="e.g. Present"
                        value={exp.endDate}
                        onChange={(e) =>
                          updateArrayItem(
                            setExperience,
                            idx,
                            "endDate",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="gh-field" style={{ marginBottom: 0 }}>
                    <label className="gh-field-label">Description</label>
                    <textarea
                      className="gh-textarea"
                      style={{ minHeight: 74 }}
                      value={exp.description}
                      onChange={(e) =>
                        updateArrayItem(
                          setExperience,
                          idx,
                          "description",
                          e.target.value,
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Education</h2>
                <button
                  type="button"
                  className="cr-mini-btn"
                  onClick={() => addArrayItem(setEducation, EMPTY_EDUCATION)}
                >
                  + Add Education
                </button>
              </div>

              {education.map((edu, idx) => (
                <div key={idx} className="cr-subitem">
                  <div className="cr-subitem-head">
                    <span>EDUCATION #{idx + 1}</span>
                    {education.length > 1 && (
                      <button
                        type="button"
                        className="cr-mini-btn danger"
                        onClick={() => removeArrayItem(setEducation, idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="cr-grid-2">
                    <div className="gh-field">
                      <label className="gh-field-label">College</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={edu.college}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            idx,
                            "college",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">Degree</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={edu.degree}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            idx,
                            "degree",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">Branch</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={edu.branch}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            idx,
                            "branch",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">CGPA</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={edu.cgpa}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            idx,
                            "cgpa",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field" style={{ marginBottom: 0 }}>
                      <label className="gh-field-label">Start Year</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={edu.startYear}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            idx,
                            "startYear",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field" style={{ marginBottom: 0 }}>
                      <label className="gh-field-label">End Year</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={edu.endYear}
                        onChange={(e) =>
                          updateArrayItem(
                            setEducation,
                            idx,
                            "endYear",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Projects</h2>
                <button
                  type="button"
                  className="cr-mini-btn"
                  onClick={() => addArrayItem(setProjects, EMPTY_PROJECT)}
                >
                  + Add Project
                </button>
              </div>

              {projects.map((proj, idx) => (
                <div key={idx} className="cr-subitem">
                  <div className="cr-subitem-head">
                    <span>PROJECT #{idx + 1}</span>
                    {projects.length > 1 && (
                      <button
                        type="button"
                        className="cr-mini-btn danger"
                        onClick={() => removeArrayItem(setProjects, idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="cr-grid-2">
                    <div className="gh-field">
                      <label className="gh-field-label">Project Name</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={proj.name}
                        onChange={(e) =>
                          updateArrayItem(
                            setProjects,
                            idx,
                            "name",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field">
                      <label className="gh-field-label">Link</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={proj.link}
                        onChange={(e) =>
                          updateArrayItem(
                            setProjects,
                            idx,
                            "link",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="gh-field">
                    <label className="gh-field-label">
                      Technologies (comma-separated)
                    </label>
                    <input
                      className="gh-input"
                      type="text"
                      value={proj.technologies}
                      onChange={(e) =>
                        updateArrayItem(
                          setProjects,
                          idx,
                          "technologies",
                          e.target.value,
                        )
                      }
                    />
                  </div>

                  <div className="gh-field" style={{ marginBottom: 0 }}>
                    <label className="gh-field-label">Description</label>
                    <textarea
                      className="gh-textarea"
                      style={{ minHeight: 70 }}
                      value={proj.description}
                      onChange={(e) =>
                        updateArrayItem(
                          setProjects,
                          idx,
                          "description",
                          e.target.value,
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Skills & Achievements */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Skills &amp; Achievements</h2>
              </div>

              <div className="gh-field">
                <label className="gh-field-label" htmlFor="cr-skills">
                  Skills (comma-separated)
                </label>
                <input
                  id="cr-skills"
                  className="gh-input"
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                />
              </div>

              <div className="gh-field" style={{ marginBottom: 0 }}>
                <label className="gh-field-label" htmlFor="cr-achievements">
                  Achievements (one per line)
                </label>
                <textarea
                  id="cr-achievements"
                  className="gh-textarea"
                  style={{ minHeight: 82 }}
                  value={achievementsText}
                  onChange={(e) => setAchievementsText(e.target.value)}
                />
              </div>
            </div>

            {/* Certifications */}
            <div className="cr-section-card">
              <div className="cr-section-head">
                <h2 className="cr-section-title">Certifications</h2>
                <button
                  type="button"
                  className="cr-mini-btn"
                  onClick={() =>
                    addArrayItem(setCertifications, EMPTY_CERTIFICATION)
                  }
                >
                  + Add Certification
                </button>
              </div>

              {certifications.map((cert, idx) => (
                <div key={idx} className="cr-subitem">
                  <div className="cr-subitem-head">
                    <span>CERTIFICATION #{idx + 1}</span>
                    {certifications.length > 1 && (
                      <button
                        type="button"
                        className="cr-mini-btn danger"
                        onClick={() => removeArrayItem(setCertifications, idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="cr-grid-3">
                    <div className="gh-field" style={{ marginBottom: 0 }}>
                      <label className="gh-field-label">Name</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={cert.name}
                        onChange={(e) =>
                          updateArrayItem(
                            setCertifications,
                            idx,
                            "name",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field" style={{ marginBottom: 0 }}>
                      <label className="gh-field-label">Organization</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={cert.organization}
                        onChange={(e) =>
                          updateArrayItem(
                            setCertifications,
                            idx,
                            "organization",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="gh-field" style={{ marginBottom: 0 }}>
                      <label className="gh-field-label">Year</label>
                      <input
                        className="gh-input"
                        type="text"
                        value={cert.year}
                        onChange={(e) =>
                          updateArrayItem(
                            setCertifications,
                            idx,
                            "year",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cr-actions-bar">
              <span style={{ fontSize: 13, color: "#6f6e69" }}>
                Template: <strong>{template}</strong> · {title || "My Resume"}
              </span>
              {downloadUrl ? (
                <a
                  className="gh-btn gh-btn-primary cr-ai-flame-tab"
                  href={downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    window.setTimeout(() => setDownloadUrl(""), 1000)
                  }
                >
                  Download AI Resume
                </a>
              ) : (
                <button
                  type="button"
                  className="gh-btn gh-btn-primary cr-ai-flame-tab"
                  onClick={handleSubmit}
                  disabled={isGenerating}
                >
                  {isGenerating ? "Generating..." : "Generate With AI"}
                </button>
              )}
              {submitError && (
                <span role="alert" style={{ color: "#b42318" }}>
                  {submitError}
                </span>
              )}
              <button
                type="button"
                className="gh-btn gh-btn-primary"
                onClick={() => window.print()}
              >
                Get Manual Resume
              </button>
            </div>
          </div>

          {/* Right Live Preview Column */}
          <div className="gh-specimen-frame cr-preview-sticky">
            <div className="gh-specimen-bar">
              <span className="gh-eyebrow" style={{ margin: 0 }}>
                {title || "My Resume"}
              </span>
              <span className="gh-verified-tag">{template}</span>
            </div>

            <div className={`gh-paper-sheet ${paperVariantClass}`}>
              <div className="gh-sheet-head">
                <div>
                  <div className="gh-sheet-name">
                    {personalInfo.fullName || "Your Name"}
                  </div>
                  <div className="gh-sheet-role">
                    {personalInfo.address || "Location"}
                  </div>
                  <div className="cr-sheet-links">
                    {personalInfo.linkedin && (
                      <span>{personalInfo.linkedin}</span>
                    )}
                    {personalInfo.github && <span>{personalInfo.github}</span>}
                    {personalInfo.portfolio && (
                      <span>{personalInfo.portfolio}</span>
                    )}
                  </div>
                </div>
                <div className="gh-sheet-contact">
                  {personalInfo.email && <div>{personalInfo.email}</div>}
                  {personalInfo.phone && <div>{personalInfo.phone}</div>}
                </div>
              </div>

              {summary && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Summary</div>
                  <p className="cr-sheet-p">{summary}</p>
                </div>
              )}

              {experience.some((e) => e.company || e.position) && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Experience</div>
                  {experience.map((exp, idx) => (
                    <div key={idx} className="cr-sheet-item">
                      <div className="gh-sheet-exp-row">
                        <span>
                          {exp.position || "Position"}
                          {exp.company ? ` · ${exp.company}` : ""}
                        </span>
                        <span className="gh-sheet-exp-meta">
                          {[exp.startDate, exp.endDate]
                            .filter(Boolean)
                            .join(" – ")}
                        </span>
                      </div>
                      {exp.description && (
                        <p className="cr-sheet-p">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {projects.some((p) => p.name) && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Projects</div>
                  {projects.map((proj, idx) => (
                    <div key={idx} className="cr-sheet-item">
                      <div className="gh-sheet-exp-row">
                        <span>{proj.name}</span>
                        {proj.link && (
                          <span className="gh-sheet-exp-meta">{proj.link}</span>
                        )}
                      </div>
                      {proj.technologies && (
                        <div className="cr-sheet-sub">{proj.technologies}</div>
                      )}
                      {proj.description && (
                        <p className="cr-sheet-p">{proj.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {education.some((e) => e.college || e.degree) && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Education</div>
                  {education.map((edu, idx) => (
                    <div key={idx} className="cr-sheet-item">
                      <div className="gh-sheet-exp-row">
                        <span>
                          {[edu.degree, edu.branch].filter(Boolean).join(" — ")}
                        </span>
                        <span className="gh-sheet-exp-meta">
                          {[edu.startYear, edu.endYear]
                            .filter(Boolean)
                            .join(" – ")}
                        </span>
                      </div>
                      <div className="cr-sheet-sub">
                        {edu.college}
                        {edu.cgpa ? ` · CGPA: ${edu.cgpa}` : ""}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {skills.length > 0 && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Skills</div>
                  <div className="gh-sheet-tags">
                    {skills.map((skill) => (
                      <span key={skill} className="gh-sheet-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {certifications.some((c) => c.name) && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Certifications</div>
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="cr-sheet-item">
                      <div className="gh-sheet-exp-row">
                        <span>{cert.name}</span>
                        <span className="gh-sheet-exp-meta">
                          {[cert.organization, cert.year]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {achievements.length > 0 && (
                <div className="gh-sheet-block">
                  <div className="gh-sheet-label">Achievements</div>
                  <ul className="gh-sheet-bullets">
                    {achievements.map((ach, idx) => (
                      <li key={idx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="gh-specimen-foot">
              <span>{template} layout</span>
              <span>Vector PDF · Print Ready</span>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}

export default Create;
