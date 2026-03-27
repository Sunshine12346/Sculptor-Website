import { apiHandler, successResponse } from "@/lib/api-helpers";
import {
  createBiographySection,
  getAllBiographySections,
} from "@/lib/services/biography.service";
import { authorizeAdmin } from "@/lib/auth";

// GET /api/biography - Get all biography sections (public)
export const GET = apiHandler(async (req: Request) => {
  const sections = await getAllBiographySections();
  return successResponse({ data: sections });
});

// POST /api/biography - Create a new biography section (admin only)
export const POST = apiHandler(async (req: Request) => {
  await authorizeAdmin(); // Protect this route
  const body = await req.json();
  const newSection = await createBiographySection(body);
  return successResponse({ data: newSection, status: 201 });
});
