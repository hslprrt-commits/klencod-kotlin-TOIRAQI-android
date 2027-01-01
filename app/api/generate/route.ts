import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";
export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && origin !== process.env.SITE_URL) return NextResponse.json({ error: "طلب غير مسموح." }, { status: 403 });
    const supabase = await supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "سجّل الدخول أولاً." }, { status: 401 });
    const body = await request.json();
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    if (!prompt) return NextResponse.json({ error: "اكتب وصف المشروع أولاً." }, { status: 400 });
    if (prompt.length > 4000) return NextResponse.json({ error: "الوصف طويل جداً؛ الحد 4000 حرف." }, { status: 413 });
    const apiKey = process.env.AI_API_KEY;
    const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    const model = process.env.AI_MODEL;
    if (!apiKey || !model) return NextResponse.json({ mode: "demo", message: "وضع تجريبي: لم يتم إعداد مزود الذكاء الاصطناعي بعد.", outline: ["تحديد الجمهور والهدف", "اقتراح الصفحات الأساسية", "تحديد الوظائف المطلوبة", "مراجعة التصميم قبل التنفيذ"], prompt });
    const { data: allowed } = await supabase.rpc("consume_ai_quota");
    if (allowed !== true) return NextResponse.json({ error: "وصلت حد الطلبات، حاول بعد ساعة." }, { status: 429 });
    const upstream = await fetch(`${baseUrl}/chat/completions`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` }, body: JSON.stringify({ model, temperature: 0.4, messages: [{ role: "system", content: "You are a product planning assistant. Return concise valid JSON with keys: projectTitle, summary, pages (array of strings), features (array of strings), nextSteps (array of strings). Do not claim code has been generated." }, { role: "user", content: prompt }] }), signal: AbortSignal.timeout(30000) });
    if (!upstream.ok) return NextResponse.json({ error: "تعذر الاتصال بمزود الذكاء الاصطناعي. تحقق من إعدادات الخدمة." }, { status: 502 });
    const data = await upstream.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return NextResponse.json({ error: "وصل رد غير متوقع من مزود الذكاء الاصطناعي." }, { status: 502 });
    return NextResponse.json({ mode: "ai", result: content });
  } catch {
    return NextResponse.json({ error: "تعذر معالجة الطلب. حاول مرة أخرى." }, { status: 500 });
  }
}
