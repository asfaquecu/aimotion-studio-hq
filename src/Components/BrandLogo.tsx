import { useState } from "react";
import { BRAND_NAME, LOGO_ASSET_URL } from "../Config/studio";

interface BrandLogoProps {
  /** Override the centralized logo asset URL if needed. */
  src?: string;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Replaceable brand mark component for AIMOTION Studio HQ.
 *
 * When `LOGO_ASSET_URL` in `src/config/studio.ts` (or the `src` prop) is set
 * to your original uploaded logo image, it renders faithfully using
 * `object-contain` without cropping, distortion, or redesign.
 * Until then, it displays a clean, replaceable temporary geometric monogram.
 */
export function BrandLogo({
  src = LOGO_ASSET_URL,
  size = "md",
  className = "",
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(src) && !imageError;

  const markDimensions = size === "sm" ? "w-8 h-8" : "w-9 h-9";
  const textClass =
    size === "sm"
      ? "text-[15px] font-semibold tracking-tight"
      : "text-[17px] font-semibold tracking-tight";

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={`${BRAND_NAME} logo`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`${markDimensions} object-contain shrink-0`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${markDimensions} shrink-0 rounded-lg bg-[#0D2044] border border-[#2563EB]/45 flex items-center justify-center`}
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path
              d="M7 24L15.1 7.2C15.5 6.4 16.5 6.4 16.9 7.2L25 24"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 15.8L20.4 19.2L14 22.6V15.8Z"
              fill="#38BDF8"
            />
          </svg>
        </span>
      )}
      <span
        className={`${textClass} font-display text-white whitespace-nowrap shrink-0`}
      >
        {BRAND_NAME}
      </span>
    </span>
  );
}
