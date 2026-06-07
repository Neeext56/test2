"use client";

import { AdminShell } from "@/components/admin-shell";
import { useSession } from "next-auth/react";

export default function AdminIRLLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();

  if (session?.user?.role === "ADMIN") {
    return <AdminShell>{children}</AdminShell>;
  }

  return <>{children}</>;
}
