import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "Sulav Baral — Software engineer from Kathmandu, based in Ilmenau";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const data = await readFile(
    path.join(process.cwd(), "src/fonts/averta/id-averta-3.woff"),
  );
  const font = data.buffer.slice(
    data.byteOffset,
    data.byteOffset + data.byteLength,
  ) as ArrayBuffer;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#080808",
        padding: "64px",
        color: "#fafafa",
        fontFamily: "Averta",
      }}
    >
      <div style={{ display: "flex", fontSize: 28 }}>
        &lt;sb<span style={{ color: "#d5211b" }}>.</span>/&gt;
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 108, letterSpacing: "-5px" }}>
          Sulav Baral<span style={{ color: "#d5211b" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            color: "#b5b5b5",
            marginTop: 18,
          }}
        >
          Software engineer · Ilmenau, Germany / Kathmandu, Nepal
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          color: "#a3a3a3",
          borderTop: "1px solid #303030",
          paddingTop: 24,
        }}
      >
        <span>Web applications / APIs / TypeScript</span>
        <span>sulavbaral.com.np</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Averta", data: font, style: "normal", weight: 700 }],
    },
  );
}
