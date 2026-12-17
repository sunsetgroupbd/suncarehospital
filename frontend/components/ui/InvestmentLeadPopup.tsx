"use client";
// components/ui/InvestmentLeadPopup.tsx
// Website opening lead collection popup for Sun Care Hospital & Diagnostic Center Ltd.
// Submits directly to POST https://api.sunsetkuakatahotel.com/api/v1/inquiries

import { useState, useEffect, useCallback } from "react";
import {
  RiCloseLine,
  RiCheckboxCircleFill,
  RiPhoneFill,
  RiShieldCheckFill,
  RiSendPlaneFill,
  RiErrorWarningFill,
} from "react-icons/ri";
import { useLanguage } from "@/lib/LanguageContext";
import { SITE } from "@/lib/constants";

const INQUIRIES_ENDPOINT = "https://api.sunsetkuakatahotel.com/api/v1/inquiries";
const DISMISS_STORAGE_KEY = "suncare_lead_popup_dismissed_at";
const DISMISS_COOLDOWN_MS = 1000 * 60 * 60 * 12; // 12 hours

const PACKAGE_OPTIONS = [
  { value: "", labelEn: "Select Share Package (Optional)", labelBn: "শেয়ার প্যাকেজ নির্বাচন করুন (ঐচ্ছিক)" },
  { value: "suncare-platinum", labelEn: "Platinum Ownership — ৳ 32,00,000 (10x Units)", labelBn: "প্লাটিনাম ওনারশিপ — ৳ ৩২,০০,০০০ (১০টি ইউনিট)" },
  { value: "suncare-gold", labelEn: "Gold Ownership — ৳ 16,50,000 (5x Units)", labelBn: "গোল্ড ওনারশিপ — ৳ ১৬,৫০,০০০ (৫টি ইউনিট)" },
  { value: "suncare-silver", labelEn: "Silver Ownership — ৳ 10,20,000 (3x Units)", labelBn: "সিলভার ওনারশিপ — ৳ ১০,২০,০০০ (৩টি ইউনিট)" },
  { value: "suncare-bronze", labelEn: "Bronze Ownership — ৳ 3,50,000 (1x Unit)", labelBn: "ব্রোঞ্জ ওনারশিপ — ৳ ৩,৫০,০০০ (১টি ইউনিট)" },
];

