import { MapPin, Phone } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function TopAnnouncementBar() {
  return (
    <div className="bg-navy text-white border-b border-white/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[13px] sm:text-[14px] text-white/90">
          <MapPin
            className="h-3.5 w-3.5 shrink-0 text-turquoise"
            aria-hidden="true"
          />
          <span>
            أولوية التغطية:{" "}
            <strong className="font-semibold text-white">
              التجمع الخامس، العاصمة الإدارية، والشيخ زايد
            </strong>
          </span>
        </div>

        <a
          href={BRAND.phoneTel}
          className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-white transition-colors hover:text-aqua focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded"
          aria-label={`اتصل بأكورا على الرقم ${BRAND.phoneDisplay}`}
        >
          <Phone className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
          <span className="font-latin tracking-wide" dir="ltr">
            {BRAND.phoneDisplay}
          </span>
        </a>
      </div>
    </div>
  );
}
