"use client";

import { Search, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoutButton } from "@/components/logout-button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import { useSession } from "next-auth/react";

type TopNavProps = {
  logoutUrl?: string;
};

export function TopNav({ logoutUrl = "/login" }: TopNavProps) {
  const { data: session } = useSession();
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/90 px-4 py-4 shadow-sm shadow-slate-200/50 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/90 sm:px-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{t.adminNav.overview}</p>
          <h1 className="text-xl font-semibold text-slate-950 dark:text-white sm:text-2xl">
            {t.adminNav.welcome}, {session?.user?.name || "Investor"}
          </h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative flex w-full min-w-0 items-center rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:max-w-sm">
            <Search className="mr-2 h-4 w-4 shrink-0" />
            <input
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-500 dark:placeholder:text-slate-400"
              placeholder="Search users or assets"
              aria-label="Search"
              onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
            />
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle className="h-10 w-10 rounded-xl" />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
            </button>
            <LogoutButton callbackUrl={logoutUrl} variant="secondary" className="flex-1 sm:flex-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
