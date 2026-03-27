import { NextRequest } from "next/server";
import {
  updateMessageStatus,
  deleteMessage,
} from "@/lib/services/contact.service";
import { contactUpdateSchema } from "@/lib/validators/contact.schema";
import { successResponse, errorResponse } from "@/lib/api-helpers";
import { authorizeAdmin } from "@/lib/auth";

type RouteParams = { params: { id: string } };

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    await authorizeAdmin();
    const body = await req.json();
    const { read } = contactUpdateSchema.parse(body);
    const updated = await updateMessageStatus(params.id, read);
    return successResponse(updated);
  } catch (error: any) {
    if (error.name === "ZodError")
      return errorResponse(error.issues[0].message, 400);
    return errorResponse(error.message || "Update failed", 401);
  }
}

export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  try {
    await authorizeAdmin();
    await deleteMessage(params.id);
    return successResponse({ deleted: true });
  } catch (error: any) {
    return errorResponse("Failed to delete", 500);
  }
}
