import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NITRO GAMES | Nitro Games - خياركم الأفضل في فلسطين للعتاد الاحترافي",
  description: "المتجر المتخصص الأول في فلسطين لطرفيات الجيمينج والرياضات الإلكترونية: كيبورد، ماوس، ماوس باد، مايك، سماعات مع كفالة حقيقية لمدة سنة وتوصيل لكافة مناطق فلسطين والداخل المحتل.",
  keywords: [
    "NITRO GAMES",
    "Nitro Games",
    "كيبورد قيمنق فلسطين",
    "ماوس قيمنق 8K",
    "ماوس باد ياباني ارتي سان",
    "مايك استوديو وستريمرز",
    "سماعات ألعاب محيطية",
    "Wooting 60HE",
    "Artisan Zero",
    "Logitech Superlight 2"
  ],
  authors: [{ name: "Nitro Games Palestine" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <meta name="theme-color" content="#00a3ff" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Tajawal:wght@400;500;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#070b14] text-gray-100 antialiased selection:bg-[#00a3ff] selection:text-black font-['Cairo',sans-serif]">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
