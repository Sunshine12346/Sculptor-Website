// app/api/upload/sign/route.ts
import { NextRequest, NextResponse } from "next/server";
import { generateCloudinarySignature } from "@/lib/services/upload.service";
import { successResponse, errorResponse } from "@/lib/api-helpers";
import { authorizeAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await authorizeAdmin();

    const body = await req.json().catch(() => ({}));
    const folder = body.folder || "portfolio";

    // 1. ADD AWAIT (In case your service is async)
    const signatureData = await generateCloudinarySignature(folder);

    // 2. LOG IT on the server terminal to make sure it's not empty
    console.log("SERVER SIGNATURE DATA:", signatureData);

    if (!signatureData) {
      return errorResponse("Failed to generate signature", 500);
    }

    // 3. Return it (Ensure your successResponse helper actually includes the data)
    return NextResponse.json({
      success: true,
      data: {
        ...signatureData,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME, // Ensure this is sent!
        apiKey: process.env.CLOUDINARY_API_KEY, // Ensure this is sent!
      },
    });
  } catch (error: any) {
    console.error("Upload Signature Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 401 },
    );
  }
}
