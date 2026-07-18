import { redirect } from "next/navigation";
import { createServerSupabase, hasSupabaseConfig } from "@/lib/supabase/server";

export async function requireAdmin() {
  if (!hasSupabaseConfig()) redirect("/admin/login?error=config");
  const supabase = await createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return { supabase, user };
}

export function inquiryStatusLabel(status: string) {
  return ({ new: "新询价", contacting: "跟进中", qualified: "有效", won: "已成交", lost: "未成交" } as Record<string, string>)[status] ?? status;
}
