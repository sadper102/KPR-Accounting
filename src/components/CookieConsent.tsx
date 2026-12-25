"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import {
  CookieChoice,
  OPEN_COOKIE_SETTINGS,
  readCookieChoice,
  saveCookieChoice,
  startAnalytics,
  stopAnalytics,
  trackEvent,
} from "@/lib/analytics";

const enabled = Boolean(SITE_CONFIG.gaMeasurementId);

export default function CookieConsent() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const choice = readCookieChoice();
    if (choice === "accepted") startAnalytics();
    if (choice === null) setOpen(true);

    const reopen = () => setOpen(true);
    const countContactClicks = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      if (link.protocol === "tel:") trackEvent("click_phone");
      else if (link.hostname === "lin.ee") trackEvent("click_line");
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    document.addEventListener("click", countContactClicks, true);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
      document.removeEventListener("click", countContactClicks, true);
    };
  }, []);

  if (!open) return null;

  const choose = (choice: CookieChoice) => {
    saveCookieChoice(choice);
    if (choice === "accepted") startAnalytics();
    else stopAnalytics();
    setOpen(false);
  };

  const buttonClass =
    "flex-1 rounded-lg border border-[#0D2240] px-4 py-2.5 text-sm font-bold cursor-pointer transition-colors";

  return (
    // Sits above the quick contact button on phones and beside it on larger screens.
    <section
      aria-label={t.cookies.title}
      className="fixed bottom-24 inset-x-4 sm:bottom-6 sm:left-6 sm:right-auto sm:w-96 z-40 rounded-2xl border border-slate-300 bg-white p-5 shadow-2xl"
    >
      <h2 className="text-sm font-bold text-[#0D2240] mb-1.5">{t.cookies.title}</h2>
      <p className="text-xs text-[#475569] leading-relaxed mb-4">
        {t.cookies.text}{" "}
        <Link href="/privacy" className="font-semibold text-[#0D2240] underline underline-offset-2">
          {t.cookies.policyLink}
        </Link>
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={() => choose("rejected")} className={`${buttonClass} bg-white text-[#0D2240] hover:bg-slate-50`}>
          {t.cookies.reject}
        </button>
        <button type="button" onClick={() => choose("accepted")} className={`${buttonClass} bg-[#0D2240] text-white hover:bg-[#16325B]`}>
          {t.cookies.accept}
        </button>
      </div>
    </section>
  );
}
