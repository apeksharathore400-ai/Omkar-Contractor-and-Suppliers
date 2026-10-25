"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/lib/i18n/context";
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Lock,
  ExternalLink,
  HardHat,
  Award,
} from "lucide-react";

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-industrial-950 text-slate-300 pt-16 pb-12 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Statutory Credentials Card Banner */}
        <div className="bg-industrial-900/90 rounded-xl p-6 mb-12 border border-industrial-800 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-industrial-800 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base">
                  {language === "hi"
                    ? "100% वैधानिक अनुपालन एवं सरकारी लाइसेंस सत्यापन"
                    : "100% Statutory Compliance & Verified Government Licences"}
                </h4>
                <p className="text-xs text-slate-400">
                  {language === "hi"
                    ? "मध्य प्रदेश शासन एवं श्रम विभाग द्वारा प्रमाणित"
                    : "Duly registered under Contract Labour (Regulation & Abolition) Act"}
                </p>
              </div>
            </div>
            <Link
              href="/credentials"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
            >
              <span>{t.credentials.viewCert}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Credential Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
            <div className="bg-industrial-950/60 p-3 rounded-lg border border-industrial-800">
              <span className="text-slate-400 block font-medium">Reg. / Licence No:</span>
              <span className="text-white font-mono font-semibold text-sm">
                {siteConfig.credentials.labourLicenceNo}
              </span>
            </div>
            <div className="bg-industrial-950/60 p-3 rounded-lg border border-industrial-800">
              <span className="text-slate-400 block font-medium">UDYAM Reg. No:</span>
              <span className="text-white font-mono font-semibold text-sm">
                {siteConfig.credentials.msmeRegNo}
              </span>
            </div>
            <div className="bg-industrial-950/60 p-3 rounded-lg border border-industrial-800">
              <span className="text-slate-400 block font-medium">GSTIN:</span>
              <span className="text-white font-mono font-semibold text-sm">
                {siteConfig.credentials.gstNo}
              </span>
            </div>
            <div className="bg-industrial-950/60 p-3 rounded-lg border border-industrial-800">
              <span className="text-slate-400 block font-medium">EPFO Code:</span>
              <span className="text-white font-mono font-semibold text-sm">
                {siteConfig.credentials.pfCode}
              </span>
            </div>
            <div className="bg-industrial-950/60 p-3 rounded-lg border border-industrial-800">
              <span className="text-slate-400 block font-medium">ESIC Code:</span>
              <span className="text-white font-mono font-semibold text-sm">
                {siteConfig.credentials.esicCode}
              </span>
            </div>
          </div>
        </div>

        {/* 4 Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                <HardHat className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">
                {siteConfig.business.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footer.aboutText}
            </p>
            <div className="pt-2 text-xs text-slate-400">
              <span className="block font-semibold text-slate-300">
                {language === "hi" ? "प्रमुख कार्यक्षेत्र:" : "Key Industrial Zones:"}
              </span>
              <span className="text-slate-400">
                {siteConfig.business.serviceArea.slice(0, 4).join(" • ")}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-amber-500 pl-2">
              {t.footer.quickLinks}
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              
              <li>
                <Link href="/credentials" className="hover:text-amber-400 transition-colors">
                  {t.nav.credentials}
                </Link>
              </li>
              <li>
                <Link href="/clients" className="hover:text-amber-400 transition-colors">
                  {t.nav.clients}
                </Link>
              </li>
              
              <li>
                <Link href="/jobs" className="hover:text-amber-400 transition-colors">
                  {t.nav.jobs}
                </Link>
              </li>
              <li>
                <Link href="/request-manpower" className="text-amber-400 font-semibold hover:underline">
                  → {t.nav.requestManpower}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Manpower Categories */}
          <div>
            <h5 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-amber-500 pl-2">
              {t.footer.services}
            </h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• {t.services.categories.skilled.title}</li>
              <li>• {t.services.categories.semiSkilled.title}</li>
              <li>• {t.services.categories.unskilled.title}</li>
              <li>• {t.services.categories.loading.title}</li>
              <li>• {t.services.categories.housekeeping.title}</li>
              <li>• {t.services.categories.security.title}</li>
              <li className="pt-2">
                <Link
                  href="/register-worker"
                  className="text-xs text-slate-300 hover:text-white underline"
                >
                  {language === "hi" ? "श्रमिक ऑनलाइन पंजीकरण" : "Worker Registration Form"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Office & Inquiries */}
          <div>
            <h5 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-amber-500 pl-2">
              {t.footer.contactHeader}
            </h5>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  {siteConfig.contact.address.line1}, {siteConfig.contact.address.line2},{" "}
                  {siteConfig.contact.address.city} - {siteConfig.contact.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-white hover:text-amber-400 font-medium"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-slate-300 hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="pt-2">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>{t.nav.admin}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Ethical Labour & Zero Recruitment Fee Notice */}
        <div className="border-t border-industrial-800 pt-6 pb-6 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.footer.safetyDisclaimer}</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <Link href="/privacy-policy" className="hover:text-white underline">
              {t.footer.privacyLink}
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-white underline">
              {t.footer.termsLink}
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-industrial-900 pt-4 text-center text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.business.name}. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
