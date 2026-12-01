import Image from "next/image";
import { ArrowUpLeft, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";

export function FinalCtaSection() {
  const whatsappHref = getWhatsAppUrl(
    "مرحباً فريق أكورا، أرغب في حجز معاينة هندسية مجانية لحمام السباحة."
  );

  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28 text-white border-b border-white/10">
      {/* Architectural pool twilight backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/engineering-showcase.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(760px circle at 50% 25%, rgba(22, 184, 196, 0.2), transparent 62%), linear-gradient(180deg, rgba(9, 44, 69, 0.88) 0%, rgba(9, 44, 69, 0.78) 50%, rgba(9, 44, 69, 0.94) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span
            className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-navy/60 backdrop-blur-md px-4 py-1.5 font-latin text-[12px] font-semibold tracking-[0.14em] text-aqua uppercase"
            dir="ltr"
          >
            {BRAND.nameEn} • {BRAND.tagline}
          </span>

          <h2 className="mt-6 text-[32px] sm:text-[40px] lg:text-[44px] font-bold leading-[1.25] text-white">
            ابدأ العناية الهندسية الدقيقة بمسبحك اليوم
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[16px] sm:text-[18px] font-normal leading-[1.75] text-white/85">
            تواصل معنا عبر واتساب لتحديد موعد المعاينة الهندسية لمسبحك في التجمع
            الخامس، العاصمة الإدارية الجديدة، أو الشيخ زايد.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-turquoise px-8 py-4 text-[16px] font-medium text-navy shadow-[0_14px_36px_-12px_rgba(22,184,196,0.75)] transition-all duration-200 hover:bg-aqua hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>احجز معاينة مجانية</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={BRAND.phoneTel}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-7 py-4 text-[16px] font-semibold text-white transition-all duration-200 hover:bg-white/20 hover:border-aqua/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
            >
              <Phone className="h-4 w-4 text-aqua" aria-hidden="true" />
              <span className="font-latin" dir="ltr">
                {BRAND.phoneDisplay}
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
