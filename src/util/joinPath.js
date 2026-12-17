// Browser-safe replacement for path.join on relative URL segments.
export default function joinPath(...segments) {
  return segments
    .filter((s) => s !== undefined && s !== null && s !== "")
    .join("/")
    .replace(/\/{2,}/g, "/");
}
