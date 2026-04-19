"use client";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function LoginPage() {
  return (
    <div
      style={{
        paddingTop: "60px",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(192,57,43,0.06) 0%, transparent 70%)",
      }}
    >
      <div style={{ width: "100%", maxWidth: "380px" }}>
        {/* ロゴ */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div style={{ width: "32px", height: "32px", background: "var(--accent-red)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <BookOpen size={16} color="white" />
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "1.1rem", letterSpacing: "0.2em", color: "var(--text-primary)" }}>NOVELA</span>
          </div>
          <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.82rem", color: "var(--text-muted)", letterSpacing: "0.04em" }}>
            ログインして続きを読む
          </p>
        </div>

        {/* カード */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            padding: "32px 28px",
          }}
        >
          {/* Googleボタン */}
          <button
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              padding: "12px",
              background: "transparent",
              border: "1px solid var(--border-dim)",
              color: "var(--text-secondary)",
              fontFamily: "'Noto Serif JP', serif",
              fontSize: "0.85rem",
              letterSpacing: "0.04em",
              cursor: "pointer",
              transition: "all 0.2s",
              marginBottom: "24px",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Googleでログイン
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>OR</span>
            <div style={{ flex: 1, height: "1px", background: "var(--border-subtle)" }} />
          </div>

          {/* メールフォーム */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "6px" }}>
              EMAIL
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                width: "100%",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.85rem",
                padding: "11px 14px",
                outline: "none",
                letterSpacing: "0.03em",
              }}
            />
          </div>
          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "6px" }}>
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="••••••••"
              style={{
                width: "100%",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.85rem",
                padding: "11px 14px",
                outline: "none",
              }}
            />
          </div>

          <button
            style={{
              width: "100%",
              padding: "13px",
              background: "var(--accent-red)",
              color: "white",
              border: "none",
              fontFamily: "'Noto Serif JP', serif",
              fontSize: "0.88rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            ログイン
          </button>
        </div>

        <p style={{ textAlign: "center", fontFamily: "'Noto Serif JP', serif", fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "20px" }}>
          アカウントをお持ちでない方は{" "}
          <Link href="/login" style={{ color: "var(--accent-red)", textDecoration: "none" }}>
            新規登録
          </Link>
        </p>
      </div>
    </div>
  );
}
