"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import { Globe } from "lucide-react";

export const LanguageSwitcher: React.FC<{ variant?: "compact" | "full" }> = ({
  variant = "full",
}) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-lg bg-slate-100 p-1 border border-slate-200">
      <div className="flex items-center gap-1 px-1.5 text-xs text-slate-500 font-medium">
        <Globe className="w-3.5 h-3.5" />
        {variant === "full" && <span className="hidden sm:inline">Lang:</span>}
      </div>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="Switch to English"
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
          language === "en"
            ? "bg-industrial-900 text-white shadow-sm"
            : "text-slate-700 hover:text-slate-900"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-label="Switch to Hindi"
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
          language === "hi"
            ? "bg-industrial-900 text-white shadow-sm"
            : "text-slate-700 hover:text-slate-900"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
};
