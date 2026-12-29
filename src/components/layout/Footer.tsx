import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock,
  Instagram, Facebook, ArrowUpRight,
} from 'lucide-react';
import { business, whatsappLink, defaultWhatsappMessage, membershipPlans } from '@/config/business';
import Reveal from '@/components/ui/Reveal';

const exploreLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/programmes', label: 'Training Programmes' },
  { to: '/personal-training', label: 'Personal Training' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="border-t border-line bg-panel">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

          {/* ==== Brand column ==== */}
          <Reveal>
            <div>
              <Link to="/" className="flex items-center gap-3">
                <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-ink p-1.5">
                  <img
                    src="/images/okave-logo.png"
                    alt="OKAVE Fitness Gym logo"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-extrabold tracking-[0.14em] text-heading">OKAVE</span>
                  <span className="font-display text-[10px] font-semibold tracking-[0.3em] text-accent">FITNESS GYM</span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist-400">
                A modern, welcoming fitness destination in {business.location}. Health, strength, confidence and
                community — for every body, at every level.
              </p>
              <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.22em] text-accent">
                {business.tagline}
              </p>
              <div className="mt-6 flex gap-3">
                {business.social.instagram && (
                  <a
                    href={business.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-mist-300 transition-colors hover:border-accent hover:text-accent"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {business.social.facebook && (
                  <a
                    href={business.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-mist-300 transition-colors hover:border-accent hover:text-accent"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-mist-300 transition-colors hover:border-accent hover:text-accent"
                  aria-label="WhatsApp"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* ==== Explore nav ==== */}
          <Reveal delay={0.1}>
            <nav aria-label="Footer — explore">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500">Explore</h3>
              <ul className="mt-5 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1 text-sm text-mist-300 transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          {/* ==== Memberships nav ==== */}
          <Reveal delay={0.15}>
            <nav aria-label="Footer — memberships">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500">Memberships</h3>
              <ul className="mt-5 space-y-3">
                {membershipPlans.map((plan) => (
                  <li key={plan.id}>
                    <Link
                      to={`/memberships?plan=${plan.id}#enquiry`}
                      className="group inline-flex items-center gap-1 text-sm text-mist-300 transition-colors hover:text-accent"
                    >
                      {plan.name}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/memberships#faq" className="text-sm text-mist-300 transition-colors hover:text-accent">
                    Membership FAQs
                  </Link>
                </li>
              </ul>
            </nav>
          </Reveal>

          {/* ==== Visit Us ==== */}
          <Reveal delay={0.2}>
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.24em] text-mist-500">Visit Us</h3>
              <ul className="mt-5 space-y-4 text-sm text-mist-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                    {business.location}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {business.contactNumber} <span className="text-xs text-mist-500">[to be confirmed]</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {business.email} <span className="text-xs text-mist-500">[to be confirmed]</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div className="space-y-1">
                    {business.openingHours.map((h) => (
                      <p key={h.days}>
                        <span className="text-mist-400">{h.days}:</span> {h.hours}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ==== Giant OKAVE wordmark watermark ==== */}
      <div className="container-site mt-16 overflow-hidden" aria-hidden>
        <motion.p
          initial={{ y: reduce ? '0%' : '60%', opacity: reduce ? 1 : 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="wordmark-ghost font-wordmark select-none whitespace-nowrap text-center text-[19vw] font-normal uppercase leading-[0.8] tracking-[-0.005em] lg:text-[17rem]"
        >
          OKAVE
        </motion.p>
      </div>

      {/* ==== Bottom copyright bar ==== */}
      <div className="border-t border-line">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p className="font-display font-semibold uppercase tracking-[0.22em] text-mist-400">
            {business.tagline} <span className="text-accent">•</span> {business.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
