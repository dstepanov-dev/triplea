export default function Crosshair({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={`pointer-events-none text-white/30 ${className}`}
      fill="none"
    >
      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="0.6" />
      <path d="M16 2 V10 M16 22 V30 M2 16 H10 M22 16 H30" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="16" cy="16" r="0.8" fill="currentColor" />
    </svg>
  );
}
