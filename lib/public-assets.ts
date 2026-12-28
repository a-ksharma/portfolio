import fs from "node:fs";
import path from "node:path";

export function publicAssetExists(publicRelativePath?: string): boolean {
  if (!publicRelativePath || !publicRelativePath.trim()) {
    return false;
  }
  const normalized = publicRelativePath.trim().replace(/^\/+/, "");
  const publicDir = path.resolve(process.cwd(), "public");
  const resolved = path.resolve(publicDir, normalized);
  if (!resolved.startsWith(publicDir + path.sep)) {
    return false;
  }
  try {
    return fs.statSync(resolved).isFile();
  } catch {
    return false;
  }
}

export function hasNonEmptyUrl(url?: string): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}
