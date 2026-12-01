"use client";

// components/sections/Doctors.tsx
import {
  RiStethoscopeFill,
  RiHeartPulseFill,
  RiParentFill,
  RiUserHeartFill,
  RiCalendarLine,
} from "react-icons/ri";
import SectionTag from "@/components/ui/SectionTag";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/LanguageContext";
import { DOCTORS } from "@/lib/constants";

const panelIconMap: Record<string, React.ElementType> = {
  Medicine: RiStethoscopeFill,
  Cardiology: RiHeartPulseFill,
  Gynecology: RiUserHeartFill,
  Pediatrics: RiParentFill,
};

export default function Doctors() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="doctors"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="doctors-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16 flex flex-col items-center gap-4">
          <SectionTag>{t.doctors.tag}</SectionTag>
          <h2
            id="doctors-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ink-900"
          >
            {t.doctors.headline}
          </h2>
          <p className="text-ink-600 text-base leading-relaxed">{t.doctors.sub}</p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          role="list"
          aria-label="Medical specialist consultant panels"
        >
          {DOCTORS.map((doc) => {
            const Icon = panelIconMap[doc.department] ?? RiStethoscopeFill;
            const title = lang === "bn" ? doc.titleBn : doc.title;
            const specialty = lang === "bn" ? doc.specialtyBn : doc.specialty;
            const qualification =
              lang === "bn" ? doc.qualificationBn : doc.qualification;

            return (
              <Card key={doc.id} hover className="p-5 sm:p-6 flex flex-col text-center">
                <span
                  className="w-12 h-12 rounded-xl bg-brand-green-50 text-brand-green-700 ring-1 ring-brand-green-100 flex items-center justify-center mb-4 flex-shrink-0 mx-auto"
                  aria-hidden="true"
                >
                  <Icon className="text-2xl" />
                </span>

                <span className="inline-block text-[10px] font-bold text-brand-green-700 bg-brand-green-50 px-2.5 py-1 rounded-full uppercase tracking-wider mb-3">
                  {lang === "bn" ? "বিশেষজ্ঞ প্যানেল" : "Specialist Faculty"}
                </span>

                <h3 className="font-bold text-ink-900 text-base leading-snug mb-1.5">
                  {specialty}
                </h3>
                <p className="text-sm font-semibold text-ink-800 mb-2">{title}</p>
                <p className="text-sm text-ink-600 leading-relaxed flex-1 mb-5">
                  {qualification}
                </p>

                <div className="w-full pt-4 border-t border-surface-200 mt-auto">
                  <Button
                    href="#appointment"
                    size="sm"
                    variant="outline"
                    className="w-full"
                  >
                    <RiCalendarLine size={15} aria-hidden="true" />
                    <span>
                      {lang === "bn" ? "পরামর্শ বুকিং" : "Book Visit"}
                    </span>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
