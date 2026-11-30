import "server-only";
import fs from "node:fs";
import path from "node:path";

/** Returns the src if the file exists in /public, otherwise null (→ placeholder). */
export function publicImage(src?: string): string | null {
  if (!src) return null;
  const file = path.join(process.cwd(), "public", src);
  return fs.existsSync(file) ? src : null;
}

/** Same check for any file in /public (e.g. a CV PDF). */
export const publicFile = publicImage;

/** Natural width/height of a PNG or JPEG in /public (read from the file header). */
export function imageSize(src: string): { width: number; height: number } | null {
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public", src));
    // PNG: width/height live at bytes 16–23
    if (buf.toString("ascii", 1, 4) === "PNG") {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    // JPEG: walk the markers until a start-of-frame (SOF) segment
    if (buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i < buf.length) {
        if (buf[i] !== 0xff) return null;
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
        }
        i += 2 + len;
      }
    }
  } catch {}
  return null;
}
