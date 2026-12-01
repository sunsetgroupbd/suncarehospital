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
      className="relative py-20 md:py-28 bg-brand-green-950 text-white overflow-hidden"
      aria-labelledby="why-us-heading"
    >
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none">
          <path
            d="M-100 200 C300 450 700 -50 1100 250 C1300 400 1500 200 1600 150"
            stroke="white"
            strokeWidth="1.5"
          />
          <path
            d="M-50 400 C350 150 750 520 1150 220 C1350 70 1550 320 1650 270"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16 flex flex-col items-center gap-4">
          <SectionTag light>{t.whyUs.tag}</SectionTag>
          <h2
            id="why-us-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white"
          >
            {t.whyUs.headline}
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            {t.whyUs.sub}
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          role="list"
          aria-label="Why choose Sun Care Hospital"
        >
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.icon] ?? RiShieldCheckFill;
            const title =
              lang === "bn" && "titleBn" in item ? item.titleBn : item.title;
            const desc =
              lang === "bn" && "descriptionBn" in item
                ? item.descriptionBn
                : item.description;

            return (
              <div
                key={item.title}
                role="listitem"
                className="p-5 sm:p-6 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 hover:bg-white/[0.1] transition-colors duration-200"
              >
                <span
                  className="w-11 h-11 rounded-xl bg-brand-green-500/20 text-brand-green-300 flex items-center justify-center mb-5"
                  aria-hidden="true"
                >
                  <Icon className="text-[22px]" />
                </span>
                <h3 className="font-bold text-white text-base sm:text-lg leading-snug mb-2">
                  {title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
