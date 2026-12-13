import { useEffect, useState } from "react";

function sanitizeFilename(title) {
  const cleaned = (title || "resume-template")
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]+/g, "")
    .replace(/\s+/g, "-");
  return `${cleaned || "resume-template"}.pdf`;
}

async function fetchPdfBlobUrl(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load PDF (${response.status})`);
  }
  const buffer = await response.arrayBuffer();
  const pdfBlob = new Blob([buffer], { type: "application/pdf" });
  return URL.createObjectURL(pdfBlob);
}

export function MiniResumePreview({ item, minHeight = 204 }) {
  const isSidebar = item.layout === "layout-sidebar";
  return (
    <div
      className={`gh-mini-paper ${item.layout || "layout-accent"}`}
      style={{ minHeight }}
    >
      <div className="gh-mini-doc-top">
        <span className="gh-mini-doc-title">
          {item.name || item.sampleName || item.title}
        </span>
        <span className="gh-mini-doc-meta">{item.role}</span>
      </div>

      <div className="gh-mini-body">
        {isSidebar && (
          <div className="gh-mini-rail">
            <div className="gh-mini-sec-title">Focus</div>
            <div className="gh-mini-bar strong" />
            <div className="gh-mini-bar w80" />
            <div className="gh-mini-bar w65" />
            <div className="gh-mini-sec-title" style={{ marginTop: 10 }}>
              Stack
            </div>
            <div className="gh-mini-bar w95" />
            <div className="gh-mini-bar w80" />
          </div>
        )}

        <div>
          <div className="gh-mini-sec-title">Experience</div>
          <div className="gh-mini-bar strong" />
          <div className="gh-mini-bar w95" />
          <div className="gh-mini-bar w80" />
          <div className="gh-mini-bar w95" />

          <div className="gh-mini-sec-title" style={{ marginTop: 10 }}>
            Impact &amp; Education
          </div>
          <div className="gh-mini-bar strong" />
          <div className="gh-mini-bar w80" />
          <div className="gh-mini-bar w65" />
        </div>
      </div>
    </div>
  );
}

function FullResumeSpecimen({ template }) {
  const bullets = Array.isArray(template.bullets) ? template.bullets : [];
  const skills = Array.isArray(template.skills) ? template.skills : [];

  return (
    <div className="gh-paper-sheet">
      <div className="gh-sheet-head">
        <div>
          <div className="gh-sheet-name">
            {template.name || template.sampleName || template.title}
          </div>
          <div className="gh-sheet-role">{template.role}</div>
        </div>
        <div className="gh-sheet-contact">
          <div>{template.contact || "contact@gethired.dev"}</div>
          <div>{template.templateName || template.title}</div>
        </div>
      </div>

      <div className="gh-sheet-block">
        <div className="gh-sheet-label">Experience</div>
        <div className="gh-sheet-exp-row">
          <span>{template.role}</span>
          <span className="gh-sheet-exp-meta">
            {template.company || "2023 – Present"}
          </span>
        </div>
        {bullets.length > 0 ? (
          <ul className="gh-sheet-bullets">
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: "6px 0 0", fontSize: 12, color: "#5e5d59" }}>
            {template.description}
          </p>
        )}
      </div>

      {skills.length > 0 && (
        <div className="gh-sheet-block">
          <div className="gh-sheet-label">Core Disciplines</div>
          <div className="gh-sheet-tags">
            {skills.map((skill) => (
              <span key={skill} className="gh-sheet-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function TemplateCard({ item, onPreview }) {
  return (
    <article className="gh-template-card">
      <div className="gh-mini-mat">
        <MiniResumePreview item={item} />
      </div>

      <div className="gh-card-content">
        <div className="gh-card-header">
          <div>
            <h3 className="gh-card-title">{item.title}</h3>
            <span className="gh-card-role">{item.role}</span>
          </div>
          <span className="gh-card-badge">{item.badge || "ATS Ready"}</span>
        </div>

        <p className="gh-card-desc">{item.description}</p>

        <div className="gh-card-foot">
          <span className="gh-card-format">
            {item.url ? "PDF Ready" : "Vector PDF"}
          </span>
          <button
            type="button"
            className="gh-card-btn"
            onClick={() => onPreview(item)}
          >
            Preview
          </button>
        </div>
      </div>
    </article>
  );
}

export function TemplatePreviewModal({ template, onClose }) {
  const [pdfState, setPdfState] = useState({
    sourceUrl: "",
    blobUrl: "",
    error: "",
  });
  const [downloading, setDownloading] = useState(false);

  const targetUrl = template?.url || "";

  useEffect(() => {
    let active = true;
    let objectUrl = "";

    if (!targetUrl) {
      return undefined;
    }

    fetchPdfBlobUrl(targetUrl)
      .then((blobUrl) => {
        if (!active) {
          URL.revokeObjectURL(blobUrl);
          return;
        }
        objectUrl = blobUrl;
        setPdfState({ sourceUrl: targetUrl, blobUrl, error: "" });
      })
      .catch(() => {
        if (active) {
          setPdfState({
            sourceUrl: targetUrl,
            blobUrl: "",
            error: "Inline PDF preview unavailable; showing resume summary.",
          });
        }
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [targetUrl]);

  if (!template) return null;

  const isMatchedUrl = targetUrl && pdfState.sourceUrl === targetUrl;
  const loadingPdf = Boolean(targetUrl) && !isMatchedUrl;
  const pdfBlobUrl = isMatchedUrl ? pdfState.blobUrl : "";
  const pdfError = isMatchedUrl ? pdfState.error : "";

  async function handleDownloadPdf() {
    if (!template.url) {
      window.print();
      return;
    }

    setDownloading(true);
    let tempUrl = "";
    try {
      const resolvedUrl = pdfBlobUrl || (await fetchPdfBlobUrl(template.url));
      if (!pdfBlobUrl) tempUrl = resolvedUrl;

      const link = document.createElement("a");
      link.href = resolvedUrl;
      link.download = sanitizeFilename(template.title);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.open(template.url, "_blank", "noreferrer");
    } finally {
      if (tempUrl) URL.revokeObjectURL(tempUrl);
      setDownloading(false);
    }
  }

  return (
    <div
      className="gh-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={template.title}
    >
      <div className="gh-modal" onClick={(e) => e.stopPropagation()}>
        <div className="gh-modal-head">
          <div>
            <div className="gh-eyebrow" style={{ marginBottom: 4 }}>
              {template.role} · {template.badge || "ATS Ready"}
            </div>
            <h3 style={{ margin: 0, fontSize: 22, color: "#141413" }}>
              {template.title}
            </h3>
          </div>
          <button
            type="button"
            className="gh-close-btn"
            onClick={onClose}
            aria-label="Close preview"
          >
            ×
          </button>
        </div>

        <p
          style={{
            margin: "0 0 18px",
            fontSize: 14.5,
            color: "#5e5d59",
            lineHeight: 1.6,
          }}
        >
          {template.description}
        </p>

        <div className="gh-mini-mat" style={{ marginBottom: 20 }}>
          {loadingPdf ? (
            <div className="gh-pdf-loading">Loading PDF resume preview...</div>
          ) : pdfBlobUrl ? (
            <iframe
              className="gh-pdf-frame"
              src={pdfBlobUrl}
              title={`${template.title} PDF Preview`}
            />
          ) : (
            <>
              <FullResumeSpecimen template={template} />
              {pdfError && (
                <div
                  style={{
                    marginTop: 10,
                    fontSize: 12,
                    color: "#7c7a74",
                  }}
                >
                  {pdfError}
                </div>
              )}
            </>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button
            type="button"
            className="gh-btn gh-btn-outline"
            onClick={onClose}
          >
            Close
          </button>
          <button
            type="button"
            className="gh-btn gh-btn-primary"
            onClick={handleDownloadPdf}
            disabled={downloading}
          >
            {downloading
              ? "Downloading PDF..."
              : template.url
                ? "Download PDF"
                : "Save / Print PDF"}
          </button>
        </div>
      </div>
    </div>
  );
}
