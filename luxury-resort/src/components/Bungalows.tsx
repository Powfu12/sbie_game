'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Wifi, Wind, Coffee, Waves } from 'lucide-react';

const bungalows = [
  {
    name: 'Cozy Garden Bungalow',
    subtitle: 'Serenity & Shade',
    price: '€120',
    img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=85',
    size: '35 m²',
    guests: '2 guests',
    features: ['Private garden terrace', 'Rainfall shower', 'King-size bed', 'Free Wi-Fi', 'Daily housekeeping', 'Mini bar included'],
    highlight: false,
  },
  {
    name: 'Sea View Bungalow',
    subtitle: 'The Azure Collection',
    price: '€210',
    img: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=85',
    size: '50 m²',
    guests: '2 guests',
    features: ['Panoramic sea views', 'Private plunge pool', 'Outdoor daybed', 'Espresso machine', 'Free Wi-Fi', 'Pillow menu'],
    highlight: true,
  },
  {
    name: 'Premium Beach Suite',
    subtitle: 'Ultimate Exclusivity',
    price: '€380',
    img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=85',
    size: '80 m²',
    guests: '2–4 guests',
    features: ['Direct beach access', 'Private infinity pool', 'Butler service', 'Gourmet welcome basket', 'Airport transfer', 'Yacht priority booking'],
    highlight: false,
  },
];

const amenityIcons = [Wifi, Wind, Coffee, Waves];
const amenityLabels = ['High-speed Wi-Fi', 'Air conditioning', 'Breakfast included', 'Beach access'];

export default function Bungalows() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="bungalows" className="section-pad bg-sand-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-3">Accommodation</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#0d1f2d] font-medium">
            Your Private Retreat
          </h2>
          <div className="gold-divider mt-4" />
          <p className="mt-5 max-w-xl mx-auto text-[#4a4a4a] text-sm leading-relaxed">
            Each bungalow is an intimate sanctuary — thoughtfully designed, individually decorated,
            and positioned to make the most of Ksamil's extraordinary natural beauty.
          </p>

          {/* Global amenities */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {amenityIcons.map((Icon, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                <Icon size={15} className="text-gold" />
                <span className="text-xs tracking-wide">{amenityLabels[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {bungalows.map((b, i) => (
            <motion.div
              key={b.name}
              className={`group relative overflow-hidden card-hover ${
                b.highlight
                  ? 'ring-2 ring-gold shadow-2xl shadow-gold/20 scale-[1.02]'
                  : 'shadow-lg'
              } bg-white`}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {b.highlight && (
                <div className="absolute top-4 right-4 z-20 bg-gold text-[#0d1f2d] text-[10px] tracking-widest font-semibold uppercase px-3 py-1.5">
                  Most Popular
                </div>
              )}

              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={b.img}
                  alt={b.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                {/* Price tag */}
                <div className="absolute bottom-4 left-4">
                  <span className="font-display text-3xl text-white font-semibold">{b.price}</span>
                  <span className="text-white/60 text-xs"> / night</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-gold mb-1">{b.subtitle}</p>
                <h3 className="font-display text-xl text-[#0d1f2d] font-semibold">{b.name}</h3>

                <div className="mt-3 flex gap-4 text-xs text-[#6b6b6b]">
                  <span>{b.size}</span>
                  <span className="text-[#c9a84c]">·</span>
                  <span>{b.guests}</span>
                </div>

                <div className="mt-4 h-px bg-sand-200" />

                <ul className="mt-4 space-y-2">
                  {b.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                      <Check size={13} className="text-gold flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-6 block w-full py-3 text-center text-[11px] tracking-widest uppercase font-semibold transition-all duration-300 ${
                    b.highlight
                      ? 'bg-gold text-[#0d1f2d] hover:bg-gold-dark'
                      : 'border border-[#0d1f2d] text-[#0d1f2d] hover:bg-[#0d1f2d] hover:text-white'
                  }`}
                >
                  Book This Bungalow
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-8 text-center text-xs text-[#9b9b9b] tracking-wide"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          All prices include VAT · Minimum 2-night stay · Pets welcome in Garden Bungalows
        </motion.p>
      </div>
    </section>
  );
}
