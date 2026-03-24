'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Anchor, Sunset, Ship, Clock, Users, Star } from 'lucide-react';

const tours = [
  {
    icon: Ship,
    name: 'Island Hopping',
    duration: '4 hours',
    capacity: '2–12 guests',
    price: '€65',
    unit: 'per person',
    rating: 5,
    desc: 'Cruise the turquoise lagoons around Ksamil\'s four uninhabited islands. Snorkel pristine reefs, picnic on private beaches, and discover hidden sea caves only accessible by boat.',
    highlights: ['4 island stops', 'Snorkeling gear provided', 'Light refreshments', 'Professional guide'],
    img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=85',
    popular: false,
  },
  {
    icon: Sunset,
    name: 'Sunset Cruise',
    duration: '2.5 hours',
    capacity: '2–8 guests',
    price: '€90',
    unit: 'per person',
    rating: 5,
    desc: 'Drift across the golden Ionian waters as the sun melts into the horizon. Sip chilled prosecco, taste local cheeses, and watch the Albanian sky transform into a masterpiece.',
    highlights: ['Prosecco & mezze included', 'Live acoustic music', 'Romantic table setting', 'Photo opportunities'],
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85',
    popular: true,
  },
  {
    icon: Anchor,
    name: 'Private Boat Rental',
    duration: 'Full day',
    capacity: 'Up to 10 guests',
    price: '€450',
    unit: 'per day',
    rating: 5,
    desc: 'Charter our luxury motorboat with an experienced captain and explore at your own pace. Visit Butrint National Park by sea, or cross to Corfu for a spontaneous day in Greece.',
    highlights: ['Licensed captain included', 'Fuel & equipment', 'Custom itinerary', 'Cooler & fishing gear'],
    img: 'https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=800&q=85',
    popular: false,
  },
];

export default function BoatTours() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="tours" className="section-pad overflow-hidden" style={{ background: 'linear-gradient(180deg, #0d1f2d 0%, #1b3a52 100%)' }}>
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-3">Sea Experiences</p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-medium">
            Chart Your Adventure
          </h2>
          <div className="gold-divider mt-4" />
          <p className="mt-5 max-w-xl mx-auto text-white/60 text-sm leading-relaxed">
            Ksamil's lagoon is one of Europe's most spectacular — let us be your guides
            through its iridescent waters, secret coves, and neighbouring Greek islands.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {tours.map((t, i) => (
            <motion.div
              key={t.name}
              className={`group relative overflow-hidden card-hover ${
                t.popular ? 'ring-1 ring-gold/50' : ''
              }`}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {t.popular && (
                <div className="absolute top-4 right-4 z-20 bg-gold text-[#0d1f2d] text-[10px] tracking-widest font-semibold uppercase px-3 py-1">
                  Fan Favourite
                </div>
              )}

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f2d] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center border border-gold/50 bg-black/30 backdrop-blur-sm text-gold">
                    <t.icon size={16} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-xl text-white font-semibold">{t.name}</h3>
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={10} className="text-gold fill-gold" />
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 text-xs text-white/50 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock size={11} />
                    <span>{t.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={11} />
                    <span>{t.capacity}</span>
                  </div>
                </div>

                <p className="text-sm text-white/60 leading-relaxed">{t.desc}</p>

                <ul className="mt-5 space-y-1.5">
                  {t.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-white/50">
                      <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
                  <div>
                    <span className="font-display text-2xl text-gold font-semibold">{t.price}</span>
                    <span className="text-white/40 text-xs ml-1">{t.unit}</span>
                  </div>
                  <a
                    href="#contact"
                    className="btn-luxury bg-gold/10 border border-gold/50 text-gold hover:bg-gold hover:text-[#0d1f2d] text-[10px] py-2.5 px-5"
                  >
                    Book Tour
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          <p className="text-xs text-white/30 tracking-wide">
            Departures daily June–September · Weather-dependent · Free cancellation 48h in advance
          </p>
        </motion.div>
      </div>
    </section>
  );
}
