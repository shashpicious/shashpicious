import { ImageResponse } from "next/og";
import content from "@/content.json";

export const alt = content.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { hero } = content;
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#111111",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#9a9aa2",
          }}
        >
          {content.meta.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -2 }}>
            {hero.name}
          </div>
          <div style={{ fontSize: 40, marginTop: 12, color: "#6f6f78" }}>
            {hero.tagline}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
