/**
 * Readable alt/title text from an image path, used for icons and decorative
 * artwork so every image carries a description.
 * "/assets/x/technology/swift.svg" -> "Swift logo", "icon-code-xml.svg" -> "Code xml icon".
 */
const NAMES: Record<string, string> = {
  nodejs: "Node.js",
  "react-chip": "React",
  "react-native": "React Native",
  php: "PHP",
  aws: "AWS",
  mysql: "MySQL",
  mongodb: "MongoDB",
  "twitter-x": "X (Twitter)",
  linkedin: "LinkedIn",
  wordpress: "WordPress",
  vue: "Vue.js",
  "ai-visual": "AI assistant visual",
  "influencer_marketing_2": "Influencer marketing campaign",
  "ecommerce-retail": "E-commerce and retail",
  "finance-banking": "Finance and banking",
  "travel-hospitality": "Travel and hospitality",
  "real-estate": "Real estate",
};

export function imgLabel(src: unknown): string {
  const path =
    typeof src === "string" ? src : ((src as { src?: string } | null)?.src ?? "");
  const file = (path.split("/").pop() ?? "").replace(/\.[a-z0-9]+$/i, "");
  if (!file) return "Mediovate";
  const isIcon = file.startsWith("icon-");
  const key = file.replace(/^icon-/, "");
  const words =
    NAMES[key] ??
    key.replace(/[-_]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  const decorative = /star|glow|eyebrow|dot|chevron|arrow/.test(key);
  if (!decorative && /\/technology\//.test(path) || /\/social\/|linkedin|instagram|facebook|twitter/.test(path))
    return `${words} logo`;
  return isIcon ? `${words} icon` : words;
}
