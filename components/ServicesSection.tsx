import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SERVICES, getWhatsAppUrl } from "@/lib/constants";

export function ServicesSection() {
  const customPlanHref = getWhatsAppUrl(
    "مرحباً أكورا، أرغب في الاستفسار عن باقات صيانة حمامات السباحة."
  );

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-surface py-20 lg:py-28 border-b border-silver/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-12 border-b border-silver/80">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-silver bg-white px-3.5 py-1 text-[13px] font-medium text-navy">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-turquoise"
                  aria-hidden="true"
                />
                <span>خدماتنا المتكاملة</span>
              </div>
              <h2 className="mt-4 text-[30px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.3] text-navy">
                حلول هندسية شاملة لصيانة ومعالجة وإنشاء حمامات السباحة
              </h2>
            </div>

            <p className="max-w-md text-[16px] sm:text-[17px] leading-[1.7] text-navy/75">
              نغطي جميع جوانب العناية بالمسبح وفق منهجية فنية منظمة تضمن نقاء
              المياه وكفاءة الأنظمة الميكانيكية طوال العام.
            </p>
          </div>
        </Reveal>

        {/* 5 Photographic Architectural Service Cards + 1 Custom Plan Card */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.number} delayMs={index * 70}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-silver/80 bg-white shadow-sm transition-all duration-300 hover:border-turquoise hover:shadow-[0_24px_48px_-20px_rgba(9,44,69,0.18)]">
                {/* Subtle turquoise top highlight bar on hover */}
                <div
                  className="pointer-events-none absolute top-0 inset-x-0 z-10 h-[3px] bg-turquoise scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                {/* Photographic Architectural Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy/10">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute bottom-3.5 start-4 inline-flex items-center rounded-md border border-white/20 bg-navy/70 backdrop-blur-md px-2.5 py-0.5 font-latin text-[13px] font-semibold text-white"
                    dir="ltr"
                  >
                    {service.number}
                  </span>
                </div>

                {/* Clean Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-[21px] sm:text-[23px] font-semibold leading-[1.35] text-navy transition-colors group-hover:text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[16px] font-normal leading-[1.7] text-navy/75">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-silver/60 flex items-center justify-between gap-3">
                    <span
                      className="font-latin text-[12px] font-medium text-navy/55"
                      dir="ltr"
                    >
                      {service.titleEn}
                    </span>
                    <span
                      className="h-1.5 w-6 rounded-full bg-silver transition-colors duration-300 group-hover:bg-turquoise"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* 6th Balanced Card — Deep Ocean Navy Consultation Card */}
          <Reveal delayMs={SERVICES.length * 70}>
            <div className="navy-layered relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-navy p-7 sm:p-8 text-white shadow-[0_20px_48px_-20px_rgba(9,44,69,0.4)]">
              <div>
                <span
                  className="inline-block rounded-full border border-aqua/30 bg-white/10 px-3.5 py-1 font-latin text-[11px] font-semibold tracking-[0.12em] text-aqua uppercase"
                  dir="ltr"
                >
                  TAILORED MAINTENANCE
                </span>
                <h3 className="mt-6 text-[24px] font-semibold leading-[1.35] text-white">
                  خطة صيانة مخصصة لمسبحك
                </h3>
                <p className="mt-4 text-[16px] font-normal leading-[1.7] text-white/80">
                  سواء كنت تحتاج جدول صيانة دوري منتظم، معالجة دقيقة للمياه، أو
                  تجديداً هندسياً متكاملاً — نبدأ بمعاينة فنية واضحة لمسبحك.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <a
                  href={customPlanHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-turquoise px-5 py-3.5 text-[15px] font-medium text-navy transition-all duration-200 hover:bg-aqua"
                >
                  <span>احجز معاينة مجانية الآن</span>
                  <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
