import type { CardColor, CardNetwork } from "../data/cards";

// What each page's share image shows. The image itself is drawn at build time
// (src/seo/share.tsx), so this file stays light enough for the browser bundle.

export type ShareVisual =
  | { kind: "card"; color: CardColor; network: CardNetwork; merchant?: string }
  | { kind: "rate"; coinId: string }
  | { kind: "coins"; ids?: string[] }
  | { kind: "bills" };

/** Topic photos in scripts/share/photos (sources in SOURCES.md). */
export const SHARE_PHOTOS = [
  "bitcoin", "ethereum", "dogecoin", "crypto", "stablecoin", "calculator", "card", "online",
  "meter", "meters", "bulb", "tv", "phone", "lagos", "worried", "sofa",
] as const;
export type SharePhoto = (typeof SHARE_PHOTOS)[number];

export type ShareSpec = {
  eyebrow: string;
  title: string;
  /** Part of the title to highlight, as it appears in the title. */
  accent?: string;
  subtitle?: string;
  visual: ShareVisual;
  /** The photo beside the title. Omit to pick one from the visual. */
  photo?: SharePhoto;
  /** Show the photo alone, without the visual over it. */
  plain?: boolean;
};

export function shareImagePath(path: string) {
  return `/share/${path === "/" ? "home" : path.slice(1).replace(/\//g, "--")}.png`;
}
