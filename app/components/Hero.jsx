"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const ROTATING = ["African Agriculture", "Smart Ranches", "Thriving Farms", "Modern Agribusiness"];

function FloatingLeaf({ className, delay = 0 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true" style={{ animationDelay: `${delay}s` }}>
      <path d="M3 21c0-7 4-13 14-15 0 8-4 13-11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 17c2.5-3 5-5 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" ref={ref} className="grain relative flex min-h-screen items-center overflow-hidden">
      {/* Background image with parallax + slow zoom */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 scale-110">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=2000&q=80"
            alt="African farmland at sunrise"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/60 to-navy/90" />
        <div className="absolute inset-0 bg-gradient-to-tr from-forest-dark/60 via-transparent to-sunset/20" />
      </motion.div>

      {/* Animated atmospheric orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-20 h-72 w-72 animate-blob rounded-full bg-leaf/25 blur-3xl" />
        <div className="absolute right-10 top-1/3 h-80 w-80 animate-float-slow rounded-full bg-sunset/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 animate-blob rounded-full bg-forest/30 blur-3xl" />
      </div>

      {/* Floating leaves */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <FloatingLeaf className="absolute left-[12%] top-[24%] h-10 w-10 animate-float text-leaf/40" delay={0} />
        <FloatingLeaf className="absolute right-[16%] top-[30%] h-8 w-8 animate-float-slow text-sunset/40" delay={1.5} />
        <FloatingLeaf className="absolute right-[28%] bottom-[22%] h-12 w-12 animate-float text-leaf-soft/30" delay={0.8} />
        <FloatingLeaf className="absolute left-[22%] bottom-[18%] h-7 w-7 animate-float-slow text-leaf/30" delay={2.2} />
      </div>

      {/* Content */}
      <motion.div style={{ y: yText, opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-24 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.span
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-leaf/40 bg-leaf/10 px-4 py-1.5 text-sm font-medium text-leaf-soft backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-leaf" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            Cultivating Africa&apos;s Agricultural Future Through Technology
          </motion.span>

          <motion.h1
            variants={item}
            className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl"
          >
            Powering the Future of{" "}
            <span className="relative inline-block">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 24, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -24, rotateX: 40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient inline-block py-2"
                >
                  {ROTATING[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 lg:text-xl">
            From soil to sale — AgroSphere connects farmers, ranchers, and
            agribusinesses with the technology they need to thrive.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <motion.a
              href="#products"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-leaf px-7 py-4 text-base font-semibold text-navy shadow-lift"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Explore Our Products</span>
              <svg className="relative h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white/15"
            >
              Learn More
            </motion.a>
          </motion.div>

          {/* trust strip */}
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
            <span className="flex items-center gap-1.5"><span className="text-leaf">✓</span> Trusted across 3 countries</span>
            <span className="flex items-center gap-1.5"><span className="text-leaf">✓</span> 10,000+ animals tracked</span>
            <span className="flex items-center gap-1.5"><span className="text-leaf">✓</span> 99.9% uptime</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#products"
        aria-label="Scroll down"
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/50 p-1.5">
          <span className="h-2 w-1 animate-bounce-soft rounded-full bg-white/80" />
        </span>
      </motion.a>
    </section>
  );
}
