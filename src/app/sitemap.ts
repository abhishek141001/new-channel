import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const ROUTES = [
  "",
  "/updates",
  "/reach",
  "/advisory",
  "/demands",
  "/help",
  "/method",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: path === "/updates" || path === "" ? "hourly" : "weekly",
    priority: path === "" ? 1 : path === "/updates" ? 0.9 : 0.6,
  }));
}
