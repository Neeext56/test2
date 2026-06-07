import * as React from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "active" | "disabled" | "accent";
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100",
  active: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/10 dark:text-emerald-200",
  disabled: "bg-rose-100 text-rose-900 dark:bg-rose-900/10 dark:text-rose-200",
  accent: "bg-sky-100 text-sky-900 dark:bg-sky-900/10 dark:text-sky-200",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
