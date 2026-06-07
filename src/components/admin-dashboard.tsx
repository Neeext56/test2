"use client";

import { useQuery } from "@tanstack/react-query";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fetcher } from "@/lib/fetcher";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/loading-spinner";

const fetchAdminData = async () => fetcher<{ summary: any; users: any[] }>("/api/admin/users");

export function AdminDashboard() {
  const { data, isLoading, error } = useQuery({ queryKey: ["adminOverview"], queryFn: fetchAdminData });
  const summary = data?.summary;

  const chartData = [
    { name: "Mon", value: 120 },
    { name: "Tue", value: 190 },
    { name: "Wed", value: 150 },
    { name: "Thu", value: 220 },
    { name: "Fri", value: 270 },
    { name: "Sat", value: 310 },
    { name: "Sun", value: 340 },
  ];

  if (isLoading) return <LoadingSpinner />;
  if (error || !summary) return <p className="p-8 text-center text-red-500">Unable to load admin overview.</p>;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Users</CardTitle>
            <CardDescription>Platform members</CardDescription>
          </CardHeader>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">{summary.totalUsers}</p>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Funds</CardTitle>
            <CardDescription>All asset balances</CardDescription>
          </CardHeader>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">${summary.totalFunds.toLocaleString("en-US")}</p>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>New Registrations</CardTitle>
            <CardDescription>Today</CardDescription>
          </CardHeader>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">{summary.newRegistrationsToday}</p>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Active Users</CardTitle>
            <CardDescription>Live accounts</CardDescription>
          </CardHeader>
          <p className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">{summary.activeUsers}</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Growth Chart</CardTitle>
            <CardDescription>Weekly user engagement</CardDescription>
          </CardHeader>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFund" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip wrapperStyle={{ borderRadius: 12, border: "none", boxShadow: "0 10px 30px rgba(15,23,42,0.15)" }} />
                <Area type="monotone" dataKey="value" stroke="#38bdf8" fill="url(#colorFund)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Health</CardTitle>
            <CardDescription>Latest status insights</CardDescription>
          </CardHeader>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">User retention</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">91%</p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Average portfolio value</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">$24,300</p>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Audit logs</p>
              <Badge variant="accent">Enabled</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
