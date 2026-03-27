import prisma from "@/lib/services/prisma";
import { format } from "date-fns";
import Image from "next/image";
import { ArrowUpRight, Newspaper } from "lucide-react";
import * as motion from "motion/react-client"; // Using your 'motion' package

export default async function PublicPressPage() {
  const pressItems = await prisma.press.findMany({
    orderBy: { date: "desc" },
  });

  // Grouping logic: Organize press by year for a curated CV look
  const groupedPress = pressItems.reduce((acc: any, item) => {
    const year = format(new Date(item.date), "yyyy");
    if (!acc[year]) acc[year] = [];
    acc[year].push(item);
    return acc;
  }, {});

  const years = Object.keys(groupedPress).sort((a, b) => b.localeCompare(a));

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 space-y-32">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl"
      >
        <h1 className="text-6xl md:text-7xl font-serif tracking-tight mb-8">
          Press
        </h1>
        <p className="text-zinc-500 text-lg font-light leading-relaxed">
          A selection of features, reviews, and interviews from international
          publications and art journals.
        </p>
      </motion.header>

      <div className="space-y-24">
        {years.map((year) => (
          <section
            key={year}
            className="grid grid-cols-1 md:grid-cols-[100px_1fr] gap-12"
          >
            {/* Year Sidebar */}
            <div className="pt-2">
              <span className="text-3xl font-serif italic text-zinc-200 sticky top-32">
                {year}
              </span>
            </div>

            {/* Articles List */}
            <div className="space-y-16">
              {groupedPress[year].map((item: any) => (
                <motion.article
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  key={item.id}
                  className="group grid grid-cols-1 lg:grid-cols-[140px_1fr] gap-8 items-start"
                >
                  {/* Publication Branding */}
                  <div className="relative aspect-square w-24 bg-zinc-50 flex items-center justify-center overflow-hidden border border-zinc-100 group-hover:border-zinc-300 transition-all duration-500">
                    {item.logoUrl ? (
                      <Image
                        src={item.logoUrl}
                        alt={item.publication}
                        fill
                        className="object-contain p-4 grayscale group-hover:grayscale-0 transition-all"
                      />
                    ) : (
                      <Newspaper className="h-8 w-8 text-zinc-200" />
                    )}
                  </div>

                  {/* Content Block */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">
                          {item.publication}
                        </span>
                        <span className="h-[1px] w-8 bg-zinc-200" />
                        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                          {format(new Date(item.date), "MMM dd")}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-serif leading-tight group-hover:text-zinc-500 transition-colors">
                        {item.headline}
                      </h2>
                    </div>

                    {item.excerpt && (
                      <p className="text-zinc-600 font-light leading-relaxed max-w-2xl italic border-l-2 border-zinc-100 pl-6 py-1">
                        "{item.excerpt}"
                      </p>
                    )}

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] font-bold py-2 group-hover:translate-x-2 transition-transform"
                      >
                        Read Feature <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
