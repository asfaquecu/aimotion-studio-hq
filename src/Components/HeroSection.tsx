
import { useState } from "react";
import { ArrowDownRight, Code2 } from "lucide-react";
import {
  BRAND_TAGLINE,
  STUDIO_MEDIA,
  WHATSAPP_HERO_URL,
} from "../Config/studio";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full min-h-[calc(100svh-4rem)] lg:min-h-[680px] flex items-center overflow-hidden bg-[#07152E]"
    >
      {/* Background cinematography image */}
      <div aria-hidden="true" className="absolute inset-0">
        {!imageError ? (
          <img
            src={STUDIO_MEDIA.heroStudio}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0B224B] via-[#07152E] to-[#0D1117]" />
        )}
        <div className="absolute inset-0 studio-hero-scrim" />
        <div className="absolute inset-0 studio-atmosphere-glow" />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#38BDF8] mb-5">
            AIMOTION Studio HQ · VIDEO PRODUCTION & APP DEVELOPMENT
          </p>

          <h1
            id="hero-heading"
            className="font-display font-bold tracking-tight text-white text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.06]"
          >
            {BRAND_TAGLINE}
          </h1>

          <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-white/90 leading-snug max-w-[34ch]">
            Creative Videos. Smart Business Applications. Digital Solutions.
          </p>

          <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#94A3B8] max-w-[56ch]">
            AI-powered commercial videos and custom, mobile-friendly business
            applications designed to help shops, organizations and growing
            businesses build their digital presence and manage their operations.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={WHATSAPP_HERO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-lg bg-[#25D366] text-[#041F0F] text-sm font-bold tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#1EBE5A]"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>MESSAGE US ON WHATSAPP</span>
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg border border-white/25 bg-white/[0.04] text-white text-sm font-semibold tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-white/10 hover:border-white/40"
            >
              <span>EXPLORE VIDEO PORTFOLIO</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#apps"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg border border-[#38BDF8]/50 bg-[#2563EB]/15 text-white text-sm font-semibold tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB]/30"
            >
              <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>EXPLORE BUSINESS APPS</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
