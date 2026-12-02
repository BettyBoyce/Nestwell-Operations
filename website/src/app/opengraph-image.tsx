import { ImageResponse } from "next/og";

export const alt = "Nestwell Stays: furnished month-to-month homes in Salem, Oregon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F4EEE3", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 72, background: "#B87333" }} />
          <div style={{ fontSize: 44, color: "#1F2B29" }}>Nestwell Stays</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, color: "#1F2B29", lineHeight: 1.05 }}>A calm place to land</div>
          <div style={{ fontSize: 76, color: "#C8553A", fontStyle: "italic", lineHeight: 1.05 }}>while life gets sorted.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 28, color: "#2F4E3D", fontFamily: "sans-serif" }}>
          <div>Furnished month-to-month · Insurance housing · Salem, Oregon</div>
          <div style={{ width: 70, height: 70, background: "#C8553A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, borderRadius: 8 }}>N</div>
        </div>
      </div>
    ),
    size,
  );
}
