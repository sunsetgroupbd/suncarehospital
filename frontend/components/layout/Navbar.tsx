"use client";

// components/layout/Navbar.tsx
// Corporate sticky navigation with route-aware links and a mobile drawer.

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiMenuLine, RiCloseLine, RiCalendarLine } from "react-icons/ri";
import { NAV_LINKS, SITE } from "@/lib/constants";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/lib/LanguageContext";
import { sectionRoute } from "@/lib/navigation";

function isNavActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "#about") return pathname === "/about";
  if (href === "#departments") return pathname === "/departments";
  if (href === "#ownership") return pathname === "/invest";
  if (href === "#contact") return pathname === "/contact";
  return false;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const bookAppointmentHref =
    pathname === "/" || pathname === "/contact"
      ? "#appointment"
      : "/contact#appointment";

  return (
    <>
      <nav
        className={[
          "sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b transition-shadow duration-200",
          scrolled
            ? "border-surface-200 shadow-subtle"
            : "border-surface-200/70",
        ].join(" ")}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] lg:h-[76px] gap-4">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-3 flex-shrink-0 group"
              aria-label={`${SITE.name} — Home`}
            >
              <span className="relative w-10 h-10 flex-shrink-0 rounded-xl bg-brand-green-50 ring-1 ring-brand-green-100 flex items-center justify-center p-1.5 group-hover:bg-brand-green-100 transition-colors">
                <Image
                  src="/onlylogo.png"
                  alt={`${SITE.shortName} emblem`}
                  fill
                  sizes="40px"
                  className="object-contain"
                  priority
                />
              </span>
              <span className="flex flex-col">
                <span className="text-brand-green-800 group-hover:text-brand-green-700 font-bold text-base sm:text-lg leading-tight tracking-tight transition-colors">
                  {SITE.shortName}
                </span>
                <span className="text-ink-600 text-[11px] font-medium leading-tight">
                  &amp; Diagnostic Center Ltd.
                </span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => {
                const label =
                  lang === "bn" && "labelBn" in link ? link.labelBn : link.label;
                const active = isNavActive(link.href, pathname);
                const isOwnership = link.href === "#ownership";

                return (
                  <Link
                    key={link.href}
                    href={sectionRoute(link.href)}
                    className={[
                      "relative inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap",
                      active
                        ? "text-brand-green-800 bg-brand-green-50"
                        : "text-ink-700 hover:text-brand-green-700 hover:bg-surface-50",
                      isOwnership && !active
                        ? "ring-1 ring-brand-green-200/70"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {isOwnership && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green-600" aria-hidden="true" />
                    )}
                    {label}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button href={bookAppointmentHref} size="sm">
                <RiCalendarLine size={15} aria-hidden="true" />
                {t.nav.bookAppointment}
              </Button>
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "bn" : "en")}
                className="px-2.5 py-1.5 rounded-full bg-surface-100 ring-1 ring-surface-200 text-[11px] font-bold text-brand-green-800 cursor-pointer"
              >
                {lang === "en" ? "বাংলা" : "EN"}
              </button>
              <button
                type="button"
                className="p-2 rounded-lg text-ink-900 hover:bg-surface-100 transition-colors cursor-pointer"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {menuOpen ? (
                  <RiCloseLine size={23} aria-hidden="true" />
                ) : (
                  <RiMenuLine size={23} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-brand-green-950/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={[
          "fixed top-0 right-0 bottom-0 z-[60] w-[min(20rem,88vw)] bg-white flex flex-col lg:hidden shadow-elevated",
          "transition-transform duration-200 ease-out",
          menuOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between p-5 border-b border-surface-200">
          <div className="flex items-center gap-2.5">
            <span className="relative w-9 h-9 rounded-lg bg-brand-green-50 ring-1 ring-brand-green-100 flex-shrink-0 p-1">
              <Image src="/onlylogo.png" alt={SITE.shortName} fill sizes="36px" className="object-contain" />
            </span>
            <span className="text-brand-green-800 font-bold text-sm leading-tight">
              {SITE.shortName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="p-1.5 rounded-md text-ink-600 hover:bg-surface-100 transition-colors cursor-pointer"
            aria-label="Close navigation menu"
          >
            <RiCloseLine size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 p-5 overflow-y-auto">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const label =
                lang === "bn" && "labelBn" in link ? link.labelBn : link.label;
              const active = isNavActive(link.href, pathname);

              return (
                <li key={link.href}>
                  <Link
                    href={sectionRoute(link.href)}
                    onClick={() => setMenuOpen(false)}
                    className={[
                      "block px-3.5 py-3 rounded-lg font-medium text-sm transition-colors",
                      active
                        ? "bg-brand-green-50 text-brand-green-800"
                        : "text-ink-900 hover:bg-surface-50 hover:text-brand-green-700",
                    ].join(" ")}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 pt-5 border-t border-surface-200">
            <div className="text-xs font-semibold text-ink-600 mb-2">
              {lang === "bn" ? "ভাষা পরিবর্তন করুন" : "Select Language"}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`py-2 text-xs font-bold rounded-lg ring-1 text-center transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-brand-green-700 text-white ring-brand-green-700"
                    : "bg-white text-ink-700 ring-surface-200 hover:bg-surface-50"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`py-2 text-xs font-bold rounded-lg ring-1 text-center transition-colors cursor-pointer ${
                  lang === "bn"
                    ? "bg-brand-green-700 text-white ring-brand-green-700"
                    : "bg-white text-ink-700 ring-surface-200 hover:bg-surface-50"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </nav>

        <div className="p-5 border-t border-surface-200">
          <Button
            href={bookAppointmentHref}
            className="w-full"
            size="md"
            onClick={() => setMenuOpen(false)}
          >
            <RiCalendarLine size={16} aria-hidden="true" />
            {t.nav.bookAppointment}
          </Button>
        </div>
      </div>
    </>
  );
}
