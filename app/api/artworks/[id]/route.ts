import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { artworkSchema } from '@/lib/validators';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// GET /api/artworks/[id] - Get single artwork
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const artwork = await prisma.artwork.findUnique({
      where: { id: params.id },
    });

    if (!artwork) {
      return NextResponse.json(
        { success: false, error: 'Artwork not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: artwork });
  } catch (error) {
    console.error('GET /api/artworks/[id] error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch artwork' },
      { status: 500 }
    );
  }
}

// PUT /api/artworks/[id] - Update artwork (Admin only)
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validatedData = artworkSchema.partial().parse(body);

    const artwork = await prisma.artwork.update({
      where: { id: params.id },
      data: validatedData,
    });

    return NextResponse.json({ success: true, data: artwork });
  } catch (error) {
    console.error('PUT /api/artworks/[id] error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'Failed to update artwork' },
      { status: 500 }
    );
  }
}

// DELETE /api/artworks/[id] - Delete artwork (Admin only)
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await prisma.artwork.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: 'Artwork deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/artworks/[id] error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete artwork' },
      { status: 500 }
    );
  }
}
