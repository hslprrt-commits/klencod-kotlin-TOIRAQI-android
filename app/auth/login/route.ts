import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

export async function POST() {
  const supabase = await supabaseServer();
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: "github", options: { redirectTo: `${process.env.SITE_URL}/auth/callback` } });
  return NextResponse.redirect(error || !data.url ? `${process.env.SITE_URL}/builder?error=login` : data.url, 303);
}
