import type { MetadataRoute } from "next"

import { site } from "@/content/meta"

const routes = ["", "/solutions", "/industries", "/how-we-work", "/about", "/pricing", "/contact", "/legal/privacy-policy", "/legal/terms-of-service", "/legal/cookie-policy"]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }))
}
