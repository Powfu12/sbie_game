'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y     = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=1920&q=85"
          alt="Ksamil crystal blue waters"
          className="h-full w-full object-cover scale-110"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1f2d]/60 via-[#0d1f2d]/30 to-[#0d1f2d]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f2d]/40 to-transparent" />
      </motion.div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gold/20"
          style={{
            width:  Math.random() * 6 + 3,
            height: Math.random() * 6 + 3,
            left:   `${10 + i * 15}%`,
            top:    `${20 + (i % 3) * 20}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      {/* Content */}
      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6"
        style={{ opacity }}
      >
        {/* Pre-heading */}
        <motion.div
          className="mb-6 flex items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.4 }}
        >
          <div className="h-px w-12 bg-gold/60" />
          <span className="text-[11px] tracking-[0.5em] uppercase text-gold/90">
            Albanian Riviera · Ksamil
          </span>
          <div className="h-px w-12 bg-gold/60" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="font-display text-5xl font-medium leading-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.6, ease: 'easeOut' }}
        >
          Experience the{' '}
          <motion.span
            className="block italic text-gold-gradient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
          >
            Beauty of Ksamil
          </motion.span>
        </motion.h1>

        {/* Sub-heading */}
        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.1 }}
        >
          A sanctuary of Mediterranean luxury — world-class dining, secluded beach bungalows,
          and pristine island adventures on Albania's most breathtaking coastline.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.3 }}
        >
          <a
            href="#restaurant"
            className="btn-luxury bg-gold text-[#0d1f2d] hover:bg-gold-light font-semibold shadow-lg shadow-gold/30 text-[11px]"
          >
            Reserve a Table
          </a>
          <a
            href="#bungalows"
            className="btn-luxury border border-white/40 text-white hover:border-gold hover:text-gold text-[11px]"
          >
            Explore Bungalows
          </a>
        </motion.div>

        {/* Ratings badge */}
        <motion.div
          className="mt-12 flex items-center gap-2 glass rounded-full px-5 py-2.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.6 }}
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 text-gold fill-gold" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-white/80">
            <strong className="text-white">4.9</strong> · 847 reviews · TripAdvisor's Choice 2024
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-gold transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[9px] tracking-[0.4em] uppercase">Discover</span>
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}
