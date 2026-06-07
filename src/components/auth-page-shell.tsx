"use client";

import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/cn";

type AuthPageShellProps = {
  badge: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function AuthPageShell({ badge, title, subtitle, children, footer }: AuthPageShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 text-slate-100 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-4 flex justify-end sm:mb-6">
          <LanguageSwitcher variant="dark" />
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-2xl shadow-slate-950/40 sm:p-8">
          <div className="mb-6 space-y-3">
            <p className="text-xs uppercase tracking-[0.33em] text-sky-300 sm:text-sm">{badge}</p>
            <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
            <p className="text-sm leading-relaxed text-slate-400">{subtitle}</p>
          </div>
          {children}
          {footer ? <div className={cn("mt-6 text-center text-sm text-slate-400")}>{footer}</div> : null}
        </div>
      </div>
    </div>
  );
}
