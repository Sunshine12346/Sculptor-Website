import { MetadataRoute } from "next";
import prisma from "@/lib/services/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  // 1. Fetch all dynamic slugs
  const [artworks, exhibitions] = await Promise.all([
    prisma.artwork.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.exhibition.findMany({ select: { slug: true, updatedAt: true } }),
  ]);

  // 2. Static Routes
  const staticRoutes = [
    "",
    "/portfolio",
    "/exhibitions",
    "/about",
    "/press",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 1,
  }));

  // 3. Artwork Dynamic Routes
  const artworkRoutes = artworks.map((art) => ({
    url: `${baseUrl}/portfolio/${art.slug}`,
    lastModified: art.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // 4. Exhibition Dynamic Routes
  const exhibitionRoutes = exhibitions.map((ex) => ({
    url: `${baseUrl}/exhibitions/${ex.slug}`,
    lastModified: ex.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...artworkRoutes, ...exhibitionRoutes];
}
