import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "TOIRAQI — ابنِ فكرتك على منصة واحدة",
  description: "منصة TOIRAQI لبناء وإدارة وتطوير مشاريع الويب من مكان واحد.",
  applicationName: "TOIRAQI",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
