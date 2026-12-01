"use client";

// components/layout/FloatingButtons.tsx
// Mobile quick actions: investment, emergency call, and back-to-top.

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { RiPhoneFill, RiArrowUpLine, RiShieldCheckFill } from "react-icons/ri";
import { CONTACT } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";

export default function FloatingButtons() {
  const { lang } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  const handleScroll = useCallback(() => {
    setShowTop(window.scrollY > 400);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="fixed bottom-5 right-4 z-50 flex flex-col gap-2.5 items-end"
      role="complementary"
      aria-label="Floating action buttons"
    >
      <button
        type="button"
        onClick={scrollToTop}
        className={[
          "w-10 h-10 rounded-full bg-white ring-1 ring-surface-200 shadow-elevated",
          "flex items-center justify-center text-ink-700 hover:bg-brand-green-700 hover:text-white hover:ring-brand-green-700",
          "transition-all duration-150 cursor-pointer",
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3 pointer-events-none",
        ].join(" ")}
        aria-label="Back to top"
      >
        <RiArrowUpLine size={18} aria-hidden="true" />
      </button>

      <Link
        href="/invest"
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-green-900 text-brand-green-200 ring-1 ring-brand-green-700 font-bold text-xs shadow-elevated hover:bg-brand-green-800 active:scale-95 transition-all md:hidden"
        aria-label={lang === "bn" ? "শেয়ার ও বিনিয়োগ" : "Share & Invest"}
      >
        <RiShieldCheckFill className="w-4 h-4 text-brand-green-300 flex-shrink-0" aria-hidden="true" />
        <span>{lang === "bn" ? "শেয়ার ও বিনিয়োগ" : "Share & Invest"}</span>
      </Link>

      <a
        href={`tel:${CONTACT.phone1Raw}`}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-red-600 text-white font-bold text-xs shadow-elevated hover:bg-brand-red-700 active:scale-95 transition-all md:hidden"
        aria-label={`Emergency Call: ${CONTACT.phone1}`}
      >
        <RiPhoneFill size={15} aria-hidden="true" />
        <span>{lang === "bn" ? "জরুরি কল" : "Emergency Call"}</span>
      </a>
    </div>
  );
}
