"use client";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Clock, TrendingUp } from "lucide-react";
import WorkCard from "@/components/WorkCard";
import { works, themes, getSortedByPopularity, getSortedByDate } from "@/lib/data";

export default function WorksPage() {
  const [query, setQuery] = useState("");
  const [activeTheme, setActiveTheme] = useState("すべて");
  const [sortBy, setSortBy] = useState<"popular" | "newest">("popular");

  const filtered = useMemo(() => {
    let list = sortBy === "popular" ? getSortedByPopularity() : getSortedByDate();
    if (activeTheme !== "すべて") {
      list = list.filter((w) => w.theme === activeTheme);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.catchCopy.toLowerCase().includes(q) ||
          w.summary.toLowerCase().includes(q) ||
          w.tags.some((t) => t.includes(q))
      );
    }
    return list;
  }, [query, activeTheme, sortBy]);

  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      {/* ヘッダー */}
      <div
        style={{
          padding: "60px 20px 40px",
          background: "linear-gradient(180deg, rgba(192,57,43,0.05) 0%, transparent 100%)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", letterSpacing: "0.3em", color: "var(--accent-red)", textTransform: "uppercase", marginBottom: "8px" }}>
            WORKS
          </p>
          <h1 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "clamp(1.4rem, 4vw, 2rem)", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.04em", marginBottom: "4px" }}>
            作品一覧
          </h1>
          <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            全{works.length}作品
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 20px" }}>
        {/* 検索 */}
        <div style={{ position: "relative", marginBottom: "20px" }}>
          <Search
            size={15}
            style={{
              position: "absolute",
              left: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }}
          />
          <input
            type="text"
            placeholder="タイトル、テーマ、タグで検索..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: "100%",
              background: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
              fontFamily: "'Noto Serif JP', serif",
              fontSize: "0.85rem",
              padding: "12px 14px 12px 40px",
              outline: "none",
              transition: "border-color 0.2s",
              letterSpacing: "0.03em",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(192,57,43,0.4)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-subtle)")}
          />
        </div>

        {/* ソート */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", justifyContent: "flex-end" }}>
          {[
            { key: "popular", icon: <TrendingUp size={12} />, label: "人気順" },
            { key: "newest", icon: <Clock size={12} />, label: "新着順" },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setSortBy(opt.key as "popular" | "newest")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "6px 14px",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "0.75rem",
                letterSpacing: "0.04em",
                background: sortBy === opt.key ? "var(--accent-red)" : "var(--bg-card)",
                color: sortBy === opt.key ? "white" : "var(--text-muted)",
                border: "1px solid",
                borderColor: sortBy === opt.key ? "var(--accent-red)" : "var(--border-subtle)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {opt.icon}
              {opt.label}
            </button>
          ))}
        </div>

        {/* テーマフィルター */}
        <div
          style={{
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
            marginBottom: "32px",
            paddingBottom: "24px",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => setActiveTheme(theme)}
              style={{
                padding: "5px 13px",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "0.72rem",
                letterSpacing: "0.03em",
                background: activeTheme === theme ? "var(--accent-red)" : "transparent",
                color: activeTheme === theme ? "white" : "var(--text-muted)",
                border: "1px solid",
                borderColor: activeTheme === theme ? "var(--accent-red)" : "var(--border-subtle)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {theme}
            </button>
          ))}
        </div>

        {/* 件数 */}
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: "20px", letterSpacing: "0.06em" }}>
          {filtered.length} works found
        </p>

        {/* グリッド */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "1rem", color: "var(--text-muted)" }}>
              該当する作品が見つかりませんでした。
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "14px",
            }}
          >
            {filtered.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
