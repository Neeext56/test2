"use client";

import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/fetcher";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/loading-spinner";

const fetchActivity = async () => fetcher<{ activity: any[] }>("/api/admin/activity");

export default function AdminActivityPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["adminActivity"], queryFn: fetchActivity });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <p className="p-8 text-center text-red-500">Unable to load activity logs.</p>;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Activity Logs</CardTitle>
          <CardDescription>Administrative actions and audit records.</CardDescription>
        </CardHeader>
        <div className="mt-6 space-y-4">
          {data?.activity.length ? (
            data.activity.map((entry: any) => (
              <div key={entry.id} className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-900">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-white">{entry.action}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">User: {entry.user.name} — {entry.user.email}</p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{new Date(entry.timestamp).toLocaleString("en-US")}</p>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-4 dark:bg-slate-950">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Old value</p>
                    <p className="mt-2 text-sm text-slate-900 dark:text-slate-100">{entry.oldValue}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 dark:bg-slate-950">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">New value</p>
                    <p className="mt-2 text-sm text-slate-900 dark:text-slate-100">{entry.newValue}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">No activity has been recorded yet.</p>
          )}
        </div>
      </Card>
    </div>
  );
}
