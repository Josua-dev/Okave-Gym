import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Eye, HeartHandshake, Compass, Flame, Users, ArrowRight } from 'lucide-react';
import { PageHero, VisitInfoBar, FinalCTA } from '@/components/sections/SharedSections';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ImageReveal from '@/components/ui/ImageReveal';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Marquee from '@/components/ui/Marquee';
import { useSEO } from '@/lib/seo';
import { aboutImage, communityImage } from '@/config/business';

const values = [
  { icon: Flame, title: 'Discipline', text: 'Show up, do the work. Small consistent efforts compound into remarkable results.' },
  { icon: Users, title: 'Community', text: 'Nobody trains alone here. We celebrate every first rep, every personal best, every milestone.' },
  { icon: Compass, title: 'Guidance', text: 'Clear direction for every level — from your very first session to your next competition.' },
  { icon: HeartHandshake, title: 'Inclusivity', text: 'Every body, every age, every starting point. The gym floor belongs to everyone.' },
];

export default function About() {
  useSEO(
    'About Us',
    'Learn the story, philosophy and values behind OKAVE FITNESS GYM in Oshakati East, Namibia — more than a gym, a community.',
    '/about'
  );

  return (
    <>
      <PageHero
        eyebrow="About OKAVE"
        title="More than a gym. A community."
        accentWords={['community.']}
        description="OKAVE FITNESS GYM exists to help the people of Oshakati East build healthier, stronger, more confident lives — one session at a time."
        image={aboutImage}
        imagePosition="center 20%"
      />

      <section className="py-24 md:py-32" aria-labelledby="story-heading">
        <div className="container-site">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="Built for Oshakati East."
                accentWords={['East.']}
              />
              <Reveal delay={0.15}>
                <p className="mt-5 text-base leading-relaxed text-mist-400">
                  OKAVE FITNESS GYM was founded on a simple belief: everyone deserves a place to pursue their health
                  without feeling out of place. Too many people avoid gyms because they fear they will be judged —
                  we built OKAVE to be the opposite of that.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-5 text-base leading-relaxed text-mist-400">
                  Here, a first-time lifter and a seasoned athlete train on the same floor, share the same energy and
                  push each other forward. That is what makes OKAVE more than a gym: it is a community where fitness
                  becomes a lifestyle, and strength becomes a habit.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-10 grid grid-cols-3 gap-6">
                  <AnimatedCounter value={7} label="Days a week open" />
                  <AnimatedCounter value={100} suffix="%" label="Every level welcome" />
                  <AnimatedCounter value={1} label="Community, one gym" />
                </div>
              </Reveal>
            </div>
            <ImageReveal
              src={communityImage}
              alt="Members training together in a group session"
              className="aspect-[4/5] rounded-card md:aspect-[5/6]"
              parallax
              zoom
            />
          </div>
        </div>
      </section>

      <section className="bg-panel py-24 md:py-32" aria-labelledby="mission-heading">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-card border border-line bg-well p-8 md:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-ink">
                <Target className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-heading">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-400 md:text-base">
                To provide Oshakati East with a modern, welcoming fitness home where anyone — regardless of starting
                point — can build health, strength, discipline and confidence through great coaching and a supportive
                community.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-card border border-line bg-well p-8 md:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-ink">
                <Eye className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-heading">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-400 md:text-base">
                To be Namibia's most recognised local fitness brand — the gym people recommend, the brand the community
                trusts, and the standard other fitness destinations aspire to.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="container-site mt-20">
          <SectionHeading eyebrow="Core Values" title="What we stand for." align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="rounded-card border border-line bg-well p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight text-heading">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <VisitInfoBar />

      <section className="py-24 md:py-32" aria-labelledby="join-cta">
        <div className="container-site text-center">
          <SectionHeading
            eyebrow="Experience It Yourself"
            title="The best way to understand OKAVE is to walk in."
            align="center"
          />
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/memberships" className="btn-primary group">
                View Memberships
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee items={['Stronger Every Day', 'Health', 'Strength', 'Confidence', 'Discipline', 'Community']} />

      <FinalCTA />
    </>
  );
}
