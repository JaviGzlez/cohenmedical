import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Cohen Medical · Depósito dental y servicio técnico";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen que se ve al compartir la web por WhatsApp, LinkedIn, etc. */
export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#FBFBFD",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={260} height={241} alt="" />
        <div style={{ marginTop: 48, fontSize: 52, fontWeight: 600, color: "#1D1D1F", letterSpacing: -1 }}>
          Equipamos, mantenemos y reparamos tu clínica.
        </div>
        <div style={{ marginTop: 16, fontSize: 28, color: "#6E6E73" }}>Depósito dental y servicio técnico</div>
      </div>
    ),
    size
  );
}
