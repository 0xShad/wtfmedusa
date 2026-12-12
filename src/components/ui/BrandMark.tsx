interface BrandMarkProps {
  className?: string;
}

/**
 * Custom geometric "Redacted Record / Lock-Frame" brand mark.
 * Minimal 1px editorial framing in currentColor with a single crimson accent dot.
 */
export function BrandMark({ className = "size-5" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Crisp outer archival frame */}
      <rect
        x="2.75"
        y="2.75"
        width="18.5"
        height="18.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Redacted record lines */}
      <line
        x1="6.5"
        y1="8.5"
        x2="13.5"
        y2="8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <line
        x1="6.5"
        y1="12.5"
        x2="17.5"
        y2="12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <line
        x1="6.5"
        y1="16.5"
        x2="11.5"
        y2="16.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Single restrained editorial crimson verification dot */}
      <rect x="15.25" y="7" width="2.75" height="2.75" fill="#b3262d" />
    </svg>
  );
}
