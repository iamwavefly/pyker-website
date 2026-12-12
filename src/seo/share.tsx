import type { CSSProperties } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { COINS, formatNgn } from "../data/coins";
import { MERCHANT_LOGOS } from "../data/merchantLogos";
import type { CardColor, CardNetwork } from "../data/cards";
import type { CoinRate } from "../hooks/useMarketTicker";
import type { SharePhoto, ShareSpec, ShareVisual } from "./shareSpec";

// Share images (og:image) for each page, drawn at build time by satori in
// scripts/prerender.mjs. Satori supports a subset of CSS: flexbox only, and
// every element with more than one child needs display: flex.

/** Images and other files the build loads from disk, as data URIs. */
export type ShareAssets = {
  logo: string;
  cardLogo: string;
  visa: string;
  mastercard: string;
  cards: Record<CardColor, string>;
  photos: Record<SharePhoto, string>;
  /** The card's contour lines, white on transparent. */
  contours: string;
};

const INK = "#0c0a1a";
const GREY = "#5f5c72";
const PRIMARY = "#6b4eff";
const LIME = "#d4f55c";

function svgUri(markup: string) {
  return `data:image/svg+xml;base64,${btoa(markup)}`;
}

function coinIcon(id: string, size: number) {
  const coin = COINS.find((c) => c.id === id);
  if (!coin) return null;
  let markup = renderToStaticMarkup(<coin.Icon size={size} />);
  // Satori needs the namespace to read an SVG as an image.
  if (!markup.includes("xmlns=")) markup = markup.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  return <img src={svgUri(markup)} width={size} height={size} />;
}

function merchantIcon(name: string, size: number) {
  const logo = MERCHANT_LOGOS[name];
  if (!logo) return null;
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${logo.color}"><path d="${logo.path}"/></svg>`;
  return <img src={svgUri(markup)} width={size} height={size} />;
}

/** The fonts have no naira sign, so it's drawn: an N with two bars. */
function NairaAmount({ value, size, color = INK }: { value: number; size: number; color?: string }) {
  const bar: CSSProperties = {
    position: "absolute",
    left: -size * 0.08,
    right: -size * 0.08,
    height: Math.max(3, size * 0.07),
    background: color,
  };
  return (
    <div style={{ display: "flex", alignItems: "baseline", fontSize: size }}>
      <div style={{ display: "flex", position: "relative", marginRight: size * 0.06 }}>
        N
        <div style={{ ...bar, top: size * 0.38 }} />
        <div style={{ ...bar, top: size * 0.56 }} />
      </div>
      {formatNgn(value).replace(/^₦/, "")}
    </div>
  );
}

function Card({
  color,
  network,
  assets,
  width = 400,
  style,
}: {
  color: CardColor;
  network: CardNetwork;
  assets: ShareAssets;
  width?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        display: "flex",
        position: "absolute",
        width,
        height: (width * 616) / 1080,
        borderRadius: 26,
        overflow: "hidden",
        boxShadow: "0 30px 60px -18px rgba(12, 10, 26, 0.6)",
        ...style,
      }}
    >
      <img src={assets.cards[color]} width={width} height={(width * 616) / 1080} style={{ position: "absolute", top: 0, left: 0 }} />
      <img src={assets.cardLogo} width={width * 0.19} style={{ position: "absolute", top: "10%", left: "6%" }} />
      <img
        src={network === "visa" ? assets.visa : assets.mastercard}
        width={width * (network === "visa" ? 0.13 : 0.11)}
        style={{ position: "absolute", top: "10%", right: "5%" }}
      />
      <div
        style={{
          position: "absolute",
          left: "6%",
          right: "6%",
          bottom: "9%",
          display: "flex",
          justifyContent: "space-between",
          color: "#fff",
          fontSize: width * 0.0425,
          letterSpacing: 1,
        }}
      >
        <span>•••• 7908</span>
        <span>12/29</span>
      </div>
    </div>
  );
}

type Theme = {
  panel: string;
  /** The same colour, see-through, for the fade into the photo. */
  clear: string;
  text: string;
  muted: string;
  /** The accent word sits on a marker. */
  marker: string;
  markerText: string;
  eyebrow: string;
  logo: "logo" | "cardLogo";
  texture: number;
  /** Where the fade into the photo turns see-through, as a share of its 300px. */
  fade: [number, number];
};