export default function InvestmentLeadPopup() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [packageSlug, setPackageSlug] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Show popup on website opening (with 12h cooldown after dismiss/submit)
  useEffect(() => {
    try {
      const dismissedAt = localStorage.getItem(DISMISS_STORAGE_KEY);
      if (dismissedAt && Date.now() - Number(dismissedAt) < DISMISS_COOLDOWN_MS) {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Handle ESC key press
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s\-()]/g, "");

    if (trimmedName.length < 2) {
      setErrorMsg(isBn ? "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।" : "Please enter your full name.");
      return;
    }

    // Bangladeshi mobile format: 01XXXXXXXXX (11 digits starting with 013-019)
    if (!/^01[3-9]\d{8}$/.test(cleanedPhone)) {
      setErrorMsg(
        isBn
          ? "সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।"
          : "Please enter a valid 11-digit Bangladeshi mobile number (e.g. 017XXXXXXXX)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload: Record<string, string> = {
        fullName: trimmedName,
        phone: cleanedPhone,
        projectSlug: "sun-care",
        source: "Sun Care Hospital Website",
        website, // Honeypot (must remain empty)
      };

      if (email.trim()) payload.email = email.trim();
      if (packageSlug) payload.packageSlug = packageSlug;
      if (message.trim()) {
        payload.message = message.trim();
      } else {
        payload.message = "Interested in Sun Care Hospital investment. Brochure requested.";
      }

      const res = await fetch(INQUIRIES_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setErrorMsg(
          isBn
            ? "অনেকগুলো অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।"
            : "Too many requests. Please wait a moment and try again."
        );
        return;
      }

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setErrorMsg(
          data?.message ||
            (isBn
              ? "তথ্য পাঠানো যায়নি। অনুগ্রহ করে নম্বরটি যাচাই করে আবার চেষ্টা করুন।"
              : "Could not submit your inquiry. Please check your details and try again.")
        );
        return;
      }

      setSubmitted(true);
      try {
        localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }
    } catch {
      setErrorMsg(
        isBn
          ? "নেটওয়ার্ক সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
          : "Network error. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      style={{ zIndex: 999999 }}
      className="fixed inset-0 flex items-center justify-center p-3 sm:p-5 bg-slate-900/35 backdrop-blur-sm overflow-y-auto overscroll-contain"
    >
      {/* Backdrop click dismiss */}
      <div className="fixed inset-0 -z-10" onClick={handleClose} aria-hidden="true" />

      <div className="relative w-full max-w-md sm:max-w-lg rounded-2xl bg-white border border-brand-green-100 shadow-2xl overflow-hidden my-auto">
        {/* Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-brand-green-500 via-emerald-500 to-brand-green-600" />

        {/* Top Header */}
        <div className="bg-gradient-to-br from-brand-green-50/90 via-white to-emerald-50/50 px-5 py-4 sm:px-6 sm:py-5 border-b border-gray-100 flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-green-100/80 text-brand-green-800 text-[11px] font-semibold tracking-wide mb-2">
              <RiShieldCheckFill className="w-3.5 h-3.5 text-brand-green-600" />
              <span>{SITE.shortName}</span>
            </div>
            <h2 id="lead-popup-title" className="text-lg sm:text-xl font-bold text-ink-900 leading-snug">
              {isBn
                ? "হাসপাতালের শেয়ার ও ব্রোশিওর অনুরোধ"
                : "Request Share Package & Brochure"}
            </h2>
            <p className="text-xs text-ink-600 mt-1">
              {isBn
                ? "আপনার তথ্য দিন — আমাদের প্রতিনিধি শীঘ্রই যোগাযোগ করবেন।"
                : "Leave your details and our advisor will contact you with full details."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-ink-600 hover:text-ink-900 transition-colors flex-shrink-0 cursor-pointer"
            aria-label="Close popup"
          >
            <RiCloseLine size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-brand-green-50 border border-brand-green-200 flex items-center justify-center text-brand-green-600 mx-auto">
                <RiCheckboxCircleFill size={32} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink-900">
                  {isBn ? "ধন্যবাদ! আপনার তথ্য জমা হয়েছে।" : "Thank You! Inquiry Submitted."}
                </h3>
                <p className="text-xs sm:text-sm text-ink-600 mt-1.5 leading-relaxed">
                  {isBn
                    ? "আমাদের ইনভেস্টমেন্ট টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।"
                    : "Our investment advisory team will reach out to you shortly."}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isBn ? "ওয়েবসাইট দেখুন" : "Continue to Website"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              {/* Honeypot field (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="lead-website">Website</label>
                <input
                  id="lead-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium"
                >
                  <RiErrorWarningFill className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label htmlFor="lead-fullName" className="block text-xs font-semibold text-ink-900 mb-1">
                  {isBn ? "আপনার পূর্ণ নাম" : "Full Name"} <span className="text-red-500">*</span>
                </label>
                <input
                  id="lead-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isBn ? "যেমন: মোঃ রহিম উদ্দিন" : "e.g. Md. Rahim"}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-semibold text-ink-900 mb-1">
                    {isBn ? "মোবাইল নম্বর" : "Phone Number"} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <RiPhoneFill className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-email" className="block text-xs font-semibold text-ink-900 mb-1">
                    {isBn ? "ইমেইল (ঐচ্ছিক)" : "Email (Optional)"}
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-package" className="block text-xs font-semibold text-ink-900 mb-1">
                  {isBn ? "আগ্রহী শেয়ার প্যাকেজ" : "Share Package"}
                </label>
                <select
                  id="lead-package"
                  value={packageSlug}
                  onChange={(e) => setPackageSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-transparent"
                >
                  {PACKAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {isBn ? opt.labelBn : opt.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lead-message" className="block text-xs font-semibold text-ink-900 mb-1">
                  {isBn ? "মন্তব্য / ব্রোশিওর অনুরোধ (ঐচ্ছিক)" : "Note / Brochure Request (Optional)"}
                </label>
                <textarea
                  id="lead-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isBn
                      ? "সান কেয়ার হাসপাতালের শেয়ার ও ব্রোশিওর সম্পর্কে জানতে চাই।"
                      : "Interested in Sun Care Hospital investment. Brochure requested."
                  }
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm text-ink-900 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-lg bg-brand-green-600 hover:bg-brand-green-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RiSendPlaneFill size={16} />
                <span>
                  {submitting
                    ? isBn
                      ? "পাঠানো হচ্ছে..."
                      : "Submitting..."
                    : isBn
                    ? "তথ্য পাঠান ও ব্রোশিওর নিন"
                    : "Submit & Request Brochure"}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
