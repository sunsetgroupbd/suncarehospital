"use client";

// components/sections/Departments.tsx
import {
  RiStethoscopeFill,
  RiHeartPulseFill,
  RiParentFill,
  RiGroupFill,
  RiMentalHealthFill,
  RiAlertFill,
  RiMedicineBottleFill,
  RiHeartFill,
} from "react-icons/ri";
import SectionTag from "@/components/ui/SectionTag";
import Card from "@/components/ui/Card";
import { useLanguage } from "@/lib/LanguageContext";
import { DEPARTMENTS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Stethoscope: RiStethoscopeFill,
  Heart: RiHeartFill,
  Baby: RiParentFill,
  Users: RiGroupFill,
  Bone: RiHeartPulseFill,
  Brain: RiMentalHealthFill,
  Ear: RiMedicineBottleFill,
  AlertCircle: RiAlertFill,
};

export default function Departments() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="departments"
      className="py-20 md:py-28 bg-surface-50"
      aria-labelledby="departments-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16 flex flex-col items-center gap-4">
          <SectionTag>{t.departments.tag}</SectionTag>
          <h2
            id="departments-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ink-900"
          >
            {t.departments.headline}
          </h2>
          <p className="text-ink-600 text-base leading-relaxed">
            {t.departments.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {DEPARTMENTS.map((dept) => {
            const Icon = iconMap[dept.icon] || RiStethoscopeFill;
            const name =
              lang === "bn" && "nameBn" in dept ? dept.nameBn : dept.name;
            const desc =
              lang === "bn" && "descriptionBn" in dept
                ? dept.descriptionBn
                : dept.description;

            return (
              <Card key={dept.id} hover className="p-5 sm:p-6 flex flex-col gap-4">
                <span
                  className="w-11 h-11 rounded-xl bg-brand-green-50 text-brand-green-700 ring-1 ring-brand-green-100 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <Icon className="text-xl" />
                </span>
                <div>
                  <h3 className="font-bold text-ink-900 text-base sm:text-lg leading-snug mb-2">
                    {name}
                  </h3>
                  <p className="text-ink-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
