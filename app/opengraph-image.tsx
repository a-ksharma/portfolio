import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";

export const alt = `${profile.name} portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const hostLabel = siteConfig.siteUrl.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          color: "#16202A",
          padding: "72px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "6px",
            backgroundColor: "#0B6E69",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 400,
              lineHeight: 1.4,
              color: "#56636F",
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #D9DEE3",
            paddingTop: "28px",
            fontSize: 24,
            color: "#56636F",
          }}
        >
          <span>{hostLabel}</span>
          <span>NIT Hamirpur</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
