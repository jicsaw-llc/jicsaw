// The Jicsaw J (brand/jicsaw-mark.svg is the master).
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={(size * 660) / 884} height={size} viewBox="182 70 660 884" aria-hidden="true" className="block">
      <path fill="#2E5E3E" d="M182 623A330 330 0 0 0 842 623H627.5A115.5 115.5 0 0 1 396.5 623Z" />
      <circle fill="#8FB04E" cx="289.5" cy="623" r="107.5" />
      <rect fill="#8FB04E" x="627" y="70" width="215" height="660.5" rx="107.5" />
    </svg>
  );
}
