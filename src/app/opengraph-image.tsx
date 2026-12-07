import { renderOg, ogSize } from "@/lib/og";

export const alt = "Adwordix — We engineer digital growth";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "AI-Powered SEO · GEO · AEO", title: "We engineer digital growth." });
}
