import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Dumbbell, Menu, X, ArrowUpRight, MapPin } from 'lucide-react';
import { business } from '@/config/business';
import ThemeToggle from '@/components/layout/ThemeToggle';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/memberships', label: 'Memberships' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/personal-training', label: 'Personal Training' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function PremiumNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ease-smooth ${
          scrolled
            ? 'border-b border-line bg-page/85 backdrop-blur-xl'
            : 'dark-chrome bg-transparent'
        }`}
      >
        <nav className="container-site flex h-20 items-center justify-between" aria-label="Main navigation">
          <Link to="/" className="group flex items-center gap-3" aria-label={`${business.name} — home`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent transition-transform duration-300 group-hover:rotate-6">
              <Dumbbell className="h-5 w-5 text-ink" />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-base font-extrabold tracking-[0.14em] transition-colors duration-500 ${
                  scrolled ? 'text-heading' : 'text-white'
                }`}
              >
                OKAVE
              </span>
              <span className="font-display text-[10px] font-semibold tracking-[0.3em] text-accent">FITNESS GYM</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 xl:flex">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `relative font-display text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                      isActive
                        ? 'text-accent'
                        : scrolled
                          ? 'text-mist-300 hover:text-heading'
                          : 'text-white/90 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/memberships" className="btn-primary hidden !px-5 !py-2.5 !text-xs md:inline-flex">
              Join Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors hover:border-accent hover:text-accent xl:hidden ${
                scrolled ? 'border-line text-heading' : 'border-white/25 text-white'
              }`}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-ink"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="container-site flex h-20 items-center justify-between">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
                  <Dumbbell className="h-5 w-5 text-ink" />
                </span>
                <span className="font-display text-base font-extrabold tracking-[0.14em] text-white">OKAVE</span>
            </span>
            <button
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:border-accent hover:text-accent"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="container-site mt-6 flex flex-1 flex-col justify-center gap-1 overflow-y-auto pb-10">
              {links.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `group flex items-baseline gap-4 border-b border-white/5 py-3.5 ${
                        isActive ? 'text-accent' : 'text-white'
                      }`
                    }
                  >
                    <span className="font-display text-xs font-semibold text-mist-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-3xl font-extrabold uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                      {link.label}
                    </span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="container-site pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
            >
              <ThemeToggle />
              <Link to="/memberships" className="btn-primary w-full">
                Join Now — Stronger Every Day
              </Link>
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-mist-400">
                <MapPin className="h-4 w-4 text-accent" />
                {business.location}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
