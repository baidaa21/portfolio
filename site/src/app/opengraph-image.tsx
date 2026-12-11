import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#190306",
          padding: 72,
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#22c55e" }} />
          {site.availableText}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            {site.fullName.toUpperCase()}
          </div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#e0475f" }}>{site.role}</div>
        </div>
        <div style={{ fontSize: 26, color: "#a88d90" }}>{site.url.replace("https://", "")}</div>
      </div>
    ),
    size
  );
}
