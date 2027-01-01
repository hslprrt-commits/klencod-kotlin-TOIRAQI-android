# TOIRAQI

واجهة تأسيسية لمنصة واحدة لإنشاء أفكار مشاريع الويب وإدارتها وتطويرها باستمرار. المشروع مبني باستخدام Next.js App Router وReact وTypeScript.

## التشغيل

يتطلب Node.js 20.9 أو أحدث.

```bash
npm install
npm run dev
```

افتح `http://localhost:3000`.

## البناء والنشر

```bash
npm run build
npm run start
```

ارفع محتويات هذا المجلد إلى مستودع GitHub الخاص بالمشروع، ثم اربط المستودع بمشروع Vercel الحالي `buildr-ai` إذا كان هذا هو المشروع الذي تريد تحديثه. لا تنشئ مشروع Vercel جديداً لمجرد نشر تحديث.

## الصفحات

- `/` الصفحة الرئيسية.
- `/builder` منشئ المشاريع وحفظها محلياً في المتصفح.
- `/templates` مكتبة أنواع القوالب.
- `/privacy` سياسة الخصوصية.
- `/terms` شروط الخدمة.
- `/cookies` سياسة ملفات الارتباط.
- `/acceptable-use` سياسة الاستخدام المقبول.
- `/account-deletion` حذف البيانات والحساب.
- `/api/generate` نقطة API لتخطيط فكرة مشروع. تعمل بوضع تجريبي إذا لم تُضبط خدمة AI.

## إعداد مزود الذكاء الاصطناعي (اختياري)

انسخ `.env.example` إلى `.env.local` وأدخل القيم من مزود متوافق مع OpenAI Chat Completions:

- `AI_API_KEY`
- `AI_MODEL`
- `AI_BASE_URL` (اختياري، الافتراضي `https://api.openai.com/v1`)

على Vercel، أضف القيم من Project Settings → Environment Variables. لا ترفع ملف `.env.local` إلى GitHub.

## إعداد Supabase (مطلوب)

1. شغّل `supabase/schema.sql` في SQL Editor.
2. فعّل GitHub من Authentication → Providers.
3. أضف `SITE_URL/auth/callback` في Redirect URLs.
4. أضف `SUPABASE_URL` و`SUPABASE_PUBLISHABLE_KEY` و`SITE_URL` في Vercel.

## حدود النسخة الحالية

دخول وحفظ مشاريع فقط. لا يوجد بعد: محرر ملفات، توليد مواقع، معاينة، أو ربط المستودعات.

## ملاحظات تقنية

تم تنظيم الصفحات وفق اصطلاحات Next.js App Router. راجع توثيق بنية المشروع الرسمي: https://nextjs.org/docs/app/getting-started/project-structure
