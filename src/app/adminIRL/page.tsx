"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { AdminDashboard } from "@/components/admin-dashboard";
import { AuthPageShell } from "@/components/auth-page-shell";
import { PasswordInput } from "@/components/password-input";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingSpinner } from "@/components/loading-spinner";

export default function AdminIRLPage() {
  const { t } = useLocale();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <LoadingSpinner />;
  }

  if (session?.user?.role === "ADMIN") {
    return <AdminDashboard />;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    if (session?.user?.role === "USER") {
      await signOut({ redirect: false });
    }

    const result = await signIn("credentials", {
      redirect: false,
      identifier,
      password,
      admin: "true",
      callbackUrl: "/adminIRL",
    });

    setLoading(false);

    if (result?.error || !result?.ok) {
      toast.error(t.adminLogin.failed);
      return;
    }

    window.location.href = "/adminIRL";
  }

  const hasUserSession = session?.user?.role === "USER";

  return (
    <AuthPageShell
      badge={t.adminLogin.badge}
      title={t.adminLogin.title}
      subtitle={t.adminLogin.subtitle}
      footer={
        <>
          <p className="mb-4">{t.adminLogin.status}</p>
          <Link href="/login" className="font-semibold text-sky-300 hover:text-sky-200">
            {t.adminLogin.backToLogin}
          </Link>
        </>
      }
    >
      {hasUserSession ? (
        <div className="mb-5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100">
          <p>{t.adminLogin.userWarning}</p>
          <p className="mt-2 text-amber-200/80">
            {t.adminLogin.signedInAs}: {session?.user?.email}
          </p>
          <Button variant="secondary" className="mt-4 w-full sm:w-auto" onClick={() => void signOut({ callbackUrl: "/adminIRL" })}>
            {t.adminLogin.signOutUser}
          </Button>
        </div>
      ) : null}

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="identifier" className="text-slate-300">
            {t.common.emailOrUsername}
          </Label>
          <Input
            id="identifier"
            type="text"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder="admin@fundplatform.com"
            autoComplete="username"
            required
          />
        </div>
        <PasswordInput
          id="password"
          label={t.common.password}
          value={password}
          onChange={setPassword}
          placeholder={t.adminLogin.passwordPlaceholder}
          showPasswordLabel={t.common.showPassword}
          hidePasswordLabel={t.common.hidePassword}
          variant="auth"
          required
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t.adminLogin.signingIn : t.adminLogin.button}
        </Button>
      </form>
    </AuthPageShell>
  );
}
