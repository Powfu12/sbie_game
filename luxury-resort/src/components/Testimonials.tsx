'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sophie Laurent',
    location: 'Paris, France',
    date: 'August 2024',
    rating: 5,
    avatar: 'SL',
    text: 'Absolutely magnificent. The Sea View Bungalow had us waking up every morning to the most spectacular view I\'ve ever seen. The restaurant is world-class — the grilled sea bass alone was worth the trip from Paris. Staff are warm, attentive, and truly make you feel like royalty. Already planning our return.',
    trip: 'Stayed: Sea View Bungalow, 7 nights',
  },
  {
    name: 'Marco Bellini',
    location: 'Milan, Italy',
    date: 'July 2024',
    rating: 5,
    avatar: 'MB',
    text: 'We did the sunset cruise on our anniversary and I cannot overstate how magical it was. Cold prosecco, soft guitar, the Albanian coast at golden hour — pure cinema. The team even arranged a surprise cake. This place understands what luxury truly means. Grazie mille, Ksamil Azure.',
    trip: 'Sunset Cruise & Dinner',
  },
  {
    name: 'Emma & James Whitfield',
    location: 'London, UK',
    date: 'September 2024',
    rating: 5,
    avatar: 'EJ',
    text: 'We stayed in the Premium Beach Suite and were blown away. Private pool, direct beach steps, butler who knew our names by day 2. The island hopping tour was the highlight of our entire summer. Albania is Europe\'s hidden gem, and Ksamil Azure is its crown jewel.',
    trip: 'Stayed: Premium Beach Suite, 10 nights',
  },
  {
    name: 'Ingrid Haugen',
    location: 'Oslo, Norway',
    date: 'June 2024',
    rating: 5,
    avatar: 'IH',
    text: 'I\'ve travelled extensively and this is genuinely one of the most beautiful places I\'ve experienced. The Garden Bungalow was cosy and perfectly appointed. Breakfast by the sea, a book, no plans — exactly what I needed. The Mediterranean mezze platter is something I still dream about.',
    trip: 'Stayed: Garden Bungalow, 5 nights',
  },
  {
    name: 'Dmitri Volkov',
    location: 'Vienna, Austria',
    date: 'August 2024',
    rating: 5,
    avatar: 'DV',
    text: 'We chartered the private boat for a day trip to Corfu — unexpected and unforgettable. Captain was knowledgeable and incredibly fun. Back at the resort the food was exceptional. The lobster linguine is restaurant-quality on a world stage. Five stars doesn\'t do this place justice.',
    trip: 'Private Boat Charter & Restaurant',
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [active, setActive] = useState(0);

  const prev = () => setActive((v) => (v - 1 + reviews.length) % reviews.length);
  const next = () => setActive((v) => (v + 1) % reviews.length);

  const r = reviews[active];

  return (
    <section id="testimonials" className="section-pad bg-[#0d1f2d] overflow-hidden">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-3">Guest Stories</p>
          <h2 className="font-display text-4xl md:text-5xl text-white font-medium">
            What Our Guests Say
          </h2>
          <div className="gold-divider mt-4" />
          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-gold fill-gold" />
              ))}
            </div>
            <span className="text-white/60 text-sm">4.9 / 5 · TripAdvisor Certificate of Excellence</span>
          </div>
        </motion.div>

        {/* Main testimonial */}
        <motion.div
          key={active}
          className="relative"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="glass-dark rounded-none p-8 md:p-12 border border-white/10 relative">
            {/* Quote icon */}
            <Quote size={48} className="absolute top-6 right-8 text-gold/10" />

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(r.rating)].map((_, i) => (
                <Star key={i} size={14} className="text-gold fill-gold" />
              ))}
            </div>

            {/* Review text */}
            <p className="font-serif text-xl md:text-2xl text-white/85 leading-relaxed italic">
              "{r.text}"
            </p>

            {/* Author */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-[#0d1f2d] font-semibold text-sm flex-shrink-0">
                {r.avatar}
              </div>
              <div>
                <p className="font-semibold text-white">{r.name}</p>
                <p className="text-sm text-white/50">{r.location}</p>
              </div>
              <div className="ml-auto text-right hidden sm:block">
                <p className="text-xs text-gold/60 uppercase tracking-widest">{r.date}</p>
                <p className="text-xs text-white/40 mt-0.5">{r.trip}</p>
              </div>
            </div>
          </div>

          {/* Google badge */}
          <div className="mt-4 flex items-center gap-2 justify-end">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-xs text-white/30">Verified Google Review</span>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/50 hover:border-gold hover:text-gold transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/50 hover:border-gold hover:text-gold transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
