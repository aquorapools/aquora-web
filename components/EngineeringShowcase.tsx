import Image from "next/image";
import {
  CalendarCheck2,
  Check,
  FileText,
  FlaskConical,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const ENGINEERING_PILLARS = [
  {
    icon: Wrench,
    title: "دقة هندسية في الفحص والصيانة",
    description:
      "نتعامل مع المسبح كمنظومة متكاملة تشمل كفاءة المضخات، الفلاتر الرملية، لوحات التحكم، وتوازن المياه.",
  },
  {
    icon: FlaskConical,
    title: "معالجة كيميائية معتمدة للمياه",
    description:
      "فحص دقيق لنسب الكلور والـ pH باستخدام مواد معالجة معتمدة للحفاظ على مياه نقية وآمنة صحياً.",
  },
  {
    icon: ShieldCheck,
    title: "فنيون بالزي الرسمي وانضباط كامل",
    description:
      "فريق فني منظم يلتزم بالزي الرسمي ومعايير الخصوصية والنظافة داخل الفيلات والمجمعات السكنية.",
  },
  {
    icon: CalendarCheck2,
    title: "التزام بالمواعيد ووضوح في المتابعة",
    description:
      "زيارات دورية مجدولة بانتظام مع توثيق واضح لحالة المياه والمعدات وملاحظات الصيانة اللازمة.",
  },
] as const;

const SAMPLE_REPORT_NOTES = [
  {
    category: "حالة المياه والتوازن الكيميائي",
    note: "فحص الكلور والـ pH ومستوى صفاء المياه وضبط الجرعة المناسبة.",
  },
  {
    category: "فحص غرفة المعدات والفلترة",
    note: "مراجعة ضغط الفلتر الرملي، كفاءة المضخة، وعمل لوحة التحكم والإضاءة.",
  },
  {
    category: "أعمال النظافة المنفذة",
    note: "تنظيف الأرضيات والجدران وخط المياه وإزالة الشوائب السطحية.",
  },
  {
    category: "توصيات الزيارة القادمة",
    note: "تسجيل أي ملاحظات وقائية مبكرة للحفاظ على كفاءة التشغيل.",
  },
] as const;

export function EngineeringShowcase() {
  return (
    <section
      id="why-aquora"
      className="scroll-mt-20 relative overflow-hidden navy-layered py-20 lg:py-28 text-white border-b border-white/10"
    >
      {/* Subtle architectural dark-pool atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/engineering-showcase.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 44, 69, 0.92) 0%, rgba(9, 44, 69, 0.84) 50%, rgba(9, 44, 69, 0.95) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Right Column (RTL) — Editorial Engineering Standards & 4 Pillars */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-white/5 px-3.5 py-1 text-[13px] font-medium text-aqua">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-turquoise"
                  aria-hidden="true"
                />
                <span>لماذا أكورا • المعايير الهندسية</span>
              </div>

              <h2 className="mt-4 text-[30px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.3] text-white">
                معايير هندسية واضحة للعناية بالمياه وأنظمة التشغيل
              </h2>

              <p className="mt-4 max-w-2xl text-[16px] sm:text-[18px] font-normal leading-[1.75] text-white/80">
                نجمع بين الدقة الهندسية والالتزام التشغيلي لتقديم عناية موثوقة
                لحمامات السباحة الخاصة، بعيداً عن الحلول العشوائية أو الصيانة
                المتقطعة.
              </p>
            </Reveal>

            {/* 4 Engineering Pillars */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ENGINEERING_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delayMs={index * 70}>
                    <div className="h-full rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-sm p-6 transition-colors duration-300 hover:border-turquoise/60 hover:bg-white/[0.07]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-aqua/25 bg-turquoise/15">
                        <Icon
                          className="h-5 w-5 text-aqua"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 text-[20px] font-semibold leading-[1.35] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[15.5px] leading-[1.7] text-white/75">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Dual Architectural Photography Detail Strip */}
            <Reveal delayMs={200}>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/15">
                  <Image
                    src="/images/service-filtration.jpg"
                    alt="غرفة فلاتر ومضخات مسبح منظمة وفق معايير أكورا الهندسية"
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2.5 start-3 text-[12px] font-medium text-white/95">
                    أنظمة الفلترة والمضخات
                  </span>
                </div>

                <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/15">
                  <Image
                    src="/images/service-water-treatment.jpg"
                    alt="صفاء ونقاء مياه حمام السباحة بعد المعالجة الكيميائية المتوازنة"
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2.5 start-3 text-[12px] font-medium text-white/95">
                    معالجة وتوازن المياه
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Left Column (RTL) — Illustrative WhatsApp Post-Visit Report Preview */}
          <div className="lg:col-span-5">
            <Reveal delayMs={120}>
              <div className="rounded-2xl border border-white/15 bg-[#072033]/85 backdrop-blur-md shadow-[0_30px_70px_-24px_rgba(3,16,28,0.85)] overflow-hidden">
                {/* Report Preview Top Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-white/12 bg-white/[0.04] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-aqua/30 bg-turquoise/15">
                      <FileText
                        className="h-5 w-5 text-aqua"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-white">
                        ملخص زيارة الصيانة — أكورا
                      </p>
                      <p className="text-[12px] text-aqua">
                        نموذج توضيحي لمحتوى التقرير عبر واتساب
                      </p>
                    </div>
                  </div>
                  <span
                    className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-latin text-[11px] font-semibold text-white/80"
                    dir="ltr"
                  >
                    SAMPLE
                  </span>
                </div>

                {/* WhatsApp-inspired Structured Service Card */}
                <div className="p-6">
                  <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <span className="text-[13px] font-semibold text-white">
                        ملخص الفحص والمتابعة الدورية
                      </span>
                      <span className="text-[12px] text-aqua">
                        توثيق الزيارة
                      </span>
                    </div>

                    <ul className="mt-4 space-y-3.5">
                      {SAMPLE_REPORT_NOTES.map((item) => (
                        <li
                          key={item.category}
                          className="flex items-start gap-3"
                        >
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-turquoise/20 border border-turquoise/50 text-aqua">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-[14px] font-semibold text-white">
                              {item.category}
                            </p>
                            <p className="mt-0.5 text-[13.5px] leading-[1.6] text-white/75">
                              {item.note}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Illustrative Sample Readings Note */}
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="text-[12px] text-white/65">
                        قراءة استرشادية (pH)
                      </p>
                      <p
                        className="mt-1 font-latin text-[18px] font-bold text-aqua"
                        dir="ltr"
                      >
                        7.4
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="text-[12px] text-white/65">
                        كلور حر استرشادي
                      </p>
                      <p
                        className="mt-1 font-latin text-[18px] font-bold text-aqua"
                        dir="ltr"
                      >
                        1.5 ppm
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-[12px] leading-relaxed text-white/60">
                    * هذه البطاقة نموذج توضيحي لطريقة عرض ملاحظات الفحص والصيانة
                    بعد الزيارة وليست قراءات حية أو نظام مراقبة إلكتروني.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
