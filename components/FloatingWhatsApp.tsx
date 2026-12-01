import { getWhatsAppUrl } from "@/lib/constants";

export function FloatingWhatsApp() {
  const whatsappHref = getWhatsAppUrl(
    "مرحباً فريق أكورا، أرغب في الاستفسار وحجز معاينة لحمام السباحة."
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل مع أكورا عبر واتساب"
      className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 inline-flex items-center gap-2.5 rounded-xl border border-navy/15 bg-turquoise px-4 py-3 text-navy shadow-[0_16px_36px_-12px_rgba(9,44,69,0.45)] transition-all duration-200 hover:bg-aqua hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-turquoise">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.87-9.9 9.87Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </span>
      <span className="hidden sm:inline text-[14px] font-medium text-navy">
        تواصل واتساب
      </span>
    </a>
  );
}
