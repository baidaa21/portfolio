import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: "UJ" monogram in brand crimson. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#800015",
          color: "#ffffff",
          borderRadius: 14,
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: -2,
        }}
      >
        UJ
      </div>
    ),
    size
  );
}
