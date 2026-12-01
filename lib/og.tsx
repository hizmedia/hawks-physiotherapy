import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared 1200 x 630 link-preview image in Hawkes Physiotherapy's brand: the clinic's own
// photo under navy, the name as spaced capitals, an orange kicker, a condensed italic title,
// a raspberry bar and both clinic addresses. Rendered at build time.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function ogImage({
  kicker,
  title,
  subtitle,
  path,
  photo = "physio-treatment.jpg",
}: {
  kicker: string;
  title: string;
  subtitle: string;
  path: string;
  photo?: string;
}) {
  // Paths stay scoped to their folders so only these files are bundled with the image route.
  const [bold, medium, semibold, photoBuf] = await Promise.all([
    readFile(join(process.cwd(), "public", "fonts", "BarlowCondensed-BoldItalic.ttf")),
    readFile(join(process.cwd(), "public", "fonts", "BarlowCondensed-Medium.ttf")),
    readFile(join(process.cwd(), "public", "fonts", "BarlowCondensed-SemiBold.ttf")),
    readFile(join(process.cwd(), "public", "clinic-images", photo)),
  ]);
  const bg = `data:image/jpeg;base64,${photoBuf.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#252B4C", fontFamily: "Barlow" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(37,43,76,0.97) 0%, rgba(37,43,76,0.9) 58%, rgba(37,43,76,0.5) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ fontSize: 30, letterSpacing: 8, color: "#FFFFFF", fontWeight: 600 }}>HAWKES PHYSIOTHERAPY</div>
            <div style={{ width: 2, height: 28, backgroundColor: "rgba(255,255,255,0.35)" }} />
            <div style={{ fontSize: 22, letterSpacing: 4, color: "#FFAC4C", fontWeight: 500 }}>BY HIZMEDIA</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
            <div style={{ fontSize: 26, letterSpacing: 5, color: "#FFAC4C", textTransform: "uppercase", fontWeight: 600 }}>{kicker}</div>
            <div style={{ marginTop: 14, fontSize: title.length > 30 ? 76 : 92, lineHeight: 0.95, color: "#FFFFFF", fontWeight: 700, fontStyle: "italic", textTransform: "uppercase" }}>{title}</div>
            <div style={{ marginTop: 22, fontSize: 32, lineHeight: 1.3, color: "rgba(255,255,255,0.88)", fontWeight: 500 }}>{subtitle}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 64, height: 8, borderRadius: 4, backgroundColor: "#C04365" }} />
            <div style={{ fontSize: 26, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{`Talke ST7 1SB · Stoke ST4 4AP · hawkes-physiotherapy.hizmedia.com${path === "/" ? "" : path}`}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Barlow", data: medium, style: "normal", weight: 500 },
        { name: "Barlow", data: semibold, style: "normal", weight: 600 },
        { name: "Barlow", data: bold, style: "italic", weight: 700 },
      ],
    }
  );
}
