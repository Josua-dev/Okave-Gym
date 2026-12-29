import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Bike, HelpCircle, Check } from 'lucide-react';
import { PageHero, FinalCTA } from '@/components/sections/SharedSections';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ImageReveal from '@/components/ui/ImageReveal';
import AnimatedHeadline from '@/components/ui/AnimatedHeadline';
import { useSEO } from '@/lib/seo';
import { facilities } from '@/config/business';

export default function Facilities() {
  useSEO(
    'Gym Facilities in Oshakati East',
    'Explore the training facilities at OKAVE FITNESS GYM, Oshakati East, Namibia — strength zones, cardio equipment, free weights, machines and functional training space.',
    '/facilities'
  );

  const [active, setActive] = useState(facilities[0].id);
  const activeFacility = facilities.find((f) => f.id === active) ?? facilities[0];
  const unconfirmedCount = facilities.filter((f) => !f.verified).length;

  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Your space. Your strength."
        accentWords={['strength.']}
        description="A training environment built to support every kind of workout — from heavy lifting to heart-pumping cardio."
        image="/images/gym-floor-members.jpg"
        imagePosition="center 26%"
      />

      <section className="py-24 md:py-32" aria-labelledby="facility-detail">
        <div className="container-site">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-0">
            <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar lg:w-2/5 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0 lg:pr-10" role="tablist" aria-label="Facility categories">
              {facilities.map((f, i) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active === f.id}
                  onClick={() => setActive(f.id)}
                  className={`flex shrink-0 items-center gap-4 rounded-card px-5 py-4 text-left transition-colors duration-300 lg:w-full ${
                    active === f.id ? 'bg-well' : 'hover:bg-well/60'
                  }`}
                >
                  <span className={`font-display text-xs font-bold ${active === f.id ? 'text-accent' : 'text-mist-500'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`whitespace-nowrap font-display text-base font-bold uppercase tracking-tight lg:text-lg ${
                    active === f.id ? 'text-heading' : 'text-mist-400'
                  }`}>
                    {f.title}
                  </span>
                  {active === f.id && <motion.span layoutId="facility-indicator" className="ml-auto hidden h-1.5 w-1.5 rounded-full bg-accent lg:block" />}
                </button>
              ))}
            </div>

            <div className="lg:w-3/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFacility.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ImageReveal src={activeFacility.image} alt={activeFacility.title} className="aspect-[16/10] rounded-card" zoom />
                  <div className="mt-6 flex items-start gap-3">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Dumbbell className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-heading">
                        {activeFacility.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist-400 md:text-base">
                        {activeFacility.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="notice-warning mt-16 flex items-start gap-3">
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                {unconfirmedCount} of {facilities.length} facility descriptions await final confirmation from the gym.
                Verified details will replace the placeholders as they are confirmed.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-panel py-24 md:py-32" aria-labelledby="amenities-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Amenities & Notes"
            title="Details that make training easier."
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Clean & maintained', text: 'Equipment kept in good working order for safe, effective sessions.' },
              { title: 'All levels welcome', text: 'Beginners get guidance; experienced lifters get room to push.' },
              { title: 'Community floor', text: 'A motivating atmosphere where members train together.' },
            ].map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
                className="rounded-card border border-line bg-well p-7"
              >
                <Bike className="h-6 w-6 text-accent" aria-hidden />
                <h3 className="mt-4 flex items-center gap-2 font-display text-lg font-bold uppercase tracking-tight text-heading">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{a.text}</p>
              </motion.div>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2 text-center text-xs text-mist-500">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              Amenity descriptions are general and will be refined with confirmed gym information.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:pb-32">
        <div className="container-site text-center">
          <AnimatedHeadline
            text="See it for yourself."
            accentWords={['yourself.']}
            className="mx-auto max-w-3xl font-display text-display-md font-black uppercase text-heading"
          />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-xl text-mist-400">
              Visit us in Oshakati East — we will show you around and help you find your starting point.
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
