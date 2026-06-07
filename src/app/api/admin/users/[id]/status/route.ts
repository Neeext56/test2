import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const statusSchema = z.object({ status: z.enum(["ACTIVE", "DISABLED"]) });

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 422 });
  }

  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  if (existingUser.role === "ADMIN") {
    return NextResponse.json({ error: "Admin accounts cannot be disabled." }, { status: 403 });
  }

  const user = await prisma.user.update({
    where: { id },
    data: { status: parsed.data.status },
  });

  await prisma.activityLog.create({
    data: {
      userId: id,
      action: "Account Status Changed",
      oldValue: existingUser.status,
      newValue: parsed.data.status,
    },
  });

  return NextResponse.json({ success: true, user });
}
