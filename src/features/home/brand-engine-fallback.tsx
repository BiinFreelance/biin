import { LogoAssembled } from "@/components/brand/logo-parts";
import { Blueprint } from "./blueprint";
import styles from "./construction.module.css";

export function BrandEngineFallback() {
  return (
    <div
      className={styles.engine}
      aria-label="BIIN builds digital products and grows brands"
    >
      <Blueprint />
      <div className={styles.engineInner}>
        <div className={styles.engineTop}>
          <span className="eyebrow">The BIIN engine</span>
          <span className="eyebrow">Build / Grow</span>
        </div>
        <LogoAssembled
          className={`${styles.engineLogo} ${styles.flightLogo}`}
        />
        <div className={styles.engineCards}>
          <div className={styles.engineCardGrid}>
            <div className={styles.engineCard}>
              <span className="eyebrow text-muted">01 / Build</span>
              <strong>Digital products with purpose.</strong>
              <span className="text-muted">
                Engineering · Cloud · Automation
              </span>
            </div>
            <div className={styles.engineCard}>
              <span className="eyebrow text-muted">02 / Grow</span>
              <strong>Measured growth.</strong>
              <span className="text-muted">SEO · Performance · Brand</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
