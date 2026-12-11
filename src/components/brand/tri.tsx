export function Tri({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={className}
      fill="currentColor"
    >
      <path d="M20 0v20H0L20 0Z" />
    </svg>
  );
}
