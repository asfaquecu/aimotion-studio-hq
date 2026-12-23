import { useState } from "react";
import { Check, Copy, Phone } from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  WHATSAPP_CONTACT_URL,
} from "../config/studio";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; fail quietly.
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-[#07152E] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-atmosphere-glow"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-medium tracking-[0.14em] text-[#38BDF8] mb-3">
          Contact
        </p>

        <h2
          id="contact-heading"
          className="font-display font-bold tracking-tight text-white text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.1]"
        >
          LET&apos;S CREATE SOMETHING AMAZING.
        </h2>

        <p className="mt-5 mx-auto text-base sm:text-[17px] leading-relaxed text-[#94A3B8] max-w-[52ch]">
          Have a shop, boutique, product or business to promote? Let&apos;s
          discuss a creative video for your brand.
        </p>

        <div className="mt-9 inline-flex flex-wrap items-center justify-center gap-3 rounded-xl bg-[#0D1117] border border-white/10 px-5 py-3.5">
          <a
            href={PHONE_TEL_URL}
            className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-display font-semibold text-white tabular-nums-strict hover:text-[#38BDF8] transition-colors"
          >
            <Phone className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <span aria-hidden="true" className="hidden sm:inline text-white/20">
            |
          </span>

          <button
            type="button"
            onClick={handleCopyNumber}
            aria-label="Copy contact phone number"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
                <span className="text-[#25D366]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-9 py-4 rounded-lg bg-[#25D366] text-[#041F0F] text-sm sm:text-[15px] font-bold tracking-[0.02em] whitespace-nowrap transition-colors duration-150 hover:bg-[#1EBE5A]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>CHAT ON WHATSAPP</span>
          </a>
        </div>
      </div>
    </section>
  );
}
