"use client";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeSelector } from "@/components/theme-toggle";
import Link from "next/link";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Choose how the admin dashboard looks on your device.</CardDescription>
        </CardHeader>
        <div className="mt-6 space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">Theme</p>
          <ThemeSelector />
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Admin Settings</CardTitle>
          <CardDescription>Configure security and platform options</CardDescription>
        </CardHeader>
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">Role-based access</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Only admins can access this section and manage funds.</p>
              <Badge variant="accent" className="mt-4">Enabled</Badge>
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 dark:border-slate-800/70 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">Audit logging</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Every admin action is recorded as activity logs.</p>
              <Badge variant="accent" className="mt-4">Active</Badge>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-6 dark:border-slate-800/70 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">Action confirmation</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Disable accounts, change funds, and remove users with warning prompts.</p>
            <Link
              href="/adminIRL/activity"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-md bg-slate-100 px-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-700"
            >
              Review audit logs
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
