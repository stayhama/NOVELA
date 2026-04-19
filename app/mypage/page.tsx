"use client";
import Link from "next/link";
import { Bookmark, History, BookOpen, Settings, ChevronRight, Clock } from "lucide-react";
import WorkCard from "@/components/WorkCard";
import { works } from "@/lib/data";

const SAVED = works.slice(0, 3);
const HISTORY = works.slice(2, 5);
const CONTINUE = works[1];

export default function MyPage() {
  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
        {/* プロフィールヘッダー */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
            paddingBottom: "28px",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              background: "linear-gradient(135deg, var(--accent-red), rgba(108,52,131,0.8))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
              flexShrink: 0,
            }}
          >
            👤
          </div>
          <div>
            <h1 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
              ゲストユーザー
            </h1>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
              guest@example.com
            </p>
          </div>
          <Link href="/login" style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px", fontFamily: "'Noto Serif JP', serif", fontSize: "0.75rem", color: "var(--text-muted)", textDecoration: "none", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", padding: "7px 13px" }}>
            <Settings size={12} /> 設定
          </Link>
        </div>

        {/* 続きから読む */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <BookOpen size={14} color="var(--accent-red)" />
            <h2 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.04em" }}>
              続きから読む
            </h2>
          </div>
          <Link href={`/works/${CONTINUE.slug}`} style={{ textDecoration: "none" }}>
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                padding: "16px",
                display: "flex",
                gap: "16px",
                alignItems: "center",
                transition: "all 0.2s",
              }}
            >
              <div style={{ width: "48px", height: "64px", background: "linear-gradient(135deg, #0d0505, #1a0808)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.6rem", color: "rgba(255,255,255,0.2)", writingMode: "vertical-rl" }}>{CONTINUE.title}</span>
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", color: "#e88070", letterSpacing: "0.12em", textTransform: "uppercase" }}>{CONTINUE.theme}</span>
                <h3 style={{ fontFamily: "'Shippori Mincho', serif", fontSize: "0.95rem", color: "var(--text-primary)", margin: "4px 0 6px", letterSpacing: "0.03em" }}>{CONTINUE.title}</h3>
                <div style={{ background: "rgba(255,255,255,0.06)", height: "3px", borderRadius: "2px", marginBottom: "6px" }}>
                  <div style={{ width: "35%", height: "100%", background: "var(--accent-red)", borderRadius: "2px" }} />
                </div>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", color: "var(--text-muted)" }}>35% 読了</span>
              </div>
              <ChevronRight size={16} color="var(--text-muted)" />
            </div>
          </Link>
        </div>

        {/* 保存した作品 */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Bookmark size={14} color="var(--accent-red)" />
              <h2 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.04em" }}>
                保存した作品
              </h2>
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", color: "var(--text-muted)" }}>{SAVED.length}件</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" }}>
            {SAVED.map((w) => <WorkCard key={w.id} work={w} />)}
          </div>
        </div>

        {/* 閲覧履歴 */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <History size={14} color="var(--accent-red)" />
            <h2 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.04em" }}>
              閲覧履歴
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {HISTORY.map((w) => (
              <Link key={w.id} href={`/works/${w.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", padding: "12px 14px", transition: "border-color 0.2s" }}>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", color: "#e88070", letterSpacing: "0.1em", flexShrink: 0, background: "rgba(192,57,43,0.1)", border: "1px solid rgba(192,57,43,0.2)", padding: "2px 6px" }}>{w.theme}</span>
                  <span style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.85rem", color: "var(--text-secondary)", flex: 1 }}>{w.title}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
                    <Clock size={10} color="var(--text-muted)" />
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", color: "var(--text-muted)" }}>2日前</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
