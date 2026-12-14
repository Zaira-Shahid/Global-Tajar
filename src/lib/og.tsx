import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Branded 1200×630 social-share image (navy, gold, division accent). */
export function ogImage({ eyebrow, title, sub, accent = "#C8A24A" }: { eyebrow: string; title: string; sub: string; accent?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg, #0F2A44 0%, #0A1D30 100%)", color: "#F4F1EA", padding: "64px 72px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 14, height: 56, background: accent, borderRadius: 4 }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 6, color: "#C8A24A" }}>GLOBAL TAJAR</div>
            <div style={{ fontSize: 22, letterSpacing: 4, color: "#9fb0c2" }}>{eyebrow.toUpperCase()}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.08, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 34, color: "#dbe3ec", maxWidth: 980, lineHeight: 1.3 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#9fb0c2" }}>
          <div>Leather · Premium Rice · Pink Himalayan Salt</div>
          <div style={{ color: "#C8A24A" }}>globaltajar.com</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
