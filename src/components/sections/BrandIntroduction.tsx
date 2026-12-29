import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, HeartPulse, TrendingUp } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import ImageReveal from '@/components/ui/ImageReveal';
import Marquee from '@/components/ui/Marquee';
import { introImage } from '@/config/business';

const features = [
  {
    num: '01',
    icon: Zap,
    title: 'Train With Purpose',
    text: 'Every session has a direction. Clear goals, sensible programming and steady progress — no random workouts, no wasted time.',
  },
  {
    num: '02',
    icon: TrendingUp,
    title: 'Build Your Strength',
    text: 'From your first Rep to your personal best, we build real strength — the kind that carries into everyday life.',
  },
  {
    num: '03',
    icon: HeartPulse,
    title: 'Improve Your Health',
    text: 'Training that supports your heart, your energy and your long-term wellbeing — not just how you look.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Become Your Best Self',
    text: 'Confidence, discipline and community. The habits you build here change far more than your body.',
  },
];

export default function BrandIntroduction() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-24 md:py-32" aria-labelledby="intro-heading">
      <div className="container-site">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <ImageReveal
              src={introImage}
              alt="Members training together with battle ropes at the gym"
              className="aspect-[4/5] rounded-card md:aspect-[5/6]"
              parallax
              zoom
            />
            <Reveal delay={0.3} className="absolute -bottom-8 -right-4 md:-right-8">
              <div className="rounded-card border border-line bg-panel p-6 shadow-lift backdrop-blur md:p-8">
                <p className="font-display text-4xl font-black text-accent md:text-5xl">100%</p>
                <p className="mt-1 max-w-[12rem] text-xs font-semibold uppercase tracking-[0.16em] text-mist-400">
                  Committed to every level of fitness
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Welcome to OKAVE"
              title="More than a gym. A community."
              accentWords={['community.']}
              description="Fitness is about far more than appearance. It is about health, strength, confidence, discipline and personal development — and nobody should have to pursue those things alone."
            />
            <Reveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-mist-400">
                At OKAVE FITNESS GYM in Oshakati East, beginners and experienced athletes train side by side. Whether
                you are stepping into a gym for the first time or chasing a new personal best, you will find a space
                that welcomes you and pushes you forward.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
                <AnimatedCounter value={7} label="Days a week open" />
                <AnimatedCounter value={100} suffix="%" label="Welcoming to beginners" />
                <AnimatedCounter value={1} label="Goal — your progress" />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-28 md:mt-36">
          <SectionHeading
            eyebrow="Why OKAVE?"
            title="Four reasons members stay."
            align="center"
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
            {features.map((f, i) => (
              <button
                key={f.num}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group relative flex min-h-[260px] flex-col justify-between p-7 text-left transition-colors duration-300 md:min-h-[320px] md:p-8 ${
                  active === i ? 'bg-panel' : 'bg-page hover:bg-panel/60'
                }`}
                aria-label={f.title}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-display text-sm font-bold tracking-[0.2em] ${active === i ? 'text-accent' : 'text-mist-500'}`}>
                    {f.num}
                  </span>
                  <f.icon
                    className={`h-7 w-7 transition-colors duration-300 ${active === i ? 'text-accent' : 'text-mist-500'}`}
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-heading md:text-2xl">
                    {f.title}
                  </h3>
                  <AnimatePresence initial={false}>
                    {active === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="overflow-hidden text-sm leading-relaxed text-mist-400"
                      >
                        <span className="block pt-3">{f.text}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-500 ${
                    active === i ? 'w-full' : 'w-0'
                  }`}
                  aria-hidden
                />
              </button>
            ))}
          </div>
          <Reveal delay={0.15} className="mt-10 flex justify-center">
            <Link to="/programmes" className="btn-outline group">
              Find Your Training Path
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="mt-24 md:mt-32">
        <Marquee
          items={['No Pain No Gain', '1% Better Every Day', 'Stronger Every Day', 'Your Fitness Journey Starts Here', 'Oshakati East', 'OKAVE Fitness Gym']}
        />
      </div>
    </section>
  );
}
