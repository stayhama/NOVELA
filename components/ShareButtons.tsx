"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { Share2 } from "lucide-react";

interface Props {
  title: string;
  slug: string;
}

export default function ShareButtons({ title, slug }: Props) {
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  if (!pageUrl) return null;

  const twitterUrl =
    "https://x.com/intent/tweet?text=" +
    encodeURIComponent(title + " #novela") +
    "&url=" +
    encodeURIComponent(pageUrl);

  const lineUrl =
    "https://social-plugins.line.me/lineit/share?url=" +
    encodeURIComponent(pageUrl);

  const btnStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "7px 14px",
    fontFamily: "'Noto Serif JP', serif",
    fontSize: "0.75rem",
    background: "var(--bg-card)",
    color: "var(--text-muted)",
    border: "1px solid var(--border-subtle)",
    cursor: "pointer",
    textDecoration: "none",
    transition: "all 0.18s ease",
    borderRadius: "3px",
  };

  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={btnStyle}
        aria-label="X（Twitter）でシェア"
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(157,79,106,0.35)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
        }}
      >
        <span style={{ fontWeight: 700, fontSize: "0.75rem", lineHeight: 1 }}>𝕏</span> でシェア
      </a>
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={btnStyle}
        aria-label="LINEでシェア"
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(157,79,106,0.35)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
        }}
      >
        <span style={{ fontSize: "0.8rem", lineHeight: 1 }}>LINE</span> でシェア
      </a>
    </div>
  );
}
