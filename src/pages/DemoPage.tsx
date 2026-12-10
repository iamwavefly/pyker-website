import { useRef } from "react";
import PageIntro from "../components/ui/PageIntro";
import Container from "../components/ui/Container";
import StoreButtons from "../components/ui/StoreButtons";
import styles from "./DemoPage.module.css";

const VIDEO = "/demo/pyker-walkthrough.mp4";
const POSTER = "/demo/pyker-walkthrough-poster.jpg";

/** Where each part of the walkthrough starts, in seconds. */
const CHAPTERS = [
  { at: 7.6, label: "Sell crypto for naira" },
  { at: 27.7, label: "Get a virtual dollar card" },
  { at: 47.3, label: "Pay bills with cashback" },
];

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function DemoPage() {
  const video = useRef<HTMLVideoElement>(null);

  const jump = (at: number) => {
    const el = video.current;
    if (!el) return;
    el.currentTime = at;
    void el.play().catch(() => {});
  };

  return (
    <>
      <PageIntro
        eyebrow="Product demo"
        title="See Pyker in one minute"
        description="A walkthrough of the real app: selling crypto for naira, getting a virtual dollar card and paying bills with cashback."
      />

      <section className={styles.section}>
        <Container>
          <div className={styles.frame}>
            <video
              ref={video}
              className={styles.video}
              src={VIDEO}
              poster={POSTER}
              controls
              playsInline
              preload="metadata"
              aria-label="Pyker product walkthrough"
            />
          </div>

          <div className={styles.below}>
            <ol className={styles.chapters}>
              {CHAPTERS.map((c) => (
                <li key={c.at}>
                  <button type="button" className={styles.chapter} onClick={() => jump(c.at)}>
                    <span className={styles.time}>{time(c.at)}</span>
                    {c.label}
                  </button>
                </li>
              ))}
            </ol>
            <StoreButtons />
          </div>
        </Container>
      </section>
    </>
  );
}
