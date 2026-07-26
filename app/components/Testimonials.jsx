"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "SmartRUGA transformed how we manage our 500-head cattle ranch in Kaduna. We reduced losses by 30% in the first quarter.",
    name: "Alhaji Musa Ibrahim",
    role: "Ranch Owner, Kaduna",
    initials: "MI",
    ring: "from-forest to-leaf",
  },
  {
    quote: "Finally, technology built for how we actually farm in Nigeria. The support team speaks our language.",
    name: "Adaeze Okonkwo",
    role: "Farm Manager, Enugu",
    initials: "AO",
    ring: "from-sunset to-leaf",
  },
  {
    quote: "AgroSphere's platform is the missing link between African farmers and modern agribusiness.",
    name: "Emeka Chukwu",
    role: "Agribusiness Consultant, Lagos",
    initials: "EC",
    ring: "from-leaf to-navy",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-sunset">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="m12 2 2.9 6.2 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.7 1.5-6.5-5-4.4 6.6-.6L12 2Z" />
        </svg>
      ))}
    </div>
  );
}

function Card({ t }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:border-leaf/40 hover:bg-white/10 sm:w-[400px]">
      <div className="mb-3 flex items-center justify-between">
        <Stars />
        <span className="text-4xl leading-none text-leaf/60">&ldquo;</span>
      </div>
      <blockquote className="flex-1 text-[15px] leading-relaxed text-white/85">{t.quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${t.ring} font-heading text-sm font-bold text-white`}>
          {t.initials}
        </span>
        <div>
          <div className="font-heading text-sm font-bold text-white">{t.name}</div>
          <div className="text-xs text-white/55">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="grain relative overflow-hidden bg-navy py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 animate-blob rounded-full bg-forest/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 animate-float-slow rounded-full bg-leaf/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }} className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-leaf">Voices from the field</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Trusted by African Agribusinesses
          </h2>
        </motion.div>
      </div>

      <div className="marquee group relative mt-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy to-transparent" />
        <div className="marquee-track flex w-max animate-scroll-x gap-6 px-3">
          {loop.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
