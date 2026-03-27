import { NextResponse } from "next/server";
import { apiHandler, successResponse } from "@/lib/api-helpers";
import {
  createExhibition,
  getAllExhibitions,
} from "@/lib/services/exhibition.service";
import { authorizeAdmin } from "@/lib/auth"; // Ensure this import path is correct

// GET /api/exhibitions - Get all exhibitions (public)
export const GET = apiHandler(async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") as
    | "UPCOMING"
    | "CURRENT"
    | "PAST"
    | null;

  const exhibitions = await getAllExhibitions(status || undefined);
  return successResponse({ data: exhibitions });
});

// POST /api/exhibitions - Create a new exhibition (admin only)
export const POST = apiHandler(async (req: Request) => {
  await authorizeAdmin(); // Protect this route
  const body = await req.json();
  const newExhibition = await createExhibition(body);
  return successResponse({ data: newExhibition, status: 201 });
});
