"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase";
import { kinds } from "./kinds";

export async function createProject(form: FormData) {
  const name = String(form.get("name") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const kind = String(form.get("kind") ?? "");
  if (!name || name.length > 60 || !description || description.length > 2000 || !kinds.includes(kind)) redirect("/builder?error=input");
  const { error } = await (await supabaseServer()).from("projects").insert({ name, description, kind });
  if (error) redirect("/builder?error=save");
  revalidatePath("/builder");
  redirect("/builder");
}
export async function removeProject(form: FormData) {
  const { error } = await (await supabaseServer()).from("projects").delete().eq("id", String(form.get("id")));
  if (error) redirect("/builder?error=delete");
  revalidatePath("/builder");
}
export async function signOut() {
  await (await supabaseServer()).auth.signOut();
  redirect("/builder");
}
