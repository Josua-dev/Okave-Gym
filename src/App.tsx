import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from '@/lib/theme';
import BrandedPreloader from '@/components/layout/BrandedPreloader';
import PremiumNavbar from '@/components/layout/PremiumNavbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/layout/ScrollProgress';
import BackToTop from '@/components/layout/BackToTop';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import StickyMembershipCTA from '@/components/layout/StickyMembershipCTA';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Memberships from '@/pages/Memberships';
import Facilities from '@/pages/Facilities';
import Programmes from '@/pages/Programmes';
import PersonalTraining from '@/pages/PersonalTraining';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/memberships" element={<Memberships />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/personal-training" element={<PersonalTraining />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
      <BrandedPreloader />
      <ScrollProgress />
      <ScrollToTop />
      <PremiumNavbar />
      <AnimatedRoutes />
      <BackToTop />
      <WhatsAppFloat />
      <StickyMembershipCTA />
      </BrowserRouter>
    </ThemeProvider>
  );
}
