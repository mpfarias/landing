import type { MetadataRoute } from "next";
import { site } from "@/professional/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const root = new URL("/", site.url).toString();
  const portuguese = new URL("/pt-br", site.url).toString();
  const languages = { en: root, "pt-BR": portuguese, "x-default": root };
  return [root, portuguese].map((url) => ({
    url,
    changeFrequency: "weekly",
    priority: url === root ? 1 : 0.9,
    alternates: { languages },
  }));
}
