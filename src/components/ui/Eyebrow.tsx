/** Gold on dark backgrounds; a darker gold on light ones so contrast stays ≥ 4.5:1. */
export function Eyebrow({
  children,
  onDark = false,
  className = "",
}: {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.2em] ${onDark ? "text-gold" : "text-[#7a5f1a]"} ${className}`}
    >
      {children}
    </p>
  );
}
