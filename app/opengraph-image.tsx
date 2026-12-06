import { ImageResponse } from "next/og";

import { profile } from "@/lib/data";
import { colors, ogFonts } from "@/lib/og";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: colors.paper,
          color: colors.ink,
          fontFamily: "Shantell Sans",
        }}
      >
        <div style={{ display: "flex", fontSize: 128, lineHeight: 1 }}>Muhammad Hamza</div>
        <svg width="620" height="40" viewBox="0 0 300 24" style={{ marginTop: 8 }}>
          <path d="M4 16c60-9 130-13 200-10 30 1 60 4 92 9" fill="none" stroke={colors.coral} strokeWidth="5" strokeLinecap="round" />
        </svg>
        <div style={{ display: "flex", marginTop: 36, fontSize: 44 }}>
          <span style={{ background: colors.peach, padding: "0 12px" }}>{profile.headline}</span>
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 32, color: colors.pen }}>
          iOS SDKs · Full-stack platforms · ML systems · {profile.location}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
