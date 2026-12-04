import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/auth/register`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/auth/login`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
