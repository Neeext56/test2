"use client";

import { cn } from "@/lib/cn";
import { useLocale } from "@/components/locale-provider";

type LanguageSwitcherProps = {
  className?: string;
  variant?: "dark" | "light";
};

export function LanguageSwitcher({ className, variant = "light" }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();

  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border p-1 text-xs",
        isDark ? "border-slate-700 bg-slate-950" : "border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-900",
        className
      )}
      role="group"
      aria-label="Language"
    >
      {(["en", "de"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-semibold transition",
            locale === code
              ? "bg-sky-500 text-white"
              : isDark
                ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                : "text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800"
          )}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
