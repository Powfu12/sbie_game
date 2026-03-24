'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MapPin, MessageCircle, Clock, Mail, Instagram, Facebook } from 'lucide-react';

const PHONE = '+355 69 232 9231';
const WHATSAPP = '+355692329231';
const EMAIL = 'hello@ksamilazure.al';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="contact" className="section-pad bg-cream overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-3">Reach Us</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#0d1f2d] font-medium">
            Begin Your Experience
          </h2>
          <div className="gold-divider mt-4" />
          <p className="mt-5 max-w-xl mx-auto text-[#4a4a4a] text-sm leading-relaxed">
            Our concierge team is available seven days a week to assist with reservations,
            bespoke requests, and all questions about your stay.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: Contact info + buttons */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Quick contact buttons */}
            <div className="grid gap-4 sm:grid-cols-3">
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="flex flex-col items-center gap-3 border border-[#0d1f2d]/20 p-6 hover:bg-[#0d1f2d] hover:text-white group transition-all duration-300"
              >
                <Phone size={22} className="text-gold group-hover:text-gold" />
                <span className="text-[11px] tracking-widest uppercase font-medium">Call Now</span>
                <span className="text-xs text-[#6b6b6b] group-hover:text-white/60">{PHONE}</span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 bg-[#25D366] text-white p-6 hover:bg-[#1aad52] transition-all duration-300"
              >
                <MessageCircle size={22} />
                <span className="text-[11px] tracking-widest uppercase font-medium">WhatsApp</span>
                <span className="text-xs text-white/70">Chat with us</span>
              </a>

              <a
                href="https://maps.google.com/?q=Ksamil,Albania"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 border border-[#0d1f2d]/20 p-6 hover:bg-[#0d1f2d] hover:text-white group transition-all duration-300"
              >
                <MapPin size={22} className="text-gold group-hover:text-gold" />
                <span className="text-[11px] tracking-widest uppercase font-medium">Get Directions</span>
                <span className="text-xs text-[#6b6b6b] group-hover:text-white/60">Ksamil, Albania</span>
              </a>
            </div>

            {/* Info cards */}
            <div className="space-y-4">
              {[
                {
                  icon: Clock,
                  title: 'Opening Hours',
                  lines: ['Restaurant: 11:00 – 23:00 daily', 'Reception: 08:00 – 22:00 daily', 'Boat tours: 08:00 – 18:00 (Jun–Sep)'],
                },
                {
                  icon: MapPin,
                  title: 'Location',
                  lines: ['Rruga Bregdeti, Ksamil 9708', 'Sarandë, Albania', '12 min from Saranda Port'],
                },
                {
                  icon: Mail,
                  title: 'Email',
                  lines: [EMAIL, 'We respond within 2 hours'],
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 bg-white border border-sand-100 shadow-sm">
                  <item.icon size={18} className="text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-[#0d1f2d] font-semibold mb-1">{item.title}</p>
                    {item.lines.map((l) => (
                      <p key={l} className="text-sm text-[#6b6b6b]">{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex items-center gap-4">
              <span className="text-xs tracking-widest uppercase text-[#9b9b9b]">Follow Us</span>
              <div className="h-px flex-1 bg-sand-200" />
              {[
                { icon: Instagram, label: 'Instagram', href: '#' },
                { icon: Facebook, label: 'Facebook', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center border border-sand-200 text-[#4a4a4a] hover:border-gold hover:text-gold transition-all"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Enquiry form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-[#0d1f2d] p-8 md:p-10">
              <h3 className="font-display text-2xl text-white mb-2">Send an Enquiry</h3>
              <p className="text-sm text-white/50 mb-8">We'll get back to you within 2 hours.</p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/50 mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="Sophie"
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-white/50 mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Laurent"
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase text-white/50 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase text-white/50 mb-2">I'm Interested In</label>
                  <select className="w-full bg-white/5 border border-white/10 text-white/80 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors appearance-none">
                    <option value="" className="bg-[#0d1f2d]">Select a service...</option>
                    <option value="restaurant" className="bg-[#0d1f2d]">Restaurant Reservation</option>
                    <option value="bungalow" className="bg-[#0d1f2d]">Bungalow Booking</option>
                    <option value="tour" className="bg-[#0d1f2d]">Boat Tour</option>
                    <option value="package" className="bg-[#0d1f2d]">Full Resort Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase text-white/50 mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your ideal experience..."
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-luxury w-full bg-gold text-[#0d1f2d] hover:bg-gold-light font-semibold text-[11px] py-4"
                >
                  Send Enquiry
                </button>

                <p className="text-center text-[10px] text-white/30">
                  By submitting you agree to our privacy policy. We never share your data.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
