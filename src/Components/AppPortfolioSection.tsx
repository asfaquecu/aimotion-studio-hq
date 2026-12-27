
import {
  Activity,
  GraduationCap,
  Store,
  ShoppingBag,
  ArrowUpRight,
  Code2,
  Database,
  LayoutDashboard,
} from "lucide-react";

const APP_PROJECTS = [
  {
    number: "01",
    title: "Hospital & Diagnostic Management",
    category: "Healthcare Management",
    description:
      "A connected management platform concept for private hospitals and diagnostic centres, designed to organize everyday administrative workflows.",
    icon: Activity,
    features: [
      "Patient and appointment management",
      "Doctor and department records",
      "Diagnostic test and report workflows",
      "Administrative dashboard",
    ],
  },
  {
    number: "02",
    title: "University Department Portal",
    category: "Academic Management",
    description:
      "A dedicated department management portal concept for organizing academic information and departmental activities across Honours and Master's programmes.",
    icon: GraduationCap,
    features: [
      "Student and academic records",
      "Honours and Master's programme sections",
      "Course and result management",
      "Department notices and administration",
    ],
  },
  {
    number: "03",
    title: "Smart Shop Manager",
    category: "Retail Management",
    description:
      "A mobile-friendly retail management system concept for boutiques, clothing shops, toy stores, cosmetics shops and other retailers.",
    icon: Store,
    features: [
      "Products, sizes and colour variants",
      "Stock and inventory management",
      "Sales and customer records",
      "Business overview dashboard",
    ],
  },
  {
    number: "04",
    title: "Online Store & Ordering Platform",
    category: "E-commerce Solution",
    description:
      "A customizable online storefront concept that helps businesses display products, receive customer orders and manage orders from one place.",
    icon: ShoppingBag,
    features: [
      "Online product catalogue",
      "Shopping cart and order placement",
      "Order management dashboard",
      "Mobile-friendly customer experience",
    ],
  },
];

export function AppPortfolioSection() {
  return (
    <section
      id="apps"
      className="relative w-full overflow-hidden bg-[#0D1117] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
            <Code2 size={15} />
            Digital Solutions
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Business Apps Built Around{" "}
            <span className="text-cyan-400">Your Needs</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
            We develop customized, mobile-friendly web applications that help
            businesses and organizations manage their operations, information
            and everyday workflows more efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {APP_PROJECTS.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#111B2B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-950/20 sm:p-8"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    Under Development
                  </span>
                </div>

                <div className="mb-3">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                    {project.title}
                  </h3>
                </div>

                <p className="mb-6 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mb-7 flex-1">
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200">
                    <LayoutDashboard size={16} className="text-cyan-400" />
                    Planned Features
                  </div>

                  <ul className="space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-xs text-slate-500">
                      <Database size={14} />
                      Sample application planned
                    </span>

                    <span className="flex items-center gap-1 text-xs font-semibold text-cyan-300">
                      Coming Soon
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-blue-950/50 to-cyan-950/30 p-7 text-center sm:p-10">
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            Need a Custom Business Application?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Tell us about your business, organization or workflow. We can
            discuss a customized application designed around your requirements.
          </p>

          <a
            href="https://wa.me/8801773079065?text=Hi%20AIMOTION%20Studio%20HQ%2C%20I%27m%20interested%20in%20a%20custom%20business%20application."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-[#07152E] transition-colors hover:bg-cyan-300"
          >
            Discuss Your App
            <ArrowUpRight size={17} />
          </a>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          These are planned sample application concepts. Interactive demos
          will be added as they are developed. No real customer or business
          data is used.
        </p>
      </div>
    </section>
  );
}

