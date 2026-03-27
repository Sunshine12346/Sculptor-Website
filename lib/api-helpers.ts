import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { CustomError } from "./errors";

interface SuccessResponseOptions {
  data?: any;
  message?: string;
  status?: number;
}

interface ErrorResponseOptions {
  message?: string;
  errors?: any;
  status?: number;
}

export function successResponse({
  data,
  message = "Success",
  status = 200,
}: SuccessResponseOptions = {}) {
  return NextResponse.json({ success: true, message, data }, { status });
}

export function errorResponse(error: any) {
  let message = "An unexpected error occurred";
  let errors: any = undefined;
  let status = 500;

  if (error instanceof ZodError) {
    message = "Validation Error";
    errors = error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));
    status = 400;
  } else if (error instanceof CustomError) {
    message = error.message;
    status = error.statusCode;
  } else if (error instanceof Error) {
    message = error.message;
    // Log the full error in a real application for debugging
    console.error(error);
  } else if (
    typeof error === "object" &&
    error !== null &&
    "message" in error
  ) {
    message = (error as { message: string }).message;
  }

  return NextResponse.json({ success: false, message, errors }, { status });
}

// Reusable handler for API routes
export const apiHandler =
  (handler: Function) =>
  async (req: Request, context: { params?: Record<string, string> } = {}) => {
    try {
      return await handler(req, context);
    } catch (error: any) {
      return errorResponse(error);
    }
  };
