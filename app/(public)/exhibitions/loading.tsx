import { Skeleton } from "@/components/ui/skeleton";

export default function ExhibitionsLoading() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-24 space-y-24">
      <div className="flex flex-col items-center space-y-4">
        <Skeleton className="h-16 w-64 bg-zinc-100" />
        <Skeleton className="h-4 w-40 bg-zinc-50" />
      </div>

      <div className="relative space-y-20">
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-zinc-100" />

        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="relative pl-12 md:pl-20 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8"
          >
            <div className="space-y-2">
              <Skeleton className="h-4 w-24 bg-zinc-100" />
              <Skeleton className="h-3 w-32 bg-zinc-50" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-8 w-full max-w-md bg-zinc-100" />
              <Skeleton className="h-20 w-full bg-zinc-50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
