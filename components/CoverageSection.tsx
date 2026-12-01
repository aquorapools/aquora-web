import { ArrowUpLeft, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BRAND, COVERAGE_AREAS, getWhatsAppUrl } from "@/lib/constants";

export function CoverageSection() {
  const whatsappHref = getWhatsAppUrl(
    "مرحباً أكورا، أرغب في التأكد من مواعيد الصيانة المتاحة في منطقتي."
  );

  return (
    <section
      id="coverage"
      className="scroll-mt-20 relative bg-surface py-20 lg:py-28 border-b border-silver/70 overflow-hidden"
    >
      {/* Subtle architectural grid texture */}
      <div
        className="pointer-events-none absolute inset-0 architectural-grid-subtle opacity-70"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Right Side (RTL) — Coverage Areas List */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-silver bg-white px-3.5 py-1 text-[13px] font-medium text-navy">
                  <MapPin
                    className="h-3.5 w-3.5 text-turquoise"
                    aria-hidden="true"
                  />
                  <span>مناطق التغطية</span>
                </div>

                <h2 className="mt-4 text-[30px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.3] text-navy">
                  تغطية مخصصة لأبرز المجمعات السكنية والفيلات
                </h2>

                <p className="mt-4 max-w-xl text-[16px] sm:text-[17px] leading-[1.7] text-navy/75">
                  تركّز فرق أكورا عمليات الصيانة الدورية والمعاينة الهندسية في
                  المناطق الرئيسية التالية لضمان انتظام الجداول وجودة المتابعة.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 rounded-2xl border border-silver/80 bg-white shadow-sm divide-y divide-silver/70 overflow-hidden">
              {COVERAGE_AREAS.map((area, index) => (
                <Reveal key={area.code} delayMs={index * 70}>
                  <div className="flex items-start gap-4 p-6 sm:p-7 transition-colors hover:bg-surface/70">
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-silver/80 bg-aqua/15">
                      <MapPin
                        className="h-5 w-5 text-turquoise"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[20px] sm:text-[22px] font-semibold leading-[1.35] text-navy">
                          {area.nameAr}
                        </h3>
                        <span
                          className="font-latin text-[12px] font-medium text-navy/55"
                          dir="ltr"
                        >
                          {area.nameEn}
                        </span>
                      </div>
                      <p className="mt-2 text-[15.5px] leading-[1.7] text-navy/75">
                        {area.details}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Left Side (RTL) — Deep Ocean Navy Booking / Contact Panel */}
          <div className="lg:col-span-5 flex">
            <Reveal delayMs={120} className="w-full flex">
              <div className="navy-layered flex w-full flex-col justify-between rounded-2xl border border-navy p-7 sm:p-9 text-white shadow-[0_24px_60px_-24px_rgba(9,44,69,0.5)]">
                <div>
                  <span
                    className="inline-block rounded-full border border-aqua/30 bg-white/10 px-3.5 py-1 font-latin text-[11px] font-semibold tracking-[0.14em] text-aqua uppercase"
                    dir="ltr"
                  >
                    DIRECT BOOKING
                  </span>

                  <h3 className="mt-6 text-[26px] sm:text-[30px] font-semibold leading-[1.35] text-white">
                    احجز معاينة هندسية في منطقتك
                  </h3>

                  <p className="mt-4 text-[16px] leading-[1.75] text-white/80">
                    تواصل مع فريق أكورا عبر واتساب أو الهاتف المباشر لتحديد موعد
                    مناسب لفحص المسبح ومناقشة خطة الصيانة الدورية الأنسب لك.
                  </p>

                  {/* Direct Phone Box */}
                  <a
                    href={BRAND.phoneTel}
                    className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-4 transition-colors hover:border-aqua/60 hover:bg-white/[0.08]"
                    aria-label={`اتصل مباشرة على ${BRAND.phoneDisplay}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-aqua/30 bg-turquoise/15">
                        <Phone
                          className="h-4 w-4 text-aqua"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="text-[12px] text-white/70">
                          هاتف وواتساب مباشر
                        </p>
                        <p
                          className="font-latin text-[20px] font-bold text-white"
                          dir="ltr"
                        >
                          {BRAND.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpLeft
                      className="h-4 w-4 text-aqua"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-turquoise px-6 py-4 text-[16px] font-medium text-navy shadow-[0_12px_30px_-10px_rgba(22,184,196,0.7)] transition-all duration-200 hover:bg-aqua"
                  >
                    <span>احجز معاينة مجانية عبر واتساب</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
