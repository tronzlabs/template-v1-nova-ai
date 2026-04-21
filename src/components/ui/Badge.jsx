import { cn } from "@/lib/cn";

const variants = {
  default: "bg-[var(--surface-2)] text-secondary border border-[var(--border)]",
  purple: "bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/25",
  pink: "bg-[#EC4899]/10 text-[#EC4899] border border-[#EC4899]/25",
  cyan: "bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/25",
  blue: "bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/25",
  gradient: "text-white grad-purple-pink border-transparent",
};

export default function Badge({ children, variant = "default", className, icon }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 h-6 rounded-full text-xs font-medium tracking-wide",
        variants[variant],
        className,
      )}
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      {children}
    </span>
  );
}
