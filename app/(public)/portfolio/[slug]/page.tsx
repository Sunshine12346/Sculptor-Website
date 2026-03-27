import prisma from "@/lib/services/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ChevronLeft, Maximize2, Ruler, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// 1. DYNAMIC METADATA FOR SEO
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const artwork = await prisma.artwork.findUnique({
    where: { slug: params.slug },
  });
  if (!artwork) return { title: "Artwork Not Found" };

  return {
    title: artwork.title,
    description:
      artwork.description?.substring(0, 160) ||
      `Sculpted in ${artwork.material}`,
    openGraph: {
      images: [{ url: artwork.images[0] }],
    },
  };
}

export default async function ArtworkDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const artwork = await prisma.artwork.findUnique({
    where: { slug: params.slug },
  });

  if (!artwork) notFound();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
      {/* 2. TOP NAVIGATION */}
      <Link
        href="/portfolio"
        className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-400 hover:text-black transition mb-12"
      >
        <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Portfolio
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
        {/* 3. VISUAL GALLERY (LEFT - 7 COLS) */}
        <div className="lg:col-span-7 space-y-12">
          {/* Main Hero Image */}
          <div className="relative aspect-[4/5] md:aspect-square bg-zinc-50 border border-zinc-100 overflow-hidden shadow-sm group cursor-zoom-in">
            <Image
              src={artwork.images[0] || "/placeholder.jpg"}
              alt={artwork.title}
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>

          {/* Additional Detail Views */}
          {artwork.images.length > 1 && (
            <div className="grid grid-cols-2 gap-8">
              {artwork.images.slice(1).map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-square bg-zinc-50 border border-zinc-50 overflow-hidden shadow-sm"
                >
                  <Image
                    src={img}
                    alt={`${artwork.title} detail`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 4. TECHNICAL DETAILS & STORY (RIGHT - 5 COLS) */}
        <aside className="lg:col-span-5 lg:sticky lg:top-32 h-fit space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1]">
              {artwork.title}
            </h1>
            <p className="text-zinc-300 font-serif italic text-2xl">
              {artwork.year}
            </p>
          </div>

          <Separator />

          {/* Technical Specs Grid */}
          <div className="grid grid-cols-2 gap-y-10">
            <div className="space-y-2">
              <span className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                <Box className="h-3 w-3" /> Material
              </span>
              <p className="text-sm">{artwork.material}</p>
            </div>
            <div className="space-y-2">
              <span className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                <Ruler className="h-3 w-3" /> Dimensions
              </span>
              <p className="text-sm">{artwork.dimensions || "Variable"}</p>
            </div>
            <div className="space-y-2">
              <span className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                <Maximize2 className="h-3 w-3" /> Category
              </span>
              <p className="text-sm">{artwork.category}</p>
            </div>
          </div>

          <Separator />

          {/* Artist Statement / Description */}
          {artwork.description && (
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">
                Artist Statement
              </h4>
              <div className="text-zinc-600 leading-relaxed text-sm lg:text-base whitespace-pre-wrap font-light">
                {artwork.description}
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div className="pt-8">
            <Button
              asChild
              className="w-full py-8 bg-black text-white rounded-none uppercase tracking-[0.2em] text-xs hover:bg-zinc-800 transition"
            >
              <Link href={`/contact?subject=Inquiry: ${artwork.title}`}>
                Inquire about this piece
              </Link>
            </Button>
            <p className="text-[10px] text-zinc-400 mt-4 text-center italic">
              Available for exhibition or private commission.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
