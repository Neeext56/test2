import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";

const registrationSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registrationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 422 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });
    if (existingUser) {
      return NextResponse.json({ error: "A user with that email already exists." }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 12);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone,
        password: hashedPassword,
        role: "USER",
        status: "ACTIVE",
      },
    });

    await prisma.asset.create({
      data: {
        userId: user.id,
        amount: 0,
        assetName: "USD",
      },
    });

    return NextResponse.json({ success: true, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } }, { status: 201 });
  } catch (error) {
    console.error("[register] unexpected error:", error);
    return NextResponse.json({ error: "Server error. Check logs." }, { status: 500 });
  }
}
