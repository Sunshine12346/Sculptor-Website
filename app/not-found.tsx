import Link from "next/link";
import { MoveRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-white px-6">
      <div className="space-y-8 text-center">
        <h1 className="text-[12rem] md:text-[18rem] font-serif leading-none text-zinc-50 select-none absolute inset-0 flex items-center justify-center -z-10">
          404
        </h1>

        <div className="space-y-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-zinc-900">
            Form Lost.
          </h2>
          <p className="text-zinc-500 font-light max-w-sm mx-auto text-lg">
            The page or sculpture you are looking for has been moved or exists
            only in memory.
          </p>
        </div>

        <div className="pt-10 relative z-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold group border-b border-black pb-2 hover:opacity-50 transition"
          >
            Return to Gallery{" "}
            <MoveRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
