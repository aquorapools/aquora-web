"use client";

import Image from "next/image";
import { useState } from "react";
import { BRAND } from "@/lib/constants";

interface BrandLogoProps {
  variant?: "primary" | "reversed";
  hasPrimaryLogoPng?: boolean;
}

export function BrandLogo({
  variant = "primary",
  hasPrimaryLogoPng = false,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const showPrimaryPng =
    variant === "primary" && hasPrimaryLogoPng && !imageError;

  if (showPrimaryPng) {
    return (
      <div className="inline-flex items-center min-w-[140px]">
        <Image
          src="/images/logo-primary.png"
          alt={`${BRAND.nameEn} - ${BRAND.nameAr}`}
          width={168}
          height={44}
          className="h-10 w-auto object-contain"
          priority
          onError={() => setImageError(true)}
        />
      </div>
    );
  }

  const isReversed = variant === "reversed";

  return (
    <div className="inline-flex items-center gap-3 min-w-[140px] select-none">
      <svg
        width="46"
        height="29"
        viewBox="0 0 387 242"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M37.2 208.282L177.8 4.28173C179.3 2.18173 180.7 1.08173 183.2 0.881729C195 -0.218271 213.2 -0.0182706 225.2 0.0817294C227.6 0.0817294 228.9 0.28173 231.2 1.18173C233 1.78173 234.2 2.08173 235.2 3.68173L312.1 125.282C300.3 122.582 290.8 119.282 276.2 116.982C262.7 114.782 253.4 115.082 242.2 114.182L213.5 71.2817C210.9 67.6817 208.6 65.5817 206.2 62.8817L159.2 128.982C149.7 138.682 140.3 136.682 128.2 142.982C117.8 148.382 112.7 151.282 103.2 158.082L37.2 208.282ZM380.2 241.882L310.2 241.482C308.6 241.382 307.8 240.582 306.8 239.282C302.1 232.982 296.6 223.382 291.4 216.282C289.7 213.882 288.6 212.782 286.2 210.982C280.9 207.082 277 204.082 270.2 200.782C263.7 197.682 260.3 196.382 253.2 195.082C242.5 193.082 237 192.182 226.2 192.782C212.2 193.482 203.1 196.482 191.7 198.282C195.8 195.882 199 193.582 204.2 191.082C212.4 187.082 216.5 184.882 225.2 181.982C237.8 177.682 245.2 175.782 257.2 173.082C263.5 171.582 266.8 171.282 273.2 170.882C281.6 170.282 285.8 169.982 294.2 170.682C306.7 171.682 313.2 172.582 325.2 175.082C332.2 176.482 336.6 178.782 342.2 180.582L380.2 241.882Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill={isReversed ? "#FFFFFF" : "#092C45"}
        />
        <path
          d="M55.2 238.282C43.2 239.182 37.2 239.382 25.2 238.682C15 238.082 8.3 236.382 0 235.282C8.3 232.182 15.3 230.082 25.2 225.782C34.2 221.882 38.6 219.682 47.2 214.782C56.3 209.682 60.6 206.782 69.2 200.782L120.2 163.982C129.4 157.782 134.2 154.982 144.2 150.282C157.9 143.782 164.9 140.782 179.2 136.082C191.7 131.882 198.2 130.682 211.2 128.182C219.9 126.582 224.4 126.182 233.2 125.782C246 125.382 252.4 125.282 265.2 126.182C276.1 126.882 281.5 127.782 292.2 129.982C302.4 132.082 307.4 133.482 317.2 136.882C326.2 139.982 330.7 141.882 339.2 146.082C345.9 149.482 349.2 151.382 355.2 155.982C363.4 162.382 367.4 165.782 374.6 173.282C379.8 178.782 382.4 183.382 386.2 188.282C373.3 181.882 363 175.382 347.2 168.782C338 164.882 332.9 164.182 323.2 161.782C316.9 160.182 313.7 159.582 307.2 158.782C299.6 157.782 295.8 157.282 288.2 157.282C275.8 157.282 269.5 157.282 257.2 158.782C247.5 159.882 242.6 160.982 233.2 163.782C220.9 167.382 214.9 169.582 203.2 174.782C190.4 180.382 184.4 183.982 172.2 190.782L133.2 213.582C121.5 219.782 115.5 222.682 103.2 227.482C93.9 231.082 89 232.482 79.2 234.682C69.7 236.782 64.9 237.582 55.2 238.282Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#16B8C4"
        />
      </svg>
      <div className="flex flex-col leading-none" dir="ltr">
        <span
          className={`font-latin text-[20px] font-bold tracking-[0.14em] ${
            isReversed ? "text-white" : "text-navy"
          }`}
        >
          {BRAND.nameEn}
        </span>
        <span
          className={`font-latin text-[9.5px] font-medium tracking-[0.08em] uppercase mt-1 ${
            isReversed ? "text-aqua" : "text-navy/65"
          }`}
        >
          {BRAND.tagline}
        </span>
      </div>
    </div>
  );
}
