import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/data";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { robots } = await getCatalog();
  const fixed = ["", "/robots", "/privacy", "/terms", "/zh", "/zh/robots", "/zh/privacy", "/zh/terms"];
  return [...fixed.map((path) => ({ url: `${base}${path}`, lastModified: new Date() })), ...robots.flatMap((robot) => [({ url: `${base}/robots/${robot.slug}`, lastModified: robot.publishedAt ? new Date(robot.publishedAt) : new Date() }), ({ url: `${base}/zh/robots/${robot.slug}`, lastModified: robot.publishedAt ? new Date(robot.publishedAt) : new Date() })])];
}
