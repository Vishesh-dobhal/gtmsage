import { ImageResponse } from "next/og";

// Share preview card (WhatsApp, LinkedIn, etc.). Applies to every page.
export const alt = "GTM Sage — Websites designed to convert visitors into customers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 80px",
          background: "#000000",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="72" height="72" viewBox="0 0 40 40" fill="none">
            <path
              d="M20 3C10.6 3 3 10.6 3 20s7.6 17 17 17c8.3 0 15.2-5.9 16.7-13.7a1.7 1.7 0 0 0-1.7-2H22.5a1.7 1.7 0 0 0-1.7 1.7v1.2c0 .9.8 1.7 1.7 1.7h6.2C27.3 30 24 32 20 32c-6.6 0-12-5.4-12-12S13.4 8 20 8c3.3 0 6.3 1.4 8.5 3.5.7.7 1.8.7 2.5 0l1.6-1.6c.7-.7.7-1.8 0-2.5A16.9 16.9 0 0 0 20 3Z"
              fill="#2FE37A"
            />
            <path d="M30 5c1 5-1 9-5 11 .2-4.4 2-8.4 5-11Z" fill="#2FE37A" opacity=".55" />
          </svg>
          <div style={{ display: "flex", marginLeft: 6, fontSize: 52, letterSpacing: "-0.04em" }}>TM Sage</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
          <div style={{ display: "flex" }}>Websites designed to convert</div>
          <div style={{ display: "flex", color: "#2FE37A" }}>visitors into customers.</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ display: "flex", color: "#a1a1aa" }}>Websites · Google Business Profile · SEO & GEO · Leads</div>
          <div style={{ display: "flex", background: "#2FE37A", color: "#000000", borderRadius: 999, padding: "14px 30px" }}>
            gtmsage.in
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
