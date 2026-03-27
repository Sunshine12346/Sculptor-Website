import { NextRequest } from "next/server";
import {
  getPressById,
  updatePress,
  deletePress,
} from "@/lib/services/press.service";
import { updatePressSchema } from "@/lib/validators/press.schema";
import { successResponse, errorResponse } from "@/lib/api-helpers";
import { authorizeAdmin } from "@/lib/auth";

type RouteParams = { params: { id: string } };

/**
 * GET: Fetch single entry (Public)
 */
export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const entry = await getPressById(params.id);
    if (!entry) return errorResponse("Press entry not found", 404);
    return successResponse(entry);
  } catch (error) {
    return errorResponse("Database error", 500);
  }
}

/**
 * PUT: Update press entry (Admin Only)
 */
export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    await authorizeAdmin();

    const body = await req.json();
    const validatedData = updatePressSchema.parse(body);

    const updated = await updatePress(params.id, validatedData);
    return successResponse(updated);
  } catch (error: any) {
    if (error.name === "ZodError") {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse(error.message || "Update failed", 500);
  }
}

/**
 * DELETE: Remove press entry (Admin Only)
 */
export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  try {
    await authorizeAdmin();
    await deletePress(params.id);
    return successResponse({ message: "Deleted successfully" });
  } catch (error: any) {
    return errorResponse("Failed to delete entry", 500);
  }
}
