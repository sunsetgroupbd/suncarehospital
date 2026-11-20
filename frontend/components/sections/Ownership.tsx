"use client";
// components/sections/Ownership.tsx
// Hospital Share & Ownership Investment Section
// Features Platinum, Gold, Silver, Bronze Packages, At-Cost benefits for 20 nominees, Saf-Kabala deed ownership, and profit sharing.

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  RiShieldCheckFill,
  RiBuilding4Fill,
  RiUserSharedFill,
  RiPhoneFill,
  RiCheckboxCircleFill,
  RiEyeLine,
  RiCloseLine,
  RiMapPin2Fill,
  RiWhatsappFill,
  RiDownload2Fill,
  RiFilePdfFill,
  RiArrowLeftSLine,
  RiArrowRightSLine,
} from "react-icons/ri";
import { TbCurrencyTaka } from "react-icons/tb";
import SectionTag from "@/components/ui/SectionTag";
import Card from "@/components/ui/Card";
import { useLanguage } from "@/lib/LanguageContext";
import { CONTACT, SITE, ADDRESS } from "@/lib/constants";

export default function Ownership() {
  const { t, lang } = useLanguage();
  const ownership = t.ownership;
  const [leafletOpen, setLeafletOpen] = useState(false);

  // Construction progress carousel state for mobile mode (sliding one by one)
  const [activeProgressSlide, setActiveProgressSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isProgressPaused, setIsProgressPaused] = useState(false);

  useEffect(() => {
    if (isProgressPaused) return;
    const interval = setInterval(() => {
      setActiveProgressSlide((prev) => (prev + 1) % 3);
    }, 3800);
    return () => clearInterval(interval);
  }, [isProgressPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsProgressPaused(true);
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 35) {
      // Swiped left -> advance to next slide
      setActiveProgressSlide((prev) => (prev + 1) % 3);
    } else if (diff < -35) {
      // Swiped right -> go to previous slide
      setActiveProgressSlide((prev) => (prev - 1 + 3) % 3);
    }
    setTouchStartX(null);
    setIsProgressPaused(false);
  };

  const hospitalShowcaseCards = [
    {
      id: "vision",
      image: "/images/Sun Care Hospital.webp",
      alt: "Sun Care Hospital 10-Story Architectural Building Vision",
      title: lang === "bn" ? "১০+ তলা আধুনিক টাওয়ার" : "10+ Story Modern Tower",
      desc:
        lang === "bn"
          ? "আধুনিক কাঁচের ফেসাড, রুফটপ গার্ডেন এবং ১০০+ শয্যা বিশিষ্ট আন্তর্জাতিক মানের হাসপাতাল।"
          : "Modern glass curtain facade, rooftop canopy, and 100+ hospital beds.",
      borderClass: "border-gray-200 bg-surface-50",
    },
    {
      id: "entrance",
      image: "/images/Suncare hospital close view.webp",
      alt: "Sun Care Hospital Main Entrance and Reception Facade",
      title: lang === "bn" ? "রিসেপশন ও জরুরি ড্রাইভওয়ে" : "Reception & Driveway",
      desc:
        lang === "bn"
          ? "৪০ ফুট এভিনিউ রোডে সরাসরি অ্যাম্বুলেন্স র‌্যাম্প ও নান্দনিক ড্রাইভওয়ে প্রবেশমুখ।"
          : "40-ft avenue road access with direct emergency ambulance ramp and grand reception.",
      borderClass: "border-gray-200 bg-surface-50",
    },
    {
      id: "live",
      image: "/images/Hospital view.webp",
      alt: "Sun Care Hospital Building at Mohammadpur Dhaka",
      title: lang === "bn" ? "নিজস্ব জমিতে বহুতল হাসপাতাল ভবন" : "Multi-Story Hospital on Verified Land",
      desc:
        lang === "bn"
          ? "বসিলা গার্ডেন সিটির নিজস্ব জমিতে প্রতিষ্ঠিত ১০+ তলা আধুনিক হাসপাতাল কমপ্লেক্স।"
          : "10+ story reinforced multi-specialty hospital complex established on verified hospital land.",
      borderClass: "border-gray-200 bg-surface-50",
    },
  ];

  return (
    <section
      id="ownership"
      className="py-16 sm:py-20 lg:py-24 bg-surface-50 relative overflow-hidden"
      aria-labelledby="ownership-heading"
    >
      {/* Decorative SVG background shapes */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden -z-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-200/25 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-green-200/20 rounded-full blur-3xl" />

        {/* Modern geometric isometric hexagons */}
        <svg
          className="absolute -top-10 -right-10 w-80 h-80 text-brand-green-700/[0.035]"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          aria-hidden="true"
        >
          <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" />
          <polygon points="50,15 80,30 80,70 50,85 20,70 20,30" />
          <polygon points="50,25 70,35 70,65 50,75 30,65 30,35" />
        </svg>

        {/* Subtle investment ledger grid accent */}
        <svg
          className="absolute bottom-20 left-6 w-64 h-64 text-brand-green-600/[0.04]"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="ownership-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#ownership-grid)" />
        </svg>

        {/* Soft wavy line divider */}
        <svg
          className="absolute top-1/2 left-0 w-full h-40 text-brand-green-600/[0.025] -translate-y-1/2"
          viewBox="0 0 1200 120"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <SectionTag className="mx-auto mb-3">
            <RiShieldCheckFill className="w-3.5 h-3.5 text-brand-green-600" />
            <span>{ownership.tag}</span>
          </SectionTag>

          <h2
            id="ownership-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-900 tracking-tight leading-snug mb-4"
          >
            {ownership.headline}
          </h2>

          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            {ownership.subheadline}
          </p>
        </div>

        {/* 4 Share Ownership Packages Grid */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-ink-900 mb-2">
              {ownership.packagesTitle}
            </h3>
            <p className="text-xs sm:text-sm text-ink-600">
              {ownership.packagesSub}
            </p>
          </div>

          {/* Always-Visible Official Membership Packages Flyer Graphic */}
          <div className="mb-10 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-elevated p-3 sm:p-5 max-w-5xl mx-auto">
            <div className="relative w-full aspect-[1909/824] rounded-xl overflow-hidden bg-gray-50">
              <Image
                src="/images/Sun Care Hospital Membership Packages.webp"
                alt="Sun Care Hospital Official Membership Packages - Platinum, Gold, Silver, Bronze"
                fill
                sizes="(max-width: 1280px) 100vw, 1100px"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-3 text-center sm:text-left text-xs text-ink-600 px-1 pt-1 border-t border-gray-100">
              <span className="font-medium">
                {lang === "bn"
                  ? "সান কেয়ার হাসপাতাল অনুমোদিত মেম্বারশিপ কার্ড ও শেয়ার প্যাকেজসমূহ"
                  : "Official Sun Care Hospital Membership Smart Cards & Share Structure"}
              </span>
            </div>
          </div>

          {/* Package Details Cards - 2 in a row on mobile, 4 in a row on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
            {ownership.packages.map((pkg) => {
              const isPlatinum = pkg.id === "platinum";
              const isGold = pkg.id === "gold";
              const isSilver = pkg.id === "silver";

              const tierBadgeClass = isPlatinum
                ? "bg-slate-900 text-amber-300 border-slate-700"
                : isGold
                ? "bg-amber-500 text-white border-amber-600"
                : isSilver
                ? "bg-slate-600 text-white border-slate-700"
                : "bg-[#8C532B] text-white border-[#734321]";

              const cardBorderClass = isPlatinum
                ? "border-slate-800 shadow-elevated ring-1 ring-slate-900/10"
                : isGold
                ? "border-amber-300 shadow-subtle hover:border-amber-400"
                : isSilver
                ? "border-slate-200 shadow-subtle hover:border-slate-400"
                : "border-amber-900/20 shadow-subtle hover:border-amber-900/40";

              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-xl bg-white border transition-all duration-200 flex flex-col justify-between overflow-hidden ${cardBorderClass}`}
                >
                  {/* Top Popular Badge for Platinum */}
                  {isPlatinum && (
                    <div className="bg-slate-900 text-amber-300 text-[10px] sm:text-[11px] font-bold text-center py-1 sm:py-1.5 tracking-wider uppercase border-b border-slate-800">
                      ★ {lang === "bn" ? "সর্বোচ্চ সুবিধা" : "Most Popular"}
                    </div>
                  )}

                  <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Tier Badge & Units Tag */}
                      <div className="flex items-center justify-between gap-1 sm:gap-2 mb-2 sm:mb-2.5">
                        <span
                          className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${tierBadgeClass}`}
                        >
                          {pkg.id}
                        </span>
                        <span className="text-[10px] sm:text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded">
                          {pkg.units}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-sm sm:text-lg lg:text-xl font-bold text-ink-900 mb-1.5 sm:mb-2 leading-snug">
                        {lang === "bn" ? pkg.nameBn : pkg.name}
                      </h4>

                      {/* Deeded Space with Land + Build breakdown */}
                      <div className="mb-3 px-2 py-1.5 rounded bg-brand-green-50/70 border border-brand-green-100/80 text-[10px] sm:text-[11px] text-brand-green-900 leading-tight">
                        <div className="font-bold flex items-center justify-between">
                          <span>{lang === "bn" ? "রেজিস্ট্রি স্পেস:" : "Deeded Area:"}</span>
                          <span className="text-brand-green-700">{pkg.space}</span>
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-ink-500 mt-0.5 truncate">
                          ({pkg.deededArea})
                        </div>
                      </div>

                      {/* Price, Booking and Remaining Breakdown */}
                      <div className="space-y-1 sm:space-y-1.5 py-2 sm:py-2.5 px-2 sm:px-3 bg-surface-50 rounded-lg border border-gray-100 text-[11px] sm:text-xs mb-3 sm:mb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                          <span className="text-ink-600 text-[10px] sm:text-xs font-medium">
                            {lang === "bn" ? "প্যাকেজ মূল্য:" : "Package Price:"}
                          </span>
                          <span className="text-xs sm:text-base font-bold text-ink-900">
                            {pkg.price}
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 pt-1 border-t border-gray-200/60">
                          <span className="text-ink-600 text-[10px] sm:text-xs font-medium">
                            {lang === "bn" ? "বুকিং মানি:" : "Booking Money:"}
                          </span>
                          <span className="text-[11px] sm:text-xs font-semibold text-brand-green-700">
                            {pkg.booking}
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 pt-1 border-t border-gray-200/60">
                          <span className="text-ink-500 text-[9px] sm:text-[11px]">
                            {lang === "bn" ? "অবশিষ্ট ব্যালেন্স:" : "Remaining Balance:"}
                          </span>
                          <span className="text-[10px] sm:text-xs font-medium text-ink-700">
                            {pkg.remaining}
                          </span>
                        </div>
                      </div>

                      {/* Quick Features per Tier */}
                      <ul className="text-[11px] sm:text-xs text-ink-700 space-y-1.5 sm:space-y-2 mb-3.5 sm:mb-5">
                        <li className="flex items-start gap-1.5 sm:gap-2">
                          <RiCheckboxCircleFill className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-green-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-tight sm:leading-normal font-semibold text-ink-900">
                            {lang === "bn"
                              ? `${pkg.nominees} খরচ মূল্যে সেবা`
                              : `${pkg.nominees} at institutional cost`}
                          </span>
                        </li>
                        <li className="flex items-start gap-1.5 sm:gap-2">
                          <RiCheckboxCircleFill className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-green-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-tight sm:leading-normal">
                            {lang === "bn" ? "বাৎসরিক লভ্যাংশ অংশীদারিত্ব" : "Annual operating profit share"}
                          </span>
                        </li>
                        <li className="flex items-start gap-1.5 sm:gap-2">
                          <RiCheckboxCircleFill className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-green-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-tight sm:leading-normal">
                            {lang === "bn" ? "সাফ-কবলা আজীবন দলিল" : "Permanent Saf-Kabala deed"}
                          </span>
                        </li>
                        <li className="flex items-start gap-1.5 sm:gap-2">
                          <RiCheckboxCircleFill className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-green-600 flex-shrink-0 mt-0.5" />
                          <span className="leading-tight sm:leading-normal text-ink-600">
                            {lang === "bn" ? "শরীয়াহ বোর্ডের তত্ত্বাবধান" : "Shariah Committee supervision"}
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* Booking CTA Button */}
                    <a
                      href={`tel:${CONTACT.phone1Raw}`}
                      className={`w-full py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg text-[11px] sm:text-sm font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-colors mt-auto ${
                        isPlatinum
                          ? "bg-slate-900 hover:bg-slate-800 text-amber-300"
                          : "bg-brand-green-600 hover:bg-brand-green-700 text-white"
                      }`}
                    >
                      <RiPhoneFill className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{lang === "bn" ? "বুকিং নিশ্চিত করুন" : "Book Package"}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mega Offer Showcase: 1 Investment, 4 Halal Income Sources */}
        <div id="halal-investment" className="mb-14 scroll-mt-24">
          <div className="rounded-2xl bg-white border border-gray-200 p-6 sm:p-8 lg:p-10 shadow-subtle text-ink-900">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Image Poster Card */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full aspect-square max-w-[380px] rounded-xl overflow-hidden border border-gray-200 bg-surface-50 shadow-subtle">
                  <Image
                    src="/images/shareposterpoup.webp"
                    alt="1 বিনিয়োগে 4 হালাল আয়ের উৎস"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-contain"
                  />
                </div>

                <div className="mt-3 text-center w-full max-w-[380px] px-1 text-xs text-ink-600 font-medium">
                  {lang === "bn" ? "অফিসিয়াল মেম্বারশিপ অফার পোস্টার" : "Official Membership Offer Poster"}
                </div>
              </div>

              {/* Right Column: Clean Minimalist Content & 4 Halal Pillars */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="mb-6">
                  {/* Minimalist Text Badge (No icon) */}
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-green-50 text-brand-green-800 text-xs font-semibold border border-brand-green-200 mb-3">
                    {lang === "bn" ? "বিশেষ মেগা অফার" : "Special Mega Offer"}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-900 tracking-tight leading-snug">
                    {lang === "bn" ? "১ বিনিয়োগে ৪ হালাল আয়ের উৎস" : "1 Investment, 4 Halal Income Streams"}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-600 mt-2 leading-relaxed">
                    {lang === "bn"
                      ? "সানসেট কুয়াকাটা হোটেল ও রিসোর্ট লিঃ-এর সহযোগী প্রতিষ্ঠানে এককালীন মেম্বারশিপে ৪টি বৃহৎ খাতে আজীবন হালাল আয় ও বিশেষ সুবিধাপ্রাপ্তি:"
                      : "A single prestigious investment securing lifelong halal returns and family privileges across 4 thriving ventures:"}
                  </p>
                </div>

                {/* 4 Projects Grid - 2 columns on all devices for balanced 4-pillar symmetry */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 mb-6">
                  {/* 1. Dhaka Fantasy Island */}
                  <div className="p-3 sm:p-4 rounded-xl bg-surface-50 border border-gray-200/80 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-ink-900 text-xs sm:text-base mb-0.5 sm:mb-1">
                        {lang === "bn"
                          ? "১. ঢাকা ফ্যান্টাসি আইল্যান্ড"
                          : "1. Dhaka Fantasy Island"}
                        <span className="block text-[11px] sm:text-xs font-normal text-brand-green-700 mt-0.5">
                          {lang === "bn" ? "(ইকো হোটেল ও রিসোর্ট)" : "(Eco Hotel & Resort)"}
                        </span>
                      </h4>
                      <p className="text-[11px] sm:text-sm text-ink-600 leading-snug sm:leading-relaxed mt-1">
                        {lang === "bn"
                          ? "মোহাম্মদপুরের হোটেল এন্ড রিসোর্ট থাকা ও অতিথির হালাল আয়ের সুবিধা।"
                          : "Mohammadpur hotel & resort stay accommodations and guest halal earnings."}
                      </p>
                    </div>
                  </div>

                  {/* 2. Sun Care Hospital */}
                  <div className="p-3 sm:p-4 rounded-xl bg-surface-50 border border-gray-200/80 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-ink-900 text-xs sm:text-base mb-0.5 sm:mb-1">
                        {lang === "bn"
                          ? "২. সান কেয়ার হাসপাতাল"
                          : "2. Sun Care Hospital"}
                        <span className="block text-[11px] sm:text-xs font-normal text-brand-green-700 mt-0.5">
                          {lang === "bn" ? "ও ডায়াগনস্টিক সেন্টার" : "& Diagnostic Center"}
                        </span>
                      </h4>
                      <p className="text-[11px] sm:text-sm text-ink-600 leading-snug sm:leading-relaxed mt-1">
                        {lang === "bn"
                          ? "হাসপাতালের সকল প্রকার সার্ভিস ও ডায়াগনস্টিক খরচে প্রতি খরচের ন্যূনতম ২০% ছাড়।"
                          : "Minimum 20% discount on all hospital services and diagnostic tests."}
                      </p>
                    </div>
                  </div>

                  {/* 3. Sunset Hotel & Resort */}
                  <div className="p-3 sm:p-4 rounded-xl bg-surface-50 border border-gray-200/80 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-ink-900 text-xs sm:text-base mb-0.5 sm:mb-1">
                        {lang === "bn"
                          ? "৩. সানসেট হোটেল ও রিসোর্ট"
                          : "3. Sunset Hotel & Resort"}
                        <span className="block text-[11px] sm:text-xs font-normal text-brand-green-700 mt-0.5">
                          {lang === "bn" ? "(কুয়াকাটা)" : "(Kuakata)"}
                        </span>
                      </h4>
                      <p className="text-[11px] sm:text-sm text-ink-600 leading-snug sm:leading-relaxed mt-1">
                        {lang === "bn"
                          ? "একই সাথে কুয়াকাটার দুটি হোটেল থাকা ও হালাল আয়ের সুবিধা।"
                          : "Dual-hotel accommodations in Kuakata with halal profit dividends."}
                      </p>
                    </div>
                  </div>

                  {/* 4. Mangrove Eco Resort */}
                  <div className="p-3 sm:p-4 rounded-xl bg-surface-50 border border-gray-200/80 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-ink-900 text-xs sm:text-base mb-0.5 sm:mb-1">
                        {lang === "bn"
                          ? "৪. ম্যানগ্রোভ ইকো রিসোর্ট"
                          : "4. Mangrove Eco Resort"}
                        <span className="block text-[11px] sm:text-xs font-normal text-brand-green-700 mt-0.5">
                          {lang === "bn" ? "(ইকো রিসোর্ট)" : "(Eco Resort)"}
                        </span>
                      </h4>
                      <p className="text-[11px] sm:text-sm text-ink-600 leading-snug sm:leading-relaxed mt-1">
                        {lang === "bn"
                          ? "প্রকৃতির মাঝে ইকো রিসোর্ট থাকায় ও হালাল আয়ের সুবিধা।"
                          : "Nature eco-resort stays and continuous halal dividend returns."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Strip */}
                <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-ink-700 text-center sm:text-left">
                    <span className="font-medium text-ink-500">{lang === "bn" ? "ফুটার: " : "Parent Group: "}</span>
                    <a
                      href={SITE.parentCompanyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-brand-green-800 hover:text-brand-green-900 hover:underline"
                    >
                      {lang === "bn" ? "সানসেট কুয়াকাটা হোটেল ও রিসোর্ট লিমিটেড" : "Sunset Kuakata Hotel & Resort Ltd."}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <a
                      href={`tel:${CONTACT.phone1Raw}`}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-white font-semibold text-xs transition-colors"
                    >
                      <RiPhoneFill size={14} />
                      <span>{lang === "bn" ? "বুকিংয়ের জন্য কল করুন" : "Call for Booking"}</span>
                    </a>

                    <a
                      href={`https://wa.me/8801967407020?text=${encodeURIComponent(
                        lang === "bn"
                          ? "আমি ১ বিনিয়োগে ৪ হালাল আয়ের উৎস এবং সান কেয়ার হাসপাতালের শেয়ার অফার সম্পর্কে বিস্তারিত জানতে চাই।"
                          : "I want to know details about the 1 Investment, 4 Halal Income Streams offer."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-black hover:bg-ink-900 text-white font-semibold text-xs transition-colors"
                    >
                      <RiWhatsappFill size={15} />
                      <span>{lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Investor Value Pillars */}
        <div className="mb-14">
          <h3 className="text-lg sm:text-xl font-bold text-ink-900 text-center mb-6">
            {ownership.whyInvestTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1: At-Cost Healthcare */}
            <Card hover className="p-6 bg-white border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-green-50 border border-brand-green-100 flex items-center justify-center text-brand-green-600 mb-4">
                  <RiUserSharedFill className="w-6 h-6" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-ink-900 mb-2 leading-snug">
                  {ownership.benefits.atCostTitle}
                </h4>
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                  {ownership.benefits.atCostDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-brand-green-700">
                <RiCheckboxCircleFill className="w-4 h-4 text-brand-green-600 flex-shrink-0" />
                <span>{lang === "bn" ? "আজীবন ২০ জন মনোনীত সদস্য" : "Lifetime for 20 Nominees"}</span>
              </div>
            </Card>

            {/* Pillar 2: Annual Profit Sharing */}
            <Card hover className="p-6 bg-white border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-green-50 border border-brand-green-100 flex items-center justify-center text-brand-green-600 mb-4">
                  <TbCurrencyTaka className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-ink-900 mb-2 leading-snug">
                  {ownership.benefits.profitTitle}
                </h4>
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                  {ownership.benefits.profitDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-brand-green-700">
                <RiCheckboxCircleFill className="w-4 h-4 text-brand-green-600 flex-shrink-0" />
                <span>{lang === "bn" ? "সেলস ও সার্ভিস থেকে লভ্যাংশ" : "Hospital Sales & Service Dividend"}</span>
              </div>
            </Card>

            {/* Pillar 3: Saf-Kabala Deed Ownership */}
            <Card hover className="p-6 bg-white border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-green-50 border border-brand-green-100 flex items-center justify-center text-brand-green-600 mb-4">
                  <RiBuilding4Fill className="w-6 h-6" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-ink-900 mb-2 leading-snug">
                  {ownership.benefits.deedTitle}
                </h4>
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                  {ownership.benefits.deedDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2 text-xs font-semibold text-brand-green-700">
                <RiCheckboxCircleFill className="w-4 h-4 text-brand-green-600 flex-shrink-0" />
                <span>{lang === "bn" ? "নির্ধারিত বর্গফুট সাফ-কবলা দলিল" : "Registered Deed per Square Foot"}</span>
              </div>
            </Card>
          </div>
        </div>

        {/* Tangible Real Estate & Hospital Infrastructure Showcase */}
        <div className="mb-14 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 lg:p-10 shadow-subtle">
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green-50 text-brand-green-800 text-xs font-bold border border-brand-green-200 mb-2.5">
              <RiBuilding4Fill className="w-3.5 h-3.5 text-brand-green-600" />
              <span>{lang === "bn" ? "বাস্তব অবকাঠামো ও নিজস্ব জমি" : "Tangible Asset & Verified Hospital Land"}</span>
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ink-900 tracking-tight">
              {lang === "bn"
                ? "কাগজে-কলমে নয়, বাস্তবে দৃশ্যমান ১০+ তলা আধুনিক নিজস্ব হাসপাতাল"
                : "Not Just Paperwork: A Tangible 10+ Story Hospital Rising on Own Land"}
            </h3>
            <p className="text-xs sm:text-sm text-ink-600 mt-2 leading-relaxed">
              {lang === "bn"
                ? "মোহাম্মদপুর বসিলা গার্ডেন সিটির ৪০ ফিট এভিনিউ রোডে সান কেয়ার হাসপাতালের বহুতল নিজস্ব হাসপাতাল ভবন। সাফ-কবলা রেজিস্ট্রি দলিলের মাধ্যমে নিশ্চিত করুন আপনার আজীবন স্থায়ী সম্পদ।"
                : "Prime multi-story hospital infrastructure situated at Bosila Garden City, Mohammadpur. Saf-Kabala deed registration secures your perpetual real-estate healthcare asset."}
            </p>
          </div>

          {/* Mobile Sliding Carousel View (One-by-one with swipe & auto-slide) */}
          <div className="block md:hidden">
            <div
              className="overflow-hidden relative rounded-xl"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onMouseEnter={() => setIsProgressPaused(true)}
              onMouseLeave={() => setIsProgressPaused(false)}
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeProgressSlide * 100}%)` }}
              >
                {hospitalShowcaseCards.map((card) => (
                  <div key={card.id} className="w-full flex-shrink-0 px-0.5">
                    <div className={`rounded-xl overflow-hidden border ${card.borderClass} flex flex-col shadow-xs bg-white`}>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                        <Image
                          src={card.image}
                          alt={card.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 380px"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4 flex flex-col justify-between min-h-[105px]">
                        <div>
                          <h4 className="font-bold text-ink-900 text-sm mb-1">
                            {card.title}
                          </h4>
                          <p className="text-xs text-ink-600 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Controls & Indicator Dots */}
            <div className="flex items-center justify-between mt-4 px-1">
              <button
                type="button"
                onClick={() => {
                  setIsProgressPaused(true);
                  setActiveProgressSlide((prev) => (prev - 1 + 3) % 3);
                }}
                className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-ink-700 shadow-xs active:scale-95 transition-transform cursor-pointer"
                aria-label="Previous image"
              >
                <RiArrowLeftSLine size={20} />
              </button>

              <div className="flex items-center gap-2">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setIsProgressPaused(true);
                      setActiveProgressSlide(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeProgressSlide === idx
                        ? "w-6 bg-brand-green-600"
                        : "w-2 bg-gray-200 hover:bg-gray-300"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsProgressPaused(true);
                  setActiveProgressSlide((prev) => (prev + 1) % 3);
                }}
                className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-ink-700 shadow-xs active:scale-95 transition-transform cursor-pointer"
                aria-label="Next image"
              >
                <RiArrowRightSLine size={20} />
              </button>
            </div>
          </div>

          {/* Desktop 3-Card Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {hospitalShowcaseCards.map((card) => (
              <div
                key={card.id}
                className={`group rounded-xl overflow-hidden border ${card.borderClass} flex flex-col`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-ink-900 text-sm mb-1">
                      {card.title}
                    </h4>
                    <p className="text-xs text-ink-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guaranteed Services Strip */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 sm:p-8 mb-12 shadow-subtle">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 pb-6 border-b border-gray-100">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-ink-900 mb-1">
                {ownership.servicesTitle}
              </h3>
              <p className="text-xs sm:text-sm text-ink-600">
                {lang === "bn"
                  ? "সান কেয়ার হাসপাতালে বিনিয়োগকারী এবং সাধারণ রোগীদের জন্য নিশ্চিত আধুনিক সুযোগ-সুবিধা"
                  : "State-of-the-art medical services guaranteed at Sun Care Hospital & Diagnostic Center Ltd."}
              </p>
            </div>

            {/* View Official Leaflet and Download Brochure Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/sun-care-brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-xs sm:text-sm font-semibold text-white transition-colors shadow-xs cursor-pointer flex-shrink-0"
                title={lang === "bn" ? "অফিসিয়াল ব্রোশিওর দেখুন (PDF)" : "View Official Brochure (PDF)"}
              >
                <RiFilePdfFill className="w-4 h-4 text-red-300" />
                <span>{lang === "bn" ? "ব্রোশিওর দেখুন (PDF)" : "View Brochure (PDF)"}</span>
              </a>

              {/* Hidden on mobile mode, visible on tablet & desktop */}
              <button
                type="button"
                onClick={() => setLeafletOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-100 hover:bg-surface-200 text-xs sm:text-sm font-semibold text-ink-900 transition-colors border border-gray-200 cursor-pointer flex-shrink-0"
              >
                <RiEyeLine className="w-4 h-4 text-brand-green-600" />
                <span>{ownership.viewLeaflet}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ownership.services.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-surface-50 border border-gray-100"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-green-100 flex items-center justify-center text-brand-green-700 flex-shrink-0">
                  <RiCheckboxCircleFill className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-ink-900">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation Call Banner */}
        <div className="rounded-xl bg-[#0B2518] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              {ownership.ctaTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {ownership.ctaDesc}
            </p>
            <div className="mt-2 text-xs text-emerald-400 font-medium flex items-center gap-1.5 justify-center md:justify-start">
              <RiMapPin2Fill className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" aria-hidden="true" />
              <span>{ADDRESS.full}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href={`tel:${CONTACT.phone1Raw}`}
              className="inline-flex items-center justify-center gap-2 bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <RiPhoneFill className="w-4 h-4" />
              <span>{CONTACT.phone1}</span>
            </a>
            <a
              href={`tel:${CONTACT.phone2Raw}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold py-3 px-5 rounded-lg border border-white/20 transition-colors"
            >
              <RiPhoneFill className="w-4 h-4 text-emerald-400" />
              <span>{CONTACT.phone2}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Official Leaflet Modal / Lightbox */}
      {leafletOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{ zIndex: 9999999 }}
          className="fixed inset-0 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div
            className="fixed inset-0 -z-10"
            onClick={() => setLeafletOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-white">
              <h4 className="text-sm sm:text-base font-bold text-ink-900">
                {ownership.leafletTitle} — {SITE.name}
              </h4>
              <button
                type="button"
                onClick={() => setLeafletOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close brochure"
              >
                <RiCloseLine className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 flex items-center justify-center bg-gray-50">
              <div className="relative w-full max-w-4xl aspect-[1909/824]">
                <Image
                  src="/images/Sun Care Hospital Membership Packages.webp"
                  alt="Sun Care Hospital Official Membership Packages Leaflet"
                  fill
                  className="object-contain rounded-lg"
                  priority
                />
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-ink-600">
                {lang === "bn"
                  ? "সাফ-কবলা দলিলের মাধ্যমে আজীবন মালিকানা ও ২০ জনের চিকিৎসা সুবিধা।"
                  : "Saf-Kabala registered permanent deed ownership with at-cost medical privileges."}
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href="/sun-care-brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-black text-white font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <RiFilePdfFill className="w-3.5 h-3.5 text-amber-300" />
                  <span>{lang === "bn" ? "পিডিএফ ব্রোশিওর দেখুন" : "View PDF Brochure"}</span>
                </a>
                <a
                  href={`tel:${CONTACT.phone1Raw}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-green-600 hover:bg-brand-green-700 text-white font-semibold rounded-lg transition-colors"
                >
                  <RiPhoneFill className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "ইনভেস্টমেন্ট ডেস্কে কল করুন" : "Call Investment Desk"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
