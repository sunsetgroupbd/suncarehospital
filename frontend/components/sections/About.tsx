"use client";

// components/sections/About.tsx
import Image from "next/image";
import { RiHeartPulseFill, RiHospitalFill } from "react-icons/ri";
import SectionTag from "@/components/ui/SectionTag";
import StatCounter from "@/components/ui/StatCounter";
import { useLanguage } from "@/lib/LanguageContext";
import { SITE } from "@/lib/constants";

export default function About() {
  const { t, lang } = useLanguage();

  const stats = [
    { value: "100+", label: lang === "bn" ? "আধুনিক হাসপাতাল শয্যা" : "Modern Hospital Beds" },
    { value: "12+", label: lang === "bn" ? "বিশেষায়িত চিকিৎসা বিভাগ" : "Specialized Departments" },
    { value: "35+", label: lang === "bn" ? "অভিজ্ঞ বিশেষজ্ঞ ডাক্তার" : "Consultant Specialists" },
    { value: "24/7", label: lang === "bn" ? "জরুরি ও আইসিইউ সেবা" : "Emergency & Critical Care" },
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-surface-200 shadow-elevated bg-brand-green-950">
              <Image
                src="/images/Sun Care Hospital.webp"
                alt={`${SITE.name} 10+ Story Hospital Complex`}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
                priority
              />

              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/95 backdrop-blur-sm ring-1 ring-white/40 shadow-subtle">
                <span className="relative w-5 h-5 flex-shrink-0">
                  <Image
                    src="/onlylogo.png"
                    alt={SITE.shortName}
                    fill
                    sizes="20px"
                    className="object-contain"
                  />
                </span>
                <span className="text-xs font-bold text-ink-900">Sun Care Hospital</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-green-950/90 via-brand-green-950/40 to-transparent px-5 pt-12 pb-4 text-white">
                <p className="text-xs font-medium leading-snug">
                  {lang === "bn"
                    ? "বসিলা গার্ডেন সিটিতে ১০+ তলা আধুনিক মাল্টি-স্পেশালিটি হাসপাতাল কমপ্লেক্স"
                    : "10+ Story Modern Multi-Specialty Hospital Complex at Bosila Garden City"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 px-4 py-3 bg-surface-50 rounded-xl ring-1 ring-surface-200">
              <div className="flex items-center gap-2">
                <RiHeartPulseFill size={18} className="text-brand-green-600 flex-shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-bold text-ink-800 tracking-wide uppercase">
                  {lang === "bn" ? "রোগী-বান্ধব আধুনিক স্বাস্থ্যসেবা" : "Patient-First Modern Healthcare"}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-brand-green-800 bg-brand-green-100 px-2 py-0.5 rounded-md whitespace-nowrap">
                {lang === "bn" ? "২৪/৭ সার্বক্ষণিক" : "24/7 Active"}
              </span>
            </div>

            <div className="mt-3 text-center">
              <a
                href={SITE.parentCompanyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand-green-800 hover:text-brand-green-600 font-semibold transition-colors"
              >
                {SITE.parentCompany}
              </a>
            </div>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6">
            <SectionTag>{t.about.tag}</SectionTag>

            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ink-900 leading-tight max-w-3xl"
            >
              {t.about.headline}
            </h2>

            <p className="text-ink-600 text-base sm:text-lg leading-relaxed">
              {t.about.body1}
            </p>
            <p className="text-ink-600 text-base leading-relaxed">
              {t.about.body2}
            </p>

            <a
              href={SITE.parentCompanyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-3 bg-brand-green-50 hover:bg-brand-green-100 rounded-lg ring-1 ring-brand-green-200/70 w-fit transition-colors group mt-1"
            >
              <RiHospitalFill
                size={18}
                className="text-brand-green-700 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-brand-green-800 group-hover:text-brand-green-900 text-sm font-semibold">
                {t.about.parentNote}
              </span>
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 md:mt-24 border-t border-surface-200 pt-12">
          <div className="mb-8 text-center">
            <h3 className="text-[11px] font-bold text-ink-600 uppercase tracking-[0.16em]">
              {t.about.statsHeadline}
            </h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-50 rounded-2xl py-7 ring-1 ring-surface-200 text-center hover:ring-brand-green-200 transition-colors"
              >
                <StatCounter value={stat.value} label={stat.label} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
