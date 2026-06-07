"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import { AuthPageShell } from "@/components/auth-page-shell";
import { PasswordInput } from "@/components/password-input";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const registerSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().regex(/^\+?\d{7,}$/, "Enter a valid phone number with country code."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export default function RegisterPage() {
  const { t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parseResult = registerSchema.safeParse({ name, email, phone, password });

    if (!parseResult.success) {
      toast.error(parseResult.error.errors[0].message);
      return;
    }

    setLoading(true);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, password }),
    });
    setLoading(false);

    if (!response.ok) {
      let error = { error: "Unable to register." };
      try {
        error = await response.json();
      } catch (parseError) {
        console.error("Unable to parse registration error response:", parseError);
      }
      toast.error(error.error || "Unable to register.");
      return;
    }

    toast.success(t.register.success);
    window.location.href = "/login";
  }

  return (
    <AuthPageShell
      badge={t.register.badge}
      title={t.register.title}
      subtitle={t.register.subtitle}
      footer={
        <>
          {t.register.loginPrompt}{" "}
          <Link href="/login" className="font-semibold text-sky-300 hover:text-sky-200">
            {t.register.loginLink}
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="name" className="text-slate-300">{t.common.fullName}</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.register.namePlaceholder} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-slate-300">{t.common.email}</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.register.emailPlaceholder} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-slate-300">{t.common.phone}</Label>
          <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.register.phonePlaceholder} required />
        </div>
        <PasswordInput
          id="password"
          label={t.common.password}
          value={password}
          onChange={setPassword}
          placeholder={t.register.passwordPlaceholder}
          showPasswordLabel={t.common.showPassword}
          hidePasswordLabel={t.common.hidePassword}
          autoComplete="new-password"
          variant="auth"
          required
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? t.register.creating : t.register.button}
        </Button>
      </form>
    </AuthPageShell>
  );
}
