"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/lib/i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  ShieldCheck,
  Phone,
  Menu,
  X,
  Briefcase,
  FileCheck2,
  HardHat,
  ChevronRight,
  Lock,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const { t, language } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.credentials, href: "/credentials" },
    { label: t.nav.clients, href: "/clients" },
    { label: t.nav.jobs, href: "/jobs" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Credential & Hotline Bar */}
      <div className="bg-industrial-950 text-slate-200 text-xs py-1.5 px-4 border-b border-industrial-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Statutory Credential Badge */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-400 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-800/80">
              <ShieldCheck className="w-3.5 h-3.5" />
              {language === "hi" ? "सरकारी अधिकृत" : "Govt. Licensed"}
            </span>
            <span className="hidden md:inline text-slate-300">
              Reg: <strong className="text-white font-mono">{siteConfig.credentials.labourLicenceNo}</strong>
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-300">
              Udyam: <span className="text-white font-mono">{siteConfig.credentials.msmeRegNo}</span>
            </span>
            <span className="hidden lg:inline text-slate-400">|</span>
            <span className="hidden lg:inline text-slate-300">
              GST: <span className="text-white font-mono">{siteConfig.credentials.gstNo}</span>
            </span>
            <span className="hidden xl:inline text-slate-400">|</span>
            <span className="hidden xl:inline text-slate-300">
              EPFO: <span className="text-white font-mono">{siteConfig.credentials.pfCode}</span>
            </span>
          </div>

          {/* Hotline, Admin Login & Language Switcher */}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="flex items-center gap-1.5 text-white hover:text-amber-400 transition-colors font-medium text-xs sm:text-xs"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-400 transition-colors font-medium text-xs"
              title="Admin Portal"
            >
              <Lock className="w-3 h-3 text-amber-400" />
              <span>Admin Login</span>
            </Link>
            <LanguageSwitcher variant="compact" />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Tagline */}
          <Link href="/" className="flex items-center gap-3 group focus:outline-none" onClick={closeMenu}>
            <div className="w-11 h-11 rounded-lg bg-industrial-900 text-amber-400 flex items-center justify-center shadow-md group-hover:bg-industrial-800 transition-colors">
              <HardHat className="w-7 h-7" />
            </div>
            <div>
              <div className="font-extrabold text-xl sm:text-2xl tracking-tight text-industrial-950 leading-none flex items-center gap-1.5">
                <span>Omkar Contractor & Suppliers</span>
              </div>
              <p className="text-[11px] font-medium text-slate-600 mt-1 flex items-center gap-1">
                <span>{siteConfig.business.city}</span>
                <span className="text-slate-300">•</span>
                <span className="text-emerald-700 font-semibold">{t.hero.badge}</span>
              </p>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                    isActive
                      ? "text-industrial-950 bg-slate-100"
                      : "text-slate-600 hover:text-industrial-950 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-industrial-950 hover:bg-slate-100 font-semibold px-3 py-2 rounded-lg border border-slate-200 hover:border-slate-300 transition-all text-xs sm:text-sm"
              title="Admin Management Console"
            >
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              <span>Admin Login</span>
            </Link>
            <Link
              href="/request-manpower"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all text-sm"
            >
              <Briefcase className="w-4 h-4" />
              <span>{t.nav.requestManpower}</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn">
          <div className="py-2 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {language === "hi" ? "मेन्यू नेविगेशन" : "Navigation"}
            </span>
            <LanguageSwitcher variant="full" />
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-md text-base font-semibold ${
                    isActive
                      ? "bg-industrial-50 text-industrial-950 border-l-4 border-industrial-900"
                      : "text-slate-700 hover:bg-slate-50 hover:text-industrial-950"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/request-manpower"
              onClick={closeMenu}
              className="w-full text-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg shadow text-base"
            >
              {t.nav.requestManpower}
            </Link>
            <Link
              href="/register-worker"
              onClick={closeMenu}
              className="w-full text-center bg-industrial-900 hover:bg-industrial-800 text-white font-medium py-2.5 rounded-lg text-sm"
            >
              {language === "hi" ? "श्रमिक पंजीकरण (Worker Signup)" : "Worker Registration Form"}
            </Link>
            <Link
              href="/admin/login"
              onClick={closeMenu}
              className="w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors border border-slate-200"
            >
              <Lock className="w-4 h-4 text-amber-600" />
              <span>Admin Management Login</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
