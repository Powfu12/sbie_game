'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Waves, Home, Anchor } from 'lucide-react';

const pillars = [
  {
    icon: Waves,
    title: 'Seaside Dining',
    desc: 'Savor freshly caught seafood and Mediterranean classics with your feet in the sand and the Ionian Sea as your horizon.',
  },
  {
    icon: Home,
    title: 'Peaceful Bungalows',
    desc: 'Retreat to handcrafted beach bungalows where privacy, comfort, and the sound of the sea merge into perfect harmony.',
  },
  {
    icon: Anchor,
    title: 'Island Adventures',
    desc: 'Set sail to the uninhabited islands of Ksamil aboard our private boats — your gateway to untouched Albanian wilderness.',
  },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="section-pad bg-cream overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div ref={ref} className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Images collage */}
          <motion.div
            className="relative h-[520px] lg:h-[640px]"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {/* Main image */}
            <div className="absolute left-0 top-0 h-[75%] w-[75%] overflow-hidden rounded-sm shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=85"
                alt="Mediterranean dining"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Secondary image */}
            <div className="absolute bottom-0 right-0 h-[55%] w-[58%] overflow-hidden rounded-sm shadow-2xl border-4 border-cream">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=85"
                alt="Ksamil beach"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Gold accent badge */}
            <motion.div
              className="absolute right-[54%] bottom-[42%] z-10 bg-[#0d1f2d] px-5 py-4 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              <p className="font-display text-3xl font-semibold text-gold leading-none">12+</p>
              <p className="text-[10px] tracking-widest uppercase text-white/60 mt-1">Years of<br/>Excellence</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
          >
            <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-4">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-[#0d1f2d] leading-snug">
              Where the Adriatic <br />
              <span className="italic font-light">Meets Luxury</span>
            </h2>
            <div className="gold-divider !ml-0 mt-4 mb-6" />
            <p className="text-[#4a4a4a] leading-relaxed">
              Nestled on the crystal shores of Ksamil — Albania's best-kept secret — Ksamil Azure was
              born from a singular vision: to create a sanctuary where extraordinary food, serene
              accommodation, and the raw beauty of the Ionian Sea coexist in effortless harmony.
            </p>
            <p className="mt-4 text-[#4a4a4a] leading-relaxed">
              For over a decade, we have welcomed discerning travellers from across the world, offering
              them an authentic taste of Albanian Riviera life — unhurried, generous, and breathtakingly beautiful.
            </p>

            {/* Pillars */}
            <div className="mt-10 space-y-6">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15 }}
                >
                  <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center border border-gold/40 text-gold">
                    <p.icon size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0d1f2d] text-sm">{p.title}</p>
                    <p className="text-sm text-[#6b6b6b] leading-relaxed mt-0.5">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#restaurant"
              className="mt-10 inline-block btn-luxury border border-[#0d1f2d] text-[#0d1f2d] hover:bg-[#0d1f2d] hover:text-white text-[11px]"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
            >
              Explore Our World
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
