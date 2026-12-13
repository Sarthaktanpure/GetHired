import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="gh-nav-wrap">
      <nav className="gh-nav">
        <Link to="/" className="gh-brand">
          <span className="gh-brand-mark" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 4h8l4 4v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M9 12h6M9 16h4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>GetHired</span>
        </Link>

        <div className="gh-nav-links">
          <Link to="/ats-score">ATS Score</Link>
          <Link to="/create">Create Resume</Link>
          <Link to="/templates">Templates</Link>

          <Link to="/admin">Admin</Link>
        </div>

        <div className="gh-nav-actions">
          <Link to="/about" className="gh-nav-btn gh-nav-btn-ghost">
            How it works
          </Link>
          <Link to="/signup" className="gh-nav-btn gh-nav-btn-primary">
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