const THEMES: Record<"ink" | "indigo" | "lime", Theme> = {
  ink: {
    panel: "#120e2b",
    clear: "rgba(18, 14, 43, 0)",
    text: "#fff",
    muted: "rgba(255, 255, 255, 0.72)",
    marker: LIME,
    markerText: INK,
    eyebrow: LIME,
    logo: "cardLogo",
    texture: 0.09,
    fade: [18, 100],
  },
  indigo: {
    panel: "#5a3df5",
    clear: "rgba(90, 61, 245, 0)",
    text: "#fff",
    muted: "rgba(255, 255, 255, 0.82)",
    marker: LIME,
    markerText: INK,
    eyebrow: LIME,
    logo: "cardLogo",
    texture: 0.16,
    fade: [18, 100],
  },
  lime: {
    panel: LIME,
    clear: "rgba(212, 245, 92, 0)",
    text: INK,
    muted: "rgba(12, 10, 26, 0.72)",
    marker: PRIMARY,
    markerText: "#fff",
    eyebrow: "#3d2bb0",
    logo: "logo",
    texture: 0,
    // Lime tints the photo, so its edge is short and crisp.
    fade: [42, 56],
  },
};

function themeFor(visual: ShareVisual): Theme {
  if (visual.kind === "card") return THEMES.indigo;
  if (visual.kind === "bills") return THEMES.lime;
  return THEMES.ink;
}

/** The topic photo a page gets when its spec doesn't name one. */
function defaultPhoto(visual: ShareVisual): SharePhoto {
  switch (visual.kind) {
    case "card":
      return visual.merchant ? "online" : "card";
    case "bills":
      return "lagos";
    case "rate":
      if (visual.coinId === "bitcoin" || visual.coinId === "ethereum" || visual.coinId === "dogecoin") return visual.coinId;
      if (visual.coinId === "tether" || visual.coinId === "usd-coin") return "stablecoin";
      return "crypto";
    case "coins":
      return "crypto";
  }
}

// The photo fills the right of the image and fades into the title panel; the
// visual sits over its lower left, where the fade ends.
const PHOTO_X = 500;
const SEAM = 640;

function CardVisual({ visual, assets }: { visual: Extract<ShareVisual, { kind: "card" }>; assets: ShareAssets }) {
  const name = visual.merchant;
  const logo = name ? merchantIcon(name, 60) : null;
  return (
    <div style={{ display: "flex", position: "absolute", left: SEAM - 70, bottom: 0, width: 520, height: 330 }}>
      <Card color={visual.color} network={visual.network} assets={assets} width={330} style={{ left: 0, top: 104, transform: "rotate(-7deg)" }} />
      {logo && (
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 268,
            top: 50,
            width: 104,
            height: 104,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 28,
            background: "#fff",
            boxShadow: "0 24px 48px -16px rgba(12, 10, 26, 0.55)",
          }}
        >
          {logo}
        </div>
      )}
      {name && !logo && (
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 230,
            top: 60,
            padding: "18px 28px",
            borderRadius: 24,
            background: "#fff",
            fontFamily: "Clash Display",
            fontSize: 30,
            color: INK,
            boxShadow: "0 24px 48px -16px rgba(12, 10, 26, 0.55)",
          }}
        >
          {name}
        </div>
      )}
    </div>
  );
}

function RateVisual({ coinId, rate, date }: { coinId: string; rate: CoinRate | null; date: string }) {
  const coin = COINS.find((c) => c.id === coinId)!;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        position: "absolute",
        left: SEAM - 64,
        bottom: 56,
        width: 380,
        padding: "30px 32px 28px",
        borderRadius: 28,
        background: "#fff",
        boxShadow: "0 30px 60px -18px rgba(12, 10, 26, 0.55)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        {coinIcon(coin.id, 48)}
        <span style={{ marginLeft: 14, fontSize: 26, color: INK }}>1 {coin.symbol}</span>
      </div>
      {rate ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", marginTop: 20, fontFamily: "Clash Display", color: INK }}>
            <NairaAmount value={rate.price} size={rate.price >= 1e8 ? 42 : 48} />
          </div>
          <span style={{ marginTop: 10, fontSize: 19, color: GREY }}>
            {rate.source === "pyker" ? "Pyker rate" : "Market rate"} on {date}
          </span>
        </div>
      ) : (
        <span style={{ marginTop: 20, fontSize: 22, color: GREY }}>Live rate in the Pyker app</span>
      )}
    </div>
  );
}

