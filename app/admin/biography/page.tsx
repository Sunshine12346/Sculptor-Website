import prisma from "@/lib/services/prisma";
import { BiographyForm } from "@/components/admin/biography-form";
import { Separator } from "@/components/ui/separator";

export default async function BiographyPage() {
  // Fix: Use biographySection (matches your schema.prisma)
  const sections = await prisma.biographySection.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Biography Sections
        </h2>
        <p className="text-muted-foreground">
          Manage different sections of your artist biography and statement.
        </p>
      </div>

      <Separator />

      {/* We pass the sections to a manager component */}
      <BiographyForm initialSections={JSON.parse(JSON.stringify(sections))} />
    </div>
  );
}
