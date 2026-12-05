import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";

// Social share preview (WhatsApp, LinkedIn, X, Facebook) for every page
// that doesn't define its own image.
export const runtime = "nodejs";
export const alt = "Arutech Consultancy Services LLP — AI, Apps, Web & Digital Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/images/logo-trimmed.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "70px 80px",
          background: "linear-gradient(135deg, #fff7ed 0%, #ffffff 55%, #fffbeb 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 4,
              color: "#ea580c",
              fontWeight: 700,
              marginBottom: 28,
            }}
          >
            AI · APPS · WEB · CLOUD · MARKETING
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#111827" }}>
            <span>Build Smart.</span>
            <span style={{ color: "#f97316" }}>Grow Fast.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#4b5563", marginTop: 30 }}>
            arutechconsultancy.com
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={340} height={293} alt="" style={{ objectFit: "contain" }} />
      </div>
    ),
    size
  );
}
