import { notFound } from "next/navigation";
import { RobotDetail } from "@/components/robot-detail";
import { requireAdmin } from "@/lib/admin";
import type { Robot } from "@/lib/types";

export default async function PreviewPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ locale?: string }> }) {
  const { id } = await params; const query = await searchParams; const locale = query.locale === "zh" ? "zh" : "en";
  const { supabase } = await requireAdmin();
  const [{ data: row }, { data: category }] = await Promise.all([supabase.from("robots").select("*").eq("id", id).single(), supabase.from("categories").select("*")]);
  if (!row) notFound();
  const robot: Robot = { id: row.id, slug: row.slug, brand: row.brand, model: row.model, categoryId: row.category_id, nameEn: row.name_en, nameZh: row.name_zh, summaryEn: row.summary_en, summaryZh: row.summary_zh, descriptionEn: row.description_en, descriptionZh: row.description_zh, capabilities: row.capabilities ?? [], useCases: row.use_cases ?? [], industries: row.industries ?? [], specs: row.specs ?? [], mainImageUrl: row.main_image_url || "/robots/atlas-h1.png", galleryUrls: row.gallery_urls ?? [], manufacturerUrl: row.manufacturer_url ?? undefined, status: row.status, featured: row.featured, featuredOrder: row.featured_order, publishedAt: row.published_at };
  const c = category?.find((item) => item.id === row.category_id); const mappedCategory = c ? { id: c.id, slug: c.slug, nameEn: c.name_en, nameZh: c.name_zh } : undefined;
  return <><div className="preview-banner">管理员草稿预览 · 不公开</div><RobotDetail robot={robot} category={mappedCategory} locale={locale} /></>;
}
