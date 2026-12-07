import localFont from "next/font/local";

/** Self-hosted variable fonts (from @fontsource-variable, OFL). next/font adds preload + metric-matched fallbacks to prevent layout shift. */
export const spaceGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-sg",
  weight: "300 700",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Arial"],
});

export const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Arial"],
});
