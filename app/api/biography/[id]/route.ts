import { apiHandler, successResponse } from "@/lib/api-helpers";
import {
  getBiographySectionById,
  updateBiographySection,
  deleteBiographySection,
} from "@/lib/services/biography.service";
import { authorizeAdmin } from "@/lib/auth";

// GET /api/biography/[id - Get a single biography section by ID (public)
export const GET = apiHandler(
  async (req: Request, { params }: { params: { id: string } }) => {
    const { id } = params;
    const section = await getBiographySectionById(id);
    return successResponse({ data: section });
  },
);

// PUT /api/biography/[id] - Update a biography section by ID (admin only)
export const PUT = apiHandler(
  async (req: Request, { params }: { params: { id: string } }) => {
    await authorizeAdmin(); // Protect this route
    const { id } = params;
    const body = await req.json();
    const updatedSection = await updateBiographySection(id, body);
    return successResponse({ data: updatedSection });
  },
);

// DELETE /api/biography/[id] - Delete a biography section by ID (admin only)
export const DELETE = apiHandler(
  async (req: Request, { params }: { params: { id: string } }) => {
    await authorizeAdmin(); // Protect this route
    const { id } = params;
    await deleteBiographySection(id);
    return successResponse({
      message: "Biography section deleted successfully",
      status: 204,
    });
  },
);
