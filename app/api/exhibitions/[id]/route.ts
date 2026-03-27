import { apiHandler, successResponse } from "@/lib/api-helpers";
import {
  getExhibitionById,
  updateExhibition,
  deleteExhibition,
} from "@/lib/services/exhibition.service";
import { authorizeAdmin } from "@/lib/auth"; // Ensure this import path is correct

// GET /api/exhibitions/[id - Get a single exhibition by ID (public)
export const GET = apiHandler(
  async (req: Request, { params }: { params: { id: string } }) => {
    const { id } = params;
    const exhibition = await getExhibitionById(id);
    return successResponse({ data: exhibition });
  },
);

// PUT /api/exhibitions/[id] - Update an exhibition by ID (admin only)
export const PUT = apiHandler(
  async (req: Request, { params }: { params: { id: string } }) => {
    await authorizeAdmin(); // Protect this route
    const { id } = params;
    const body = await req.json();
    const updatedExhibition = await updateExhibition(id, body);
    return successResponse({ data: updatedExhibition });
  },
);

// DELETE /api/exhibitions/[id] - Delete an exhibition by ID (admin only)
export const DELETE = apiHandler(
  async (req: Request, { params }: { params: { id: string } }) => {
    await authorizeAdmin(); // Protect this route
    const { id } = params;
    await deleteExhibition(id);
    return successResponse({
      message: "Exhibition deleted successfully",
      status: 204,
    });
  },
);
