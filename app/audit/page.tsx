"use client";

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

  const grouped = (key: string) =>
    data.findings.filter((f) => f.roadmap === key);

  const scoreColor = (s: number | null) => {
    if (s === null) return "var(--muted)";
    if (s >= 90) return "#22c55e";
    if (s >= 50) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <a href="/" className="logo" aria-label="James Mogambi - Home">
          JAMES<span>.</span>MOGAMBI
        </a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/#projects">Projects</a>
          <a href="/#contact" className="nav-contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
      <main className="audit">
      <header className="audit-header">
        <h1>{data.meta.title}</h1>
        <p className="audit-meta">
          {data.meta.auditDate} · {data.meta.auditor} ·{" "}
          <a href={data.meta.siteUrl} target="_blank" rel="noopener noreferrer">
            {data.meta.siteUrl}
          </a>
        </p>
        <p>{data.meta.intro}</p>
      </header>

      <section className="stats">
        {data.stats.map((s) => (
          <div key={s.label} className={`stat-card ${s.status}`}>
            <span className="stat-label">{s.label}</span>
            <span className="stat-value">{s.value}</span>
            <span className="stat-note">{s.note}</span>
          </div>
        ))}
      </section>

      {Object.values(data.pagespeedScores).some(
        (v) => typeof v === "number"
      ) && (
        <section className="pagespeed">
          <h2>PageSpeed scores</h2>
          <div className="scores">
            {(["performance", "accessibility", "bestPractices", "seo"] as const).map(
              (k) => {
                const v = data.pagespeedScores[k];
                if (typeof v !== "number") return null;
                return (
                  <div key={k} className="score-circle" style={{ color: scoreColor(v) }}>
                    <span>{v}</span>
                    <small>{k}</small>
                  </div>
                );
              }
            )}
          </div>
        </section>
      )}

      <section className="scope">
        <h2>Scope &amp; method</h2>
        <p>Pages reviewed:</p>
        <ul>
          {data.scope.pagesReviewed.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="tags">
          {data.scope.devices.map((d) => (
            <span key={d} className="tag">{d}</span>
          ))}
        </div>
        <h3 className="tools-heading">Tools used</h3>
        <div className="tools-grid">
          {data.scope.tools.map((t) => (
            <div key={t} className="tool-card">{t}</div>
          ))}
        </div>
      </section>

      <section className="strengths">
        <h2>What&apos;s working</h2>
        {data.strengths.map((s) => (
          <div key={s.title} className="strength">
            <strong>{s.title}</strong>
            <p>{s.detail}</p>
          </div>
        ))}
      </section>

      <section className="findings">
        <h2>Top 10 findings</h2>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={c === category ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
          {impacts.map((i) => (
            <button
              key={i}
              className={i === impact ? "active" : ""}
              onClick={() => setImpact(i)}
            >
              {i}
            </button>
          ))}
        </div>
        {filtered.map((f: Finding) => (
          <article key={f.rank} className="finding">
            <header>
              <span className="rank">{f.rank}</span>
              <h3>{f.title}</h3>
              <span className={`badge ${f.impact.toLowerCase()}`}>{f.impact}</span>
              <span className="cat">{f.category}</span>
            </header>
            <p>
              <strong>What&apos;s wrong:</strong> {f.whatsWrong}
            </p>
            <p>
              <strong>Why it matters:</strong> {f.whyItMatters}
            </p>
            <p>
              <strong>Recommended fix:</strong> {f.fix}
            </p>
            <button
              className="evidence"
              onClick={() => setLightbox(f.evidenceImage)}
              aria-label={`Open evidence image: ${f.evidenceCaption}`}
            >
              <img
                src={`/${f.evidenceImage}`}
                alt={f.evidenceCaption}
                width={600}
                height={400}
                loading="lazy"
              />
              <span>{f.evidenceCaption}</span>
            </button>
          </article>
        ))}
      </section>

      <section className="roadmap">
        <h2>Priority roadmap</h2>
        <div className="roadmap-cols">
          {(["week", "month", "later"] as const).map((k) => (
            <div key={k} className="roadmap-col">
              <h3>{data.roadmap[k].label}</h3>
              <p>{data.roadmap[k].description}</p>
              <ul>
                {grouped(k).map((f) => (
                  <li key={f.rank}>{f.title}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="closing">
        <h2>{data.closing.heading}</h2>
        <p>{data.closing.text}</p>
        <a href={data.closing.buttonUrl} className="cta">
          {data.closing.buttonLabel}
        </a>
      </section>

      <footer className="audit-footer">
        <p>{data.meta.disclaimer}</p>
        <p>Last reviewed: {data.meta.lastReviewed}</p>
      </footer>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <img src={`/${lightbox}`} alt="Evidence" />
        </div>
      )}
      </main>
    </>
  );
}
