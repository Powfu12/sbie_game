'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const photos = [
  { src: 'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?w=800&q=85', alt: 'Ksamil waters', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=85', alt: 'Restaurant dining', span: '' },
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=85', alt: 'Beach sunset', span: '' },
  { src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=85', alt: 'Bungalow terrace', span: '' },
  { src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=85', alt: 'Boat tour', span: 'col-span-2' },
  { src: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=600&q=85', alt: 'Ocean view', span: '' },
  { src: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=85', alt: 'Sea bass dish', span: '' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85', alt: 'Sunset cruise', span: 'col-span-2' },
];

export default function Gallery() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="section-pad bg-cream overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-3">Visual Journey</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#0d1f2d] font-medium">
            Life at Ksamil Azure
          </h2>
          <div className="gold-divider mt-4" />
        </motion.div>

        {/* Masonry / CSS grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-3">
          {photos.map((p, i) => (
            <motion.div
              key={i}
              className={`group relative overflow-hidden cursor-pointer ${p.span}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onClick={() => setLightbox(p.src)}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-300 flex items-center justify-center">
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white flex flex-col items-center gap-2"
                >
                  <ZoomIn size={28} />
                  <span className="text-[10px] tracking-widest uppercase">{p.alt}</span>
                </motion.div>
              </div>
              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-0 h-0 border-l-[20px] border-l-gold border-b-[20px] border-b-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-8 text-center text-xs text-[#9b9b9b] tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          Follow us @KsamilAzure for daily inspiration
        </motion.p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <motion.img
            src={lightbox}
            alt="Gallery lightbox"
            className="max-h-[90vh] max-w-full object-contain shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </section>
  );
}
