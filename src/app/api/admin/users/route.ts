import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { search, status, page = "1" } = Object.fromEntries(request.url.includes("?") ? new URL(request.url).searchParams : []);
  const pageNumber = Math.max(Number(page) || 1, 1);
  const limit = 12;
  const filter: any = {};

  if (search) {
    filter.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
    ];
  }

  if (status) {
    filter.status = status as "ACTIVE" | "DISABLED";
  }

  const userSelect = {
    id: true,
    name: true,
    email: true,
    phone: true,
    role: true,
    status: true,
    createdAt: true,
    assets: true,
  } as const;

  const [users, totalUsers, totalFunds, newRegistrationsToday, activeUsers] = await Promise.all([
    prisma.user.findMany({
      where: filter,
      select: userSelect,
      orderBy: { createdAt: "desc" },
      skip: (pageNumber - 1) * limit,
      take: limit,
    }),
    prisma.user.count({ where: filter }),
    prisma.asset.aggregate({ _sum: { amount: true } }),
    prisma.user.count({ where: { createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } } }),
    prisma.user.count({ where: { status: "ACTIVE" } }),
  ]);

  return NextResponse.json({
    summary: {
      totalUsers,
      totalFunds: Number(totalFunds._sum.amount ?? 0),
      newRegistrationsToday,
      activeUsers,
    },
    users,
  });
}
