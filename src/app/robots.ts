import type { MetadataRoute } from "next"

import { site } from "@/content/meta"

export default function robots(): MetadataRoute.Robots {
  if (!site.launch) return { rules: { userAgent: "*", disallow: "/" } }
  return { rules: { userAgent: "*", allow: "/", disallow: ["/styleguide"] }, sitemap: `${site.url}/sitemap.xml` }
}
