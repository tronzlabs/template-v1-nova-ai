import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const base =
  "relative inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-brand disabled:opacity-50 disabled:pointer-events-none select-none";

const sizes = {
  sm: "px-3.5 h-9 text-sm",
  md: "px-5 h-11 text-sm",
  lg: "px-7 h-12 text-base",
  xl: "px-8 h-14 text-base",
  icon: "h-10 w-10 p-0",
};

const variants = {
  primary:
    "text-white grad-purple-pink shadow-[0_10px_30px_-10px_rgba(139,92,246,0.55)] hover:shadow-[0_14px_44px_-12px_rgba(236,72,153,0.6)]",
  secondary:
    "bg-surface text-primary border border-[var(--border)] hover:border-[color:var(--color-brand-purple)]/50 hover:text-primary",
  ghost:
    "bg-transparent text-primary hover:bg-[var(--surface-2)]",
  outline:
    "bg-transparent text-primary border border-[var(--border)] hover:border-[color:var(--color-brand-purple)]/60",
  cyan:
    "text-white grad-blue-cyan shadow-[0_10px_30px_-10px_rgba(6,182,212,0.55)] hover:shadow-[0_14px_44px_-12px_rgba(59,130,246,0.6)]",
  danger:
    "bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500/20",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  iconLeft,
  iconRight,
  type = "button",
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(base, sizes[size], variants[variant], className)}
      {...props}
    >
      {iconLeft ? <span className="shrink-0">{iconLeft}</span> : null}
      <span>{children}</span>
      {iconRight ? <span className="shrink-0">{iconRight}</span> : null}
    </motion.button>
  );
}
