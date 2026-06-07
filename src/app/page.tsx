"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";

export default function Home() {
  const { t } = useLocale();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-12 lg:py-16">
        <div className="mb-6 flex justify-end">
          <LanguageSwitcher variant="dark" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
          <section className="space-y-5 sm:space-y-6">
            <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-sky-200">
              {t.home.badge}
            </p>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {t.home.heading}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {t.home.body}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                {t.home.login}
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                {t.home.register}
              </Link>
            </div>
          </section>
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
            <div className="space-y-4">
              <div className="flex flex-col gap-3 rounded-3xl bg-slate-900/70 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{t.home.recoveryOverview}</p>
                  <p className="mt-2 text-lg font-semibold text-white sm:text-xl">{t.home.toolkit}</p>
                </div>
                <p className="w-fit rounded-2xl bg-slate-800 px-4 py-2 text-sm font-semibold text-sky-300">{t.home.fastAccess}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900/80 p-4 sm:p-5">
                  <p className="text-sm text-slate-400">{t.home.recoveredAssets}</p>
                  <p className="mt-3 text-xl font-semibold text-white sm:text-2xl">{t.home.cryptoCash}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-4 sm:p-5">
                  <p className="text-sm text-slate-400">{t.home.approvedClaims}</p>
                  <p className="mt-3 text-xl font-semibold text-white sm:text-2xl">1000+</p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 sm:p-5">
                <p className="text-sm text-slate-400">{t.home.howItWorks}</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li>{t.home.step1}</li>
                  <li>{t.home.step2}</li>
                  <li>{t.home.step3}</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
