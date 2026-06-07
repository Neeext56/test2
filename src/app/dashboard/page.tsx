"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/fetcher";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserShell } from "@/components/user-shell";
import { useLocale } from "@/components/locale-provider";
import toast from "react-hot-toast";

const fetchProfile = async () => fetcher<{ user: any }>("/api/me");

export default function DashboardPage() {
  const { t, locale } = useLocale();
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState(0);
  const { data, isLoading, error } = useQuery({ queryKey: ["me"], queryFn: fetchProfile });
  const user = data?.user;
  const dateLocale = locale === "de" ? "de-DE" : "en-US";

  if (isLoading) return <LoadingSpinner />;
  if (error || !user) return <p className="p-8 text-center text-red-500">{t.dashboard.loadError}</p>;

  const totalBalance = user.assets.reduce((sum: number, asset: any) => sum + Number(asset.amount), 0);

  function handleRequest() {
    if (!withdrawAmount || withdrawAmount <= 0) {
      toast.error(t.dashboard.invalidAmount);
      return;
    }

    toast(
      () => (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-rose-900 shadow-lg dark:border-rose-900/70 dark:bg-rose-950/90 dark:text-rose-200">
          <p className="font-semibold">{t.dashboard.withdrawSubmitted}</p>
          <p className="mt-2 text-sm">{t.dashboard.withdrawSubmittedText}</p>
        </div>
      ),
      { duration: 6000 }
    );
    setWithdrawOpen(false);
  }

  return (
    <UserShell active="/dashboard">
      <div className="space-y-6">
        <section className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.walletBalance}</CardTitle>
              <CardDescription>{t.dashboard.walletDesc}</CardDescription>
            </CardHeader>
            <div className="mt-4 space-y-4">
              <p className="text-2xl font-semibold text-slate-950 dark:text-white sm:text-3xl">
                {totalBalance.toLocaleString(dateLocale)} USD
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{t.dashboard.available}</p>
            </div>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.accountStatus}</CardTitle>
              <CardDescription>{t.dashboard.statusDesc}</CardDescription>
            </CardHeader>
            <Badge variant={user.status === "ACTIVE" ? "active" : "disabled"}>{user.status}</Badge>
          </Card>
          <Card className="md:col-span-2 xl:col-span-1">
            <CardHeader>
              <CardTitle>{t.dashboard.memberSince}</CardTitle>
              <CardDescription>{t.dashboard.registrationDate}</CardDescription>
            </CardHeader>
            <p className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">
              {new Date(user.createdAt).toLocaleDateString(dateLocale)}
            </p>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.portfolio}</CardTitle>
              <CardDescription>{t.dashboard.portfolioDesc}</CardDescription>
            </CardHeader>
            <div className="mt-6 space-y-4">
              {user.assets.length ? (
                user.assets.map((asset: any) => (
                  <div key={asset.id} className="flex flex-col gap-2 rounded-3xl border border-slate-200/70 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/70 dark:bg-slate-900">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{asset.assetName}</p>
                      <p className="mt-1 text-lg font-semibold text-slate-950 dark:text-white sm:text-xl">
                        {Number(asset.amount).toLocaleString(dateLocale)} {asset.assetName}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 text-center text-slate-500 dark:border-slate-800/70 dark:bg-slate-900 dark:text-slate-300">
                  {t.dashboard.noAssets}
                </div>
              )}
            </div>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.withdrawal}</CardTitle>
              <CardDescription>{t.dashboard.withdrawalDesc}</CardDescription>
            </CardHeader>
            <div className="mt-6 space-y-4 rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.dashboard.withdrawalInfo}</p>
              <Button className="w-full" onClick={() => setWithdrawOpen(true)}>
                {t.dashboard.requestWithdrawal}
              </Button>
            </div>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.recentActivity}</CardTitle>
              <CardDescription>{t.dashboard.activityDesc}</CardDescription>
            </CardHeader>
            <div className="mt-4 space-y-4">
              {user.activities.length ? (
                user.activities.map((entry: any) => (
                  <div key={entry.id} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 text-sm dark:border-slate-800/70 dark:bg-slate-900">
                    <p className="font-medium text-slate-900 dark:text-white">{entry.action}</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{entry.oldValue} → {entry.newValue}</p>

                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.dashboard.noActivity}</p>
              )}
            </div>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.security}</CardTitle>
              <CardDescription>{t.dashboard.securityDesc}</CardDescription>
            </CardHeader>
            <div className="mt-6 space-y-4 rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.dashboard.security1}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t.dashboard.security2}</p>
            </div>
          </Card>
        </section>

        {withdrawOpen ? (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-4 sm:items-center">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl dark:bg-slate-950 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950 dark:text-white sm:text-2xl">{t.dashboard.withdrawTitle}</h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.dashboard.withdrawSubtitle}</p>
                </div>
                <button
                  className="shrink-0 rounded-2xl border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-slate-900"
                  onClick={() => setWithdrawOpen(false)}
                >
                  {t.common.close}
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">{t.dashboard.withdrawAmount}</label>
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(event) => setWithdrawAmount(Number(event.target.value))}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    placeholder={t.dashboard.withdrawPlaceholder}
                  />
                </div>
                <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-rose-900 dark:border-rose-900/70 dark:bg-rose-950/80 dark:text-rose-200">
                  <p className="font-semibold">{t.dashboard.warning}</p>
                  <p className="mt-2 text-sm">{t.dashboard.warningText}</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{t.dashboard.agentContact}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.dashboard.agentText}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button className="w-full" onClick={handleRequest}>{t.dashboard.sendRequest}</Button>
                  <Button variant="secondary" className="w-full" onClick={() => setWithdrawOpen(false)}>
                    {t.common.cancel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </UserShell>
  );
}
