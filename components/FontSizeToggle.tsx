"use client";
import { useEffect, useState } from "react";

const SIZES = [
  { label: "小", value: "16px" },
  { label: "中", value: "18px" },
  { label: "大", value: "21px" },
];

const LS_KEY = "novela-prose-font-size";

export default function FontSizeToggle() {
  const [active, setActive] = useState(1); // default: 中

  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      const idx = SIZES.findIndex((s) => s.value === saved);
      if (idx !== -1) {
        setActive(idx);
        document.documentElement.style.setProperty("--prose-font-size", saved);
      }
    }
  }, []);

  const select = (idx: number) => {
    setActive(idx);
    document.documentElement.style.setProperty("--prose-font-size", SIZES[idx].value);
    localStorage.setItem(LS_KEY, SIZES[idx].value);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "5px" }} role="group" aria-label="文字サイズ切り替え">
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.58rem",
          letterSpacing: "0.14em",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          marginRight: "3px",
          userSelect: "none",
        }}
      >
        文字
      </span>
      {SIZES.map((s, i) => (
        <button
          key={s.label}
          onClick={() => select(i)}
          aria-label={`文字サイズ ${s.label}`}
          aria-pressed={active === i}
          style={{
            padding: "3px 9px",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.04em",
            background: active === i ? "rgba(157,79,106,0.18)" : "transparent",
            color: active === i ? "var(--accent-crimson)" : "var(--text-muted)",
            border: active === i ? "1px solid rgba(157,79,106,0.4)" : "1px solid var(--border-subtle)",
            borderRadius: "3px",
            cursor: "pointer",
            transition: "all 0.15s ease",
          }}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
