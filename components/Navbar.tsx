"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const ACCENT = "#ff3d00";

const NAV_ITEMS = [
  { href: "/works",     label: "読む",     active: true  },
  { href: "/authors",   label: "作家",     active: false },
  { href: "/featured",  label: "特集",     active: false },
  { href: "/questions", label: "投稿",     active: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: "#fdf7f4",
        borderBottom: "1px solid #e8dfd9",
      }}
      aria-label="メインナビゲーション"
    >
      <div style={{
        padding: "0 32px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        maxWidth: 1280,
        margin: "0 auto",
      }}>

        {/* ロゴ */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 10, height: 10,
            borderRadius: "50%",
            background: ACCENT,
            flexShrink: 0,
          }} />
          <span style={{
            fontSize: 22, fontWeight: 800, letterSpacing: -0.5,
            color: "#1a1420",
            fontFamily: '"Noto Sans JP", system-ui, sans-serif',
          }}>
            novela
          </span>
        </Link>

        {/* デスクトップナビ */}
        <div
          style={{ display: "flex", gap: 28, fontSize: 13, fontWeight: 600, color: "#1a1420" }}
          className="hidden-mobile"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                textDecoration: "none",
                color: item.active ? "#1a1420" : "#6b5f6e",
                borderBottom: item.active ? `2px solid ${ACCENT}` : "2px solid transparent",
                paddingBottom: 2,
                transition: "color 0.15s",
                fontFamily: '"Noto Sans JP", system-ui, sans-serif',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1a1420")}
              onMouseLeave={(e) => (e.currentTarget.style.color = item.active ? "#1a1420" : "#6b5f6e")}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* ログインボタン */}
        <Link
          href="/login"
          style={{
            fontSize: 12, fontWeight: 700, color: "#1a1420",
            border: "1.5px solid #1a1420",
            padding: "7px 16px",
            textDecoration: "none",
            fontFamily: '"Noto Sans JP", system-ui, sans-serif',
            transition: "all 0.15s",
          }}
          className="hidden-mobile"
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "#1a1420";
            el.style.color = "#fdf7f4";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "transparent";
            el.style.color = "#1a1420";
          }}
        >
          ログイン
        </Link>

        {/* モバイルボタン */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#6b5f6e", padding: 4 }}
          className="show-mobile"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* モバイルドロワー */}
      {open && (
        <div style={{ background: "#fdf7f4", borderTop: "1px solid #e8dfd9", padding: "12px 32px 24px" }}>
          {[...NAV_ITEMS, { href: "/login", label: "ログイン", active: false }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "13px 0",
                fontFamily: '"Noto Sans JP", system-ui, sans-serif',
                fontSize: "0.9rem", fontWeight: 600,
                color: "#6b5f6e",
                textDecoration: "none",
                borderBottom: "1px solid #e8dfd9",
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .hidden-mobile { display: flex; }
        .show-mobile   { display: none; }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
