import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name}: ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link-preview card shown when the portfolio URL is shared (LinkedIn, Slack, X, email). */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0b0d",
          color: "#ededef",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#ededef",
              color: "#0b0b0d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            GA
          </div>
          <div style={{ fontSize: 26, color: "#8d8d96" }}>Open to remote roles</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ fontSize: 48, color: "#c6f65a", marginTop: 8 }}>{profile.title}</div>
        </div>
        <div style={{ fontSize: 26, color: "#8d8d96" }}>TypeScript · Next.js · React Native / Expo · NestJS · MongoDB</div>
      </div>
    ),
    size,
  );
}
