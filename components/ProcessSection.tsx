import { Reveal } from "@/components/Reveal";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "تواصل عبر واتساب",
    description:
      "راسلنا بموقع الفيلا أو الكمبوند وحالة المسبح لتحديد موعد المعاينة الهندسية المجانية في الوقت المناسب لك.",
  },
  {
    step: "02",
    title: "فحص هندسي للمياه والمعدات",
    description:
      "يقوم فريق أكورا بفحص توازن المياه الكيميائي، حالة الفلاتر الرملية والمضخات، وتحديد متطلبات الصيانة بدقة.",
  },
  {
    step: "03",
    title: "جدول صيانة منتظم",
    description:
      "نضع خطة زيارات دورية منتظمة للحفاظ على نقاء المياه وكفاءة المعدات طوال العام دون انقطاع.",
  },
] as const;

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-20 bg-white py-20 lg:py-28 border-b border-silver/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-silver bg-surface px-3.5 py-1 text-[13px] font-medium text-navy">
              <span
                className="h-1.5 w-1.5 rounded-full bg-turquoise"
                aria-hidden="true"
              />
              <span>خطوات العمل</span>
            </div>
            <h2 className="mt-4 text-[30px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.3] text-navy">
              ثلاث خطوات واضحة لبدء العناية بمسبحك
            </h2>
          </div>
        </Reveal>

        {/* Horizontal Architectural Timeline (Desktop) / Vertical Progression (Mobile) */}
        <div className="relative mt-14 lg:mt-16">
          {/* Desktop horizontal connecting line */}
          <div
            className="pointer-events-none hidden lg:block absolute top-[22px] inset-x-0 h-px bg-gradient-to-l from-turquoise via-silver to-silver/50"
            aria-hidden="true"
          />

          {/* Mobile vertical connecting line */}
          <div
            className="pointer-events-none lg:hidden absolute top-3 bottom-3 start-[15px] w-px bg-gradient-to-b from-turquoise via-silver to-silver/40"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
            {PROCESS_STEPS.map((item, index) => (
              <li key={item.step} className="relative ps-11 lg:ps-0">
                <Reveal delayMs={index * 90}>
                  {/* Timeline Node */}
                  <div className="absolute top-1.5 start-0 lg:static flex items-center gap-4">
                    <span className="relative z-10 flex h-8 w-8 lg:h-11 lg:w-11 items-center justify-center rounded-full border-2 border-turquoise bg-white">
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-navy"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="hidden lg:inline-block h-px w-8 bg-silver" aria-hidden="true" />
                  </div>

                  {/* Sculptural Step Index */}
                  <div className="lg:mt-8 flex items-baseline gap-3">
                    <span
                      className="font-latin text-[40px] sm:text-[48px] font-bold leading-none text-silver"
                      dir="ltr"
                    >
                      {item.step}
                    </span>
                    <span
                      className="h-[2px] w-8 bg-turquoise"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 text-[22px] sm:text-[24px] font-semibold leading-[1.35] text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[16px] sm:text-[17px] font-normal leading-[1.75] text-navy/75">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
