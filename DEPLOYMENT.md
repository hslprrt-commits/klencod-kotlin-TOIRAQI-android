# تحديث مشروع Vercel الحالي

1. تأكد أن مستودع GitHub `hslprrt-commits/TOIRAQI` يحتوي ملفات المشروع في جذر المستودع (بما فيها `package.json` و`app/`).
2. من Vercel افتح مشروع `buildr-ai` ثم Settings → Git وتأكد أن المستودع المتصل هو `hslprrt-commits/TOIRAQI`.
3. في Settings → General تأكد أن Root Directory هو `./` إذا كانت الملفات في جذر المستودع.
4. إعدادات البناء الافتراضية مناسبة لـ Next.js: Install Command `npm install`، Build Command `npm run build`، Output Directory اتركه افتراضياً.
5. ارفع الملفات إلى الفرع المتصل (عادةً `main`). سيبدأ Vercel Deployment تلقائياً.
6. راجع سجل البناء قبل اعتبار التحديث منشوراً.

لا تحذف المشروع الحالي ولا تنشئ مشروع Vercel آخر إذا كان المطلوب تحديث الرابط الحالي.
