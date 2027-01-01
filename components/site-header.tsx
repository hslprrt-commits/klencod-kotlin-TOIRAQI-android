import Link from "next/link";
export function SiteHeader() {
  return <header className="site-header"><Link className="brand" href="/" aria-label="TOIRAQI الصفحة الرئيسية"><span className="brand-mark">T</span><span>TOIRAQI</span></Link><nav><Link href="/builder">منشئ المشاريع</Link><Link href="/templates">القوالب</Link><Link href="/#how">كيف تعمل المنصة</Link></nav><Link className="button button-small" href="/builder">ابدأ الآن <span>↗</span></Link></header>;
}
