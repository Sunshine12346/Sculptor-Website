import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArtworkList } from "@/components/admin/artworks/artwork-list";

async function getArtworks() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/artworks`, { cache: "no-store" });
  const data = await res.json();
  return data.data || [];
}

export default async function ArtworksPage() {
  const artworks = await getArtworks();

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Artworks</h2>
          <p className="text-sm text-muted-foreground">
            Manage your sculpture portfolio and details.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/artworks/new">
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </Button>
      </div>
      <Separator />
      <ArtworkList data={artworks} />
    </div>
  );
}
