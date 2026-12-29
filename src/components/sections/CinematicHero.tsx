import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, MapPin, ArrowUpRight } from 'lucide-react';
import { business, heroImage } from '@/config/business';

interface CinematicHeroProps {
  title: string;
  subtitle: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  image?: string;
  imagePosition?: string;
}

function HeroWord({ word, index, accent }: { word: string; index: number; accent: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
      <motion.span
        className={`inline-block will-change-transform ${accent ? 'text-accent' : 'text-white'}`}
        initial={{ y: '112%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.85 + index * 0.13, ease: [0.22, 1, 0.36, 1] }}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function CinematicHero({
  title,
  subtitle,
  primaryCta = { label: 'Start Your Journey', to: '/memberships#enquiry' },
  secondaryCta = { label: 'Explore OKAVE', to: '/about' },
  image = heroImage,
  imagePosition = 'center 36%',
}: CinematicHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], ['0%', '35%']);

  const lines = title.split('\n');

  return (
    <section ref={ref} className="dark-chrome relative flex min-h-[100svh] items-center overflow-hidden" aria-label="Hero">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: bgY, scale: 1.12 }}>
        <motion.img
          src={image}
          alt="Athlete strength training in a dark gym"
          className="h-full w-full object-cover"
          style={{ objectPosition: imagePosition }}
          initial={reduce ? undefined : { scale: 1.12 }}
          animate={reduce ? undefined : { scale: 1.02 }}
          transition={{ duration: 6, ease: 'easeOut' }}
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" aria-hidden />

      <motion.div className="container-site relative z-10 pt-28 pb-32" style={reduce ? undefined : { opacity: contentOpacity, y: contentY }}>
        <motion.div
          className="mb-7 flex items-center gap-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.6 }}
        >
          <span className="h-px w-10 bg-accent" aria-hidden />
          <span className="font-display text-xs font-bold uppercase tracking-[0.3em] text-accent md:text-sm">
            {business.name} — {business.location}
          </span>
        </motion.div>

        <h1 className="font-display text-display-xl font-black uppercase">
          {lines.map((line, li) => (
            <span key={li} className="block">
              {line.split(' ').map((word, wi, arr) => (
                <HeroWord
                  key={wi}
                  word={word}
                  index={li * arr.length + wi}
                  accent={li === lines.length - 1 && wi === arr.length - 1}
                />
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-snow-200 md:text-lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.7 }}
        >
          {subtitle}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.7 }}
        >
          <Link to={primaryCta.to} className="btn-primary group">
            {primaryCta.label}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link to={secondaryCta.to} className="btn-outline">
            {secondaryCta.label}
          </Link>
        </motion.div>

        <motion.div
          className="mt-14 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-snow-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.1, duration: 0.7 }}
        >
          <MapPin className="h-4 w-4 text-accent" />
          {business.location}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 0.8 }}
        aria-hidden
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-12 w-7 items-start justify-center rounded-pill border border-white/40 p-1.5"
        >
          <motion.span
            className="h-2 w-1 rounded-full bg-accent"
            animate={reduce ? undefined : { y: [0, 14, 0], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <ChevronDown className="mx-auto mt-2 h-4 w-4 text-white/60" />
      </motion.div>
    </section>
  );
}
