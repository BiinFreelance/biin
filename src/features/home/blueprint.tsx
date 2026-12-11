import styles from "./construction.module.css";

export function Blueprint() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 580"
      preserveAspectRatio="xMidYMid slice"
      className={styles.blueprint}
      fill="none"
    >
      <path
        d="M36 96H608M36 440H608M116 36V550M498 36V550M116 96L498 440M498 96L116 440"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M36 238H608M36 362H608M300 36V550"
        stroke="currentColor"
        strokeWidth=".5"
      />
      <circle cx="116" cy="96" r="10" stroke="currentColor" />
      <circle cx="498" cy="440" r="10" stroke="currentColor" />
      <circle cx="300" cy="238" r="7" stroke="currentColor" />
    </svg>
  );
}
