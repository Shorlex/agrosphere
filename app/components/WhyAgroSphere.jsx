"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const FEATURES = [
  { icon: "🌍", title: "Africa-First Design", text: "Built around the unique challenges and opportunities of African agriculture.", color: "bg-forest/10" },
  { icon: "📱", title: "Mobile-First", text: "Works on any device, even in low-connectivity rural areas.", color: "bg-leaf/15" },
  { icon: "🔒", title: "Enterprise Security", text: "Bank-grade security protecting your farm data.", color: "bg-navy/10" },
  { icon: "🤝", title: "Local Support", text: "Nigerian-based support team that understands your context.", color: "bg-sunset/15" },
];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const row = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyAgroSphere() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-contour opacity-[0.04]" />
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 animate-blob rounded-full bg-leaf/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold uppercase tracking-widest text-forest">Why AgroSphere</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Built for Africa, <span className="text-gradient">by Africans</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink/60">
              We don&apos;t adapt foreign tools for African farms — we build from the ground up for how the continent actually works.
            </p>
          </motion.div>

          <motion.div variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="mt-10 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <motion.div
                key={f.title}
                variants={row}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-forest/10 bg-cream p-5 transition-colors hover:border-leaf/60 hover:bg-white"
              >
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${f.color} text-2xl shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                  {f.icon}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{f.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative">
          {/* decorative frame */}
          <div className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border-2 border-leaf/30" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80"
              alt="African farmer using a mobile device in the field"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="animate-float-slow absolute -bottom-6 -left-4 rounded-2xl border border-forest/10 bg-white/95 p-5 shadow-lift backdrop-blur sm:-left-6"
          >
            <div className="font-heading text-3xl font-extrabold text-forest">30%</div>
            <div className="text-xs font-medium text-ink/60">avg. reduction in livestock losses</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
