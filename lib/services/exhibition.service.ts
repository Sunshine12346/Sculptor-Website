import prisma from "./prisma";
import {
  CreateExhibitionInput,
  UpdateExhibitionInput,
  exhibitionSchema,
} from "@/lib/validators/exhibition.schema";
import {
  BadRequestError,
  NotFoundError,
  UnauthorizedError,
} from "@/lib/errors";
import slugify from "slugify"; // You might need to `npm install slugify`

export async function getAllExhibitions(
  status?: "UPCOMING" | "CURRENT" | "PAST",
) {
  const where: any = {};
  if (status) {
    where.status = status;
  }
  return prisma.exhibition.findMany({
    where,
    orderBy: { startDate: "desc" },
  });
}

export async function getExhibitionById(id: string) {
  const exhibition = await prisma.exhibition.findUnique({
    where: { id },
  });
  if (!exhibition) {
    throw new NotFoundError(`Exhibition with ID ${id} not found.`);
  }
  return exhibition;
}

export async function createExhibition(input: CreateExhibitionInput) {
  const validatedData = exhibitionSchema.parse(input);

  const slug = slugify(validatedData.title, { lower: true, strict: true });
  const existingExhibition = await prisma.exhibition.findUnique({
    where: { slug },
  });
  if (existingExhibition) {
    throw new BadRequestError("Exhibition with this title already exists.");
  }

  return prisma.exhibition.create({
    data: {
      ...validatedData,
      slug,
      startDate: new Date(validatedData.startDate),
      endDate: validatedData.endDate ? new Date(validatedData.endDate) : null,
      images: validatedData.images || [], // Ensure images array is initialized
    },
  });
}

export async function updateExhibition(
  id: string,
  input: UpdateExhibitionInput,
) {
  const validatedData = exhibitionSchema.parse(input);

  const existingExhibition = await prisma.exhibition.findUnique({
    where: { id },
  });
  if (!existingExhibition) {
    throw new NotFoundError(`Exhibition with ID ${id} not found.`);
  }

  // Only generate new slug if title changes
  let slug = existingExhibition.slug;
  if (validatedData.title && validatedData.title !== existingExhibition.title) {
    slug = slugify(validatedData.title, { lower: true, strict: true });
    const slugConflict = await prisma.exhibition.findUnique({
      where: { slug },
    });
    if (slugConflict && slugConflict.id !== id) {
      throw new BadRequestError(
        "Another exhibition with this title (slug) already exists.",
      );
    }
  }

  return prisma.exhibition.update({
    where: { id },
    data: {
      ...validatedData,
      slug,
      startDate: validatedData.startDate
        ? new Date(validatedData.startDate)
        : existingExhibition.startDate,
      endDate: validatedData.endDate ? new Date(validatedData.endDate) : null,
      images: validatedData.images || [],
    },
  });
}

export async function deleteExhibition(id: string) {
  const existingExhibition = await prisma.exhibition.findUnique({
    where: { id },
  });
  if (!existingExhibition) {
    throw new NotFoundError(`Exhibition with ID ${id} not found.`);
  }
  return prisma.exhibition.delete({
    where: { id },
  });
}
