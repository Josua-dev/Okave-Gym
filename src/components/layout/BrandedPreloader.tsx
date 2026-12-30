import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BrandedPreloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1700);
    return () => clearTimeout(t);
  }, []);

  const letters = 'OKAVE FITNESS GYM'.split('');

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl bg-ink p-2 md:h-32 md:w-32"
          >
            <img
              src="/images/okave-logo.png"
              alt="OKAVE Fitness Gym logo"
              className="h-full w-full object-contain"
            />
          </motion.div>
          <div className="flex overflow-hidden">
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                className="font-display text-xl md:text-3xl font-extrabold tracking-[0.18em] text-white"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.035, ease: [0.22, 1, 0.36, 1] }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="mt-8 h-0.5 w-40 origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
