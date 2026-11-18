"use client";
// components/sections/WhyChooseUs.tsx
import {
  RiTimeFill,
  RiUserFollowFill,
  RiMicroscopeFill,
  RiHeartPulseFill,
  RiMapPin2Fill,
  RiShieldCheckFill,
} from "react-icons/ri";
import SectionTag from "@/components/ui/SectionTag";
import { useLanguage } from "@/lib/LanguageContext";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Clock: RiTimeFill,
  Sparkles: RiMicroscopeFill,
  Award: RiUserFollowFill,
  ShieldCheck: RiShieldCheckFill,
  HeartHandshake: RiHeartPulseFill,
  MapPin: RiMapPin2Fill,
};

export default function WhyChooseUs() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="why-us"
      className="relative py-16 md:py-28 bg-[#0B2518] text-white overflow-hidden"
      aria-labelledby="why-us-heading"
    >
      {/* Decorative dark emerald SVG ambient shapes */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden -z-0">
        {/* Glowing emerald radial gradients */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-brand-green-500/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[100px]" />

        {/* Decorative Wave Flow Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-100 200 C300 450 700 -50 1100 250 C1300 400 1500 200 1600 150"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            d="M-50 350 C350 150 750 500 1150 200 C1350 50 1550 300 1650 250"
            stroke="rgba(52, 211, 153, 0.35)"
            strokeWidth="2"
          />
        </svg>

        {/* Subtle geometric dot matrix accent in top-right */}
        <svg
          className="absolute top-8 right-8 w-60 h-60 text-white/5"
          viewBox="0 0 200 200"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="whyus-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#whyus-dots)" />
        </svg>

        {/* Abstract Healthcare Cross Watermark */}
        <svg
          className="absolute -bottom-16 -left-16 w-64 h-64 text-emerald-400/[0.03]"
          viewBox="0 0 100 100"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M38 10 H62 V38 H90 V62 H62 V90 H38 V62 H10 V38 H38 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10 md:mb-20 flex flex-col items-center gap-3">
          <SectionTag light>{t.whyUs.tag}</SectionTag>
          <h2
            id="why-us-heading"
            className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white max-w-2xl tracking-tight"
          >
            {t.whyUs.headline}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            {t.whyUs.sub}
          </p>
        </div>

        {/* Benefits Grid - 2 columns on mobile, 3 columns on desktop */}
        <div
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5"
          role="list"
          aria-label="Why choose Sun Care Hospital"
        >
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.icon] ?? RiShieldCheckFill;
            const title = lang === "bn" && "titleBn" in item ? item.titleBn : item.title;
            const desc = lang === "bn" && "descriptionBn" in item ? item.descriptionBn : item.description;

            return (
              <div
                key={item.title}
                role="listitem"
                className="p-3.5 sm:p-6 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2.5 sm:gap-4 hover:bg-white/8 transition-colors duration-150"
              >
                <div
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="text-lg sm:text-[22px]" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-lg mb-1 sm:mb-2 leading-snug">
                    {title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
