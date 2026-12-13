import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (!name || !email || !password) {
      setStatus({
        type: "err",
        message: "Name, email, and password are required.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password,
      });
      setStatus({
        type: "ok",
        message: res.data?.message || "Account created successfully.",
      });
      setTimeout(() => navigate("/templates"), 500);
    } catch (err) {
      setStatus({
        type: "err",
        message: err.response?.data?.message || err.message,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="gh-page">
      <Navbar />

      <div className="gh-auth-wrap">
        <div className="gh-auth-card">
          <div className="gh-eyebrow" style={{ marginBottom: 8 }}>
            Get Started
          </div>
          <h1 style={{ margin: "0 0 8px", fontSize: 26, letterSpacing: "-0.03em" }}>
            Create your GetHired account
          </h1>
          <p style={{ margin: "0 0 24px", fontSize: 14, color: "#5e5d59" }}>
            Start building ATS-ready resumes with curated templates.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="gh-field">
              <label className="gh-field-label" htmlFor="signup-name">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                className="gh-input"
                placeholder="Aarav Mehta"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="gh-field">
              <label className="gh-field-label" htmlFor="signup-email">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                className="gh-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="gh-field">
              <label className="gh-field-label" htmlFor="signup-password">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                className="gh-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="gh-btn gh-btn-primary"
              style={{ width: "100%", marginTop: 6 }}
              disabled={submitting}
            >
              {submitting ? "Creating account..." : "Create Account"}
            </button>

            {status.message && (
              <div className={`gh-status-msg ${status.type}`}>
                {status.message}
              </div>
            )}
          </form>

          <p style={{ margin: "20px 0 0", fontSize: 13.5, color: "#5e5d59" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#141413", fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <div className="gh-container">
        <Footer />
      </div>
    </div>
  );
}

export default Signup;
