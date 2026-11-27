import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "blue" | "mint" | "slate" | "amber" | "emerald";
  size?: "sm" | "md";
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "cyan",
  size = "md",
  className,
  dot = false,
}) => {
  const baseStyles =
    "inline-flex items-center font-mono font-medium rounded-full uppercase tracking-wider select-none";

  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-[10px] gap-1.5",
    md: "px-3 py-1 text-xs gap-2",
  };

  const variantStyles = {
    cyan: "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30",
    blue: "bg-brand-blue/10 text-brand-blue-light border border-brand-blue/30",
    mint: "bg-brand-mint/10 text-brand-mint border border-brand-mint/30",
    slate: "bg-slate-800/80 text-slate-300 border border-slate-700",
    amber: "bg-amber-500/10 text-amber-300 border border-amber-500/30",
    emerald: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",
  };

  const dotColors = {
    cyan: "bg-brand-cyan",
    blue: "bg-brand-blue",
    mint: "bg-brand-mint",
    slate: "bg-slate-400",
    amber: "bg-amber-400",
    emerald: "bg-emerald-400",
  };

  return (
    <span
      className={twMerge(
        clsx(baseStyles, sizeStyles[size], variantStyles[variant], className)
      )}
    >
      {dot && (
        <span
          className={clsx(
            "w-1.5 h-1.5 rounded-full animate-pulse",
            dotColors[variant]
          )}
        />
      )}
      {children}
    </span>
  );
};
