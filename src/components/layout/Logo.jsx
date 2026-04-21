import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

export default function Logo({ className, to = "/", size = "md" }) {
  const sizes = {
    sm: { text: "text-lg", box: "h-7 w-7", icon: 14 },
    md: { text: "text-xl", box: "h-8 w-8", icon: 16 },
    lg: { text: "text-2xl", box: "h-10 w-10", icon: 20 },
  };
  const s = sizes[size];
  return (
    <Link
      to={to}
      className={cn("inline-flex items-center gap-2 font-display font-bold", className)}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-lg grad-purple-pink text-white shadow-[0_8px_20px_-8px_rgba(139,92,246,0.6)]",
          s.box,
        )}
      >
        <Sparkles size={s.icon} />
      </span>
      <span className={cn(s.text, "tracking-tight text-primary")}>
        Nova
      </span>
    </Link>
  );
}
