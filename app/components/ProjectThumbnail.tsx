"use client";

import React from "react";
import Image from "next/image";

interface ProjectThumbnailProps {
  thumbnail: string;
  thumbnailFallback: string;
  title: string;
  category: string;
  number: string;
  link?: string;
  checklist?: string;
  liveLabel?: string;
  checklistLabel?: string;
}

export function ProjectThumbnail({
  thumbnail,
  thumbnailFallback,
  title,
  category,
  number,
  link,
  checklist,
  liveLabel,
  checklistLabel,
}: ProjectThumbnailProps) {
  const [showFallback, setShowFallback] = React.useState(false);

  const hasActions = link || checklist;

  return (
    <div className="thumbnail-wrapper">
      {!showFallback && (
        <Image
          src={thumbnail}
          alt={`${title} screenshot`}
          className="thumbnail-image"
          onError={() => setShowFallback(true)}
          loading="lazy"
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 50vw"
        />
      )}
      <div
        className="thumbnail-fallback"
        style={{
          background: thumbnailFallback,
          display: showFallback ? 'flex' : 'none',
        }}
        role="img"
        aria-label={`${title} project thumbnail`}
      >
        {hasActions && (
          <div className="thumbnail-overlay">
            <div className="thumbnail-content">
              <span className="thumbnail-category">{category}</span>
              <h4 className="thumbnail-title">{title}</h4>
            </div>
            <div className="thumbnail-actions">
              {link && (
                <a
                  href={link}
                  className="thumbnail-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} ${liveLabel || "live site"}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  <span>{liveLabel || "Live Site"}</span>
                </a>
              )}
              {checklist && (
                <a
                  href={checklist}
                  className="thumbnail-btn secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} ${checklistLabel || "publishing checklist"}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  <span>{checklistLabel || "QA Checklist"}</span>
                </a>
              )}
            </div>
          </div>
        )}
        <div className="thumbnail-number">PROJECT {number}</div>
      </div>
      {hasActions && (
        <div className="thumbnail-hover-overlay">
          <div className="thumbnail-overlay">
            <div className="thumbnail-content">
              <span className="thumbnail-category">{category}</span>
              <h4 className="thumbnail-title">{title}</h4>
            </div>
            <div className="thumbnail-actions">
              {link && (
                <a
                  href={link}
                  className="thumbnail-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} ${liveLabel || "live site"}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  <span>{liveLabel || "Live Site"}</span>
                </a>
              )}
              {checklist && (
                <a
                  href={checklist}
                  className="thumbnail-btn secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} ${checklistLabel || "publishing checklist"}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  <span>{checklistLabel || "QA Checklist"}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}