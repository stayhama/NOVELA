"use client";
import { useState } from "react";
import Link from "next/link";
import { getSortedByDate } from "@/lib/data";

// ── パレット ──
const ACCENT = "#ff3d00";
const P = {
  bg:        "#fdf7f4",
  ink:       "#1a1420",
  sub:       "#6b5f6e",
  line:      "#e8dfd9",
  lilac:     "#f1ebf7",
  card:      "#fff",
};

// ── テーマ → 表示名・カラー ──
const GENRE_MAP: Record<string, { ja: string; full: string; color: string }> = {
  "税金・経済":     { ja: "税金",  full: "税金・経済",     color: "#4CAF50" },
  "戦争・平和":     { ja: "戦争",  full: "戦争・平和",     color: "#2196F3" },
  "権力・組織":     { ja: "権力",  full: "権力・組織",     color: "#9C27B0" },
  "情報・メディア": { ja: "情報",  full: "情報・メディア", color: "#FF9800" },
  "正義・告発":     { ja: "正義",  full: "正義・告発",     color: "#F44336" },
  "経済・哲学":     { ja: "経済",  full: "経済・哲学",     color: "#009688" },
  "格差・社会":     { ja: "格差",  full: "格差・社会",     color: "#795548" },
  "民主主義・政治": { ja: "政治",  full: "民主主義・政治", color: "#607D8B" },
};
const genre = (theme: string) =>
  GENRE_MAP[theme] ?? { ja: theme, full: theme, color: ACCENT };

// ── 仮の著者名・いいね数 ──
const META: Record<string, { author: string; likes: number }> = {
  "9":  { author: "NM-01", likes: 847  },
  "10": { author: "AI-02", likes: 1203 },
  "11": { author: "NM-03", likes: 634  },
  "12": { author: "AI-04", likes: 2891 },
  "13": { author: "NM-05", likes: 445  },
  "14": { author: "AI-06", likes: 1567 },
  "15": { author: "NM-07", likes: 789  },
};

const MOYA = ["ちょいモヤ", "かなりモヤ", "もう限界モヤ", "泣きたいモヤ", "怒ってるモヤ", "なぜかモヤ"] as const;

