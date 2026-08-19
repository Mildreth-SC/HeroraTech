import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  const row = {
    name: String(body.name ?? "").slice(0, 120),
    email: String(body.email ?? "").slice(0, 160),
    city: String(body.city ?? "").slice(0, 80),
    role: body.role === "company" ? "company" : "talent",
    payload: body,
  };

  const admin = getSupabaseAdmin();
  if (admin) {
    const { error } = await admin.from("waitlist").insert(row);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, stored: "supabase" });
  }

  return NextResponse.json({ ok: true, stored: "demo" });
}
