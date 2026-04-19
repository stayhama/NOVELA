"use client";
import Link from "next/link";
import { Plus, Edit2, Eye, EyeOff, TrendingUp } from "lucide-react";
import { works } from "@/lib/data";

export default function AdminPage() {
  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>
        {/* ヘッダー */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px", paddingBottom: "20px", borderBottom: "1px solid var(--border-subtle)" }}>
          <div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", letterSpacing: "0.25em", color: "var(--accent-red)", textTransform: "uppercase", marginBottom: "6px" }}>ADMIN</p>
            <h1 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.04em" }}>
              管理画面
            </h1>
          </div>
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 18px",
              background: "var(--accent-red)",
              color: "white",
              border: "none",
              fontFamily: "'Noto Serif JP', serif",
              fontSize: "0.82rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              cursor: "pointer",
            }}
          >
            <Plus size={14} /> 新規作品追加
          </button>
        </div>

        {/* 統計 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px", marginBottom: "32px" }}>
          {[
            { label: "総作品数", value: works.length, unit: "作品" },
            { label: "公開中", value: works.length - 1, unit: "作品" },
            { label: "下書き", value: 1, unit: "作品" },
            { label: "今月の閲覧", value: "12.4K", unit: "PV" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", padding: "16px" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>{stat.label}</p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1 }}>
                {stat.value}<span style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginLeft: "3px" }}>{stat.unit}</span>
              </p>
            </div>
          ))}
        </div>

        {/* 作品一覧テーブル */}
        <div>
          <h2 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.04em", marginBottom: "16px" }}>
            作品管理
          </h2>

          <div style={{ border: "1px solid var(--border-subtle)", overflow: "hidden" }}>
            {/* テーブルヘッダー */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 120px 80px 80px 100px",
                gap: "0",
                background: "var(--bg-card)",
                borderBottom: "1px solid var(--border-subtle)",
                padding: "10px 16px",
              }}
            >
              {["タイトル", "テーマ", "人気度", "ステータス", "操作"].map((h) => (
                <span key={h} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase" }}>{h}</span>
              ))}
            </div>

            {works.map((work, i) => {
              const isDraft = i === works.length - 1;
              return (
                <div
                  key={work.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 120px 80px 80px 100px",
                    gap: "0",
                    padding: "14px 16px",
                    borderBottom: i < works.length - 1 ? "1px solid var(--border-subtle)" : "none",
                    alignItems: "center",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-hover)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.85rem", color: "var(--text-primary)", letterSpacing: "0.03em" }}>
                        {work.title}
                      </span>
                      {work.isTrending && (
                        <span style={{ display: "flex", alignItems: "center", gap: "2px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.55rem", color: "var(--accent-red)", letterSpacing: "0.1em" }}>
                          <TrendingUp size={9} /> HOT
                        </span>
                      )}
                    </div>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", color: "var(--text-muted)" }}>
                      {new Date(work.publishedAt).toLocaleDateString("ja-JP")}
                    </span>
                  </div>

                  <span style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.72rem", color: "var(--text-muted)" }}>{work.theme}</span>

                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <div style={{ flex: 1, height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "2px" }}>
                      <div style={{ width: `${work.popularity}%`, height: "100%", background: "var(--accent-red)", borderRadius: "2px" }} />
                    </div>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", color: "var(--text-muted)" }}>{work.popularity}</span>
                  </div>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.62rem",
                      letterSpacing: "0.1em",
                      padding: "3px 8px",
                      background: isDraft ? "rgba(255,255,255,0.05)" : "rgba(46,204,113,0.1)",
                      color: isDraft ? "var(--text-muted)" : "#2ecc71",
                      border: `1px solid ${isDraft ? "var(--border-subtle)" : "rgba(46,204,113,0.25)"}`,
                    }}
                  >
                    {isDraft ? <EyeOff size={9} /> : <Eye size={9} />}
                    {isDraft ? "下書き" : "公開"}
                  </span>

                  <div style={{ display: "flex", gap: "6px" }}>
                    <Link href={`/works/${work.slug}`} style={{ display: "flex", alignItems: "center", gap: "3px", padding: "5px 8px", background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", textDecoration: "none", cursor: "pointer" }}>
                      <Eye size={9} />
                    </Link>
                    <button style={{ display: "flex", alignItems: "center", gap: "3px", padding: "5px 8px", background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", cursor: "pointer" }}>
                      <Edit2 size={9} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
