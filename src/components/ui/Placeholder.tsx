import clsx from "clsx";

const tone = {
  leather: "from-[#7a4a2a] to-[#3b2415]",
  rice: "from-[#5e7f3a] to-[#2c4018]",
  salt: "from-[#d98c8c] to-[#9c5555]",
  honey: "from-[#d99a24] to-[#80500d]",
};

export function Placeholder({
  label,
  division,
  className,
}: {
  label: string;
  division: keyof typeof tone;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} — photo coming soon`}
      className={clsx(
        "relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br p-4 text-center text-cream",
        tone[division],
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #fff 0, transparent 40%), repeating-linear-gradient(45deg, transparent 0 14px, rgba(255,255,255,.12) 14px 15px)",
        }}
      />
      <span className="relative font-display text-lg font-semibold md:text-xl">
        {label}
      </span>
      <span className="relative text-[11px] uppercase tracking-[0.2em] text-cream/80">
        Photo coming soon
      </span>
    </div>
  );
}
