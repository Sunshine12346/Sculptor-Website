import { ArtworkForm } from "@/components/admin/artworks/artwork-form";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewArtworkPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      {/* HEADER WITH RETURN BUTTON */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/artworks">
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h2 className="text-3xl font-bold tracking-tight">Add New Artwork</h2>
      </div>

      <div className="mt-8 border p-6 rounded-lg bg-card">
        <ArtworkForm />
      </div>
    </div>
  );
}
