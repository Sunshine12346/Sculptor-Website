import prisma from "@/lib/services/prisma";
import { format } from "date-fns";
import { Metadata } from "next";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// 1. DYNAMIC METADATA
export const metadata: Metadata = {
  title: "Exhibitions",
  description:
    "Solo and group exhibitions featuring original sculptures and installations.",
};

export default async function ExhibitionsPage() {
  // 2. FETCH DATA (Newest first)
  const exhibitions = await prisma.exhibition.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 lg:py-24 space-y-24">
      {/* HEADER */}
      <header className="text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-serif tracking-tight leading-tight">
          Exhibitions
        </h1>
        <p className="text-zinc-400 text-xs uppercase tracking-[0.4em] font-medium">
          Selected Solo & Group Shows
        </p>
      </header>

      {/* 3. THE TIMELINE CONTAINER */}
      <div className="relative space-y-20">
        {/* Vertical Center Line (Desktop) / Left Line (Mobile) */}
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-zinc-100" />

        {exhibitions.map((ex, index) => (
          <div key={ex.id} className="relative pl-12 md:pl-20 group">
            {/* Timeline Dot */}
            <div
              className={cn(
                "absolute left-[13px] md:left-[29px] top-2 w-2.5 h-2.5 rounded-full border-2 border-white transition-all duration-500",
                ex.status === "CURRENT"
                  ? "bg-black scale-150 ring-4 ring-zinc-50"
                  : "bg-zinc-200 group-hover:bg-black",
              )}
            />

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 items-start">
              {/* Date Column */}
              <div className="space-y-3">
                <div className="flex flex-col gap-1">
                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-[0.3em] font-bold",
                      ex.status === "CURRENT" ? "text-black" : "text-zinc-400",
                    )}
                  >
                    {format(new Date(ex.startDate), "MMMM yyyy")}
                    {ex.endDate &&
                      ` — ${format(new Date(ex.endDate), "MMMM yyyy")}`}
                  </span>

                  {ex.status === "CURRENT" && (
                    <span className="text-[10px] text-zinc-400 italic">
                      Currently Showing
                    </span>
                  )}
                  {ex.status === "UPCOMING" && (
                    <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">
                      Opening Soon
                    </span>
                  )}
                </div>
              </div>

              {/* Details Column */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl md:text-3xl font-serif tracking-tight group-hover:opacity-60 transition-opacity">
                    {ex.title}
                  </h2>
                  <p className="text-zinc-500 italic text-sm md:text-base flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-zinc-300" />
                    {ex.venue}, {ex.location}
                  </p>
                </div>

                {ex.description && (
                  <p className="text-zinc-600 leading-relaxed text-sm max-w-2xl font-light">
                    {ex.description}
                  </p>
                )}

                {/* If the exhibition has images, we could link to a gallery or show a "View Details" */}
                {ex.images.length > 0 && (
                  <div className="pt-4">
                    <button className="text-[10px] uppercase tracking-widest font-bold border-b border-black pb-1 inline-flex items-center gap-2 hover:opacity-50 transition">
                      View Exhibition Documentation{" "}
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* 4. EMPTY STATE */}
        {exhibitions.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed rounded-lg">
            <p className="text-zinc-400 font-serif italic text-lg">
              No public exhibitions are currently listed.
            </p>
            <p className="text-zinc-300 text-xs uppercase tracking-widest mt-2">
              Please check back soon for upcoming shows.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
