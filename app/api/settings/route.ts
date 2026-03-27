import { NextRequest } from "next/server";
import { getSettings, updateSettings } from "@/lib/services/settings.service";
import { settingsSchema } from "@/lib/validators/settings.schema";
import { successResponse, errorResponse } from "@/lib/api-helpers";
import { authorizeAdmin } from "@/lib/auth";

/**
 * GET: Fetch all settings as a single object (Public)
 */
export async function GET() {
  try {
    const settings = await getSettings();
    return successResponse(settings);
  } catch (error) {
    console.error("Settings GET Error:", error);
    return errorResponse("Failed to fetch settings", 500);
  }
}

/**
 * PATCH/POST: Update multiple settings (Admin Only)
 */
export async function PATCH(req: NextRequest) {
  try {
    // 1. Auth Check
    await authorizeAdmin();

    // 2. Validate Input
    const body = await req.json();
    const validatedData = settingsSchema.parse(body);

    // 3. Database Operation
    await updateSettings(validatedData);

    // 4. Return the newly updated object
    const updated = await getSettings();
    return successResponse(updated);
  } catch (error: any) {
    if (error.name === "ZodError") {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse(error.message || "Unauthorized", 401);
  }
}

// Map POST to PATCH for convenience in the Admin UI
export const POST = PATCH;
