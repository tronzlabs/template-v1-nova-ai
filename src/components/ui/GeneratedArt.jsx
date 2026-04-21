import { cn } from "@/lib/cn";

/**
 * GeneratedArt renders a lightweight generative-looking SVG using gradients and
 * orbital / geometric shapes. It's 100% offline and each `seed` yields a unique
 * composition, so dashboards look vibrant without needing external images.
 */
export default function GeneratedArt({
  from = "#8B5CF6",
  via = "#EC4899",
  to = "#06B6D4",
  seed = 1,
  className,
  label,
  ratio = "square",
}) {
  const ratios = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    vertical: "aspect-[9/16]",
  };
  const r = (n) => ((Math.sin(seed * 9301 + n * 49297) + 1) / 2); // deterministic 0-1
  const shapes = Array.from({ length: 6 }, (_, i) => {
    const cx = 10 + r(i + 1) * 80;
    const cy = 10 + r(i + 4) * 80;
    const rad = 6 + r(i + 7) * 22;
    return { cx, cy, rad, opacity: 0.15 + r(i + 11) * 0.35 };
  });

  return (
    <div className={cn("relative overflow-hidden rounded-2xl", ratios[ratio], className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`g-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="55%" stopColor={via} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
          <radialGradient id={`r-${seed}`} cx="0.25" cy="0.25" r="0.9">
            <stop offset="0%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <filter id={`b-${seed}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <rect width="100" height="100" fill={`url(#g-${seed})`} />
        <g filter={`url(#b-${seed})`}>
          {shapes.map((s, i) => (
            <circle
              key={i}
              cx={s.cx}
              cy={s.cy}
              r={s.rad}
              fill="white"
              fillOpacity={s.opacity}
            />
          ))}
        </g>
        <rect width="100" height="100" fill={`url(#r-${seed})`} />
      </svg>
      {label && (
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-white/85">
          <span className="rounded-full bg-black/30 px-2 py-0.5 backdrop-blur">{label}</span>
        </div>
      )}
    </div>
  );
}
