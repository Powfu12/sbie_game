'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'About',       href: '#about' },
  { label: 'Restaurant',  href: '#restaurant' },
  { label: 'Bungalows',   href: '#bungalows' },
  { label: 'Boat Tours',  href: '#tours' },
  { label: 'Gallery',     href: '#gallery' },
  { label: 'Contact',     href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#0d1f2d]/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <a href="#" className="group flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-widest text-white">
              KSAMIL
            </span>
            <span className="text-[10px] tracking-[0.45em] text-gold uppercase">Azure Resort</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="nav-link text-xs tracking-widest uppercase text-white/80 hover:text-gold transition-colors duration-200"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="btn-luxury border border-gold/60 text-gold hover:bg-gold hover:text-[#0d1f2d] rounded-none text-[11px]"
            >
              Reserve Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0d1f2d]/98 backdrop-blur-md flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <button
              className="absolute top-5 right-6 text-white/60 hover:text-white"
              onClick={closeMenu}
            >
              <X size={28} />
            </button>

            <div className="mb-10 text-center">
              <p className="font-display text-2xl tracking-widest text-white">KSAMIL AZURE</p>
              <div className="gold-divider mt-2" />
            </div>

            <ul className="flex flex-col items-center gap-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <a
                    href={l.href}
                    onClick={closeMenu}
                    className="text-lg tracking-[0.3em] uppercase text-white/80 hover:text-gold transition-colors"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#contact"
              onClick={closeMenu}
              className="mt-12 border border-gold px-10 py-3 text-xs tracking-widest uppercase text-gold hover:bg-gold hover:text-[#0d1f2d] transition-all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Reserve Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
