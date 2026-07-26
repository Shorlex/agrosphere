"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const PRODUCTS = [
  {
    icon: "🐄",
    name: "SmartRUGA",
    tagline: "Intelligent Ranch Management",
    description:
      "End-to-end ranch management platform for livestock tracking, health monitoring, staff coordination, and inventory management. Built for Nigerian and African ranch owners.",
    cta: "Learn More",
    href: "/products/smartruga",
    badge: "Live",
    badgeClass: "bg-leaf/20 text-forest border-leaf/40",
    headerClass: "from-forest to-leaf",
    live: true,
  },
  {
    icon: "🌾",
    name: "AgroField",
    tagline: "Smart Crop & Farm Management",
    description:
      "Precision farming tools for crop planning, soil health monitoring, weather insights, and yield prediction. Empowering smallholder and commercial farmers across Africa.",
    cta: "Coming Soon",
    href: "#",
    badge: "Coming Soon",
    badgeClass: "bg-sunset/20 text-sunset border-sunset/40",
    headerClass: "from-sunset to-leaf",
    live: false,
  },
  {
    icon: "🔗",
    name: "AgroChain",
    tagline: "Farm-to-Market Supply Chain",
    description:
      "Connecting farmers directly to buyers, processors, and exporters. Real-time pricing, logistics tracking, and transparent trade for African agricultural produce.",
    cta: "Coming Soon",
    href: "#",
    badge: "Coming Soon",
    badgeClass: "bg-sunset/20 text-sunset border-sunset/40",
    headerClass: "from-navy to-forest",
    live: false,
  },
];

function TiltCard({ p }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      }}
      className="glow-hover group relative flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-soft transition-shadow duration-300 hover:shadow-glow"
    >
      {/* gradient header band */}
      <div className={`relative h-28 overflow-hidden rounded-t-3xl bg-gradient-to-br ${p.headerClass}`}>
        <div className="absolute inset-0 bg-dots opacity-30 mix-blend-overlay" />
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15 blur-xl" />
        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-5xl drop-shadow-lg transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6">
          {p.icon}
        </span>
        <span className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${p.badgeClass}`}>
          {p.live && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest" />}
          {p.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-heading text-2xl font-bold text-navy">{p.name}</h3>
        <p className="mt-1 text-sm font-semibold text-forest">{p.tagline}</p>
        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/65">{p.description}</p>

        {p.live ? (
          <a href={p.href} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-dark">
            {p.cta}
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        ) : (
          <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink/40">{p.cta}</span>
        )}
      </div>
    </motion.article>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-mesh" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-forest">What we build</span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Our Suite of Solutions
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            One platform, three pillars — covering livestock, crops, and the markets that connect them.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.15 }}
          className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCTS.map((p) => (
            <TiltCard key={p.name} p={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
