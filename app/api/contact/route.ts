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
    const result = await createContactMessage(validatedData);
    return successResponse(result, 201);
  } catch (error: any) {
    console.error("POST /api/contact error:", error);
    if (error.name === "ZodError")
      return errorResponse(error.issues[0].message, 400);
    return errorResponse("Failed to send message", 500);
  }
}

export async function GET() {
  try {
    await authorizeAdmin();
    const messages = await getAllMessages();
    return successResponse(messages);
  } catch (error: any) {
    console.error("GET /api/contact error:", error);
    return errorResponse(error.message || "Unauthorized", 401);
  }
}
