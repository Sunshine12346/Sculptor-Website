import prisma from "@/lib/services/prisma";
import { SettingsForm } from "@/components/admin/settings-form";

export default async function SettingsPage() {
  const settings = await prisma.siteSetting.findMany();

  return (
    <div className="p-8 space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Global Settings</h2>
      <p className="text-muted-foreground">
        Manage site-wide configuration and social links.
      </p>
      <SettingsForm initialSettings={JSON.parse(JSON.stringify(settings))} />
    </div>
  );
}
