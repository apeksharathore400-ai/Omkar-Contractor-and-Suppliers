import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { siteConfig } from "@/config/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.business.name} | Licensed Industrial Labour Contractor`,
    template: `%s | ${siteConfig.business.name}`,
  },
  description: `${siteConfig.business.name} - Govt. licensed labour contractor providing skilled, semi-skilled, and general industrial manpower in Indore, Pithampur, Sanwer Road, and Dewas (Madhya Pradesh). 100% PF, ESIC & CLRA compliant.`,
  keywords: [
    "labour contractor Indore",
    "industrial manpower supplier Pithampur",
    "factory labour supplier Madhya Pradesh",
    "CLRA licensed contractor",
    "PF ESIC compliant labour",
    "assembly line workers supplier",
    "skilled CNC operators contractor",
    "loading unloading manpower",
    "industrial staffing agency",
  ],
  authors: [{ name: siteConfig.business.name }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${siteConfig.business.name} | Verified Industrial Manpower`,
    description: siteConfig.business.description,
    siteName: siteConfig.business.name,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-amber-200 selection:text-slate-900">
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
