"use client";

// components/sections/QuickAccess.tsx
import { RiArrowRightLine } from "react-icons/ri";
import {
  RiCalendarLine,
  RiUserHeartLine,
  RiHeartPulseLine,
} from "react-icons/ri";
import { FaAmbulance } from "react-icons/fa";
import { CONTACT } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";

export default function QuickAccess() {
  const { t } = useLanguage();

  const cards = [
    {
      icon: FaAmbulance,
      title: t.quickAccess.emergency.title,
      sub: t.quickAccess.emergency.sub,
      href: `tel:${CONTACT.phone1Raw}`,
      tone: "bg-brand-red-50 text-brand-red-600 ring-brand-red-100",
    },
    {
      icon: RiCalendarLine,
      title: t.quickAccess.appointment.title,
      sub: t.quickAccess.appointment.sub,
      href: "#appointment",
      tone: "bg-brand-green-50 text-brand-green-700 ring-brand-green-100",
    },
    {
      icon: RiUserHeartLine,
      title: t.quickAccess.findDoctor.title,
      sub: t.quickAccess.findDoctor.sub,
      href: "#doctors",
      tone: "bg-brand-green-50 text-brand-green-700 ring-brand-green-100",
    },
    {
      icon: RiHeartPulseLine,
      title: t.quickAccess.reports.title,
      sub: t.quickAccess.reports.sub,
      href: "#facilities",
      tone: "bg-surface-100 text-ink-700 ring-surface-200",
    },
  ];

  return (
    <section className="relative z-20 -mt-8" aria-label="Quick access medical services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.title}
                href={card.href}
                className="group flex items-start gap-3 p-3.5 sm:p-5 bg-white rounded-xl ring-1 ring-surface-200 shadow-subtle hover:-translate-y-0.5 hover:ring-brand-green-200 hover:shadow-elevated transition-all duration-200"
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center flex-shrink-0 ring-1 ${card.tone}`}
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm font-bold text-ink-900 leading-tight">
                    {card.title}
                  </div>
                  <div className="text-[11px] sm:text-xs text-ink-600 leading-tight mt-1">
                    {card.sub}
                  </div>
                </div>
                <RiArrowRightLine
                  className="w-4 h-4 text-ink-400 group-hover:text-brand-green-600 group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
