"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import data from "../../docs/audit-data.json";

type Finding = (typeof data.findings)[number];

export default function AuditPage() {
  const [category, setCategory] = useState<string>("All");
  const [impact, setImpact] = useState<string>("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const categories = ["All", ...Array.from(new Set(data.findings.map((f) => f.category)))];
  const impacts = ["All", "High", "Medium", "Low"];

  const filtered = data.findings.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      (impact === "All" || f.impact === impact)
  );

  const grouped = (key: string) => data.findings.filter((f) => f.roadmap === key);

  const scoreColor = (s: number | null) => {
    if (s === null) return "var(--muted)";
    if (s >= 90) return "var(--green-dark)";
    if (s >= 50) return "var(--orange-dark)";
    return "var(--rose-500, #e11d48)";
  };

  const statusColor = (status: string) => {
    if (status === "poor") return "var(--rose-500, #e11d48)";
    return "var(--muted)";
  };

  const impactColor = (impact: string) => {
    switch (impact) {
      case "High": return "var(--rose-500, #e11d48)";
      case "Medium": return "var(--orange-dark)";
      case "Low": return "var(--green-dark)";
      default: return "var(--muted)";
    }
  };

  const hasScores = Object.values(data.pagespeedScores).some((v) => typeof v === "number");

  return (
    <main className="audit-page" role="main" aria-label="Website audit">
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <Link href="/" className="logo" aria-label="James Mogambi - Home">
          JAMES<span>.</span>MOGAMBI
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact" className="nav-contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <button
          className="nav-back"
          onClick={() => window.history.back()}
          aria-label="Go back"
        >
          ← Back
        </button>
      </nav>

      <header className="audit-header">
        <div className="audit-header-inner">
          <div className="audit-kicker">
            <span>Website audit</span>
            <span className="divider">•</span>
            <span>Portfolio case study</span>
          </div>
          <h1>{data.meta.title}</h1>
          <p className="audit-meta">
            {data.meta.auditDate} · {data.meta.auditor} ·{" "}
            <a href={data.meta.siteUrl} target="_blank" rel="noopener noreferrer">
              {data.meta.siteUrl}
            </a>
          </p>
          <p className="audit-intro">{data.meta.intro}</p>
        </div>
      </header>

      <section className="stats">
        <div className="stats-grid">
          {data.stats.map((s) => (
            <div key={s.label} className={`stat-card ${s.status}`}>
              <span className="stat-label">{s.label}</span>
              <span className="stat-value">{s.value}</span>
              <span className="stat-note">{s.note}</span>
              <span
                className="stat-dot"
                style={{ backgroundColor: statusColor(s.status) }}
                aria-hidden="true"
              ></span>
            </div>
          ))}
        </div>
      </section>

      {hasScores && (
        <section className="pagespeed">
          <div className="section-head">
            <h2>PageSpeed scores</h2>
            <p className="section-note">Mobile report, {data.meta.auditDate}</p>
          </div>
          <div className="score-circles">
            {(["performance", "accessibility", "bestPractices", "seo"] as const).map((k) => {
              const v = data.pagespeedScores[k];
              if (typeof v !== "number") return null;
              return (
                <div key={k} className="score-circle" style={{ color: scoreColor(v) }}>
                  <span className="score-value">{v}</span>
                  <span className="score-label">{k}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="scope">
        <div className="section-head">
          <h2>Scope &amp; method</h2>
        </div>
        <div className="scope-grid">
          <div className="scope-card">
            <h3>Pages reviewed</h3>
            <ul className="pages-list">
              {data.scope.pagesReviewed.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="scope-card">
            <h3>Devices</h3>
            <div className="tags">
              {data.scope.devices.map((d) => (
                <span key={d} className="tag">{d}</span>
              ))}
            </div>
          </div>
          <div className="scope-card">
            <h3>Tools used</h3>
            <div className="tools-grid">
              {data.scope.tools.map((t) => (
                <span key={t} className="tool-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="strengths">
        <div className="section-head">
          <h2>What&apos;s working</h2>
        </div>
        <div className="strengths-grid">
          {data.strengths.map((s) => (
            <article key={s.title} className="strength-card">
              <h3>{s.title}</h3>
              <p>{s.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="findings">
        <div className="section-head">
          <h2>Top 10 findings</h2>
          <p className="section-note">Ranked by impact on bookings and visibility</p>
        </div>

        <div className="filters">
          <div className="filter-group">
            <span className="filter-label">Category</span>
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-chip ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <span className="filter-label">Impact</span>
            {impacts.map((i) => (
              <button
                key={i}
                className={`filter-chip ${impact === i ? "active" : ""}`}
                onClick={() => setImpact(i)}
                aria-pressed={impact === i}
              >
                {i}
              </button>
            ))}
          </div>
          <span className="filter-count">{filtered.length} of {data.findings.length} findings</span>
        </div>

        <div className="findings-grid">
          {filtered.map((f: Finding) => (
            <article key={f.rank} className="finding-card">
              <div className="finding-header">
                <span className="rank-badge">{f.rank}</span>
                <div className="finding-title-group">
                  <h3>{f.title}</h3>
                  <span
                    className={`impact-badge ${f.impact.toLowerCase()}`}
                    style={{ color: impactColor(f.impact) }}
                  >
                    {f.impact}
                  </span>
                  <span className="category-tag">{f.category}</span>
                </div>
              </div>
              <div className="finding-body">
                <div className="finding-block">
                  <span className="block-label">What&apos;s wrong</span>
                  <p>{f.whatsWrong}</p>
                </div>
                <div className="finding-block">
                  <span className="block-label">Why it matters</span>
                  <p>{f.whyItMatters}</p>
                </div>
                <div className="finding-block">
                  <span className="block-label">Recommended fix</span>
                  <p>{f.fix}</p>
                </div>
              </div>
              <button
                className="evidence-button"
                onClick={() => setLightbox(f.evidenceImage)}
                aria-label={`Open evidence image: ${f.evidenceCaption}`}
              >
                <Image
                  src={`/${f.evidenceImage}`}
                  alt={f.evidenceCaption}
                  width={600}
                  height={400}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 600px"
                  quality={100}
                  className="evidence-image"
                  style={{ objectFit: "contain", borderRadius: "8px", background: "var(--border-dark)" }}
                />
                <span className="evidence-caption">{f.evidenceCaption}</span>
                <span className="evidence-overlay" aria-hidden="true">View evidence</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="pagespeed-links">
        <div className="section-head">
          <h2>PageSpeed Insights reports</h2>
        </div>
        <div className="links-grid">
          <a
            href={data.pageSpeedLinks.mobile}
            target="_blank"
            rel="noopener noreferrer"
            className="report-link"
          >
            <span className="report-label">Mobile report</span>
            <span className="report-arrow">→</span>
          </a>
          <a
            href={data.pageSpeedLinks.desktop}
            target="_blank"
            rel="noopener noreferrer"
            className="report-link"
          >
            <span className="report-label">Desktop report</span>
            <span className="report-arrow">→</span>
          </a>
        </div>
      </section>

      <section className="roadmap">
        <div className="section-head">
          <h2>Priority roadmap</h2>
        </div>
        <div className="roadmap-cols">
          {(["week", "month", "later"] as const).map((k) => {
            const items = grouped(k);
            const color =
              k === "week" ? "var(--rose-500, #e11d48)" : k === "month" ? "var(--orange-dark)" : "var(--green-dark)";
            return (
              <div key={k} className="roadmap-col">
                <div className="roadmap-col-head" style={{ borderColor: color }}>
                  <span className="roadmap-dot" style={{ backgroundColor: color }} aria-hidden="true"></span>
                  <h3>{data.roadmap[k].label}</h3>
                  <span className="roadmap-count">{items.length}</span>
                </div>
                <p className="roadmap-desc">{data.roadmap[k].description}</p>
                <ul className="roadmap-list">
                  {items.map((f) => (
                    <li key={f.rank}>{f.title}</li>
                  ))}
                  {items.length === 0 && (
                    <li className="roadmap-empty">None</li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="closing">
        <div className="closing-inner">
          <div>
            <h2>{data.closing.heading}</h2>
            <p>{data.closing.text}</p>
          </div>
          <a href={data.closing.buttonUrl} className="cta-button">
            {data.closing.buttonLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <footer className="audit-footer">
        <div className="audit-footer-inner">
          <p className="disclaimer">{data.meta.disclaimer}</p>
          <p className="last-reviewed">Last reviewed: {data.meta.lastReviewed}</p>
        </div>
      </footer>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Evidence image"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightbox(null);
          }}
        >
          <button
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            ✕
          </button>
          <Image
            src={`/${lightbox}`}
            alt="Evidence screenshot"
            width={1200}
            height={800}
            sizes="(max-width: 768px) 90vw, 90vw"
            quality={100}
            className="lightbox-image"
            style={{ maxWidth: "90%", maxHeight: "80vh", objectFit: "contain", borderRadius: "8px", boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5)" }}
          />
        </div>
      )}
    </main>
  );
}
