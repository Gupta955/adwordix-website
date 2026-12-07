import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card renderer (uses the built-in font, no network fetch). */
export function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#080B16", color: "white", position: "relative" }}>
        <div style={{ position: "absolute", right: -160, top: -160, width: 640, height: 640, borderRadius: 9999, background: "radial-gradient(circle, rgba(102,92,255,.55), transparent 65%)", display: "flex" }} />
        <div style={{ position: "absolute", left: -120, bottom: -220, width: 560, height: 560, borderRadius: 9999, background: "radial-gradient(circle, rgba(0,213,255,.3), transparent 65%)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(135deg,#9B7BFF,#665CFF,#00D5FF)", display: "flex" }} />
          Adwordix
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#00D5FF", display: "flex" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 58 : 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000, display: "flex" }}>{title}</div>
        </div>
        <div style={{ fontSize: 24, color: "#A7AEC0", display: "flex" }}>India&apos;s AI-Powered Digital Growth Agency</div>
      </div>
    ),
    ogSize,
  );
}
