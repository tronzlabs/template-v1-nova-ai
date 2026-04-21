import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export default function GradientOrbs({ className, variant = "hero" }) {
  if (variant === "hero") {
    return (
      <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
        <motion.div
          aria-hidden
          className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full blur-[110px] opacity-60"
          style={{ background: "radial-gradient(circle, #8B5CF6 0%, transparent 70%)" }}
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute top-20 right-[-120px] h-[460px] w-[460px] rounded-full blur-[120px] opacity-50"
          style={{ background: "radial-gradient(circle, #EC4899 0%, transparent 70%)" }}
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-120px] left-1/3 h-[380px] w-[380px] rounded-full blur-[120px] opacity-45"
          style={{ background: "radial-gradient(circle, #06B6D4 0%, transparent 70%)" }}
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
  }
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[680px] rounded-full blur-[110px] opacity-40"
        style={{ background: "radial-gradient(ellipse, #8B5CF6 0%, #EC4899 50%, transparent 80%)" }}
      />
    </div>
  );
}
