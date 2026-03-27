import prisma from "./prisma";
import {
  CreateBiographyInput,
  UpdateBiographyInput,
  biographySchema,
} from "@/lib/validators/biography.schema";
import { NotFoundError } from "@/lib/errors";

export async function getAllBiographySections() {
  return prisma.biographySection.findMany({
    orderBy: { order: "asc" }, // Order by the 'order' field
  });
}

export async function getBiographySectionById(id: string) {
  const section = await prisma.biographySection.findUnique({
    where: { id },
  });
  if (!section) {
    throw new NotFoundError(`Biography section with ID ${id} not found.`);
  }
  return section;
}

export async function createBiographySection(input: CreateBiographyInput) {
  const validatedData = biographySchema.parse(input);

  // If order is not provided, find the highest existing order and add 1
  if (validatedData.order === undefined || validatedData.order === null) {
    const highestOrderSection = await prisma.biographySection.findFirst({
      orderBy: { order: "desc" },
      select: { order: true },
    });
    validatedData.order = highestOrderSection
      ? highestOrderSection.order + 1
      : 0;
  }

  return prisma.biographySection.create({
    data: validatedData,
  });
}

export async function updateBiographySection(
  id: string,
  input: UpdateBiographyInput,
) {
  const validatedData = biographySchema.parse(input);

  const existingSection = await prisma.biographySection.findUnique({
    where: { id },
  });
  if (!existingSection) {
    throw new NotFoundError(`Biography section with ID ${id} not found.`);
  }

  return prisma.biographySection.update({
    where: { id },
    data: validatedData,
  });
}

export async function deleteBiographySection(id: string) {
  const existingSection = await prisma.biographySection.findUnique({
    where: { id },
  });
  if (!existingSection) {
    throw new NotFoundError(`Biography section with ID ${id} not found.`);
  }
  return prisma.biographySection.delete({
    where: { id },
  });
}
