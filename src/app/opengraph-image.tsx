import { ImageResponse } from "next/og";

export const dynamic = "force-static";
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
          backgroundColor: "#050508",
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(16, 185, 129, 0.25), transparent 55%)",
          padding: "64px",
          color: "#f4f4f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(16, 185, 129, 0.16)",
              border: "2px solid rgba(16, 185, 129, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#34d399",
              fontSize: "26px",
              fontWeight: 800,
            }}
          >
            S
          </div>
          <span style={{ fontSize: "28px", fontWeight: 800 }}>Sahfee</span>
          <span
            style={{
              marginLeft: "12px",
              padding: "6px 14px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              background: "rgba(16, 185, 129, 0.12)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            open source · github.com/webthurwa/sahfee
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Stop Marketplace Photo Scams in 5 Seconds.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#a1a1aa",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Live Ed25519 photo authenticity, 64-bit perceptual hash screenshot
            armor, and single-use QR ownership transfers.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            fontSize: "20px",
            color: "#34d399",
            fontWeight: 600,
          }}
        >
          <span>Ed25519 + JWKS</span>
          <span>&bull;</span>
          <span>64-bit DCT pHash</span>
          <span>&bull;</span>
          <span>Zero Watermarks</span>
          <span>&bull;</span>
          <span>Zero Crypto/NFTs</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
