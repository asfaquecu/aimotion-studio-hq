import { useEffect, useRef, useState } from "react";
import { AlertCircle, Film, RotateCcw } from "lucide-react";

export interface VideoEntry {
  id: string;
  title: string;
  category: string;
  mp4Url: string;
  posterUrl: string;
  label: string;
}

interface VideoCardProps {
  video: VideoEntry;
  index: number;
}

/**
 * Minimal geometric frame motif rendered inside empty 9:16 storyboard slots
 * so each category looks distinct and studio-grade before MP4 files are supplied.
 */
function CategoryStoryboardArt({ id }: { id: string }) {
  switch (id) {
    case "kids-fashion":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="w-24 h-24 text-[#38BDF8]/80"
        >
          <circle cx="60" cy="40" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M36 92C36 74 46.7 64 60 64C73.3 64 84 74 84 92"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M60 14V20M86 40H92M28 40H34M79 21L83 17M37 21L41 17"
            stroke="#2563EB"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "clothing-fashion":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="w-24 h-24 text-[#38BDF8]/80"
        >
          <path
            d="M60 22C60 22 65 22 65 27C65 30.5 60 32 60 35"
            stroke="#2563EB"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M24 54L60 35L96 54H24Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 54V92C36 94.2 37.8 96 40 96H80C82.2 96 84 94.2 84 92V54"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "couple-fashion":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="w-24 h-24 text-[#38BDF8]/80"
        >
          <circle cx="48" cy="60" r="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="72" cy="60" r="24" stroke="#2563EB" strokeWidth="1.5" />
          <path
            d="M60 44V76"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.6"
          />
        </svg>
      );
    case "toys-games":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="w-24 h-24 text-[#38BDF8]/80"
        >
          <path
            d="M60 24L90 41V75L60 92L30 75V41L60 24Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M30 41L60 58L90 41M60 58V92"
            stroke="#2563EB"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "beauty-cosmetics":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="w-24 h-24 text-[#38BDF8]/80"
        >
          <rect
            x="44"
            y="42"
            width="32"
            height="54"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="52"
            y="24"
            width="16"
            height="18"
            rx="2"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
          <path
            d="M52 64H68"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="60" cy="76" r="3" fill="#38BDF8" opacity="0.7" />
        </svg>
      );
    default:
      return <Film className="w-16 h-16 text-[#38BDF8]/70" strokeWidth={1.25} />;
  }
}

export function VideoCard({ video, index }: VideoCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldAttachSource, setShouldAttachSource] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const trimmedMp4 = video.mp4Url.trim();
  const trimmedPoster = video.posterUrl.trim();
  const hasVideoSource = trimmedMp4.length > 0;
  const formattedIndex = String(index + 1).padStart(2, "0");

  useEffect(() => {
    if (!hasVideoSource || shouldAttachSource) return;

    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldAttachSource(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldAttachSource(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasVideoSource, shouldAttachSource]);

  const handleRetry = () => {
    setHasError(false);
    setRetryToken((prev) => prev + 1);
    requestAnimationFrame(() => {
      videoRef.current?.load();
    });
  };

  return (
    <article
      ref={cardRef}
      className="group flex flex-col rounded-xl bg-[#0D1117] border border-white/10 overflow-hidden transition-colors duration-200 hover:border-[#2563EB]/60"
    >
      {/* Strict 9:16 vertical media frame — zero overlays blocking native video controls */}
      <div className="relative aspect-[9/16] w-full bg-[#050C1B] overflow-hidden">
        {hasVideoSource && !hasError ? (
          shouldAttachSource ? (
            <video
              key={`${video.id}-${retryToken}`}
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster={trimmedPoster || undefined}
              onError={() => setHasError(true)}
              aria-label={`${video.title} commercial sample video`}
              className="w-full h-full object-contain bg-[#050C1B]"
            >
              <source src={trimmedMp4} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0A1A36] to-[#060C18]">
              {trimmedPoster ? (
                <img
                  src={trimmedPoster}
                  alt={`${video.title} preview poster`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              ) : (
                <>
                  <CategoryStoryboardArt id={video.id} />
                  <p className="mt-4 text-xs text-[#94A3B8]">
                    Loading video preview on scroll
                  </p>
                </>
              )}
            </div>
          )
        ) : hasVideoSource && hasError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0A1A36] via-[#07152E] to-[#090F1A]">
            <AlertCircle
              className="w-9 h-9 text-[#38BDF8]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="mt-4 text-sm font-medium text-white">
              Video could not be loaded
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] max-w-[22ch]">
              Please verify the MP4 URL in <span className="text-white/90">videos.js</span> or check your connection.
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Retry Video
            </button>
          </div>
        ) : (
          <div className="w-full h-full relative flex flex-col justify-between p-5 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.22)_0%,_rgba(7,21,46,0.96)_48%,_rgba(9,13,22,1)_100%)]">
            {/* Subtle viewfinder corner framing guides */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-white/[0.06] rounded-md"
            >
              <span className="absolute -top-px -left-px w-3.5 h-3.5 border-t border-l border-[#38BDF8]/65 rounded-tl-sm" />
              <span className="absolute -top-px -right-px w-3.5 h-3.5 border-t border-r border-[#38BDF8]/65 rounded-tr-sm" />
              <span className="absolute -bottom-px -left-px w-3.5 h-3.5 border-b border-l border-[#38BDF8]/65 rounded-bl-sm" />
              <span className="absolute -bottom-px -right-px w-3.5 h-3.5 border-b border-r border-[#38BDF8]/65 rounded-br-sm" />
            </div>

            <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-[#94A3B8] tabular-nums-strict px-1 pt-1">
              <span>Reel {formattedIndex}</span>
              <span>9:16 Vertical</span>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center px-3">
              <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <CategoryStoryboardArt id={video.id} />
              </div>
              <p className="mt-5 font-display text-lg font-semibold text-white leading-snug">
                {video.title}
              </p>
              <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed max-w-[23ch]">
                Replaceable video slot. Connect your MP4 URL in{" "}
                <code className="text-[#38BDF8] font-mono text-[11px]">
                  videos.js
                </code>
                .
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-center pb-1">
              <span className="text-[11px] tracking-[0.06em] text-[#94A3B8]">
                Native HTML5 Player Ready
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Clean card footer with unboxed typographic metadata */}
      <div className="p-4 sm:p-5 flex flex-col gap-1.5 border-t border-white/[0.08] bg-[#0D1117]">
        <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.06em] text-[#38BDF8]">
          <span>{video.label}</span>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-white leading-snug">
            {video.title}
          </h3>
          <span className="text-xs text-[#94A3B8] shrink-0">
            {video.category}
          </span>
        </div>
      </div>
    </article>
  );
}
