import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import {
  TemplateCard,
  TemplatePreviewModal,
} from "../components/TemplateCard.jsx";
import { CURATED_TEMPLATES } from "../data/templates.js";
import "./Home.css";

const DEFAULT_CATEGORIES = [
  "All",
  "Engineering",
  "Product & Design",
  "Data & AI",
  "Leadership",
  "BBA",
  "Minimalist",
];

function Templates() {
  const [templates, setTemplates] = useState(CURATED_TEMPLATES);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    let mounted = true;
    axios
      .get("http://localhost:3000/api/templates/listings")
      .then((res) => {
        const dbTemplates = res?.data?.data;
        if (mounted && Array.isArray(dbTemplates) && dbTemplates.length > 0) {
          const layouts = ["layout-accent", "layout-serif", "layout-sidebar"];
          const formatted = dbTemplates.map((item, idx) => ({
            _id: item._id,
            title: item.title,
            role: item.role,
            category: item.category || item.role,
            layout: layouts[idx % layouts.length],
            name: item.name,
            sampleName: item.name || item.title,
            badge: item.badge || "ATS Ready",
            templateName: item.templateName,
            company: item.company,
            contact: item.contact,
            bullets: item.bullets,
            skills: item.skills,
            description: `Role-calibrated ${item.role} resume template ready for instant PDF viewing and download.`,
            url: item.url,
          }));
          setTemplates(formatted);
        }
      })
      .catch(() => {
        // Keep curated listings when backend is offline or empty
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const availableCategories = useMemo(() => {
    const present = Array.from(
      new Set(templates.map((t) => t.category || t.role).filter(Boolean)),
    );
    const ordered = DEFAULT_CATEGORIES.filter(
      (c) => c === "All" || present.includes(c),
    );
    const extras = present.filter((r) => !DEFAULT_CATEGORIES.includes(r));
    return [...ordered, ...extras];
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((item) => {
      const cat = (item.category || item.role || "").toLowerCase();
      const matchesCat =
        activeCategory === "All" || cat === activeCategory.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        (item.title || "").toLowerCase().includes(q) ||
        (item.role || "").toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [templates, activeCategory, searchQuery]);

  return (
    <div className="gh-page">
      <Navbar />

      <main className="gh-container">
        <section className="gh-page-head">
          <div className="gh-eyebrow">Template Directory</div>
          <h1 className="gh-page-title">
            All resume <span className="gh-serif">listings</span> by role.
          </h1>
          <p className="gh-section-desc">
            Filter the complete catalog of parser-safe resume templates, inspect
            their layout hierarchy, and open print-ready PDFs.
          </p>
        </section>

        <section className="gh-section" style={{ borderBottom: "none" }}>
          <div className="gh-toolbar">
            <div
              className="gh-filters"
              role="group"
              aria-label="Filter templates by category"
            >
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`gh-filter-btn ${
                    activeCategory === cat ? "is-active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="gh-search-input"
              placeholder="Search title or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search templates"
            />
          </div>

          {loading ? (
            <p className="gh-section-desc">Loading template listings...</p>
          ) : filteredTemplates.length === 0 ? (
            <p className="gh-section-desc">
              No templates matched your current filter.
            </p>
          ) : (
            <div className="gh-templates-grid">
              {filteredTemplates.map((item) => (
                <TemplateCard
                  key={item._id}
                  item={item}
                  onPreview={setSelectedTemplate}
                />
              ))}
            </div>
          )}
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

export default Templates;
