"use client";

import { motion } from "framer-motion";

const STEPS = [
  { n: "01", title: "Sign Up", text: "Create your AgroSphere account in minutes.", icon: "✍️" },
  { n: "02", title: "Choose Your Product", text: "Select the solution that fits your operation.", icon: "🧩" },
  { n: "03", title: "Grow Your Business", text: "Track, manage, and scale with real-time insights.", icon: "📈" },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 animate-blob rounded-full bg-leaf/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }} className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-forest">Getting started</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">How It Works</h2>
          <p className="mt-4 text-lg text-ink/60">Three simple steps from sign-up to a smarter operation.</p>
        </motion.div>

        <div className="relative mt-20">
          {/* connecting line that draws in on scroll */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
            style={{ originX: 0 }}
            className="absolute left-0 right-0 top-[2.75rem] hidden h-1 rounded-full bg-gradient-to-r from-forest via-leaf to-sunset lg:block"
          />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.25 }}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="relative">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-leaf/40" style={{ animationDelay: `${i * 0.5}s` }} />
                  <div className="relative z-10 grid h-[5.5rem] w-[5.5rem] place-items-center rounded-full border-4 border-cream bg-gradient-to-br from-forest to-forest-dark text-3xl shadow-lift transition-transform duration-300 group-hover:scale-110">
                    {s.icon}
                    <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-sunset font-heading text-xs font-bold text-navy">
                      {i + 1}
                    </span>
                  </div>
                </div>
                <h3 className="mt-6 font-heading text-xl font-bold text-navy">{s.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink/60">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
