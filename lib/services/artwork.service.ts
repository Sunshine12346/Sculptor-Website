import { ExhibitionForm } from "@/components/admin/exhibitions/exhibition-form";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import prisma from "@/lib/services/prisma";

export default async function EditExhibitionPage({
  params,
}: {
  params: { exhibitionId: string };
}) {
  // Direct DB lookup
  const exhibition = await prisma.exhibition.findUnique({
    where: { id: params.exhibitionId }
  });

  if (!exhibition) {
    notFound();
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/exhibitions">
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h2 className="text-3xl font-bold tracking-tight">Edit Exhibition</h2>
      </div>
      <ExhibitionForm initialData={JSON.parse(JSON.stringify(exhibition))} />
    </div>
  );
}