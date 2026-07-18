"use server";

import sanitizeHtml from "sanitize-html";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { canPublishRobot } from "@/lib/validation";
import { createServerSupabase, hasSupabaseConfig } from "@/lib/supabase/server";

const cleanRichText = (value: FormDataEntryValue | null) => sanitizeHtml(String(value ?? ""), {
  allowedTags: ["h2", "h3", "p", "strong", "ul", "ol", "li", "a", "br"],
  allowedAttributes: { a: ["href", "target", "rel"] },
  allowedSchemes: ["http", "https", "mailto"],
});

function pairedLines(value: FormDataEntryValue | null) {
  return String(value ?? "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const [en, ...rest] = line.split("|");
    return { en: en.trim(), zh: rest.join("|").trim() };
  });
}

function specLines(value: FormDataEntryValue | null) {
  return String(value ?? "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const [labelEn = "", labelZh = "", valueEn = "", valueZh = ""] = line.split("|").map((item) => item.trim());
    return { labelEn, labelZh, valueEn, valueZh };
  });
}

export async function loginAction(formData: FormData) {
  if (!hasSupabaseConfig()) redirect("/admin/login?error=config");
  const supabase = await createServerSupabase();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });
  if (error) redirect("/admin/login?error=credentials");
  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

async function uploadImage(file: File | null, pathPrefix: string) {
  if (!file?.size) return null;
  if (file.size > 10 * 1024 * 1024) throw new Error("单张图片不能超过 10 MB");
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw new Error("仅支持 JPG、PNG 或 WebP");
  const { supabase } = await requireAdmin();
  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${pathPrefix}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("robot-images").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  return supabase.storage.from("robot-images").getPublicUrl(path).data.publicUrl;
}

export async function saveRobotAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const requestedStatus = String(formData.get("status") ?? "draft") as "draft" | "published";
  const capabilities = pairedLines(formData.get("capabilities"));
  const useCases = pairedLines(formData.get("useCases"));
  const currentImage = String(formData.get("currentImage") ?? "");
  const uploadedMain = await uploadImage(formData.get("mainImage") as File | null, id || "new");
  const mainImageUrl = uploadedMain || currentImage;
  let currentGallery: string[] = [];
  let existingPublishedAt: string | null = null;
  if (id) {
    const { data: existing } = await supabase.from("robots").select("gallery_urls,published_at").eq("id", id).single();
    currentGallery = (existing?.gallery_urls as string[] | null) ?? [];
    existingPublishedAt = existing?.published_at ?? null;
  }
  const galleryFiles = formData.getAll("galleryImages").filter((item): item is File => item instanceof File && item.size > 0).slice(0, Math.max(0, 8 - currentGallery.length));
  const uploadedGallery = (await Promise.all(galleryFiles.map((file) => uploadImage(file, id || "new")))).filter((url): url is string => Boolean(url));
  const galleryUrls = [...currentGallery, ...uploadedGallery].slice(0, 8);

  const row = {
    slug: String(formData.get("slug") ?? "").trim().toLowerCase(),
    brand: String(formData.get("brand") ?? "").trim(),
    model: String(formData.get("model") ?? "").trim(),
    category_id: String(formData.get("categoryId") ?? ""),
    name_en: String(formData.get("nameEn") ?? "").trim(),
    name_zh: String(formData.get("nameZh") ?? "").trim(),
    summary_en: String(formData.get("summaryEn") ?? "").trim(),
    summary_zh: String(formData.get("summaryZh") ?? "").trim(),
    description_en: cleanRichText(formData.get("descriptionEn")),
    description_zh: cleanRichText(formData.get("descriptionZh")),
    capabilities,
    use_cases: useCases,
    industries: pairedLines(formData.get("industries")),
    specs: specLines(formData.get("specs")),
    main_image_url: mainImageUrl,
    gallery_urls: galleryUrls,
    manufacturer_url: String(formData.get("manufacturerUrl") ?? "").trim() || null,
    status: requestedStatus,
    featured: formData.get("featured") === "on",
    featured_order: Number(formData.get("featuredOrder") ?? 0),
    published_at: requestedStatus === "published" ? existingPublishedAt || new Date().toISOString() : null,
  };

  if (requestedStatus === "published" && !canPublishRobot({
    nameEn: row.name_en, nameZh: row.name_zh, summaryEn: row.summary_en, summaryZh: row.summary_zh,
    descriptionEn: row.description_en, descriptionZh: row.description_zh, capabilities, useCases, mainImageUrl,
  })) redirect(`/admin/robots/${id || "new"}?error=publish`);

  if (row.featured) {
    const countQuery = supabase.from("robots").select("id", { count: "exact", head: true }).eq("featured", true);
    if (id) countQuery.neq("id", id);
    const { count } = await countQuery;
    if ((count ?? 0) >= 6) redirect(`/admin/robots/${id || "new"}?error=featured`);
  }

  const result = id
    ? await supabase.from("robots").update(row).eq("id", id).select("id").single()
    : await supabase.from("robots").insert(row).select("id").single();
  if (result.error) redirect(`/admin/robots/${id || "new"}?error=save`);
  revalidatePath("/"); revalidatePath("/robots"); revalidatePath("/zh"); revalidatePath("/zh/robots");
  redirect(`/admin/robots/${result.data.id}?saved=1`);
}

export async function deleteRobotAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("robots").delete().eq("id", String(formData.get("id")));
  revalidatePath("/robots"); revalidatePath("/zh/robots");
  redirect("/admin/robots");
}

export async function saveCategoryAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const row = { slug: String(formData.get("slug") ?? "").trim().toLowerCase(), name_en: String(formData.get("nameEn") ?? "").trim(), name_zh: String(formData.get("nameZh") ?? "").trim() };
  if (id) await supabase.from("categories").update(row).eq("id", id); else await supabase.from("categories").insert(row);
  revalidatePath("/admin/categories"); revalidatePath("/robots"); revalidatePath("/zh/robots");
}

export async function deleteCategoryAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("categories").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/categories");
}

export async function updateInquiryAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id"));
  await supabase.from("inquiries").update({ status: String(formData.get("status")), internal_note: String(formData.get("internalNote") ?? "") }).eq("id", id);
  revalidatePath("/admin"); revalidatePath("/admin/inquiries"); revalidatePath(`/admin/inquiries/${id}`);
}

export async function deleteInquiryAction(formData: FormData) {
  const { supabase } = await requireAdmin();
  await supabase.from("inquiries").delete().eq("id", String(formData.get("id")));
  redirect("/admin/inquiries");
}
