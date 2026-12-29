import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PageHero, FinalCTA } from '@/components/sections/SharedSections';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ImageReveal from '@/components/ui/ImageReveal';
import AnimatedHeadline from '@/components/ui/AnimatedHeadline';
import { useSEO } from '@/lib/seo';
import { programmes } from '@/config/business';

export default function Programmes() {
  useSEO(
    'Training Programmes in Oshakati',
    'Training programmes at OKAVE FITNESS GYM, Oshakati East, Namibia — strength, cardio, weight training, functional fitness, general fitness, personal training and weight management.',
    '/programmes'
  );

  const [active, setActive] = useState(programmes[0].id);
  const activeProgramme = programmes.find((p) => p.id === active) ?? programmes[0];

  return (
    <>
      <PageHero
        eyebrow="Training Programmes"
        title="Find your way to stronger."
        accentWords={['stronger.']}
        description="Seven focused training paths, each with a clear purpose. Select a programme to see what it is built for."
        image="/images/strength-lat-pulldown.jpg"
        imagePosition="center 24%"
      />

      <section className="py-24 md:py-32" aria-label="Programme selector">
        <div className="container-site">
          <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar" role="tablist" aria-label="Choose a programme">
            {programmes.map((p) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={active === p.id}
                onClick={() => setActive(p.id)}
                className={`shrink-0 rounded-pill border px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 ${
                  active === p.id
                    ? 'border-accent bg-accent text-ink'
                    : 'border-line text-mist-300 hover:border-accent hover:text-accent'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProgramme.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className="order-2 lg:order-1">
                <p className="eyebrow flex items-center gap-3">
                  <span className="h-px w-8 bg-accent" aria-hidden />
                  Programme {String(programmes.findIndex((p) => p.id === activeProgramme.id) + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-4 font-display text-display-md font-bold uppercase tracking-tight text-heading">
                  {activeProgramme.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-mist-400">{activeProgramme.description}</p>
                <ul className="mt-7 space-y-3">
                  {activeProgramme.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-mist-200">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <Link to="/memberships#enquiry" className="btn-primary group">
                    Start This Programme
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link to="/contact" className="btn-outline">
                    Ask A Question
                  </Link>
                </div>
              </div>
              <ImageReveal
                src={activeProgramme.image}
                alt={`${activeProgramme.title} at OKAVE FITNESS GYM`}
                className="order-1 aspect-[16/11] rounded-card lg:order-2 lg:aspect-[4/3.4]"
                zoom
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-panel py-24 md:py-32" aria-label="All programmes overview">
        <div className="container-site">
          <SectionHeading
            eyebrow="Every Path"
            title="Explore all programmes."
            description="Each programme is led with the same standard of coaching — choose by goal, not by difficulty."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05}>
                <button
                  onClick={() => {
                    setActive(p.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="dark-chrome group relative block w-full overflow-hidden rounded-card text-left"
                  aria-label={`View ${p.title} programme`}
                >
                  <ImageReveal src={p.image} alt={p.title} className="aspect-[4/3]" zoom />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-heading">{p.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-mist-300">{p.short}</p>
                  </div>
                  <ArrowRight className="absolute right-5 top-5 h-5 w-5 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-site text-center">
          <AnimatedHeadline
            text="Your programme is waiting."
            accentWords={['waiting.']}
            className="mx-auto max-w-3xl font-display text-display-md font-black uppercase text-heading"
          />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
