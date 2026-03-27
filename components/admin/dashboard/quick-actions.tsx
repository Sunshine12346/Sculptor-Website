import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuickActions() {
  return (
    <div className="flex items-center gap-2">
      <Button size="sm" asChild>
        <Link href="/admin/artworks/new">
          <Plus className="mr-2 h-4 w-4" /> Artwork
        </Link>
      </Button>
      <Button size="sm" variant="outline" asChild>
        <Link href="/admin/exhibitions/new">
          <Plus className="mr-2 h-4 w-4" /> Exhibition
        </Link>
      </Button>
    </div>
  );
}