export default function Home() {
  const [picked, setPicked] = useState<number | null>(null);

  const all      = getSortedByDate();
  const featured = all[0];
  const grid     = all.slice(1, 7);

  return (
    <div style={{
      paddingTop: 64,
      background: P.bg,
      fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic ProN", system-ui, sans-serif',
      color: P.ink,
      minHeight: "100vh",
    }}>

      {/* ══════ HERO ══════ */}
      <div style={{ padding: "56px 32px 48px", position: "relative", overflow: "hidden" }}>
        {/* 曲線blob（1つのみ） */}
        <div aria-hidden="true" style={{
          position: "absolute", top: 80, right: 80,
          width: 260, height: 260,
          background: "rgb(212,190,234)",
          borderRadius: "58% 42% 63% 37% / 45% 55% 45% 55%",
          zIndex: 0,
        }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 820 }}>
          {/* issue label */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 12, fontWeight: 700, marginBottom: 28,
            color: P.sub, letterSpacing: 1,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
            ISSUE 138 · 社会派AI小説
          </div>

          {/* 大見出し */}
          <div style={{
            fontSize: "clamp(52px, 8.5vw, 88px)",
            lineHeight: 0.98, fontWeight: 800,
            letterSpacing: -4, marginBottom: 10,
          }}>
            モヤっとを、
          </div>
          <div style={{
            fontSize: "clamp(52px, 8.5vw, 88px)",
            lineHeight: 0.98, fontWeight: 800,
            letterSpacing: -4, marginBottom: 30,
          }}>
            <span style={{
              background: `linear-gradient(180deg, transparent 62%, ${ACCENT}33 62%)`,
              padding: "0 4px",
            }}>
              物語にする。
            </span>
          </div>

          {/* サブコピー */}
          <div style={{
            fontSize: 16, lineHeight: 1.9, color: P.sub,
            maxWidth: 500, marginBottom: 32,
          }}>
            ブラック企業、貧困、選挙、差別、恋愛のアルゴリズム。
            身近な違和感を、小説に。読んで、考えて、たまにシェアする雑誌。
          </div>

          {/* CTAボタン */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link
              href={featured ? `/works/${featured.slug}` : "/works"}
              style={{
                background: P.ink, color: P.bg, border: "none",
                padding: "15px 26px", fontSize: 14, fontWeight: 700,
                cursor: "pointer", textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: 10,
              }}
            >
              今週の一編を読む
              <span style={{ color: ACCENT }}>→</span>
            </Link>
            <Link
              href="/works"
              style={{
                background: "transparent", color: P.ink,
                border: `1.5px solid ${P.ink}`,
                padding: "15px 26px", fontSize: 14, fontWeight: 700,
                cursor: "pointer", textDecoration: "none",
                display: "inline-flex", alignItems: "center",
              }}
            >
              ジャンルから探す
            </Link>
          </div>
        </div>
      </div>

      {/* ══════ モヤ度チップ ══════ */}
      <div style={{
        margin: "0 32px 44px", padding: "22px 26px",
        background: P.card, border: `1px solid ${P.line}`,
      }}>
        <div style={{
          fontSize: 12, fontWeight: 700, marginBottom: 14,
          letterSpacing: 1, color: P.ink,
          display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
        }}>
          <span style={{ color: ACCENT }}>●</span>
          今日のあなたのモヤ度は？
          <span style={{ color: P.sub, fontWeight: 500, marginLeft: 4 }}>
            選ぶと、その気分にあう一編を提案します。
          </span>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {MOYA.map((k, i) => (
            <button
              key={k}
              onClick={() => setPicked(picked === i ? null : i)}
              style={{
                padding: "9px 16px",
                background: picked === i ? P.ink : "transparent",
                color: picked === i ? P.bg : P.ink,
                border: picked === i ? `1.5px solid ${P.ink}` : `1.5px solid ${P.line}`,
                fontSize: 13, fontWeight: 600,
                fontFamily: "inherit", cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* ══════ セクション見出し ══════ */}
      <div style={{
        padding: "0 32px 20px",
        display: "flex", justifyContent: "space-between", alignItems: "baseline",
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 3, color: ACCENT, marginBottom: 6 }}>
            ── THIS WEEK
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8 }}>
            読者が刺さった一編。
          </div>
        </div>
        <Link
          href="/works"
          style={{
            fontSize: 12, color: P.ink, fontWeight: 600,
            borderBottom: `1.5px solid ${P.ink}`, paddingBottom: 2,
            textDecoration: "none",
          }}
        >
          すべて見る →
        </Link>
      </div>

      {/* ══════ 作品グリッド ══════ */}
      <div style={{
        padding: "0 32px 40px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 16,
      }}>

        {/* ─── 代表作：ダークカード ─── */}
        {featured && (() => {
          const g    = genre(featured.theme);
          const meta = META[featured.id] ?? { author: "NM-01", likes: 0 };
          return (
            <Link
              href={`/works/${featured.slug}`}
              style={{ textDecoration: "none", gridColumn: "span 2", gridRow: "span 2" }}
            >
              <article style={{
                background: P.ink, color: P.bg,
                borderRadius: 6, padding: 32,
                cursor: "pointer", minHeight: 440, height: "100%",
                display: "flex", flexDirection: "column",
              }}>
                {/* ヘッダー行 */}
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  marginBottom: 28,
                }}>
                  <span style={{ fontSize: 11, letterSpacing: 2, color: ACCENT, fontWeight: 700 }}>
                    ── FEATURED · {g.full}
                  </span>
                  {featured.isTrending && (
                    <span style={{
                      fontSize: 10, fontWeight: 800, letterSpacing: 1, color: ACCENT,
                      border: `1px solid ${ACCENT}`, padding: "3px 10px",
                    }}>
                      TALK OF THE WEEK
                    </span>
                  )}
                </div>

                {/* タイトル */}
                <h2 style={{
                  fontSize: "clamp(28px, 3.5vw, 44px)",
                  lineHeight: 1.15, fontWeight: 800,
                  letterSpacing: -1.5, margin: "0 0 20px",
                }}>
                  {featured.title}
                </h2>

                {/* あらすじ */}
                <div style={{
                  fontSize: 15, lineHeight: 1.9, opacity: 0.82,
                  marginBottom: 20, maxWidth: 520,
                }}>
                  {featured.summary}
                </div>

                {/* キャッチコピー（オレンジ） */}
                <div style={{
                  fontSize: 15, color: ACCENT, fontWeight: 600, lineHeight: 1.6,
                  marginBottom: "auto", maxWidth: 480,
                }}>
                  「{featured.catchCopy}」
                </div>

                {/* フッターメタ */}
                <div style={{
                  marginTop: 24, paddingTop: 16,
                  borderTop: "1px solid rgba(255,255,255,.15)",
                  display: "flex", justifyContent: "space-between",
                  fontSize: 12, opacity: 0.75,
                }}>
                  <span>by {meta.author}</span>
                  <span>{featured.readingTime}min · ♡ {meta.likes.toLocaleString()}</span>
                </div>
              </article>
            </Link>
          );
        })()}

        {/* ─── 小カード群 ─── */}
        {grid.map((work) => {
          const g    = genre(work.theme);
          const meta = META[work.id] ?? { author: "AI-0X", likes: 0 };
          return (
            <Link key={work.id} href={`/works/${work.slug}`} style={{ textDecoration: "none" }}>
              <article
                style={{
                  background: P.card,
                  border: `1px solid ${P.line}`,
                  borderRadius: 6, padding: "20px 22px 18px",
                  cursor: "pointer", minHeight: 210, height: "100%",
                  display: "flex", flexDirection: "column",
                  transition: "border-color .15s, transform .15s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = P.ink;
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = P.line;
                  el.style.transform = "translateY(0)";
                }}
              >
                {/* ジャンルタグ */}
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "center", marginBottom: 14,
                }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, letterSpacing: 1, color: P.ink,
                    borderBottom: `2px solid ${g.color}`, paddingBottom: 3,
                  }}>
                    #{g.ja}
                  </span>
                  {work.isTrending && (
                    <span style={{ fontSize: 10, fontWeight: 700, color: ACCENT, letterSpacing: 1 }}>
                      ♡ TALK
                    </span>
                  )}
                </div>

                {/* タイトル */}
                <h3 style={{
                  fontSize: 22, lineHeight: 1.3, fontWeight: 800,
                  letterSpacing: -0.6, margin: "0 0 12px",
                }}>
                  {work.title}
                </h3>

                {/* キャッチコピー */}
                <div style={{
                  fontSize: 12, lineHeight: 1.7, color: P.sub,
                  fontStyle: "italic", marginBottom: "auto",
                }}>
                  「{work.catchCopy}」
                </div>

                {/* メタ情報 */}
                <div style={{
                  marginTop: 18, paddingTop: 10,
                  borderTop: `1px solid ${P.line}`,
                  display: "flex", justifyContent: "space-between",
                  fontSize: 11, color: P.sub,
                }}>
                  <span>{meta.author}</span>
                  <span>{work.readingTime}min · ♡ {meta.likes.toLocaleString()}</span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>

      {/* ══════ pull-quote ══════ */}
      <div style={{ padding: "16px 32px 40px" }}>
        <div style={{
          background: P.card, border: `1px solid ${P.line}`,
          padding: "36px 40px", position: "relative",
          display: "grid", gridTemplateColumns: "1fr 180px", gap: 32,
          alignItems: "center",
        }}>
          {/* 引用符 */}
          <div aria-hidden="true" style={{
            position: "absolute", left: 18, top: 8, fontSize: 80,
            fontFamily: "Georgia, serif", color: ACCENT, lineHeight: 1, userSelect: "none",
          }}>
            "
          </div>

          <div style={{ paddingLeft: 48 }}>
            <div style={{ fontSize: 26, lineHeight: 1.5, fontWeight: 700, marginBottom: 14 }}>
              その0.5秒の沈黙を、<br />
              私は30年ぶん集めてきた。
            </div>
            <div style={{ fontSize: 12, color: P.sub, marginBottom: 16 }}>
              ─『私の名前は、二つあります』 / NM-08
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["共感", "わかる", "刺さった"].map((x) => (
                <button key={x} style={{
                  background: "transparent",
                  border: `1px solid ${P.line}`,
                  padding: "8px 16px", fontSize: 12, fontWeight: 700,
                  cursor: "pointer", fontFamily: "inherit", color: P.ink,
                }}>
                  ♡ {x}
                </button>
              ))}
              <button style={{
                background: P.ink, color: P.bg, border: "none",
                padding: "8px 16px", fontSize: 12, fontWeight: 700,
                cursor: "pointer", fontFamily: "inherit", marginLeft: "auto",
              }}>
                ↗ シェア
              </button>
            </div>
          </div>

          {/* ラベンダーblob */}
          <div style={{
            width: 140, height: 140, background: P.lilac,
            borderRadius: "55% 45% 60% 40% / 55% 45% 55% 45%",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 38, fontWeight: 800, color: P.ink,
            justifySelf: "end", textAlign: "center", flexDirection: "column",
          }}>
            NM
            <span style={{ fontSize: 12, fontWeight: 500, opacity: 0.65 }}>-08</span>
          </div>
        </div>
      </div>

      {/* ══════ フッターCTA ══════ */}
      <div style={{ padding: "0 32px 48px" }}>
        <div style={{
          background: P.ink, color: P.bg,
          padding: "40px 40px", borderRadius: 6,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          gap: 24, flexWrap: "wrap",
        }}>
          <div>
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: 3, marginBottom: 10,
              color: ACCENT,
            }}>
              ── READER × AI
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.35, marginBottom: 10 }}>
              あなたのモヤモヤを、<br />AIが短編にします。
            </div>
            <div style={{ fontSize: 13, opacity: 0.75 }}>
              匿名OK・3行でOK。一週間後、あなたの違和感が小説になって戻ってきます。
            </div>
          </div>
          <button style={{
            background: ACCENT, color: "#fff", border: "none",
            padding: "18px 28px", fontSize: 14, fontWeight: 800,
            cursor: "pointer", letterSpacing: 1,
            display: "flex", alignItems: "center", gap: 10,
            flexShrink: 0,
          }}>
            モヤモヤを送る →
          </button>
        </div>
      </div>
    </div>
  );
}
