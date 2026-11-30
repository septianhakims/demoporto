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
