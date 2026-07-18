import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please complete all required fields correctly." }, { status: 422 });
  }

  try {
    const supabase = createAdminSupabase();
    const input = parsed.data;
    const { error } = await supabase.from("inquiries").insert({
      robot_id: input.robotId,
      robot_name_snapshot: input.robotName,
      robot_model_snapshot: input.robotModel,
      full_name: input.name,
      company: input.company,
      email: input.email,
      phone: input.phone || null,
      country: input.country,
      quantity_range: input.quantityRange,
      requirements: input.requirements,
    });
    if (error) {
      console.error("Inquiry insert failed", error.code);
      return NextResponse.json({ message: "We could not save your inquiry. Please try again." }, { status: 500 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Inquiry storage is not configured yet." }, { status: 503 });
  }
}
