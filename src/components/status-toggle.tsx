"use client";

import { cn } from "@/lib/cn";

type StatusToggleProps = {
  active: boolean;
  disabled?: boolean;
  onChange: (active: boolean) => void;
  label?: string;
};

export function StatusToggle({ active, disabled, onChange, label }: StatusToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      aria-label={label || (active ? "Disable account" : "Enable account")}
      disabled={disabled}
      onClick={() => onChange(!active)}
      className={cn(
        "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        active ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
      )}
    >
      <span
        className={cn(
          "inline-block h-6 w-6 transform rounded-full bg-white shadow transition",
          active ? "translate-x-7" : "translate-x-1"
        )}
      />
    </button>
  );
}
