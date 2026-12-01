import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import "./globals.css";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AQUORA | أكورا لصيانة وإنشاء حمامات السباحة",
  description:
    "أكورا لصيانة وإنشاء حمامات السباحة — دقة هندسية، معالجة كيميائية معتمدة للمياه، وصيانة دورية منتظمة للفلل والكمبوندات في التجمع الخامس، العاصمة الإدارية الجديدة، والشيخ زايد.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexSansArabic.variable} ${manrope.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-white)] text-[var(--color-navy)] font-sans">
        {children}
      </body>
    </html>
  );
}
