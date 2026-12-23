import {
  NAV_ITEMS,
  PHONE_DISPLAY,
  WHATSAPP_CONTACT_URL,
} from "../Config/studio";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="w-full bg-[#0D1117] border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <a
            href="#home"
            aria-label="AIMOTION Studio HQ — Back to top"
            className="inline-flex items-center w-fit rounded-md py-1"
          >
            <BrandLogo size="md" />
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#25D366] transition-colors whitespace-nowrap w-fit tabular-nums-strict"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
            <span>{PHONE_DISPLAY}</span>
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-[#94A3B8]">
          <p>© 2026 AIMOTION Studio HQ. All rights reserved.</p>
          <p>Commercial Video Production · Bring Your Ideas To Life.</p>
        </div>
      </div>
    </footer>
  );
}