function CashbackVisual() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        position: "absolute",
        left: SEAM - 56,
        bottom: 64,
        padding: "16px 28px 16px 16px",
        borderRadius: 999,
        background: "#fff",
        boxShadow: "0 24px 48px -16px rgba(12, 10, 26, 0.5)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 52,
          height: 52,
          borderRadius: 52,
          background: LIME,
          color: INK,
          fontFamily: "Clash Display",
          fontSize: 34,
        }}
      >
        +
      </div>
      <span style={{ marginLeft: 14, fontFamily: "Clash Display", fontSize: 30, color: INK }}>Cashback on every bill</span>
    </div>
  );
}

function Title({ title, accent, theme }: { title: string; accent?: string; theme: Theme }) {
  const size = title.length <= 24 ? 76 : title.length <= 34 ? 68 : title.length <= 48 ? 58 : 50;
  const at = accent ? title.indexOf(accent) : -1;
  const parts =
    at >= 0 && accent
      ? [title.slice(0, at), accent, title.slice(at + accent.length)]
      : [title, "", ""];
  const short = (accent?.length ?? 0) <= 18;
  const marked: CSSProperties = {
    padding: `0 ${size * 0.12}px`,
    marginLeft: -size * 0.06,
    borderRadius: size * 0.12,
    background: theme.marker,
    color: theme.markerText,
  };
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        fontFamily: "Clash Display",
        fontSize: size,
        lineHeight: 1.12,
        letterSpacing: -1.5,
        color: theme.text,
      }}
    >
      {/* Split into words so satori wraps the highlighted part with the rest. */}
      {parts.flatMap((part, p) =>
        // A short accent sits on one marker; a long one is just coloured.
        (p === 1 && short ? [part.replace(/ /g, "\u00a0")] : part.split(" "))
          .filter(Boolean)
          .map((word, i) => (
            <span
              key={`${p}-${i}`}
              style={{
                marginRight: size * 0.22,
                marginBottom: size * 0.04,
                ...(p === 1 ? (short ? marked : { color: theme.marker }) : {}),
              }}
            >
              {word}
            </span>
          )),
      )}
    </div>
  );
}

/** The 1200x630 share image for one page. */
export function ShareImage({
  spec,
  assets,
  rate,
  date,
}: {
  spec: ShareSpec;
  assets: ShareAssets;
  rate: CoinRate | null;
  date: string;
}) {
  const { visual } = spec;
  const theme = themeFor(visual);
  const photo = assets.photos[spec.photo ?? defaultPhoto(visual)];
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: 1200,
        height: 630,
        fontFamily: "Mona Sans",
        background: theme.panel,
      }}
    >
      {theme.texture > 0 && (
        <img
          src={assets.contours}
          width={820}
          height={616}
          style={{ position: "absolute", left: -260, top: 120, opacity: theme.texture, transform: "rotate(-12deg)" }}
        />
      )}
      <img src={photo} width={1200 - PHOTO_X} height={630} style={{ position: "absolute", top: 0, left: PHOTO_X }} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: PHOTO_X - 1,
          width: 300,
          height: 630,
          backgroundImage: `linear-gradient(90deg, ${theme.panel} 0%, ${theme.panel} ${theme.fade[0]}%, ${theme.clear} ${theme.fade[1]}%)`,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "absolute",
          top: 54,
          bottom: 50,
          left: 64,
          width: 560,
        }}
      >
        <img src={assets[theme.logo]} width={132} height={(132 * 233) / 674} />
        <div style={{ display: "flex", flexDirection: "column", marginTop: -16 }}>
          <span style={{ fontSize: 22, letterSpacing: 3, color: theme.eyebrow }}>
            {/* Upper-cased and non-breaking here: satori drops these spaces otherwise. */}
            {spec.eyebrow.toUpperCase().replace(/ /g, "\u00a0")}
          </span>
          {/* Narrower beside a rate card, which sits where a long title ends. */}
          <div style={{ display: "flex", marginTop: 18, maxWidth: !spec.plain && visual.kind === "rate" ? 500 : 560 }}>
            <Title title={spec.title} accent={spec.accent} theme={theme} />
          </div>
          {spec.subtitle && (
            <span style={{ marginTop: 18, fontSize: 25, lineHeight: 1.38, color: theme.muted, maxWidth: 470 }}>{spec.subtitle}</span>
          )}
        </div>
        <span style={{ fontSize: 21, color: theme.muted }}>usepyker.com</span>
      </div>

      {!spec.plain && visual.kind === "card" && <CardVisual visual={visual} assets={assets} />}
      {!spec.plain && visual.kind === "rate" && <RateVisual coinId={visual.coinId} rate={rate} date={date} />}
      {!spec.plain && visual.kind === "bills" && <CashbackVisual />}
    </div>
  );
}
