import { Skeleton } from "@/components/ui/skeleton";

export default function PortfolioLoading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
      <div className="space-y-4">
        <Skeleton className="h-12 w-48 bg-zinc-100" />
        <div className="w-16 h-1 bg-zinc-100" />
      </div>

      {/* Filter Bar Skeleton */}
      <div className="flex gap-8">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-4 w-20 bg-zinc-50" />
        ))}
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-6">
            <Skeleton className="aspect-[3/4] w-full bg-zinc-100 rounded-none" />
            <div className="flex justify-between">
              <div className="space-y-2">
                <Skeleton className="h-6 w-32 bg-zinc-100" />
                <Skeleton className="h-3 w-20 bg-zinc-50" />
              </div>
              <Skeleton className="h-8 w-12 bg-zinc-50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
