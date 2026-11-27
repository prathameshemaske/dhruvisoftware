import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Dhruvi Software Solutions — Custom Software, Web & Mobile App Development";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logoPromise = readFile(
  join(process.cwd(), "public", "brand-symbol.png"),
  "base64"
).then((buf) => `data:image/png;base64,${buf}`);

export default async function OpenGraphImage() {
  const logoSrc = await logoPromise;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f8fafc",
          padding: "64px 72px",
          borderTop: "12px solid #0369a1",
          color: "#0f172a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Dhruvi Software Solutions"
            width={64}
            height={72}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#0f172a" }}>
              Dhruvi Software Solutions
            </span>
            <span style={{ fontSize: 18, color: "#0369a1", fontWeight: 600 }}>
              www.dhruvisoftwaresolutions.com
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.15,
              color: "#0f172a",
              maxWidth: "980px",
            }}
          >
            Custom Software, Web & Mobile App Development
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#334155",
              maxWidth: "920px",
            }}
          >
            Full-stack React, Next.js, Node.js, React Native & PostgreSQL
            engineering. Builders of Neojan and Talentgate.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #cbd5e1",
            paddingTop: "24px",
            fontSize: 20,
            color: "#475569",
          }}
        >
          <span>Custom Software · Web Applications · Mobile Apps · SaaS</span>
          <span style={{ color: "#0369a1", fontWeight: 700 }}>
            100% Source Code & IP Ownership
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
