import "server-only";
import fs from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

export type Pose = {
  src: string;
  width: number;
  height: number;
  label: readonly string[];
  isDefault: boolean;
};

/** Reads width/height straight from a PNG header (bytes 16–23), no extra library needed. */
function pngSize(file: string): { width: number; height: number } | null {
  try {
    const fd = fs.openSync(file, "r");
    const buf = Buffer.alloc(24);
    fs.readSync(fd, buf, 0, 24, 0);
    fs.closeSync(fd);
    if (buf.toString("ascii", 1, 4) !== "PNG") return null;
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } catch {
    return null;
  }
}

/** Hero poses whose files actually exist, in left-to-right order. */
export function getPoses(): Pose[] {
  const found = site.poses
    .map((p): Pose | null => {
      const size = pngSize(path.join(process.cwd(), "public", p.image));
      if (!size) return null;
      return {
        src: p.image,
        ...size,
        label: p.label,
        isDefault: "isDefault" in p && p.isDefault === true,
      };
    })
    .filter((p): p is Pose => p !== null);

  // make sure exactly one pose is the default
  if (found.length && !found.some((p) => p.isDefault)) found[0].isDefault = true;
  return found;
}
