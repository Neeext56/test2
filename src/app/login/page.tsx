"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";
import { AuthPageShell } from "@/components/auth-page-shell";
import { PasswordInput } from "@/components/password-input";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const { t } = useLocale();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      identifier,
      password,
    });

    setLoading(false);

    if (result?.error) {
      toast.error(t.login.failed);
      return;
    }

    toast.success(t.login.success);
    window.location.href = "/dashboard";
  }

  return (
    <AuthPageShell
      badge={t.login.badge}
      title={t.login.title}
      subtitle={t.login.subtitle}
      footer={
        <>
          {t.login.registerPrompt}{" "}
          <Link href="/register" className="font-semibold text-sky-300 hover:text-sky-200">
            {t.login.registerLink}
          </Link>
        </>
      }
    >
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
            placeholder={t.login.identifierPlaceholder}
            autoComplete="username"
            required
          />
        </div>
        <PasswordInput
          id="password"
          label={t.common.password}
          value={password}
          onChange={setPassword}
          placeholder={t.login.passwordPlaceholder}
          showPasswordLabel={t.common.showPassword}
          hidePasswordLabel={t.common.hidePassword}
          variant="auth"
          required
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t.login.signingIn : t.login.button}
        </Button>
      </form>
    </AuthPageShell>
  );
}
