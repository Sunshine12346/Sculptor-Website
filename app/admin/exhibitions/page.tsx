import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ExhibitionList } from "@/components/admin/exhibitions/exhibition-list"; // Check curly braces
import prisma from "@/lib/services/prisma";

export default async function ExhibitionsPage() {
  const exhibitions = await prisma.exhibition.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Exhibitions</h2>
        <Button asChild>
          <Link href="/admin/exhibitions/new">
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </Button>
      </div>
      <Separator />
      {/* Passing serialized data */}
      <ExhibitionList data={JSON.parse(JSON.stringify(exhibitions))} />
    </div>
  );
}
