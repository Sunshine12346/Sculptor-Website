import prisma from "@/lib/services/prisma";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  // Fetch featured artworks from the DB
  const featuredArt = await prisma.artwork.findMany({
    where: { featured: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-20 pb-20">
      {/* HERO SECTION */}
      <section className="relative h-[85vh] w-full flex flex-col items-center justify-center bg-zinc-50 overflow-hidden px-6 text-center">
        <div className="space-y-6 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-serif tracking-tighter animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Form & Silence
          </h1>
          <p className="text-zinc-400 tracking-[0.4em] uppercase text-xs md:text-sm animate-in fade-in slide-in-from-bottom-10 duration-1000">
            Original Sculptures & Installations
          </p>
          <div className="pt-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <Button
              asChild
              variant="outline"
              className="rounded-full px-10 py-6 border-zinc-300 hover:bg-black hover:text-white transition-all"
            >
              <Link href="/portfolio">Explore Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURED WORKS SECTION */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <h2 className="font-serif text-4xl">Featured Works</h2>
            <div className="w-12 h-1 bg-black" />
          </div>
          <Link
            href="/portfolio"
            className="text-[10px] uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition"
          >
            View Full Gallery
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {featuredArt.map((art) => (
            <Link
              key={art.id}
              href={`/portfolio/${art.slug}`}
              className="group space-y-6"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100 border border-zinc-100 shadow-sm">
                <Image
                  src={art.images[0] || "/placeholder.jpg"}
                  alt={art.title}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-xl">{art.title}</h3>
                <p className="text-zinc-400 text-[10px] uppercase tracking-[0.2em]">
                  {art.category} — {art.year}
                </p>
              </div>
            </Link>
          ))}
          {featuredArt.length === 0 && (
            <p className="text-zinc-400 italic py-20 text-center col-span-full">
              No featured works yet. Add them in the Admin panel!
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
