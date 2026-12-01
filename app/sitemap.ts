import type { MetadataRoute } from "next";
import { todasLasEscapadas } from "@/lib/escapadas";

export const dynamic = "force-static";


const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://findeando.es";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const escapadas = await todasLasEscapadas();
  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    ...escapadas.map((e) => ({
      url: `${base}/escapadas/${e.slug}`,
      lastModified: new Date(e.consultado),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
