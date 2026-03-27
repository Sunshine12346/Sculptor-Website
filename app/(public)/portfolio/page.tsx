import prisma from "@/lib/services/prisma";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { cn } from "@/lib/utils";

// 1. DYNAMIC METADATA for SEO
export async function generateMetadata({
  searchParams,
}: {
  searchParams: { category?: string };
}): Promise<Metadata> {
  const category = searchParams.category;
  return {
    title: category ? `${category} Sculptures` : "Portfolio",
    description: `Browse the full collection of original sculptures ${category ? `in ${category}` : ""}.`,
  };
}

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const activeCategory = searchParams.category;

  // 2. FETCH DATA IN PARALLEL
  const [artworks, categoryData] = await Promise.all([
    prisma.artwork.findMany({
      where: activeCategory ? { category: activeCategory } : {},
      orderBy: { year: "desc" },
    }),
    prisma.artwork.findMany({
      select: { category: true },
      distinct: ["category"],
    }),
  ]);

  const categories = categoryData.map((c) => c.category);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      {/* HEADER & FILTERS */}
      <header className="space-y-10">
        <div className="space-y-4">
          <h1 className="text-5xl font-serif tracking-tight">Portfolio</h1>
          <div className="w-16 h-1 bg-black" />
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-4 items-center">
          <Link
            href="/portfolio"
            className={cn(
              "text-[10px] uppercase tracking-[0.3em] transition-all pb-1 border-b-2",
              !activeCategory
                ? "border-black font-bold text-black"
                : "border-transparent text-zinc-400 hover:text-zinc-600",
            )}
          >
            All Works
          </Link>
          {categories.sort().map((cat) => (
            <Link
              key={cat}
              href={`/portfolio?category=${cat}`}
              className={cn(
                "text-[10px] uppercase tracking-[0.3em] transition-all pb-1 border-b-2",
                activeCategory === cat
                  ? "border-black font-bold text-black"
                  : "border-transparent text-zinc-400 hover:text-zinc-600",
              )}
            >
              {cat}
            </Link>
          ))}
        </nav>
      </header>

      {/* THE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {artworks.map((art) => (
          <Link
            key={art.id}
            href={`/portfolio/${art.slug}`}
            className="group flex flex-col space-y-6"
          >
            {/* Image Container with Grayscale-to-Color Effect */}
            <div className="relative aspect-[3/4] overflow-hidden bg-zinc-50 border border-zinc-100 shadow-sm">
              <Image
                src={art.images[0] || "/placeholder.jpg"}
                alt={art.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Artwork Label */}
            <div className="flex justify-between items-start pt-2">
              <div className="space-y-1">
                <h3 className="font-serif text-xl group-hover:text-zinc-600 transition-colors">
                  {art.title}
                </h3>
                <p className="text-zinc-400 text-[9px] uppercase tracking-[0.25em]">
                  {art.material}
                </p>
              </div>
              <span className="font-serif italic text-zinc-300 text-lg">
                {art.year}
              </span>
            </div>
          </Link>
        ))}

        {/* EMPTY STATE */}
        {artworks.length === 0 && (
          <div className="col-span-full py-40 text-center space-y-4 bg-zinc-50 rounded-lg border border-dashed">
            <p className="text-zinc-400 italic">
              No works found in this category.
            </p>
            <Link
              href="/portfolio"
              className="text-xs uppercase tracking-widest underline decoration-zinc-300 underline-offset-4"
            >
              View All Works
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
