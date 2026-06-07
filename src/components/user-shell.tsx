"use client";

import Link from "next/link";
import { User, LayoutDashboard } from "lucide-react";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoutButton } from "@/components/logout-button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/cn";

export function UserShell({ children, active }: { children: React.ReactNode; active?: string }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { t } = useLocale();

  const navigation = [
    { label: t.nav.dashboard, href: "/dashboard", icon: LayoutDashboard },
    { label: t.nav.profile, href: "/profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:gap-6 lg:py-5 lg:px-8">
        <header className="space-y-3 lg:hidden">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm dark:border-slate-800/70 dark:bg-slate-950/90">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                {session?.user?.name || "User"}
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{session?.user?.email}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle className="h-10 w-10 rounded-xl" />
              <LogoutButton callbackUrl="/login" showLabel={false} variant="secondary" size="sm" className="h-10 w-10 px-0" />
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.href || pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition",
                    isActive
                      ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                      : "bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <aside className="hidden w-64 flex-col gap-6 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/50 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/90 lg:flex">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold">{t.nav.account}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.nav.memberDashboard}</p>
              </div>
            </div>
            <LanguageSwitcher />
          </div>
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-slate-100 dark:hover:bg-slate-900",
                    active === item.href
                      ? "bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto space-y-3 rounded-3xl border border-slate-200/60 bg-slate-100 p-4 dark:border-slate-800/60 dark:bg-slate-900">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                {session?.user?.name || "User"}
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{session?.user?.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle className="h-10 w-10 shrink-0 rounded-xl" />
              <LogoutButton callbackUrl="/login" className="flex-1" variant="secondary" />
            </div>
          </div>
        </aside>
        <main className="min-w-0 flex-1 space-y-6">{children}</main>
      </div>
    </div>
  );
}
