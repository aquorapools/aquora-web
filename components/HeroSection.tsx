import Image from "next/image";
import {
  ArrowDown,
  ArrowUpLeft,
  CalendarClock,
  FlaskConical,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";

const TRUST_BADGES = [
  {
    icon: FlaskConical,
    label: "معالجة كيميائية معتمدة",
  },
  {
    icon: CalendarClock,
    label: "التزام بالمواعيد",
  },
  {
    icon: ShieldCheck,
    label: "فنيون بالزي الرسمي",
  },
] as const;

const SAMPLE_WATER_SPECS = [
  {
    label: "نطاق الحموضة المستهدف",
    value: "7.2 – 7.6",
    unit: "pH",
  },
  {
    label: "الكلور الحر القياسي",
    value: "1.0 – 2.0",
    unit: "ppm",
  },
  {
    label: "فحص الفلتر والمضخة",
    value: "دوري",
    unit: "مع كل زيارة",
  },
] as const;

export function HeroSection() {
  const whatsappHref = getWhatsAppUrl(
    "مرحباً أكورا، أرغب في حجز معاينة هندسية مجانية لحمام السباحة."
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy text-white border-b border-silver/30"
    >
      {/* Full-bleed Art-Directed Architectural Pool Photography */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-pool.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.01]"
        />
        {/* Multi-layered Deep Ocean Navy RTL gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(270deg, rgba(9, 44, 69, 0.94) 0%, rgba(9, 44, 69, 0.84) 44%, rgba(9, 44, 69, 0.46) 76%, rgba(9, 44, 69, 0.28) 100%)",
          }}
        />
        {/* Subtle bottom depth vignette & restrained aquatic turquoise glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(640px circle at 82% 24%, rgba(22, 184, 196, 0.16), transparent 60%), linear-gradient(180deg, rgba(9, 44, 69, 0.22) 0%, transparent 35%, rgba(9, 44, 69, 0.72) 100%)",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Right Side (RTL Start) — Primary Editorial Arabic Content */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-navy/60 backdrop-blur-md px-4 py-1.5 text-[13px] sm:text-[14px] font-medium text-white/95">
              <span
                className="h-2 w-2 rounded-full bg-turquoise"
                aria-hidden="true"
              />
              <span>{BRAND.nameAr}</span>
              <span
                className="hidden sm:inline-block h-3.5 w-px bg-white/25"
                aria-hidden="true"
              />
              <span
                className="hidden sm:inline font-latin text-[11px] font-semibold tracking-[0.14em] text-aqua uppercase"
                dir="ltr"
              >
                {BRAND.tagline}
              </span>
            </div>

            <h1 className="mt-6 text-[36px] sm:text-[46px] lg:text-[56px] font-bold leading-[1.2] text-white">
              عناية هندسية دقيقة بمسبحك ومعالجة احترافية للمياه
            </h1>

            <p className="mt-6 max-w-2xl text-[16px] sm:text-[18px] font-normal leading-[1.75] text-white/85">
              نقدّم برامج الصيانة الدورية والوقائية، ومعالجة المياه الكيميائية
              المعتمدة، وصيانة أنظمة الفلترة والمضخات لفيلات وكمبوندات التجمع
              الخامس، العاصمة الإدارية الجديدة، والشيخ زايد.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-turquoise px-7 py-3.5 text-[15px] sm:text-[16px] font-medium text-navy shadow-[0_14px_34px_-12px_rgba(22,184,196,0.75)] transition-all duration-200 hover:bg-aqua hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>احجز معاينة مجانية</span>
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-7 py-3.5 text-[15px] sm:text-[16px] font-medium text-white transition-all duration-200 hover:bg-white/20 hover:border-aqua/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
              >
                <span>استكشف خدماتنا</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Trust Badges */}
            <div className="mt-12 grid w-full grid-cols-1 gap-3 pt-8 border-t border-white/15 sm:grid-cols-3">
              {TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-navy/55 backdrop-blur-md px-4 py-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-aqua/30 bg-turquoise/15">
                      <Icon
                        className="h-4 w-4 text-aqua"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-[14px] font-medium text-white/95 leading-snug">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left Side (RTL End) — Compact Floating Glassmorphism Technical Accent */}
          <div className="lg:col-span-5 xl:col-span-5 flex lg:justify-end">
            <aside
              aria-label="نموذج استرشادي لمعايير الفحص الفني"
              className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#092C45]/75 backdrop-blur-md p-5 sm:p-6 shadow-[0_28px_64px_-22px_rgba(4,20,34,0.7)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                <div>
                  <p className="text-[14px] font-semibold text-white">
                    معايير الفحص الهندسي
                  </p>
                  <p className="mt-0.5 text-[12px] text-aqua/90">
                    قيم استرشادية لنموذج الفحص الفني
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-aqua/30 bg-white/5">
                  <SlidersHorizontal
                    className="h-4 w-4 text-turquoise"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="mt-4 divide-y divide-white/10">
                {SAMPLE_WATER_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                  >
                    <span className="text-[13.5px] text-white/80">
                      {spec.label}
                    </span>
                    <div className="text-end">
                      <span
                        className="font-latin text-[15px] font-bold text-white"
                        dir="ltr"
                      >
                        {spec.value}
                      </span>{" "}
                      <span
                        className="font-latin text-[11.5px] font-medium text-aqua"
                        dir="ltr"
                      >
                        {spec.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between gap-2 text-[11.5px] text-white/65">
                <span>* قيم توضيحية غير مباشرة لمعايير التوازن</span>
                <span className="font-latin font-semibold text-aqua/90" dir="ltr">
                  AQUORA SPEC
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
