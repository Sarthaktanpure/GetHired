import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (!email || !password) {
      setStatus({ type: "err", message: "Email and password are required." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", {
        email,
        password,
      });
      setStatus({
        type: "ok",
        message: res.data?.message || "Logged in successfully.",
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
            Welcome Back
          </div>
          <h1 style={{ margin: "0 0 8px", fontSize: 26, letterSpacing: "-0.03em" }}>
            Sign in to GetHired
          </h1>
          <p style={{ margin: "0 0 24px", fontSize: 14, color: "#5e5d59" }}>
            Access your saved templates and resume drafts.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="gh-field">
              <label className="gh-field-label" htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                className="gh-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="gh-field">
              <label className="gh-field-label" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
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
              {submitting ? "Signing in..." : "Sign in"}
            </button>

            {status.message && (
              <div className={`gh-status-msg ${status.type}`}>
                {status.message}
              </div>
            )}
          </form>

          <p style={{ margin: "20px 0 0", fontSize: 13.5, color: "#5e5d59" }}>
            New to GetHired?{" "}
            <Link to="/signup" style={{ color: "#141413", fontWeight: 600 }}>
              Create an account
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

export default Login;
