"use client";
import Link from "next/link";
import { Clock, TrendingUp } from "lucide-react";
import { useState } from "react";
import type { Work } from "@/lib/data";

interface Props {
  work: Work;
  featured?: boolean;
}

const THEME_GRADIENTS: Record<string, string> = {
  "税金・経済": "linear-gradient(135deg, #081018 0%, #0f1e28 40%, #080e0a 100%)",
  "戦争・平和": "linear-gradient(135deg, #0a0b18 0%, #141630 40%, #08080e 100%)",
  "権力・組織": "linear-gradient(135deg, #140a1e 0%, #200f2e 40%, #0a0814 100%)",
  "情報・メディア": "linear-gradient(135deg, #08101a 0%, #0a201c 40%, #080a18 100%)",
  "正義・告発": "linear-gradient(135deg, #180e08 0%, #281808 40%, #100808 100%)",
  "経済・哲学": "linear-gradient(135deg, #0c100a 0%, #181e0a 40%, #0a100a 100%)",
  "格差・社会": "linear-gradient(135deg, #100810 0%, #1c0f1c 40%, #08080e 100%)",
  "民主主義・政治": "linear-gradient(135deg, #08100e 0%, #0c1e18 40%, #080e08 100%)",
};

const DEFAULT_GRADIENT = "linear-gradient(135deg, #120a10 0%, #1e0f18 40%, #0a0810 100%)";

function getDifficultyLabel(readingTime: number): { label: string; color: string } {
  if (readingTime <= 10) return { label: "入門", color: "rgba(80,160,120,0.75)" };
  if (readingTime <= 25) return { label: "標準", color: "rgba(100,130,200,0.75)" };
  if (readingTime <= 40) return { label: "上級", color: "rgba(157,79,106,0.75)" };
  return { label: "重厚", color: "rgba(100,70,150,0.75)" };
}

export default function WorkCard({ work, featured = false }: Props) {
  const [hovered, setHovered] = useState(false);
  const coverBg = THEME_GRADIENTS[work.theme] ?? DEFAULT_GRADIENT;
  const diff = getDifficultyLabel(work.readingTime);

  // Preview: first sentence of catchCopy or summary
  const previewText = work.catchCopy.length > 0
    ? work.catchCopy.slice(0, 60) + (work.catchCopy.length > 60 ? "…" : "")
    : "";

  return (
    <Link
      href={`/works/${work.slug}`}
      style={{ textDecoration: "none", display: "block", height: "100%" }}
    >
      <article
        style={{
          background: "var(--bg-card)",
          border: "1px solid rgba(157,79,106,0.15)",
          borderRadius: "6px",
          overflow: "hidden",
          transition: "all 0.28s ease",
          cursor: "pointer",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderColor: hovered ? "rgba(157,79,106,0.38)" : "rgba(157,79,106,0.15)",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          boxShadow: hovered
            ? "0 10px 36px rgba(0,0,0,0.45), 0 0 0 1px rgba(157,79,106,0.12)"
            : "none",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* カバー画像エリア */}
        <div
          style={{
            height: featured ? "200px" : "160px",
            background: coverBg,
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {/* イラスト背景（画像がある場合のみ） */}
          {work.image && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${work.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                opacity: 0.15,
                mixBlendMode: "luminosity",
              }}
            />
          )}

          {/* 装飾ライン */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "linear-gradient(90deg, var(--accent-red), transparent)",
            }}
          />
          {/* テーマ文字 */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0.08,
            }}
          >
            <span
              style={{
                fontFamily: "'Noto Serif JP', serif",
                fontSize: featured ? "3rem" : "2.2rem",
                fontWeight: 700,
                color: "white",
                letterSpacing: "0.2em",
                whiteSpace: "nowrap",
              }}
            >
              {work.theme}
            </span>
          </div>

          {/* ホバープレビューオーバーレイ */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(12,9,15,0.82)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.22s ease",
              backdropFilter: "blur(2px)",
            }}
          >
            <p
              style={{
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "0.8rem",
                color: "var(--text-primary)",
                lineHeight: 1.85,
                letterSpacing: "0.04em",
                textAlign: "center",
              }}
            >
              {previewText}
            </p>
          </div>

          {/* バッジ */}
          <div style={{ position: "absolute", top: "12px", right: "12px", display: "flex", gap: "6px" }}>
            {work.isTrending && (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "3px",
                  background: "rgba(157,79,106,0.85)",
                  color: "white",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  padding: "3px 8px",
                  textTransform: "uppercase",
                  borderRadius: "2px",
                }}
              >
                <TrendingUp size={9} />
                Hot
              </span>
            )}
          </div>

          {/* 難易度バッジ */}
          <div
            style={{
              position: "absolute",
              bottom: "10px",
              left: "12px",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.58rem",
              letterSpacing: "0.1em",
              color: "white",
              background: diff.color,
              padding: "2px 7px",
              borderRadius: "2px",
              backdropFilter: "blur(4px)",
            }}
          >
            {diff.label}
          </div>

          {/* 人気度バー */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "rgba(255,255,255,0.06)",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${work.popularity}%`,
                background: "linear-gradient(90deg, var(--accent-red), rgba(157,79,106,0.3))",
              }}
            />
          </div>
        </div>

        {/* コンテンツ */}
        <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>
          {/* テーマタグ */}
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.62rem",
              fontWeight: 500,
              letterSpacing: "0.1em",
              color: "var(--accent-crimson)",
              background: "rgba(157,79,106,0.1)",
              border: "1px solid rgba(157,79,106,0.22)",
              padding: "2px 8px",
              textTransform: "uppercase",
              display: "inline-block",
              marginBottom: "10px",
              borderRadius: "2px",
            }}
          >
            {work.theme}
          </span>

          {/* タイトル */}
          <h3
            style={{
              fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif",
              fontSize: featured ? "1.15rem" : "1rem",
              fontWeight: 600,
              color: "var(--text-primary)",
              marginBottom: "8px",
              letterSpacing: "0.04em",
              lineHeight: 1.5,
            }}
          >
            {work.title}
          </h3>

          {/* キャッチコピー */}
          <p
            style={{
              fontFamily: "'Noto Serif JP', serif",
              fontSize: "0.78rem",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              marginBottom: "12px",
              letterSpacing: "0.02em",
              flex: 1,
            }}
          >
            {work.catchCopy}
          </p>

          {/* メタ情報 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid var(--border-subtle)",
              paddingTop: "10px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Clock size={11} color="var(--text-muted)" />
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.68rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.06em",
                }}
              >
                約{work.readingTime}分
              </span>
            </div>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.65rem",
                color: "var(--text-muted)",
                letterSpacing: "0.04em",
              }}
            >
              {new Date(work.publishedAt).toLocaleDateString("ja-JP", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
