import { cn } from "@/lib/cn";
import { forwardRef } from "react";

const base =
  "w-full bg-[var(--surface-2)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-primary placeholder:text-[color:var(--text-secondary)]/80 transition-all duration-150 focus:outline-none focus:border-[color:var(--color-brand-purple)]/60 focus:ring-brand";

export const Input = forwardRef(function Input({ className, leftIcon, rightIcon, ...props }, ref) {
  if (leftIcon || rightIcon) {
    return (
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary">{leftIcon}</span>
        )}
        <input
          ref={ref}
          className={cn(
            base,
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            className,
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary">{rightIcon}</span>
        )}
      </div>
    );
  }
  return <input ref={ref} className={cn(base, className)} {...props} />;
});

export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(base, "resize-none leading-6", className)}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select({ className, children, ...props }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(base, "appearance-none pr-10 cursor-pointer", className)}
        {...props}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
});

export const FieldLabel = ({ children, hint, className }) => (
  <div className={cn("mb-2 flex items-center justify-between", className)}>
    <label className="text-xs font-medium uppercase tracking-wider text-secondary">
      {children}
    </label>
    {hint ? <span className="text-xs text-secondary/80">{hint}</span> : null}
  </div>
);
