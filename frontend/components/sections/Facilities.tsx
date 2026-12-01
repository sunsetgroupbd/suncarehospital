"use client";

// components/sections/Facilities.tsx
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiTestTubeFill,
  RiScan2Fill,
  RiCapsuleFill,
  RiHeartPulseFill,
  RiHotelBedFill,
  RiArrowRightLine,
} from "react-icons/ri";
import { FaAmbulance } from "react-icons/fa";
import SectionTag from "@/components/ui/SectionTag";
import { useLanguage } from "@/lib/LanguageContext";
import { FACILITIES } from "@/lib/constants";
import { resolveHref } from "@/lib/navigation";

import labImg from "@/public/images/facilities/lab.jpg";
import radiologyImg from "@/public/images/facilities/radiology.jpg";
import pharmacyImg from "@/public/images/facilities/pharmacy.jpg";
import ambulanceImg from "@/public/images/SUN CARE Ambulance at Hospital Entrance.webp";
import icuImg from "@/public/images/facilities/icu.jpg";
import cabinImg from "@/public/images/facilities/cabin.jpg";

const facilityImageMap: Record<string, typeof ambulanceImg> = {
  pathology: labImg,
  imaging: radiologyImg,
  pharmacy: pharmacyImg,
  ambulance: ambulanceImg,
  icu: icuImg,
  rooms: cabinImg,
};

const iconMap: Record<string, React.ElementType> = {
  FlaskConical: RiTestTubeFill,
  ScanLine: RiScan2Fill,
  Pill: RiCapsuleFill,
  Ambulance: FaAmbulance,
  Activity: RiHeartPulseFill,
  BedDouble: RiHotelBedFill,
};

export default function Facilities() {
  const { t, lang } = useLanguage();
  const pathname = usePathname();

  return (
    <section
      id="facilities"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="facilities-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-20 flex flex-col items-center gap-4">
          <SectionTag>{t.facilities.tag}</SectionTag>
          <h2
            id="facilities-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ink-900"
          >
            {t.facilities.headline}
          </h2>
          <p className="text-ink-600 text-base leading-relaxed">
            {t.facilities.sub}
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {FACILITIES.map((facility, index) => {
            const Icon = iconMap[facility.icon] ?? RiHeartPulseFill;
            const isEven = index % 2 === 0;
            const title =
              lang === "bn" && "titleBn" in facility
                ? facility.titleBn
                : facility.title;
            const desc =
              lang === "bn" && "descriptionBn" in facility
                ? facility.descriptionBn
                : facility.description;
            const imageSrc = facilityImageMap[facility.id] ?? facility.image;

            return (
              <div
                key={facility.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`relative aspect-[16/10] rounded-2xl overflow-hidden ring-1 ring-surface-200 shadow-elevated bg-surface-100 group ${
                    isEven ? "" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <span
                    className="w-11 h-11 rounded-xl bg-brand-green-50 text-brand-green-700 ring-1 ring-brand-green-100 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-ink-900 leading-tight">
                    {title}
                  </h3>
                  <p className="text-ink-600 text-base sm:text-lg leading-relaxed">
                    {desc}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={resolveHref("#contact", pathname)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green-700 hover:text-brand-green-900 transition-colors group"
                    >
                      <span>
                        {lang === "bn"
                          ? "বিস্তারিত জানতে যোগাযোগ করুন"
                          : "Inquire about facility"}
                      </span>
                      <RiArrowRightLine
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
