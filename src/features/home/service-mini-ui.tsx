import { MiniUiActivation } from "./mini-ui-activation";
import styles from "./home.module.css";

export function ServiceMiniUi({ slug }: { slug: string }) {
  if (slug === "web-app-development")
    return (
      <MiniUiActivation>
        <div className={styles.miniBrowser}>
          <div className={styles.miniBrowserBar}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.miniHeroBlock} />
          <div className={styles.miniBlockRow}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </MiniUiActivation>
    );
  if (slug === "cloud-devops")
    return (
      <MiniUiActivation>
        <div className={styles.miniPipeline}>
          <span>Build</span>
          <i />
          <span>Test</span>
          <i />
          <span>Deploy ✓</span>
        </div>
      </MiniUiActivation>
    );
  if (slug === "seo-content")
    return (
      <MiniUiActivation>
        <div className={styles.miniSerp}>
          <span className={styles.miniSearchBar}>Search results</span>
          <span className={styles.miniSerpRow}>Result 03 · Example</span>
          <span className={styles.miniSerpRow}>Result 02 · Example</span>
          <strong className={styles.miniSerpWinner}>BIIN · Result 01</strong>
        </div>
      </MiniUiActivation>
    );
  if (slug === "performance-marketing")
    return (
      <MiniUiActivation>
        <div className={styles.miniBars}>
          <span />
          <span />
          <span />
          <span />
          <span />
          <svg viewBox="0 0 180 80" preserveAspectRatio="none">
            <path
              d="M0 68L45 55 86 61 126 32 180 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </div>
      </MiniUiActivation>
    );
  if (slug === "social-brand")
    return (
      <MiniUiActivation>
        <div className={styles.miniPhone}>
          <div className={styles.miniReels}>
            <span>01</span>
            <span>02</span>
            <span>03</span>
          </div>
        </div>
      </MiniUiActivation>
    );
  return (
    <MiniUiActivation>
      <div className={styles.miniAi}>
        <span>What could we automate?</span>
        <span>Let&apos;s connect the steps.</span>
        <svg viewBox="0 0 150 30">
          <path
            d="M0 5H56V25H150"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </div>
    </MiniUiActivation>
  );
}
