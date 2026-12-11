import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — Measured Viral Distribution`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F5EE",
          color: "#141413",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #DDD8CA",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg viewBox="0 0 512 512" width="38" height="38">
              <rect x="16" y="16" width="480" height="480" rx="108" fill="#141413" />
              <circle cx="132" cy="256" r="42" fill="#E0724E" />
              <path
                d="M 204.7 163.0 C 233.3 185.4 250.0 219.7 250.0 256.0 C 250.0 292.3 233.3 326.6 204.7 349.0"
                fill="none"
                stroke="#F7F5EE"
                strokeWidth="34"
                strokeLinecap="round"
              />
              <path
                d="M 267.2 105.9 C 309.7 144.2 334.0 198.8 334.0 256.0 C 334.0 313.2 309.7 367.8 267.2 406.1"
                fill="none"
                stroke="#F7F5EE"
                strokeWidth="30"
                strokeLinecap="round"
              />
              <path
                d="M 357.4 79.9 C 396.7 130.2 418.0 192.2 418.0 256.0 C 418.0 319.8 396.7 381.8 357.4 432.1"
                fill="none"
                stroke="#B6B1A6"
                strokeWidth="26"
                strokeLinecap="round"
              />
            </svg>
            <span style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              {siteConfig.domain}
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#54514B" }}>
            Distribution Research & Creative Systems
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Virality treated as an engineering discipline.
          </div>
          <div style={{ fontSize: "26px", lineHeight: 1.45, color: "#54514B" }}>
            Short-form retention production, micro-creator seeding cascades, and whitelisted
            paid amplification.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #DDD8CA",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#54514B",
          }}
        >
          <span>TikTok · Instagram Reels · YouTube Shorts · GEO</span>
          <span style={{ color: "#B84A27", fontWeight: 600 }}>viralmarketingagency.xyz</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
