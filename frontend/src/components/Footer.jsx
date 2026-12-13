import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="gh-footer">
      <div>
        <strong className="gh-footer-brand">GetHired</strong> · Editorial resume
        templates for modern teams.
      </div>
      <div className="gh-footer-links">
        <Link to="/templates">Templates</Link>
        <Link to="/about">Standards</Link>
        <Link to="/ats-score">ATS Score</Link>
        <Link to="/create">Create</Link>
      </div>
    </footer>
  );
}

export default Footer;
