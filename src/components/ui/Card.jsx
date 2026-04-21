import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const base = "relative rounded-2xl overflow-hidden";
const variants = {
  surface: "bg-surface border border-[var(--border)]",
  glass: "glass",
  plain: "bg-transparent",
};

export default function Card({
  variant = "surface",
  hover = false,
  className,
  children,
  ...props
}) {
  return (
    <motion.div
      className={cn(base, variants[variant], className)}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
