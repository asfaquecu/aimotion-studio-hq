import { Clapperboard } from "lucide-react";
import { videos } from "../Config/videos.js";
import { WHATSAPP_BASE_URL } from "../Config/studio";
import { VideoCard, type VideoEntry } from "./VideoCard";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function PortfolioSection() {
  const videoList = videos as VideoEntry[];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="w-full bg-[#07152E] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#38BDF8] mb-3">
            Portfolio · 9:16 Commercial Reels
          </p>
          <h2
            id="work-heading"
            className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.12]"
          >
            OUR CREATIVE WORK
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
            From creative concepts to engaging commercial videos — designed to
            make products stand out.
          </p>
        </div>

        {/* 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {videoList.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} />
          ))}

          {/* Balanced 6th CTA card matching portfolio rhythm */}
          <article className="flex flex-col rounded-xl bg-gradient-to-b from-[#0E234A] to-[#0D1117] border border-[#2563EB]/45 overflow-hidden">
            <div className="relative aspect-[9/16] w-full flex flex-col justify-between p-6 sm:p-7">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#38BDF8] tracking-[0.06em]">
                <span>Slot 06</span>
                <span>Next Project</span>
              </div>

              <div className="flex flex-col items-start">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#38BDF8] mb-6">
                  <Clapperboard className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-[1.15]">
                  YOUR PRODUCT COULD BE NEXT.
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                  Send us your product and idea. We&apos;ll turn it into a
                  mobile-first commercial video.
                </p>
              </div>

              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-6 py-3 rounded-lg bg-[#25D366] text-[#041F0F] text-sm font-bold tracking-[0.02em] transition-colors duration-150 hover:bg-[#1EBE5A]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>MESSAGE US</span>
              </a>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-1.5 border-t border-white/[0.08] bg-[#0D1117]">
              <span className="text-[11px] font-medium tracking-[0.06em] text-[#38BDF8]">
                CUSTOM COMMERCIAL PRODUCTION
              </span>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-lg font-semibold text-white leading-snug">
                  Start Your Video
                </span>
                <span className="text-xs text-[#94A3B8] shrink-0">
                  WhatsApp
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
