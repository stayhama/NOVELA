import Image from "next/image";

interface Props {
  content: string;
}

// [[illust:ファイル名.jpg]] または [[illust:ファイル名.jpg:キャプション]] をパース
const ILLUST_RE = /^\[\[illust:([^\]:]+)(?::([^\]]*))?\]\]$/;

export default function NovelContent({ content }: Props) {
  const blocks = content.split(/\n\n/).filter((b) => b.trim() !== "");

  return (
    <div className="prose-novel">
      {blocks.map((block, i) => {
        const match = block.trim().match(ILLUST_RE);
        if (match) {
          const src = match[1].trim();
          const caption = match[2]?.trim() || "";
          return (
            <figure
              key={i}
              style={{
                margin: "2.4em 0",
                padding: 0,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  borderRadius: "4px",
                  overflow: "hidden",
                  background: "var(--bg-card)",
                  border: "1px solid rgba(157,79,106,0.15)",
                }}
              >
                <Image
                  src={`/illustrations/${src}`}
                  alt={caption || "挿絵"}
                  width={720}
                  height={480}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "cover",
                  }}
                />
              </div>
              {caption && (
                <figcaption
                  style={{
                    marginTop: "10px",
                    fontFamily: "'Noto Serif JP', serif",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.05em",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  {caption}
                </figcaption>
              )}
            </figure>
          );
        }

        return <p key={i}>{block}</p>;
      })}
    </div>
  );
}
