"use client";

import { motion } from "framer-motion";

/**
 * Latest Trends — curated headlines on Nigerian agriculture & livestock.
 * Summaries are paraphrased; each card links out to the original source.
 * Refreshed: June 2026. Swap this array for a live CMS/RSS feed in production.
 */
const TRENDS = [
  {
    category: "Livestock",
    date: "Apr 2026",
    title: "FG targets a $74bn livestock economy by 2035",
    summary:
      "The Federal Ministry of Livestock Development unveiled a 10-point growth strategy focused on feed and fodder, animal health, genetics, financing and market infrastructure — backed by public-private partnerships and technology adoption.",
    source: "Vanguard",
    href: "https://www.vanguardngr.com/2026/04/how-nigeria-can-unlock-74bn-livestock-economy-maiha/",
    accent: "from-forest to-leaf",
  },
  {
    category: "AgriTech",
    date: "2026",
    title: "AI + satellite imagery becomes the new 'extension worker'",
    summary:
      "Smallholder farmers are increasingly monitoring crop health from space, shifting from reacting to problems to predicting them weeks ahead — one of the biggest agritech trends reshaping Nigerian farms this year.",
    source: "CropSense AI",
    href: "https://www.cropsense.africa/blog/agritech-trends-transforming-nigerian-agriculture",
    accent: "from-navy to-forest",
  },
  {
    category: "Funding",
    date: "2026",
    title: "Heifer's AYuTe Nigeria backs youth agritech with $40,000",
    summary:
      "Heifer International expanded its national programme supporting youth-led, climate-smart agritech startups, with finalists pitching farmer-ready solutions for a share of the grant pool.",
    source: "AgroTech Space",
    href: "https://agrotech.space/2026/01/29/heifer-ayute-nigeria-2026-climate-smart/",
    accent: "from-sunset to-leaf",
  },
  {
    category: "Policy",
    date: "Apr 2026",
    title: "Kogi opens bids for new livestock breeding centres & markets",
    summary:
      "A state-backed livestock project invited bids for breeding centres, slaughterhouses and markets aimed at boosting productivity and raising food-safety standards across the value chain.",
    source: "Punch",
    href: "https://punchng.com/tags/agriculture/",
    accent: "from-forest to-navy",
  },
  {
    category: "Sustainability",
    date: "2026",
    title: "Nigeria warned it loses 24m tonnes of topsoil yearly",
    summary:
      "Government officials flagged erosion and land degradation as a serious threat to food security and climate resilience, pushing renewed interest in climate-smart and soil-intelligence tools.",
    source: "News Agency of Nigeria",
    href: "https://nannews.ng/category/agriculture/",
    accent: "from-leaf to-sunset",
  },
  {
    category: "Trade",
    date: "2026",
    title: "Blockchain traceability opens premium export markets",
    summary:
      "As global buyers tighten quality and deforestation rules, digital tagging and blockchain traceability are helping Nigerian produce meet international standards and command higher prices abroad.",
    source: "CropSense AI",
    href: "https://www.cropsense.africa/blog/agritech-trends-transforming-nigerian-agriculture",
    accent: "from-navy to-leaf",
  },
];

const TICKER = [
  "🐄 Livestock sector eyes $74bn by 2035",
  "🛰️ AI + satellite crop monitoring goes mainstream",
  "🌱 $40k in youth agritech grants up for grabs",
  "🏗️ New breeding centres & markets in the pipeline",
  "🌍 Soil health rises up the national agenda",
  "🔗 Blockchain traceability unlocks export premiums",
];

const card = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function LatestTrends() {
  const tickerLoop = [...TICKER, ...TICKER];

  return (
    <section id="trends" className="relative overflow-hidden bg-cream py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-mesh opacity-70" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-forest">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-sunset" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sunset" />
            </span>
            Latest Trends
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Nigerian Agriculture, <span className="text-gradient">Right Now</span>
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            The headlines shaping farming, livestock and agribusiness across Nigeria and Africa — curated for the AgroSphere community.
          </p>
        </motion.div>
      </div>

      {/* Live ticker */}
      <div className="marquee relative my-12 overflow-hidden border-y border-forest/10 bg-navy py-3">
        <span className="absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-sunset px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">
          Live
        </span>
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-20 bg-gradient-to-l from-navy to-transparent" />
        <div className="marquee-track flex w-max animate-scroll-x-fast gap-10 pl-24 text-sm font-medium text-white/80">
          {tickerLoop.map((t, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap">
              {t}
              <span className="text-leaf">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TRENDS.map((t) => (
            <motion.a
              key={t.title}
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={card}
              whileHover={{ y: -6 }}
              className="glow-hover group relative flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white p-7 shadow-soft transition-shadow hover:shadow-glow"
            >
              <span className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${t.accent} transition-transform duration-500 group-hover:scale-x-100`} />
              <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.accent} opacity-40`} />

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                  {t.category}
                </span>
                <span className="text-xs font-medium text-ink/40">{t.date}</span>
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-navy transition-colors group-hover:text-forest">
                {t.title}
              </h3>
              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink/60">{t.summary}</p>

              <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
                <span className="text-xs font-semibold text-ink/50">Source: {t.source}</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest">
                  Read
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-xs text-ink/40">
          Headlines summarised from public reporting and updated periodically. Links open the original sources.
        </p>
      </div>
    </section>
  );
}
