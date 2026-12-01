"use client";

// components/sections/Hero.tsx
import { useState, useEffect } from "react";
import Image from "next/image";
import {
  RiCalendarFill,
  RiPhoneFill,
  RiCheckboxCircleFill,
  RiFilePdfFill,
} from "react-icons/ri";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/LanguageContext";
import { CONTACT, SITE } from "@/lib/constants";

export default function Hero() {
  const { t, lang } = useLanguage();
  const trustChips = t.hero.trustChips;
  const headlineLines = t.hero.headline.split("\n");

  const slides = [
    {
      src: "/images/Sun Care Hospital.webp",
      alt: `${SITE.name} 10+ Story Hospital Architectural Vision`,
      badge: lang === "bn" ? "১০+ তলা আধুনিক ভবন" : "10+ Story Modern Tower",
    },
    {
      src: "/images/Suncare hospital close view.webp",
      alt: `${SITE.name} Ground Entrance & Reception View`,
      badge: lang === "bn" ? "রিসেপশন ও ড্রাইভওয়ে" : "Reception & Driveway",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-surface-50 via-white to-white overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 flex flex-col gap-6 lg:gap-7">
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-brand-green-700">
              <span className="w-7 h-px bg-brand-green-600" aria-hidden="true" />
              <span>Sun Care Hospital &amp; Diagnostic Center</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-ink-900 leading-[1.1] tracking-[-0.03em] max-w-3xl"
            >
              {headlineLines.map((line, i) => (
                <span
                  key={i}
                  className={i === 1 ? "text-brand-green-700 block mt-1" : "block"}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="text-ink-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
              <Button href="#appointment" size="lg" variant="primary">
                <RiCalendarFill size={18} aria-hidden="true" />
                <span>{t.hero.ctaPrimary}</span>
              </Button>
              <Button href={`tel:${CONTACT.phone1Raw}`} size="lg" variant="outline">
                <RiPhoneFill size={18} aria-hidden="true" />
                <span>{t.hero.ctaSecondary}</span>
              </Button>
              <a
                href="/sun-care-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg text-sm font-semibold text-ink-700 hover:text-brand-green-800 hover:bg-surface-100 transition-colors"
                title={
                  lang === "bn"
                    ? "অফিসিয়াল ব্রোশিওর দেখুন (PDF)"
                    : "View Official Hospital Brochure (PDF)"
                }
              >
                <RiFilePdfFill size={18} className="text-brand-red-600 flex-shrink-0" />
                <span>
                  {lang === "bn" ? "ব্রোশিওর দেখুন (PDF)" : "View Brochure (PDF)"}
                </span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-3 max-w-xl">
              {trustChips.map((chip) => (
                <div
                  key={chip}
                  className="flex items-center gap-2 px-3 py-2.5 bg-white rounded-lg ring-1 ring-surface-200 text-xs sm:text-sm font-semibold text-ink-800 shadow-subtle min-h-[44px]"
                >
                  <RiCheckboxCircleFill
                    size={16}
                    className="text-brand-green-600 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{chip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5">
            <div
              className="relative w-full aspect-[5/4] rounded-3xl overflow-hidden ring-1 ring-surface-200 shadow-elevated bg-brand-green-950 group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {slides.map((slide, index) => (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    index === currentSlide
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}

              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 text-brand-green-900 text-[11px] font-bold shadow-subtle backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green-600" aria-hidden="true" />
                  {slides[currentSlide].badge}
                </span>
              </div>

              <div className="absolute bottom-4 inset-x-0 z-20 flex justify-center">
                <div className="flex items-center gap-1.5 rounded-full bg-brand-green-950/50 backdrop-blur-sm px-2.5 py-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentSlide(i)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        i === currentSlide
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
