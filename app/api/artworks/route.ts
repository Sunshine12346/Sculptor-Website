import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { artworkSchema } from '@/lib/validators';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// GET /api/artworks - List all artworks
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const year = searchParams.get('year');

    const where: any = {};
    if (category) where.category = category;
    if (featured === 'true') where.featured = true;
    if (year) where.year = parseInt(year);

    const artworks = await prisma.artwork.findMany({
      where,
      orderBy: { order: 'asc' },
    });

    return NextResponse.json({ success: true, data: artworks });
  } catch (error) {
    console.error('GET /api/artworks error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch artworks' },
      { status: 500 }
    );
  }
}

// POST /api/artworks - Create new artwork (Admin only)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validatedData = artworkSchema.parse(body);

    const artwork = await prisma.artwork.create({
      data: validatedData,
    });

    return NextResponse.json({ success: true, data: artwork }, { status: 201 });
  } catch (error) {
    console.error('POST /api/artworks error:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'Failed to create artwork' },
      { status: 500 }
    );
  }
}
