import prisma from "@/lib/prisma";
import { UpdateSettingsInput } from "../validators/settings.schema";

/**
 * Gets all settings and transforms them from
 * Row[] into a single Object { siteTitle: "...", ... }
 */
export const getSettings = async (): Promise<UpdateSettingsInput> => {
  const settings = await prisma.siteSetting.findMany();

  // Convert array of {key, value} to a single object
  const settingsMap = settings.reduce(
    (acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    },
    {} as Record<string, string>,
  );

  return settingsMap as UpdateSettingsInput;
};

/**
 * Takes the typed object and performs a bulk upsert into the DB
 */
export const updateSettings = async (data: UpdateSettingsInput) => {
  // We only want to update fields that were actually provided
  const entries = Object.entries(data).filter(
    ([_, value]) => value !== undefined,
  );

  // Use a transaction to ensure all settings update or none do
  return await prisma.$transaction(
    entries.map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      }),
    ),
  );
};
