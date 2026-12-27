
import { useState } from "react";
import {
  Globe,
  Smartphone,
  Stamp,
  Code2,
  LayoutDashboard,
} from "lucide-react";
import { STUDIO_MEDIA } from "../Config/studio";

const CAPABILITIES = [
  {
    text: "Mobile-first 9:16 commercial videos.",
    Icon: Smartphone,
  },
  {
    text: "Bangla and English voiceovers and text.",
    Icon: Globe,
  },
  {
    text: "Custom video branding with client logos and business details.",
    Icon: Stamp,
  },
  {
    text: "Custom mobile-friendly web applications for businesses and organizations.",
    Icon: Code2,
  },
  {
    text: "Digital management systems for inventory, sales, bookings and business operations.",
    Icon: LayoutDashboard,
  },
];

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-[#0D1117] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[#38BDF8] mb-3">
              About the Studio
            </p>

            <h2
              id="about-heading"
              className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.12]"
            >
              CREATIVITY MEETS TECHNOLOGY.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
              AIMOTION Studio HQ combines AI-assisted commercial video
              production, creative direction and professional editing with
              custom business application development. We help shops,
              organizations, institutions and growing businesses present
              their products, strengthen their digital presence and manage
              their operations through practical digital solutions.
            </p>

            <ul className="mt-8 border-t border-white/10 divide-y divide-white/10">
              {CAPABILITIES.map(({ text, Icon }) => (
                <li key={text} className="py-4 flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#07152E] border border-[#2563EB]/35 text-[#38BDF8] shrink-0">
                    <Icon
                      className="w-4 h-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="text-[15px] font-medium text-white leading-snug">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio visual column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-white/10 bg-[#07152E]">
              {!imageError ? (
                <img
                  src={STUDIO_MEDIA.aboutSuite}
                  alt="AIMOTION Studio HQ commercial video editing and creative production suite"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#0D2044] to-[#07152E]">
                  <p className="font-display text-lg font-medium text-[#94A3B8]">
                    Creative Production & Digital Solutions
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07152E]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
