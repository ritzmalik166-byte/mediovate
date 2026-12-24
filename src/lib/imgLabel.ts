/** Readable alt/title text from an image path, e.g. "/a/icon-code-xml.svg" -> "Code xml". */
export function imgLabel(src: unknown): string {
  const s =
    typeof src === "string"
      ? src
      : ((src as { src?: string } | null)?.src ?? "");
  const name = (s.split("/").pop() ?? "")
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/^icon-/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return name ? name[0].toUpperCase() + name.slice(1) : "Mediovate";
}
