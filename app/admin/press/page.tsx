import prisma from "@/lib/services/prisma";
import { PressList } from "@/components/admin/press/press-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function PressPage() {
  const pressItems = await prisma.press.findMany({ orderBy: { date: "desc" } });
  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Press & News</h2>
        <Button asChild>
          <Link href="/admin/press/new">
            <Plus className="mr-2 h-4 w-4" /> Add Press
          </Link>
        </Button>
      </div>
      <PressList data={JSON.parse(JSON.stringify(pressItems))} />
    </div>
  );
}
