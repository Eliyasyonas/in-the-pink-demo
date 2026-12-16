export default function Wordmark({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`wordmark${light ? " wordmark--light" : ""}${className ? ` ${className}` : ""}`}
    >
      in the pink
      <svg viewBox="0 0 140 10" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2.5 7.2C23 2.8 48 8.2 73 4.6c21-3 43-.8 64.5 1.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
