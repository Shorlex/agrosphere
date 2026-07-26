"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

const STATS = [
  { value: 500, suffix: "+", label: "Farms", icon: "🚜" },
  { value: 10000, suffix: "+", label: "Animals Tracked", icon: "🐄" },
  { value: 3, suffix: "", label: "Countries", icon: "🌍" },
  { value: 99.9, suffix: "%", label: "Uptime", decimals: 1, icon: "⚡" },
];

function Counter({ value, suffix, decimals = 0, start }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [start, value]);
  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString("en-US");
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-navy">
      {/* animated aurora */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-hero-grid [background-size:32px_32px]" />
      <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 animate-blob rounded-full bg-forest/40 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 animate-float-slow rounded-full bg-sunset/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 animate-blob rounded-full bg-leaf/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-5 py-16 lg:grid-cols-4 lg:divide-x lg:divide-white/10 lg:px-8">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 26 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col items-center px-2 text-center"
          >
            <span className="mb-3 text-2xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-125">
              {s.icon}
            </span>
            <div className="font-heading text-4xl font-extrabold tracking-tight text-leaf sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} start={inView} />
            </div>
            <div className="mt-2 text-sm font-medium uppercase tracking-wider text-white/60">
              {s.label}
            </div>
            <span className="mt-3 h-0.5 w-8 rounded-full bg-sunset/50 transition-all duration-300 group-hover:w-14 group-hover:bg-sunset" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
