"use client";

// components/sections/Testimonials.tsx
import { RiStarFill, RiShieldCheckFill } from "react-icons/ri";
import SectionTag from "@/components/ui/SectionTag";
import Card from "@/components/ui/Card";
import { useLanguage } from "@/lib/LanguageContext";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16 flex flex-col items-center gap-4">
          <SectionTag>{t.testimonials.tag}</SectionTag>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ink-900"
          >
            {t.testimonials.headline}
          </h2>
          <p className="text-ink-600 text-base leading-relaxed">
            {t.testimonials.sub}
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          role="list"
          aria-label="Shareholder reviews"
        >
          {TESTIMONIALS.map((review) => {
            const isBn = lang === "bn";
            const text = isBn ? review.textBn : review.text;
            const name = isBn ? review.nameBn : review.name;
            const role = isBn ? review.roleBn : review.role;
            const location = isBn ? review.locationBn : review.location;

            return (
              <Card key={review.id} hover className="p-6 sm:p-7 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1 text-amber-400" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <RiStarFill key={i} size={16} aria-hidden="true" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand-green-50 text-brand-green-800 ring-1 ring-brand-green-100">
                    <RiShieldCheckFill className="text-brand-green-600" size={13} />
                    {review.package} {isBn ? "মেম্বার" : "Member"}
                  </span>
                </div>

                <blockquote className="text-ink-800 text-sm leading-relaxed">
                  &ldquo;{text}&rdquo;
                </blockquote>

                <div className="mt-auto pt-4 border-t border-surface-200">
                  <div className="font-bold text-ink-900 text-sm">{name}</div>
                  <div className="text-xs text-brand-green-700 font-medium mt-0.5">{role}</div>
                  <div className="text-xs text-ink-500 mt-0.5">{location}</div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
