const STATS = [
  {
    value: "6",
    label: "FACEBOOK PAGES",
    detail: "Active digital communities managed and grown organically over time.",
  },
  {
    value: "136K+",
    label: "COMBINED FOLLOWERS",
    detail: "Built through consistent short-form content and audience-first storytelling.",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full bg-[#0D1117] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#38BDF8] mb-3">
            Social Media Experience
          </p>
          <h2
            id="experience-heading"
            className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.12]"
          >
            REAL EXPERIENCE. ORGANIC GROWTH.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-[#07152E] border border-[#2563EB]/30 p-8 sm:p-10 lg:p-12 flex flex-col justify-between"
            >
              <div className="h-px w-12 bg-[#38BDF8] mb-8" aria-hidden="true" />
              <div>
                <p className="font-display font-bold text-white tabular-nums-strict text-[clamp(3rem,6vw,4.5rem)] leading-none tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-4 font-display text-sm sm:text-base font-semibold tracking-[0.1em] text-[#38BDF8]">
                  {stat.label}
                </p>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#94A3B8] max-w-[42ch]">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#94A3B8] max-w-[68ch]">
          These figures represent AIMOTION Studio HQ&apos;s own organic social
          media experience and audience — they are not client results.
        </p>
      </div>
    </section>
  );
}
