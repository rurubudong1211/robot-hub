import { createClient } from "@supabase/supabase-js";
import { categories as demoCategories, demoRobots } from "@/lib/content";
import type { Category, Robot } from "@/lib/types";

function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? createClient(url, key) : null;
}

function mapCategory(row: Record<string, unknown>): Category {
  return {
    id: String(row.id),
    slug: String(row.slug),
    nameEn: String(row.name_en),
    nameZh: String(row.name_zh),
  };
}

function mapRobot(row: Record<string, unknown>): Robot {
  return {
    id: String(row.id),
    slug: String(row.slug),
    brand: String(row.brand),
    model: String(row.model),
    categoryId: String(row.category_id),
    nameEn: String(row.name_en),
    nameZh: String(row.name_zh),
    summaryEn: String(row.summary_en),
    summaryZh: String(row.summary_zh),
    descriptionEn: String(row.description_en),
    descriptionZh: String(row.description_zh),
    capabilities: (row.capabilities ?? []) as Robot["capabilities"],
    useCases: (row.use_cases ?? []) as Robot["useCases"],
    industries: (row.industries ?? []) as Robot["industries"],
    specs: (row.specs ?? []) as Robot["specs"],
    mainImageUrl: String(row.main_image_url),
    galleryUrls: (row.gallery_urls ?? []) as string[],
    manufacturerUrl: row.manufacturer_url ? String(row.manufacturer_url) : undefined,
    status: row.status as Robot["status"],
    featured: Boolean(row.featured),
    featuredOrder: Number(row.featured_order ?? 0),
    publishedAt: row.published_at ? String(row.published_at) : null,
  };
}

export async function getCatalog() {
  const client = publicClient();
  if (!client) return { robots: demoRobots, categories: demoCategories, isDemo: true };

  const [{ data: robotRows, error: robotError }, { data: categoryRows, error: categoryError }] =
    await Promise.all([
      client.from("robots").select("*").eq("status", "published").order("published_at", { ascending: false }),
      client.from("categories").select("*").order("name_en"),
    ]);

  if (robotError || categoryError) {
    console.error("Catalog query failed", robotError ?? categoryError);
    return { robots: demoRobots, categories: demoCategories, isDemo: true };
  }

  return {
    robots: (robotRows ?? []).map((row) => mapRobot(row as Record<string, unknown>)),
    categories: (categoryRows ?? []).map((row) => mapCategory(row as Record<string, unknown>)),
    isDemo: false,
  };
}

export async function getRobotBySlug(slug: string) {
  const catalog = await getCatalog();
  return {
    robot: catalog.robots.find((item) => item.slug === slug) ?? null,
    categories: catalog.categories,
    isDemo: catalog.isDemo,
  };
}
