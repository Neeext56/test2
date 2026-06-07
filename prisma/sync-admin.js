const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@fundplatform.com";
  const adminUsername = process.env.ADMIN_USERNAME || "RuuckAdmin";
  const adminPasswordPlain = process.env.ADMIN_PASSWORD;

  if (!adminPasswordPlain) {
    throw new Error("ADMIN_PASSWORD is missing from .env");
  }

  const adminPassword = await bcrypt.hash(adminPasswordPlain, 12);

  await prisma.user.upsert({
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

  console.log(`[admin:sync] ${adminEmail} / ${adminUsername} ready for /adminIRL`);
}

main()
  .catch((error) => {
    console.error("[admin:sync] failed:", error.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
