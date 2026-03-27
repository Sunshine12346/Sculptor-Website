import prisma from "@/lib/services/prisma";

export async function getSiteSettings() {
  const settings = await prisma.siteSetting.findMany();

  // Convert array [{key: 'site_name', value: '...'}] to object {site_name: '...'}
  return settings.reduce((acc: any, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {});
}
