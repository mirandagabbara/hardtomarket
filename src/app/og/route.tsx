import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Per-page social preview image: /og?t=<title>&k=<kicker>
export const runtime = "nodejs";

const fontDir = path.join(process.cwd(), "public", "fonts");
const fonts = Promise.all([
  readFile(path.join(fontDir, "anton-latin-400-normal.woff")),
  readFile(path.join(fontDir, "archivo-latin-500-normal.woff")),
]);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("t") || "Growth marketing and ads for RUO peptide brands").slice(0, 120);
  const kicker = (searchParams.get("k") || "Peptide marketing agency").slice(0, 40);
  const [anton, archivo] = await fonts;
  const size = title.length > 70 ? 64 : title.length > 45 ? 76 : 92;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#08090A", padding: "60px 72px", fontFamily: "Archivo", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 10, background: "#E5141B", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", fontFamily: "Anton", fontSize: 36, textTransform: "uppercase", color: "#FFFFFF" }}>
          <span style={{ background: "#E5141B", color: "#08090A", padding: "0 10px", marginRight: 10 }}>HARD</span>TO MARKET
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1040 }}>
          <div style={{ display: "flex", fontSize: 28, color: "#FF4A4F", marginBottom: 18 }}>{kicker}</div>
          <div style={{ display: "flex", fontFamily: "Anton", fontSize: size, lineHeight: 1.02, textTransform: "uppercase", color: "#FFFFFF" }}>{title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#8B8F98" }}>hardtomarket.com</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Anton", data: anton, weight: 400, style: "normal" },
        { name: "Archivo", data: archivo, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400" },
    },
  );
}
