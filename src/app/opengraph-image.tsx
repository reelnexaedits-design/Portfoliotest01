import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Alex Rivera — Brand & UI/UX Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080808",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Orange glow */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "#f97316",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 700,
              color: "white",
            }}
          >
            A
          </div>
          <span style={{ color: "white", fontSize: "20px", fontWeight: 600 }}>Alex Rivera</span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "72px",
            fontWeight: 700,
            color: "white",
            lineHeight: 1.05,
            letterSpacing: "-2px",
            margin: "0 0 24px 0",
            maxWidth: "750px",
          }}
        >
          Brand & UI/UX{" "}
          <span style={{ color: "#f97316" }}>Designer</span>
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "rgba(255,255,255,0.5)",
            margin: "0 0 48px 0",
            maxWidth: "600px",
            lineHeight: 1.5,
          }}
        >
          Crafting seamless digital experiences that connect and convert.
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "40px" }}>
          {[["120+", "Projects"], ["85+", "Clients"], ["7+", "Years"]].map(([val, label]) => (
            <div key={label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "32px", fontWeight: 700, color: "#f97316" }}>{val}</span>
              <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "2px" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
