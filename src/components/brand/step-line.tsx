export function StepLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 34"
      preserveAspectRatio="none"
      className={className}
      fill="none"
    >
      <path d="M0 8H220V28H780V8H1000" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
