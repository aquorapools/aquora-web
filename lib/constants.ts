export const BRAND = {
  nameEn: "AQUORA",
  nameAr: "أكورا لصيانة وإنشاء حمامات السباحة",
  shortNameAr: "أكورا لحمامات السباحة",
  tagline: "Pool Care & Construction",
  phoneDisplay: "01090880562",
  phoneTel: "tel:+201090880562",
  whatsappBase: "https://wa.me/201090880562",
  facebookName: "Aquora - أكورا لحمامات السباحة",
  facebookUrl:
    "https://www.facebook.com/search/top?q=Aquora%20-%20%D8%A3%D9%83%D9%88%D8%B1%D8%A7%20%D9%84%D8%AD%D9%85%D8%A7%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B3%D8%A8%D8%A7%D8%AD%D8%A9",
  instagramHandle: "@aquorapools.eg",
  instagramUrl: "https://www.instagram.com/aquorapools.eg/",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "مرحباً فريق أكورا، أرغب في حجز معاينة هندسية مجانية لحمام السباحة.";
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(
    message ?? defaultMessage
  )}`;
}

export const NAV_LINKS = [
  { label: "خدماتنا", href: "#services" },
  { label: "لماذا أكورا", href: "#why-aquora" },
  { label: "خطوات العمل", href: "#process" },
  { label: "مناطق التغطية", href: "#coverage" },
] as const;

export const SERVICES = [
  {
    number: "01",
    title: "الصيانة الدورية والوقائية",
    titleEn: "Periodic & Preventive Maintenance",
    description:
      "زيارات مجدولة منتظمة للحفاظ على كفاءة المسبح ونظافته طوال العام دون انقطاع.",
    image: "/images/service-periodic.jpg",
    imageAlt:
      "حمام سباحة معماري حديث بمياه هادئة ونقية يخضع لبرامج الصيانة الدورية والوقائية",
    icon: "calendar" as const,
  },
  {
    number: "02",
    title: "معالجة وتنقية المياه",
    titleEn: "Water Treatment & Chemical Balancing",
    description:
      "فحص دقيق لنسب الكلور والـ pH والمواد الكيميائية المعتمدة لضمان مياه نقية وآمنة صحياً.",
    image: "/images/service-water-treatment.jpg",
    imageAlt:
      "لقطة قريبة لمياه حمام سباحة صافية ونقية تعكس جودة المعالجة الكيميائية وتوازن المياه",
    icon: "flask" as const,
  },
  {
    number: "03",
    title: "التنظيف العميق والتجهيز",
    titleEn: "Deep Cleaning & Seasonal Startup",
    description:
      "تنظيف الأرضيات والجدران وخط المياه وإعادة تأهيل المسابح المغلقة قبل المواسم.",
    image: "/images/service-deep-clean.jpg",
    imageAlt:
      "درجات وخط مياه حمام سباحة معماري نظيف تماماً بعد التنظيف العميق والتجهيز الموسمي",
    icon: "sparkles" as const,
  },
  {
    number: "04",
    title: "صيانة الأنظمة والمعدات",
    titleEn: "Filtration & Pump Systems",
    description:
      "فحص وإصلاح الفلاتر الرملية، المضخات، لوحات التحكم، وأنظمة الإضاءة المائية.",
    image: "/images/service-filtration.jpg",
    imageAlt:
      "غرفة طلمبات وفلاتر رملية منظمة هندسياً لأنظمة ترشيح وتشغيل حمامات السباحة",
    icon: "gauge" as const,
  },
  {
    number: "05",
    title: "التجديد والإنشاء المتكامل",
    titleEn: "Renovation & Pool Construction",
    description:
      "تنفيذ وتجديد حمامات السباحة وفق أعلى المعايير الهندسية والمعمارية.",
    image: "/images/service-construction.jpg",
    imageAlt:
      "حمام سباحة معماري بتصميم إنفينيتي حديث مدمج مع تراس فيلا حجرية وزجاجية",
    icon: "compass" as const,
  },
] as const;

export const COVERAGE_AREAS = [
  {
    code: "01",
    nameAr: "التجمع الخامس والقاهرة الجديدة",
    nameEn: "New Cairo & Fifth Settlement",
    details:
      "تغطية منتظمة لفيلات وكمبوندات التجمع الخامس والقاهرة الجديدة بجداول زيارات ثابتة.",
  },
  {
    code: "02",
    nameAr: "العاصمة الإدارية الجديدة",
    nameEn: "New Administrative Capital",
    details:
      "فرق صيانة متخصصة لخدمة الفيلات والمجمعات السكنية بالعاصمة الإدارية الجديدة.",
  },
  {
    code: "03",
    nameAr: "الشيخ زايد",
    nameEn: "Sheikh Zayed",
    details:
      "زيارات صيانة دورية وفحص هندسي شامل لحمامات السباحة في الشيخ زايد.",
  },
] as const;
