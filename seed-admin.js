import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@test.com";
  const password = "admin123";

  // We hash it fresh right here
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  console.log("--- SEEDING START ---");

  const admin = await prisma.adminUser.create({
    data: {
      email: email,
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("✅ Created User:", admin.email);
  console.log("✅ Plain Password:", password);
  console.log("✅ Hashed Password:", admin.password);
  console.log("--- SEEDING COMPLETE ---");
}

main()
  .catch((e) => {
    console.error("❌ Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
