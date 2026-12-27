
import {
  Film,
  LayoutGrid,
  ShoppingBag,
  SlidersHorizontal,
  Code2,
  PanelsTopLeft,
} from "lucide-react";

const SERVICES = [
  {
    number: "01",
    title: "Commercial Video Ads",
    description:
      "Short-form promotional videos for Facebook Reels, Instagram Reels, YouTube Shorts and TikTok.",
    Icon: Film,
  },
  {
    number: "02",
    title: "Product Showcases & Boutique Promos",
    description:
      "Product-focused commercial videos for clothing shops, boutiques, cosmetics, toys and other retail businesses.",
    Icon: ShoppingBag,
  },
  {
    number: "03",
    title: "Video Editing & Enhancement",
    description:
      "Professional editing, transitions, colour correction, captions and suitable video enhancement.",
    Icon: SlidersHorizontal,
  },
  {
    number: "04",
    title: "Social Media Creatives",
    description:
      "Promotional graphics, thumbnails and visual content for business social media pages.",
    Icon: LayoutGrid,
  },
  {
    number: "05",
    title: "Custom Business App Development",
    description:
      "Custom, mobile-friendly web applications designed around the specific needs and workflows of shops, organizations, institutions and growing businesses.",
    Icon: Code2,
  },
  {
    number: "06",
    title: "Business Management Systems",
    description:
      "Digital solutions for inventory, sales, customer management, online ordering, appointments, administration and business dashboards.",
    Icon: PanelsTopLeft,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#07152E] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#38BDF8] mb-3">
            Services
          </p>
          <h2
            id="services-heading"
            className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.12]"
          >
            WHAT WE CREATE
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SERVICES.map(({ number, title, description, Icon }) => (
            <article
              key={number}
              className="rounded-xl bg-[#0D1117] border border-white/10 p-7 sm:p-8 flex flex-col gap-5 transition-colors duration-200 hover:border-[#2563EB]/55"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#07152E] border border-[#2563EB]/40 text-[#38BDF8]">
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-xs font-medium tracking-[0.08em] text-[#94A3B8] tabular-nums-strict">
                  {number}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-white leading-snug">
                  {title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#94A3B8]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
