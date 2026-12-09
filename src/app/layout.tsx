import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/data/projects";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ДОМЪ — интерьеры, монументальное искусство и мебель в Москве",
  description:
    "Архитектурно-монументальная мастерская Юрия Козловского в Москве. Жилые интерьеры, росписи и авторская мебель. Портфолио и контакты.",
  openGraph: {
    type: "website",
    siteName: "ДОМЪ",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
  },
  appleWebApp: {
    capable: true,
    title: "ДОМЪ",
    statusBarStyle: "default",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <a
          className="fixed top-[-100px] left-[20px] z-[1000] bg-[#080808] px-[20px] py-[12px] text-white focus:top-[10px]"
          href="#main"
        >
          Перейти к содержимому
        </a>
        <SiteHeader />
        <main className="bg-white text-[#070707]" id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
