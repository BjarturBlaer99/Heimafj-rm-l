import type { MetadataRoute } from "next";
import { publicPages, publicSiteOrigin } from "@/lib/public-site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = publicSiteOrigin();
  return publicPages.map((path) => ({ url: `${origin}${path === "/" ? "" : path}` }));
}
