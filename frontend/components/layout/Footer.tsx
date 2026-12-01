"use client";

// components/layout/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiPhoneFill,
  RiMapPin2Fill,
  RiHospitalFill,
  RiFacebookCircleFill,
  RiFilePdfFill,
  RiBuilding4Fill,
} from "react-icons/ri";
import { SITE, CONTACT, ADDRESS, CORPORATE_ADDRESS, NAV_LINKS } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionRoute } from "@/lib/navigation";

export default function Footer() {
  const year = SITE.copyrightYear;
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const bookAppointmentHref =
    pathname === "/" || pathname === "/contact"
      ? "#appointment"
      : "/contact#appointment";

  return (
    <footer
      className="bg-brand-green-950 text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label={`${SITE.name} home`}>
              <span className="relative w-11 h-11 bg-white rounded-xl p-2 flex-shrink-0 shadow-subtle">
                <Image
                  src="/onlylogo.png"
                  alt={`${SITE.shortName} mark`}
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col">
                <span className="text-white font-bold text-base leading-tight">
                  Sun Care Hospital
                </span>
                <span className="text-brand-green-300 text-xs font-semibold leading-tight">
                  &amp; Diagnostic Center Ltd.
                </span>
              </span>
            </Link>

            <p className="text-white/65 text-sm leading-relaxed mb-6 max-w-sm">
              {t.footer.description}
            </p>

            <a
              href={SITE.parentCompanyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-brand-green-200 hover:text-white text-xs font-medium ring-1 ring-white/10 transition-colors"
            >
              <RiHospitalFill size={15} className="text-brand-green-400" aria-hidden="true" />
              <span>{SITE.parentCompany}</span>
            </a>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.16em] mb-5">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => {
                const label =
                  lang === "bn" && "labelBn" in link ? link.labelBn : link.label;
                return (
                  <li key={link.href}>
                    <Link
                      href={sectionRoute(link.href)}
                      className="text-white/65 text-sm hover:text-brand-green-300 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href={bookAppointmentHref}
                  className="text-brand-green-300 text-sm font-semibold hover:text-white transition-colors"
                >
                  {t.nav.bookAppointment}
                </Link>
              </li>
              <li>
                <a
                  href="/sun-care-brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 text-sm font-semibold transition-colors"
                >
                  <RiFilePdfFill size={15} className="text-red-400" />
                  <span>
                    {lang === "bn"
                      ? "অফিসিয়াল ব্রোশিওর দেখুন (PDF)"
                      : "View Official Brochure (PDF)"}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.16em] mb-5">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/80 text-sm">
                <RiMapPin2Fill
                  size={16}
                  className="mt-0.5 flex-shrink-0 text-brand-green-400"
                  aria-hidden="true"
                />
                <div className="leading-relaxed">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-brand-green-300 mb-0.5">
                    {lang === "bn" ? "হাসপাতাল ক্যাম্পাস" : "Hospital Campus"}
                  </div>
                  <span>{ADDRESS.full}</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-white/80 text-sm">
                <RiBuilding4Fill
                  size={16}
                  className="mt-0.5 flex-shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div className="leading-relaxed">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-0.5">
                    {lang === "bn" ? "করপোরেট অফিস" : "Corporate Office"}
                  </div>
                  <span>{CORPORATE_ADDRESS.full}</span>
                </div>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone1Raw}`}
                  className="flex items-center gap-2.5 text-white/80 text-sm hover:text-brand-green-300 transition-colors font-semibold"
                  aria-label={`Call ${CONTACT.phone1}`}
                >
                  <RiPhoneFill size={16} className="text-brand-green-400" aria-hidden="true" />
                  <span>{CONTACT.phone1} (24/7)</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone2Raw}`}
                  className="flex items-center gap-2.5 text-white/80 text-sm hover:text-brand-green-300 transition-colors"
                  aria-label={`Call ${CONTACT.phone2}`}
                >
                  <RiPhoneFill size={16} className="text-brand-green-400" aria-hidden="true" />
                  <span>{CONTACT.phone2}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-[11px] uppercase tracking-[0.16em] mb-5">
              {t.footer.followUs}
            </h3>
            <p className="text-white/65 text-sm mb-5 leading-relaxed">
              {lang === "bn"
                ? "আমাদের অফিসিয়াল ফেসবুক পেজ ফলো করে স্বাস্থ্য পরামর্শ ও সর্বশেষ নোটিশ জানুন।"
                : "Follow our official Facebook page for health guidelines and clinic announcements."}
            </p>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-white/5 hover:bg-[#1877F2] text-brand-green-300 hover:text-white flex items-center justify-center ring-1 ring-white/10 hover:ring-transparent transition-all duration-200 cursor-pointer shadow-subtle group"
              aria-label="Follow Sun Care Hospital on Facebook (opens in new tab)"
            >
              <RiFacebookCircleFill size={25} className="transition-transform group-hover:scale-110" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <span>{lang === "bn" ? "ক্লিনিক্যাল সেবা ও ডায়াগনস্টিক" : "Clinical Care & Diagnostics"}</span>
            <span>{lang === "bn" ? "২৪/৭ জরুরি হটলাইন" : "24/7 Emergency Line"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
