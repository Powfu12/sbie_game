'use client';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const navGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'About Us',       href: '#about' },
      { label: 'Restaurant',     href: '#restaurant' },
      { label: 'Bungalows',      href: '#bungalows' },
      { label: 'Boat Tours',     href: '#tours' },
      { label: 'Gallery',        href: '#gallery' },
    ],
  },
  {
    title: 'Plan Your Stay',
    links: [
      { label: 'Reserve a Table',  href: '#contact' },
      { label: 'Book a Bungalow',  href: '#contact' },
      { label: 'Island Hopping',   href: '#tours' },
      { label: 'Sunset Cruise',    href: '#tours' },
      { label: 'Private Charter',  href: '#tours' },
    ],
  },
  {
    title: 'Info',
    links: [
      { label: 'Getting Here',    href: '#contact' },
      { label: 'FAQ',             href: '#' },
      { label: 'Cancellation Policy', href: '#' },
      { label: 'Privacy Policy',  href: '#' },
      { label: 'Terms of Service',href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#06121c] text-white">
      {/* CTA banner */}
      <div className="border-t border-b border-gold/20 bg-gradient-to-r from-[#0d1f2d] via-[#1b3a52] to-[#0d1f2d]">
        <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl text-white">Ready for Your Albanian Getaway?</h3>
            <p className="mt-1 text-white/50 text-sm">Availability is limited. Secure your spot today.</p>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <a
              href="#contact"
              className="btn-luxury bg-gold text-[#0d1f2d] hover:bg-gold-light font-semibold text-[11px]"
            >
              Make a Reservation
            </a>
            <a
              href={`https://wa.me/355692329231`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury border border-white/30 text-white hover:border-gold hover:text-gold text-[11px]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <p className="font-display text-2xl tracking-widest">KSAMIL AZURE</p>
              <div className="h-px w-20 bg-gradient-to-r from-gold to-transparent mt-2" />
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold/70 mt-1">Albanian Riviera</p>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              A boutique resort where the Mediterranean's finest cuisine, secluded beach bungalows,
              and island adventures unite on Albania's most breathtaking coastline.
            </p>

            {/* Contact mini */}
            <div className="mt-6 space-y-2">
              {[
                { icon: MapPin, text: 'Rruga Bregdeti, Ksamil, Albania' },
                { icon: Phone, text: '+355 69 232 9231' },
                { icon: Mail, text: 'hello@ksamilazure.al' },
              ].map((c) => (
                <div key={c.text} className="flex items-center gap-3 text-xs text-white/40">
                  <c.icon size={12} className="text-gold/60" />
                  {c.text}
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook,  href: '#', label: 'Facebook' },
                { icon: Youtube,   href: '#', label: 'YouTube' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center border border-white/10 text-white/40 hover:border-gold hover:text-gold transition-all duration-200"
                >
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav groups */}
          {navGroups.map((g) => (
            <div key={g.title}>
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold/80 mb-5">{g.title}</p>
              <ul className="space-y-3">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-white/40 hover:text-white transition-colors duration-200"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Ksamil Azure Resort & Restaurant. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            <p className="text-xs text-white/25">We're open today · 11:00 – 23:00</p>
          </div>
          <p className="text-xs text-white/25">
            Designed with ♥ for Ksamil, Albania
          </p>
        </div>
      </div>
    </footer>
  );
}
