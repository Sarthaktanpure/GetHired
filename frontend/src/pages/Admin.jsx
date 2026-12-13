import { useRef, useState } from "react";
import axios from "axios";
import "./Admin.css";

const INITIAL_FORM = {
  title: "",
  role: "",
  category: "",
  key: "",
  tab: "",
  name: "",
  contact: "",
  badge: "",
  company: "",
  bullets: "",
  skills: "",
  templateName: "",
};

function Admin() {
  const [file, setFile] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  function handleFieldChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleChange(e) {
    setFile(e.target.files[0]); // not value we want the file
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!file || !form.title || !form.role || !form.category) {
      alert("Enter title, role, category, and PDF file first");
      return;
    }

    // wrap the fields and file into formdata
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("role", form.role);
    formData.append("category", form.category);
    formData.append("key", form.key);
    formData.append("tab", form.tab);
    formData.append("name", form.name);
    formData.append("contact", form.contact);
    formData.append("badge", form.badge);
    formData.append("company", form.company);
    formData.append("templateName", form.templateName);

    const bulletsList = form.bullets
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    bulletsList.forEach((bullet) => formData.append("bullets", bullet));

    const skillsList = form.skills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    skillsList.forEach((skill) => formData.append("skills", skill));

    formData.append("file", file);

    setSubmitting(true);
    await axios
      .post("http://localhost:3000/api/templates/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        console.log(res.data);
        setStatus({
          type: "success",
          message: res.data?.message || "Template uploaded successfully.",
        });
        setForm(INITIAL_FORM);
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      })
      .catch((err) => {
        console.log(err.message);
        setStatus({
          type: "error",
          message: err.response?.data?.message || err.message,
        });
      })
      .finally(() => {
        setSubmitting(false);
      });
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-topbar">
          <a href="/" className="admin-back">
            ← Back to Home
          </a>
          <span className="admin-eyebrow">GetHired · Admin Console</span>
        </div>

        <div className="admin-card">
          <h1 className="admin-title">Upload Resume Template</h1>
          <p className="admin-subtitle">
            Add template metadata and upload the corresponding PDF file.
          </p>

          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="admin-grid">
              <div className="admin-field">
                <label className="admin-label" htmlFor="title">
                  Title<span className="admin-req">*</span>
                </label>
                <input
                  id="title"
                  className="admin-input"
                  type="text"
                  name="title"
                  placeholder="e.g. Swiss Precision"
                  value={form.title}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="role">
                  Role<span className="admin-req">*</span>
                </label>
                <input
                  id="role"
                  className="admin-input"
                  type="text"
                  name="role"
                  placeholder="e.g. Senior Frontend Engineer"
                  value={form.role}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="category">
                  Category<span className="admin-req">*</span>
                </label>
                <select
                  id="category"
                  className="admin-select"
                  name="category"
                  value={form.category}
                  onChange={handleFieldChange}
                >
                  <option value="">Select category</option>
                  <option value="Engineering">Engineering</option>
                  <option value="BBA">BBA</option>
                  <option value="Minimalist">Minimalist</option>
                </select>
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="templateName">
                  Template Name
                </label>
                <input
                  id="templateName"
                  className="admin-input"
                  type="text"
                  name="templateName"
                  placeholder="e.g. Swiss Grid 01"
                  value={form.templateName}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="key">
                  Key
                </label>
                <input
                  id="key"
                  className="admin-input"
                  type="text"
                  name="key"
                  placeholder="e.g. engineer"
                  value={form.key}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="tab">
                  Tab
                </label>
                <input
                  id="tab"
                  className="admin-input"
                  type="text"
                  name="tab"
                  placeholder="e.g. Engineering"
                  value={form.tab}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="name">
                  Candidate Name
                </label>
                <input
                  id="name"
                  className="admin-input"
                  type="text"
                  name="name"
                  placeholder="e.g. Aarav Mehta"
                  value={form.name}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="contact">
                  Contact
                </label>
                <input
                  id="contact"
                  className="admin-input"
                  type="text"
                  name="contact"
                  placeholder="e.g. san francisco · aarav.dev"
                  value={form.contact}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="badge">
                  Badge
                </label>
                <input
                  id="badge"
                  className="admin-input"
                  type="text"
                  name="badge"
                  placeholder="e.g. ATS Verified"
                  value={form.badge}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="company">
                  Company
                </label>
                <input
                  id="company"
                  className="admin-input"
                  type="text"
                  name="company"
                  placeholder="e.g. Stripe · 2023 – Present"
                  value={form.company}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="admin-field full">
                <label className="admin-label" htmlFor="skills">
                  Skills
                </label>
                <input
                  id="skills"
                  className="admin-input"
                  type="text"
                  name="skills"
                  placeholder="React, TypeScript, Next.js, GraphQL"
                  value={form.skills}
                  onChange={handleFieldChange}
                />
                <span className="admin-hint">Separate skills with commas.</span>
              </div>

              <div className="admin-field full">
                <label className="admin-label" htmlFor="bullets">
                  Bullets
                </label>
                <textarea
                  id="bullets"
                  className="admin-textarea"
                  name="bullets"
                  placeholder="Enter one bullet point per line"
                  value={form.bullets}
                  onChange={handleFieldChange}
                />
                <span className="admin-hint">
                  Enter one bullet point per line.
                </span>
              </div>

              <div className="admin-field full">
                <label className="admin-label" htmlFor="file">
                  Resume PDF File<span className="admin-req">*</span>
                </label>
                <input
                  id="file"
                  ref={fileInputRef}
                  className="admin-input"
                  type="file"
                  name="file"
                  accept=".pdf,application/pdf"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="admin-actions">
              <div>
                {status.message && (
                  <span className={`admin-status ${status.type}`}>
                    {status.message}
                  </span>
                )}
              </div>
              <button
                type="submit"
                className="admin-submit"
                disabled={submitting}
              >
                {submitting ? "Uploading..." : "Upload Template"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Admin;
