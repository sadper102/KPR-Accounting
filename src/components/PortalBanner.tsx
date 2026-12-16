"use client";

import React from "react";
import { ArrowRight, FileText } from "lucide-react";
import ScrollReveal from "./ui/ScrollReveal";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export default function PortalBanner() {
  const { t } = useLanguage();

  return (
    <ScrollReveal direction="up">
      <div className="mt-12 rounded-3xl p-6 sm:p-8 bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-[#0D2240] text-[#C5A059] flex items-center justify-center shrink-0">
          <FileText className="w-7 h-7" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0D2240] mb-2">{t.portal.title}</h3>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed">{t.portal.desc}</p>
        </div>
        <div className="shrink-0 lg:text-center">
          <a
            href={SITE_CONFIG.portalUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0D2240] hover:bg-[#16325B] text-white text-sm font-bold px-5 py-3 transition-colors"
          >
            {t.portal.openBtn} <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-xs text-[#475569] mt-2">{t.portal.note}</p>
        </div>
      </div>
    </ScrollReveal>
  );
}
