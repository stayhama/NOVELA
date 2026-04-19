import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-deep)",
        borderTop: "1px solid var(--border-subtle)",
        padding: "48px 20px 32px",
        marginTop: "80px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          {/* ブランド */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <div style={{ width: "24px", height: "24px", background: "var(--accent-red)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BookOpen size={12} color="white" />
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "0.9rem", letterSpacing: "0.2em", color: "var(--text-primary)" }}>
                NOVELA
              </span>
            </div>
            <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: "280px" }}>
              社会の問いを、物語として読む。
              <br />
              AIと人間が共作する、新しい知的エンタメ。
            </p>
          </div>

          {/* リンク */}
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            <div>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--accent-red)", marginBottom: "12px", textTransform: "uppercase" }}>
                MENU
              </p>
              {[
                { href: "/works", label: "作品一覧" },
                { href: "/login", label: "ログイン" },
                { href: "/mypage", label: "マイページ" },
              ].map((item) => (
                <Link key={item.href} href={item.href} style={{ display: "block", fontFamily: "'Noto Serif JP', serif", fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "none", marginBottom: "8px", transition: "color 0.2s" }}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--accent-red)", marginBottom: "12px", textTransform: "uppercase" }}>
                THEMES
              </p>
              {["税金・経済", "戦争・平和", "権力・組織", "情報・メディア"].map((theme) => (
                <Link key={theme} href={`/works?theme=${encodeURIComponent(theme)}`} style={{ display: "block", fontFamily: "'Noto Serif JP', serif", fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "none", marginBottom: "8px" }}>
                  {theme}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "40px",
            paddingTop: "20px",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
            © 2025 NOVELA. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.7rem", color: "var(--text-muted)" }}>
            本作品はAIが生成した小説です
          </p>
        </div>
      </div>
    </footer>
  );
}
