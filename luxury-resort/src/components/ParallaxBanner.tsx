'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface Props {
  image: string;
  quote: string;
  author: string;
}

export default function ParallaxBanner({ image, quote, author }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <div ref={ref} className="relative h-72 md:h-96 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img src={image} alt="Parallax section" className="h-[130%] w-full object-cover" />
        <div className="absolute inset-0 bg-[#0d1f2d]/60" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
        <div className="h-px w-12 bg-gold/60 mb-6" />
        <p className="font-display text-2xl md:text-4xl italic text-white max-w-2xl leading-relaxed">
          "{quote}"
        </p>
        <p className="mt-5 text-[11px] tracking-[0.4em] uppercase text-gold/80">— {author}</p>
        <div className="h-px w-12 bg-gold/60 mt-6" />
      </div>
    </div>
  );
}
