import { motion, LayoutGroup } from "framer-motion";
import { cn } from "@/lib/cn";

export default function Tabs({ tabs, value, onChange, className, size = "md" }) {
  const sizes = {
    sm: "h-9 text-sm px-3",
    md: "h-11 text-sm px-4",
    lg: "h-12 text-base px-5",
  };

  return (
    <LayoutGroup id="nova-tabs">
      <div
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1",
          className,
        )}
      >
        {tabs.map((tab) => {
          const active = value === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => onChange?.(tab.value)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-full font-medium transition-colors",
                sizes[size],
                active ? "text-white" : "text-secondary hover:text-primary",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nova-tabs-pill"
                  className="absolute inset-0 rounded-full grad-purple-pink"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {tab.icon}
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
