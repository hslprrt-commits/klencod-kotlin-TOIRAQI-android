import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code");
  let ok = false;
  if (code) ok = !(await (await supabaseServer()).auth.exchangeCodeForSession(code)).error;
  return NextResponse.redirect(`${process.env.SITE_URL}/builder${ok ? "" : "?error=login"}`);
}
