import { PressForm } from "@/components/admin/press/press-form";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/services/prisma";
import { notFound } from "next/navigation";

export default async function EditPressPage({
  params,
}: {
  params: { pressId: string };
}) {
  // Fetch existing press item from DB
  const pressItem = await prisma.press.findUnique({
    where: { id: params.pressId },
  });

  if (!pressItem) {
    notFound();
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/press">
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h2 className="text-3xl font-bold tracking-tight">Edit Press</h2>
      </div>
      <div className="mt-8">
        {/* Pass data to form in Edit mode */}
        <PressForm initialData={JSON.parse(JSON.stringify(pressItem))} />
      </div>
    </div>
  );
}
