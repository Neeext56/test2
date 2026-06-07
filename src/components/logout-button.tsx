"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type LogoutButtonProps = {
  callbackUrl?: string;
  className?: string;
  showLabel?: boolean;
  variant?: "default" | "secondary" | "ghost" | "danger";
  size?: "default" | "sm";
};

export function LogoutButton({
  callbackUrl = "/login",
  className,
  showLabel = true,
  variant = "secondary",
  size = "default",
}: LogoutButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await signOut({ callbackUrl, redirect: true });
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={cn(className)}
      disabled={loading}
      onClick={() => void handleLogout()}
    >
      <LogOut className={cn("h-4 w-4", showLabel && "mr-2")} />
      {showLabel ? (loading ? "Signing out..." : "Logout") : <span className="sr-only">Logout</span>}
    </Button>
  );
}
