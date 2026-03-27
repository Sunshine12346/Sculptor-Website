import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding public content...");

  // 1. Seed Biography Sections
  await prisma.biographySection.createMany({
    data: [
      {
        title: "Artist Statement",
        content:
          "My work explores the intersection of raw geological forms and human intervention. By carving into monolithic stone, I seek to reveal the silent history trapped within the material.",
        order: 0,
      },
      {
        title: "Education",
        content:
          "MFA in Sculpture, Royal Academy of Arts. BFA in Fine Arts, Florence Academy of Art.",
        order: 1,
      },
    ],
  });

  // 2. Seed some Artworks
  await prisma.artwork.createMany({
    data: [
      {
        title: "Ethereal Monolith",
        slug: "ethereal-monolith",
        year: 2023,
        material: "Carrara Marble",
        category: "Marble",
        featured: true,
        images: [
          "https://images.unsplash.com/photo-1554188248-986adbb73be4?w=800",
        ],
      },
      {
        title: "Fractured Time",
        slug: "fractured-time",
        year: 2024,
        material: "Cast Bronze",
        category: "Bronze",
        featured: true,
        images: [
          "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800",
        ],
      },
      {
        title: "Silent Echo",
        slug: "silent-echo",
        year: 2022,
        material: "Basalt & Glass",
        category: "Mixed Media",
        featured: false,
        images: [
          "https://images.unsplash.com/photo-1518998053574-53ee176d0ec0?w=800",
        ],
      },
    ],
  });

  // 3. Seed Exhibitions
  await prisma.exhibition.createMany({
    data: [
      {
        title: "The Weight of Light",
        slug: "weight-of-light",
        venue: "Serpentine Gallery",
        location: "London",
        startDate: new Date("2024-10-01"),
        status: "UPCOMING",
        description:
          "A solo exhibition featuring new large-scale marble works.",
      },
      {
        title: "Materiality",
        slug: "materiality",
        venue: "Gagosian",
        location: "New York",
        startDate: new Date("2023-01-01"),
        endDate: new Date("2023-03-01"),
        status: "PAST",
        description: "Group show exploring raw texture.",
      },
    ],
  });

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
