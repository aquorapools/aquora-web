import { ArrowUpLeft, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  BRAND,
  COVERAGE_AREAS,
  NAV_LINKS,
  getWhatsAppUrl,
} from "@/lib/constants";

export function Footer() {
  const whatsappHref = getWhatsAppUrl(
    "مرحباً فريق أكورا، أرغب في التواصل بخصوص خدمات حمامات السباحة."
  );

  return (
    <footer className="bg-navy text-white border-t border-silver/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label="AQUORA - العودة لأعلى الصفحة"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded-lg"
            >
              <BrandLogo variant="reversed" />
            </a>
            <p className="mt-5 text-[15.5px] font-normal leading-[1.75] text-white/75">
              {BRAND.nameAr}. نقدم خدمات الصيانة الدورية والوقائية، معالجة
              وتنقية المياه، صيانة الأنظمة والمعدات، والتجديد والإنشاء المتكامل
              وفق أعلى المعايير الهندسية.
            </p>
            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-5 py-2.5 text-[15px] font-medium text-navy transition-colors hover:bg-aqua"
              >
                <span>احجز معاينة</span>
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-[17px] font-semibold leading-[1.35] text-white">
              روابط سريعة
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[15px] text-white/75 transition-colors hover:text-turquoise"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-3">
            <h2 className="text-[17px] font-semibold leading-[1.35] text-white">
              مناطق التغطية
            </h2>
            <ul className="mt-5 space-y-3.5">
              {COVERAGE_AREAS.map((area) => (
                <li
                  key={area.code}
                  className="flex items-start gap-2.5 text-[15px] text-white/75"
                >
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-turquoise"
                    aria-hidden="true"
                  />
                  <span>{area.nameAr}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="text-[17px] font-semibold leading-[1.35] text-white">
              التواصل والحسابات الرسمية
            </h2>

            <div className="mt-5 space-y-4">
              <a
                href={BRAND.phoneTel}
                className="flex items-center gap-3 rounded-xl border border-silver/20 bg-white/[0.04] px-4 py-3 text-white transition-colors hover:border-turquoise hover:text-aqua"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-turquoise"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span className="text-[12px] text-white/65">
                    هاتف وواتساب مباشر
                  </span>
                  <span
                    className="font-latin text-[16px] font-semibold"
                    dir="ltr"
                  >
                    {BRAND.phoneDisplay}
                  </span>
                </div>
              </a>

              <div className="space-y-3 pt-1">
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[14px] text-white/80 transition-colors hover:text-turquoise"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0 text-turquoise"
                    aria-hidden="true"
                  >
                    <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.35v3.2h2.8V21h3.35Z" />
                  </svg>
                  <span>{BRAND.facebookName}</span>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[14px] text-white/80 transition-colors hover:text-turquoise"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-turquoise"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span className="font-latin font-medium" dir="ltr">
                    {BRAND.instagramHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-silver/20 pt-6 text-[13px] text-white/65 sm:flex-row">
          <p>
            © <span className="font-latin">2026</span> {BRAND.nameAr}. جميع
            الحقوق محفوظة.
          </p>
          <p
            className="font-latin text-[12px] tracking-[0.12em] text-aqua/90 uppercase"
            dir="ltr"
          >
            AQUORA — POOL CARE &amp; CONSTRUCTION
          </p>
        </div>
      </div>
    </footer>
  );
}
