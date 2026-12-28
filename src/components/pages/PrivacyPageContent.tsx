"use client";

import React from "react";
import PageHeader from "@/components/PageHeader";
import { useLanguage } from "@/context/LanguageContext";
import { PRIVACY_NOTICE } from "@/lib/privacy";

export default function PrivacyPageContent() {
  const { lang } = useLanguage();
  const notice = PRIVACY_NOTICE[lang];

  return (
    <div className="bg-white">
      <PageHeader
        badge={notice.badge}
        title={notice.title}
        description={notice.description}
        breadcrumbs={[{ label: notice.title }]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-[#334155] text-base leading-relaxed">
        <p className="text-sm text-[#64748B] mb-10">{notice.updated}</p>
        <div className="space-y-10">
          {notice.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-[#0D2240] mb-3">{section.heading}</h2>
              {section.items && (
                <ul className="list-disc pl-5 space-y-2 mb-3 marker:text-[#C5A059]">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mb-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
