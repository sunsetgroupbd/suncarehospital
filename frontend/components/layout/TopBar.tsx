"use client";

// components/layout/TopBar.tsx
import { RiPhoneFill, RiMapPin2Fill, RiFacebookCircleFill } from "react-icons/ri";
import { CONTACT } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";

export default function TopBar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className="bg-brand-green-950 text-white/90 text-xs border-b border-white/10"
      role="banner"
      aria-label="Contact information bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2">
        {/* Left — hotline and phones */}
        <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
          <span className="hidden sm:inline font-semibold uppercase tracking-[0.12em] text-brand-green-300 text-[10px]">
            {t.topBar.hotline}
          </span>
          <a
            href={`tel:${CONTACT.phone1Raw}`}
            className="flex items-center gap-1.5 text-white font-medium transition-colors hover:text-brand-green-300"
            aria-label={`Call ${CONTACT.phone1}`}
          >
            <RiPhoneFill size={12} className="text-brand-green-400" aria-hidden="true" />
            <span>{CONTACT.phone1}</span>
          </a>
          <span className="hidden lg:inline-block text-white/20" aria-hidden="true">
            |
          </span>
          <a
            href={`tel:${CONTACT.phone2Raw}`}
            className="hidden lg:flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            aria-label={`Call ${CONTACT.phone2}`}
          >
            <RiPhoneFill size={12} className="text-brand-green-400" aria-hidden="true" />
            <span>{CONTACT.phone2}</span>
          </a>
        </div>

        {/* Center — address */}
        <div className="hidden xl:flex items-center gap-1.5 text-white/75 min-w-0">
          <RiMapPin2Fill size={12} className="text-brand-green-400 flex-shrink-0" aria-hidden="true" />
          <span className="truncate">{t.topBar.address}</span>
        </div>

        {/* Right — language and Facebook */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center rounded-full bg-white/10 p-0.5 ring-1 ring-white/10">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-white text-brand-green-900"
                  : "text-white/80 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
                lang === "bn"
                  ? "bg-white text-brand-green-900"
                  : "text-white/80 hover:text-white"
              }`}
            >
              বাংলা
            </button>
          </div>

          <span className="hidden sm:inline-block text-white/20" aria-hidden="true">
            |
          </span>

          <a
            href={CONTACT.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
            aria-label="Follow us on Facebook (opens in new tab)"
          >
            <RiFacebookCircleFill size={14} className="text-brand-green-400" aria-hidden="true" />
            <span className="font-medium">{t.topBar.followUs}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
