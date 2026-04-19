import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Bookmark, ChevronRight } from "lucide-react";
import { getWorkBySlug, works } from "@/lib/data";
import WorkCard from "@/components/WorkCard";
import NovelContent from "@/components/NovelContent";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import FontSizeToggle from "@/components/FontSizeToggle";
import ShareButtons from "@/components/ShareButtons";

interface Props {
  params: Promise<{ slug: string }>;
}

const DUMMY_COMMENTS = [
  { id: 1, emoji: "😮", text: "最後の展開が予想外すぎた。電車の中で読んで変な顔してしまった", time: "2時間前", likes: 24 },
  { id: 2, emoji: "🔥", text: "これ、フィクションなのに全然他人事に思えない", time: "5時間前", likes: 41 },
  { id: 3, emoji: "💭", text: "読後に少し沈黙してしまった。いい意味で。", time: "1日前", likes: 67 },
  { id: 4, emoji: "📖", text: "続きが気になりすぎる。広告視聴で解放します", time: "2日前", likes: 19 },
];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

export async function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  const related = works.filter((w) => w.id !== work.id && w.theme === work.theme).slice(0, 3);
  const fallbackRelated = works.filter((w) => w.id !== work.id).slice(0, 3);
  const recommended = related.length >= 2 ? related : fallbackRelated;

  // mid-content related: same theme, up to 2
  const midRelated = works
    .filter((w) => w.id !== work.id && w.theme === work.theme)
    .slice(0, 2);

  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      <ReadingProgressBar />

      {/* ヒーローバナー */}
      <div
        style={{
          height: "45vh",
          minHeight: "280px",
          background: `linear-gradient(160deg, #0d0505 0%, #1a0808 40%, #080a14 100%)`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 60% at 30% 40%, rgba(157,79,106,0.1) 0%, transparent 60%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0.05,
          }}
        >
          <span style={{ fontFamily: "'Shippori Mincho', serif", fontSize: "12vw", fontWeight: 700, color: "white", letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
            {work.title}
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "160px",
            background: "linear-gradient(180deg, transparent, var(--bg-void))",
          }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "720px", margin: "0 auto", padding: "0 20px 40px", width: "100%" }}>
          <Link
            href="/works"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontFamily: "'Noto Serif JP', serif",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              textDecoration: "none",
              marginBottom: "16px",
              transition: "color 0.2s",
            }}
            aria-label="作品一覧へ戻る"
          >
            <ArrowLeft size={12} /> 作品一覧へ
          </Link>

          {/* テーマタグ */}
          <div style={{ marginBottom: "12px" }}>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.62rem",
                fontWeight: 500,
                letterSpacing: "0.15em",
                color: "#e88070",
                background: "rgba(157,79,106,0.12)",
                border: "1px solid rgba(157,79,106,0.25)",
                padding: "3px 9px",
                textTransform: "uppercase",
                borderRadius: "2px",
              }}
            >
              {work.theme}
            </span>
          </div>

          <h1 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "clamp(1.6rem, 5vw, 2.4rem)", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.04em", marginBottom: "8px", lineHeight: 1.3 }}>
            {work.title}
          </h1>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 20px" }}>
        {/* キャッチコピー */}
        <div
          style={{
            borderLeft: "2px solid var(--accent-red)",
            paddingLeft: "16px",
            margin: "32px 0",
          }}
        >
          <p style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "1.05rem", color: "var(--text-primary)", lineHeight: 1.8, letterSpacing: "0.05em", fontStyle: "italic" }}>
            {work.catchCopy}
          </p>
        </div>

        {/* メタ情報 */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", marginBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Clock size={12} color="var(--text-muted)" />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
              約{work.readingTime}分
            </span>
          </div>
          <time
            dateTime={work.publishedAt}
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.04em" }}
          >
            {formatDate(work.publishedAt)}
          </time>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {work.tags.map((tag) => (
              <span key={tag} style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", color: "var(--text-muted)", background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-subtle)", padding: "2px 7px", letterSpacing: "0.06em", borderRadius: "2px" }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* ツールバー：文字サイズ + シェア */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            padding: "12px 16px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "4px",
            marginBottom: "32px",
          }}
        >
          <FontSizeToggle />
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "7px 14px",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "0.75rem",
                background: "transparent",
                color: "var(--text-muted)",
                border: "1px solid var(--border-subtle)",
                cursor: "pointer",
                transition: "all 0.2s",
                borderRadius: "3px",
              }}
              aria-label="ブックマークに追加"
            >
              <Bookmark size={12} /> 保存
            </button>
            <ShareButtons title={work.title} slug={work.slug} />
          </div>
        </div>

        {/* あらすじ */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            padding: "20px",
            marginBottom: "36px",
            borderRadius: "4px",
          }}
        >
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", letterSpacing: "0.25em", color: "var(--accent-red)", textTransform: "uppercase", marginBottom: "10px" }}>
            SYNOPSIS
          </p>
          <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.88rem", color: "var(--text-primary)", lineHeight: 1.95, letterSpacing: "0.03em" }}>
            {work.summary}
          </p>
        </div>

        {/* 本文 */}
        <div style={{ marginBottom: "36px" }}>
          <NovelContent content={work.content} />
        </div>

        {/* 本文中間の関連作品 */}
        {midRelated.length > 0 && (
          <div
            style={{
              borderTop: "1px solid var(--border-subtle)",
              borderBottom: "1px solid var(--border-subtle)",
              padding: "28px 0",
              marginBottom: "36px",
            }}
          >
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.58rem", letterSpacing: "0.25em", color: "var(--accent-red)", textTransform: "uppercase", marginBottom: "16px" }}>
              SAME THEME
            </p>
            <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "16px", letterSpacing: "0.04em" }}>
              同じテーマの作品
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" }}>
              {midRelated.map((w) => (
                <WorkCard key={w.id} work={w} />
              ))}
            </div>
          </div>
        )}

        {/* リアクション */}
        <div
          style={{
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: "36px",
            marginBottom: "60px",
          }}
        >
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.6rem", letterSpacing: "0.25em", color: "var(--accent-red)", textTransform: "uppercase", marginBottom: "20px" }}>
            REACTIONS
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {DUMMY_COMMENTS.map((c) => (
              <div
                key={c.id}
                style={{
                  display: "flex",
                  gap: "12px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  padding: "14px",
                  borderRadius: "4px",
                }}
              >
                <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>{c.emoji}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Noto Serif JP', serif", fontSize: "0.82rem", color: "var(--text-primary)", lineHeight: 1.7, marginBottom: "6px", letterSpacing: "0.03em" }}>
                    {c.text}
                  </p>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", color: "var(--text-muted)" }}>{c.time}</span>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", color: "var(--text-muted)" }}>♥ {c.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* おすすめ作品 */}
      <div
        style={{
          background: "var(--bg-deep)",
          borderTop: "1px solid var(--border-subtle)",
          padding: "48px 20px",
        }}
      >
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.62rem", letterSpacing: "0.25em", color: "var(--accent-red)", textTransform: "uppercase", marginBottom: "8px" }}>
            RECOMMENDED
          </p>
          <h2 style={{ fontFamily: "'Shippori Mincho', 'Noto Serif JP', serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.04em", marginBottom: "24px" }}>
            次に読む作品
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" }}>
            {recommended.map((w) => (
              <WorkCard key={w.id} work={w} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
