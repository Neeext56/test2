"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

type PasswordInputProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
  autoComplete?: string;
  required?: boolean;
  variant?: "default" | "auth";
};

export function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  showPasswordLabel = "Show password",
  hidePasswordLabel = "Hide password",
  autoComplete = "current-password",
  required,
  variant = "default",
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isAuth = variant === "auth";

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={isAuth ? "text-slate-300" : undefined}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className="pr-11"
        />
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          className={cn(
            "absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg transition",
            isAuth
              ? "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              : "text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          )}
          aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
          aria-pressed={showPassword}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
