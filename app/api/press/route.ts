import { NextRequest } from "next/server";
import {
  createContactMessage,
  getAllMessages,
} from "@/lib/services/contact.service";
import { contactSchema } from "@/lib/validators/contact.schema";
import { successResponse, errorResponse } from "@/lib/api-helpers";
import { authorizeAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = contactSchema.parse(body);
    const message = await createContactMessage(validatedData);
    return successResponse(message, 201);
  } catch (error: any) {
    console.error("[CONTACT_POST_ERROR]:", error); // SEE REAL ERROR IN TERMINAL
    if (error.name === "ZodError")
      return errorResponse(error.issues[0].message, 400);
    return errorResponse(error.message || "Failed to send message", 500);
  }
}

export async function GET() {
  try {
    await authorizeAdmin();
    const messages = await getAllMessages();
    return successResponse(messages);
  } catch (error: any) {
    console.error("[CONTACT_GET_ERROR]:", error); // SEE REAL ERROR IN TERMINAL
    // If authorizeAdmin fails, it usually throws an error.
    // We catch it and return 401.
    return errorResponse(error.message || "Unauthorized", 401);
  }
}
