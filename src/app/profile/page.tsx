"use client";

import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/fetcher";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserShell } from "@/components/user-shell";
import { useLocale } from "@/components/locale-provider";

const fetchProfile = async () => fetcher<{ user: any }>("/api/me");

export default function ProfilePage() {
  const { t, locale } = useLocale();
  const { data, isLoading, error } = useQuery({ queryKey: ["me"], queryFn: fetchProfile });
  const user = data?.user;
  const dateLocale = locale === "de" ? "de-DE" : "en-US";

  if (isLoading) return <LoadingSpinner />;
  if (error || !user) return <p className="p-8 text-center text-red-500">{t.profile.loadError}</p>;

  return (
    <UserShell active="/profile">
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t.profile.details}</CardTitle>
              <CardDescription>{t.profile.detailsDesc}</CardDescription>
            </CardHeader>
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.common.fullName}</p>
                <p className="mt-1 text-lg font-semibold text-slate-950 dark:text-white">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.common.email}</p>
                <p className="mt-1 break-all text-lg font-semibold text-slate-950 dark:text-white">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.dashboard.accountStatus}</p>
                <Badge variant={user.status === "ACTIVE" ? "active" : "disabled"}>{user.status}</Badge>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.dashboard.memberSince}</p>
                <p className="mt-1 text-lg font-semibold text-slate-950 dark:text-white">
                  {new Date(user.createdAt).toLocaleDateString(dateLocale)}
                </p>
              </div>
            </div>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.profile.summary}</CardTitle>
              <CardDescription>{t.profile.summaryDesc}</CardDescription>
            </CardHeader>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.profile.totalAssets}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{user.assets.length}</p>
              </div>
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
                <p className="text-sm text-slate-500 dark:text-slate-400">{t.profile.latestActivity}</p>
                <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
                  {user.activities[0]?.action || t.profile.noRecent}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </UserShell>
  );
}
