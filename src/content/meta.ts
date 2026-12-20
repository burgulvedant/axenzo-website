export const site = {
  /** The public address. Set NEXT_PUBLIC_SITE_URL in Vercel once a domain is chosen. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "AXENZO · Less manual work. Smarter business systems.",
  description: "We help businesses turn manual tasks and repetitive processes into smart, automated workflows.",
  launch: process.env.SITE_LAUNCH === "1",
}
