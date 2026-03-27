import { ExhibitionForm } from "@/components/admin/exhibitions/exhibition-form";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

async function getExhibition(id: string) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  try {
    const res = await fetch(`${baseUrl}/api/exhibitions/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const response = await res.json();
    return response.data;
  } catch (error) {
    return null;
  }
}

export default async function EditExhibitionPage({
  params,
}: {
  params: { exhibitionId: string };
}) {
  const exhibition = await getExhibition(params.exhibitionId);

  if (!exhibition) {
    notFound(); // Redirects to 404 if exhibition is not found in DB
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
      <ExhibitionForm initialData={exhibition} />
    </div>
  );
}
