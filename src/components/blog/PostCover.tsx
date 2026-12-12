import VirtualCard from "../ui/VirtualCard";
import { ShieldCheckIcon } from "../icons";
import { COINS } from "../../data/coins";
import type { PostCover as Cover } from "../../content/blog/types";
import type { SharePhoto } from "../../seo/shareSpec";
import styles from "./Blog.module.css";

// A post's cover is its topic photo, faded into a brand colour on the left,
// with the Pyker element it's about (a coin, the card, a shield) on top.
export default function PostCover({ cover, photo, className }: { cover: Cover; photo: SharePhoto; className?: string }) {
  const fade = cover.kind === "card" ? styles.fadeIndigo : cover.kind === "art" ? null : styles.fadeInk;
  return (
    <span className={`${styles.cover} ${styles.photoCover} ${className ?? ""}`}>
      <img className={styles.coverPhoto} src={`/blog-photos/${photo}.webp`} alt="" loading="lazy" />
      {fade && <span className={`${styles.coverFade} ${fade}`} />}
      {cover.kind === "shield" ? (
        <span className={styles.coverIcon}>
          <ShieldCheckIcon width={40} height={40} />
        </span>
      ) : cover.kind === "card" ? (
        <span className={styles.coverCard}>
          <VirtualCard color={cover.color} network={cover.network} />
        </span>
      ) : cover.kind === "coins" ? (
        <span className={styles.coverCoins}>
          {cover.ids.map((id) => {
            const coin = COINS.find((c) => c.id === id);
            return coin ? (
              <span key={id} className={styles.coverCoin}>
                <coin.Icon size={cover.ids.length > 1 ? 44 : 56} />
              </span>
            ) : null;
          })}
        </span>
      ) : null}
    </span>
  );
}
