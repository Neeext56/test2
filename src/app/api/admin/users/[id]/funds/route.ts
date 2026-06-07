import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const fundUpdateSchema = z.object({
  amount: z.number(),
  assetName: z.string().min(1),
  action: z.enum(["set", "add", "remove"]).default("set"),
});

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = fundUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 422 });
  }

  const user = await prisma.user.findUnique({ where: { id }, include: { assets: true } });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const existingAsset = user.assets.find((asset) => asset.assetName === parsed.data.assetName);
  const currentAmount = existingAsset?.amount ?? 0;
  let newAmount = parsed.data.amount;

  if (parsed.data.action === "add") {
    newAmount = Number(currentAmount) + parsed.data.amount;
  } else if (parsed.data.action === "remove") {
    newAmount = Number(currentAmount) - parsed.data.amount;
  }

  const assetRecord = await prisma.asset.findFirst({
    where: {
      userId: id,
      assetName: parsed.data.assetName,
    },
  });

  const asset = assetRecord
    ? await prisma.asset.update({
        where: { id: assetRecord.id },
        data: { amount: newAmount },
      })
    : await prisma.asset.create({
        data: {
          userId: id,
          assetName: parsed.data.assetName,
          amount: newAmount,
        },
      });

  await prisma.activityLog.create({
    data: {
      userId: id,
      action: "Funds Updated",
      oldValue: `${currentAmount} ${parsed.data.assetName}`,
      newValue: `${newAmount} ${parsed.data.assetName}`,
    },
  });

  return NextResponse.json({ success: true, asset });
}
