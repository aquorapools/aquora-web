"use client";

import { useEffect, useState } from "react";
import { ArrowUpLeft, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_LINKS, getWhatsAppUrl } from "@/lib/constants";

interface NavbarProps {
  hasPrimaryLogoPng?: boolean;
}

export function Navbar({ hasPrimaryLogoPng = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappHref = getWhatsAppUrl(
    "مرحباً أكورا، أرغب في حجز معاينة لحمام السباحة."
  );

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b transition-[box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-silver/80 shadow-[0_10px_30px_-18px_rgba(9,44,69,0.22)]"
          : "border-silver/70"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="AQUORA - الصفحة الرئيسية"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded-lg"
        >
          <BrandLogo
            variant="primary"
            hasPrimaryLogoPng={hasPrimaryLogoPng}
          />
        </a>

        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1.5 text-[15px] font-medium text-navy transition-colors duration-200 hover:text-navy/75 after:content-[''] after:absolute after:bottom-0 after:start-0 after:h-[2px] after:w-0 after:bg-turquoise after:transition-all after:duration-300 hover:after:w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-turquoise px-5 py-2.5 text-[15px] font-medium text-navy shadow-[0_8px_20px_-10px_rgba(22,184,196,0.75)] transition-all duration-200 hover:bg-aqua hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          >
            <span>احجز معاينة</span>
            <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-silver p-2 text-navy transition-colors hover:border-turquoise hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-silver/80 bg-white px-4 pb-6 pt-3 shadow-[0_18px_36px_-18px_rgba(9,44,69,0.2)]">
          <nav
            aria-label="التنقل للهاتف"
            className="flex flex-col divide-y divide-silver/50"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-[16px] font-medium text-navy transition-colors hover:text-navy/70"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-turquoise px-5 py-3 text-[15px] font-medium text-navy transition-colors hover:bg-aqua"
          >
            <span>احجز معاينة</span>
            <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}
