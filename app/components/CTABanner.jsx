"use client";

import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section id="contact" className="px-5 py-20 lg:px-8 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-forest-dark via-forest to-forest px-6 py-16 text-center shadow-lift sm:px-12 lg:py-20"
      >
        {/* African-inspired geometric pattern */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.13]" aria-hidden="true">
          <defs>
            <pattern id="adinkra" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M28 6 L44 22 L28 38 L12 22 Z" fill="none" stroke="#FAFAF7" strokeWidth="1.5" />
              <circle cx="28" cy="22" r="4" fill="#FAFAF7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#adinkra)" />
        </svg>

        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 animate-blob rounded-full bg-leaf/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 animate-float-slow rounded-full bg-sunset/40 blur-3xl" />

        <div className="relative">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sunset" /> Join the movement
          </span>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Transform Your Agricultural Business?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Join hundreds of farms and ranches already using AgroSphere technology.
          </p>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative mt-9 inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-4 text-base font-bold text-forest shadow-soft"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-leaf/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Get Started Today</span>
            <svg className="relative h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
