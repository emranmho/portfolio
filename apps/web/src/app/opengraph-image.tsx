import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const alt = "Mohammodullah Emran, Software Engineer, Site Reliability";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
          color: "#17181a",
          padding: 72,
          borderBottom: "20px solid #1d4ed8",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>{profile.name}</div>
        <div style={{ display: "flex", marginTop: 8, fontSize: 30, color: "#5a5d62" }}>
          Software Engineer, Site Reliability
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            maxWidth: 960,
            fontSize: 80,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          I build and run production .NET systems on Azure.
        </div>
      </div>
    ),
    size,
  );
}
