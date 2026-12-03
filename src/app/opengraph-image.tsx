import { ImageResponse } from "next/og";
import { socials } from "@/data/socials";

export const alt = "Azizul Hakim — Junior Full-Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Statically prerendered social card; no remote fonts or images. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0A0A0B",
          color: "#EDEDED",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#10B981", fontSize: 28, letterSpacing: 4 }}>
          {"</> PORTFOLIO"}
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 92, fontWeight: 800, letterSpacing: -4 }}>
          AZIZUL <span style={{ color: "#10B981" }}>HAKIM</span>
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 36, color: "#8B8B93" }}>
          {socials.role}
        </div>
      </div>
    ),
    size,
  );
}
