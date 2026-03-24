'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UtensilsCrossed } from 'lucide-react';

const dishes = [
  {
    name: 'Grilled Whole Sea Bass',
    desc: 'Line-caught Adriatic sea bass, roasted with lemon, capers & extra-virgin olive oil.',
    tag: 'Chef\'s Signature',
    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=85',
  },
  {
    name: 'Seafood Platter',
    desc: 'A generous spread of prawns, mussels, calamari & lobster tail — market fresh daily.',
    tag: 'For Two',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85',
  },
  {
    name: 'Mediterranean Mezze',
    desc: 'Hummus, tzatziki, dolmades, feta & warm pita — a taste of the entire coastline.',
    tag: 'Vegetarian',
    img: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=85',
  },
  {
    name: 'Lobster Linguine',
    desc: 'Fresh Adriatic lobster in a saffron-cream sauce tossed with handmade linguine.',
    tag: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=85',
  },
  {
    name: 'Sunset Spritz',
    desc: 'House elderflower spritz with Albanian gin, fresh herbs & a golden sunset garnish.',
    tag: 'Cocktail',
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=85',
  },
  {
    name: 'Baklava & Gelato',
    desc: 'Warm pistachio baklava drizzled with rose honey, paired with hand-churned vanilla gelato.',
    tag: 'Dessert',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=85',
  },
];

export default function Restaurant() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="restaurant" className="section-pad bg-[#0d1f2d] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <UtensilsCrossed size={16} className="text-gold" />
            <span className="text-[11px] tracking-[0.45em] uppercase text-gold">Mediterranean Cuisine</span>
            <UtensilsCrossed size={16} className="text-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-white font-medium">
            A Culinary Journey
          </h2>
          <p className="font-display text-xl italic text-gold/70 mt-1">by the Ionian Sea</p>
          <div className="gold-divider mt-4" />
          <p className="mt-5 max-w-xl mx-auto text-white/60 text-sm leading-relaxed">
            Our executive chef curates a daily-changing menu celebrating the bounty of Albanian waters
            and the rich traditions of Mediterranean cooking.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <motion.div
              key={d.name}
              className="group relative overflow-hidden bg-white/5 border border-white/8 card-hover"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f2d]/80 via-transparent to-transparent" />
                {/* Tag */}
                <span className="absolute top-3 left-3 bg-gold text-[#0d1f2d] text-[10px] tracking-widest uppercase font-semibold px-3 py-1">
                  {d.tag}
                </span>
              </div>

              {/* Text */}
              <div className="p-6">
                <h3 className="font-display text-xl text-white font-medium">{d.name}</h3>
                <p className="mt-2 text-sm text-white/50 leading-relaxed">{d.desc}</p>
                <div className="mt-4 h-px bg-gradient-to-r from-gold/40 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View menu CTA */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <a
            href="#contact"
            className="btn-luxury border border-gold text-gold hover:bg-gold hover:text-[#0d1f2d] inline-block text-[11px]"
          >
            View Full Menu
          </a>
          <p className="mt-4 text-xs text-white/30 tracking-widest uppercase">
            Menu changes seasonally · Reservations recommended
          </p>
        </motion.div>
      </div>
    </section>
  );
}
