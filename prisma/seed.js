const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@fundplatform.com";
  const adminUsername = process.env.ADMIN_USERNAME || "RuuckAdmin";
  const adminPasswordPlain = process.env.ADMIN_PASSWORD;

  if (!adminPasswordPlain) {
    throw new Error(
      "ADMIN_PASSWORD is required in .env before seeding. Set a strong password only you know."
    );
  }

  const adminPassword = await bcrypt.hash(adminPasswordPlain, 12);
  const userPassword = await bcrypt.hash("User1234!", 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminUsername,
      password: adminPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
    create: {
      name: adminUsername,
      email: adminEmail,
      password: adminPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  const investor = await prisma.user.upsert({
    where: { email: "alex@gmail.com" },
    update: {},
    create: {
      name: "Alex",
      email: "alex@gmail.com",
      password: userPassword,
      role: "USER",
      status: "ACTIVE",
    },
  });

  await prisma.asset.upsert({
    where: {
      user_asset_unique: { userId: investor.id, assetName: "USD" },
    },
    update: { amount: 100000 },
    create: {
      userId: investor.id,
      amount: 100000,
      assetName: "USD",
    },
  });

  const existingActivity = await prisma.activityLog.findFirst({
    where: { userId: investor.id, action: "Account Created" },
  });

  if (!existingActivity) {
    await prisma.activityLog.create({
      data: {
        userId: investor.id,
        action: "Account Created",
        oldValue: "0 USD",
        newValue: "100000 USD",
      },
    });
  }

  console.log(`Admin account ready: ${adminEmail} or username "${adminUsername}"`);
  console.log("Use the ADMIN_PASSWORD from your .env file to sign in at /adminIRL");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
