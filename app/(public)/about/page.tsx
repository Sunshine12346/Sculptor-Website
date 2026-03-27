import prisma from "@/lib/services/prisma";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

// 1. DYNAMIC METADATA
export const metadata: Metadata = {
  title: "About",
  description:
    "Biography and artist statement. Exploring the intersection of form, material, and time.",
};

export default async function AboutPage() {
  // 2. FETCH BIOGRAPHY SECTIONS
  const sections = await prisma.biographySection.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 lg:py-24 space-y-24">
      {/* 3. HERO / HEADER */}
      <header className="space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-serif tracking-tight leading-tight">
            Biography
          </h1>
          <p className="text-zinc-400 text-xs uppercase tracking-[0.5em] font-medium">
            Artist Statement & Profile
          </p>
        </div>
        <div className="w-12 h-[1px] bg-zinc-300 mx-auto" />
      </header>

      {/* 4. CONTENT SECTIONS */}
      <div className="space-y-20 lg:space-y-32">
        {sections.map((section, index) => (
          <section
            key={section.id}
            className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-8 md:gap-16 items-start animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150"
          >
            {/* Section Title (Sticky on Desktop) */}
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-400 md:sticky md:top-32">
              {section.title}
            </h2>

            {/* Section Content */}
            <div className="space-y-6">
              {/* If it's the first section, we give it a larger "Statement" font size */}
              <div
                className={
                  index === 0
                    ? "text-xl md:text-2xl font-serif leading-relaxed text-zinc-800"
                    : "text-base md:text-lg leading-relaxed text-zinc-600 font-light"
                }
              >
                <div className="whitespace-pre-wrap">{section.content}</div>
              </div>
            </div>
          </section>
        ))}

        {/* 5. EMPTY STATE */}
        {sections.length === 0 && (
          <div className="py-20 text-center text-zinc-400 italic font-serif">
            Biography details are currently being updated.
          </div>
        )}
      </div>

      <Separator className="bg-zinc-100" />

      {/* 6. CLOSING CALL TO ACTION */}
      <footer className="text-center space-y-6 pt-8">
        <p className="text-zinc-400 text-xs uppercase tracking-widest">
          Interested in collaboration?
        </p>
        <a
          href="/contact"
          className="inline-block border-b border-black pb-1 text-sm uppercase tracking-[0.2em] font-bold hover:opacity-50 transition"
        >
          Contact the Studio
        </a>
      </footer>
    </div>
  );
}
