export function TrailMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 180 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M4 77.5 47 30l23 25 28-41 25 35 17-18 36 46.5" stroke="currentColor" strokeWidth="3" />
      <path d="M3 78h174" stroke="currentColor" strokeWidth="3" />
      <path d="m92 16 6 33-11 28 3-36 2-25Z" fill="currentColor" />
      <circle cx="92" cy="15" r="4" fill="currentColor" />
    </svg>
  );
}
