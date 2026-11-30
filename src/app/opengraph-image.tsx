import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/data/site";

// → gambar preview saat link website dibagikan (WhatsApp, LinkedIn, X, dll.)
export const alt = `${site.name} — Creative Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const root = process.cwd();
  const [anton, photo] = await Promise.all([
    readFile(path.join(root, "assets/fonts/Anton-Regular.ttf")),
    readFile(path.join(root, "public/images/septian.png")),
  ]);
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#141414",
          color: "#ebebeb",
          fontFamily: "Anton",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 30,
            letterSpacing: 1,
          }}
        >
          <span>{site.role.toUpperCase()}</span>
          <span>{site.name.toUpperCase()}</span>
        </div>

        <div
          style={{
            position: "absolute",
            top: 170,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            fontSize: 238,
            lineHeight: 1,
            color: "#e9e9e9",
          }}
        >
          PORTFOLIO
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          width={300}
          height={704}
          style={{ position: "absolute", left: 450, top: 150, filter: "grayscale(1)" }}
          alt=""
        />

        <div
          style={{
            position: "absolute",
            bottom: 44,
            right: 56,
            display: "flex",
            fontSize: 26,
            color: "#bdbdbd",
            letterSpacing: 1,
          }}
        >
          {site.tags.join(" • ").toUpperCase()}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }],
    }
  );
}
