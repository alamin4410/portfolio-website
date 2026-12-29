import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.profile.name} — ${portfolioData.profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0b1120 0%, #11192c 60%, #0f172a 100%)",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            color: "#2dd4bf",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              background: "#10b981",
            }}
          />
          <span>{portfolioData.profile.availability}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.1 }}>
            {portfolioData.profile.name}
          </div>
          <div style={{ fontSize: "34px", color: "#94a3b8", lineHeight: 1.3 }}>
            {portfolioData.profile.role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>{portfolioData.profile.email}</span>
          <span style={{ color: "#2dd4bf" }}>github.com/{portfolioData.profile.githubUsername}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
