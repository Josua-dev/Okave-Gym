import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Clock, MessageCircle, Wrench, CheckCircle2, HelpCircle } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ImageReveal from '@/components/ui/ImageReveal';
import AnimatedHeadline from '@/components/ui/AnimatedHeadline';
import { business, facilities, whatsappLink, defaultWhatsappMessage } from '@/config/business';

export function FacilityShowcase() {
  return (
    <section className="bg-panel py-24 md:py-32" aria-labelledby="facilities-heading">
      <div className="container-site">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Our Facilities"
            title="Your space. Your strength."
            accentWords={['strength.']}
            description="Everything you need to train well — from heavy iron to open floor space, in a gym built for every level."
          />
          <Reveal delay={0.2}>
            <Link to="/facilities" className="btn-outline group shrink-0">
              Explore All Facilities
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {facilities.slice(0, 4).map((facility, i) => (
            <Reveal key={facility.id} delay={i * 0.08}>
              <Link
                to="/facilities"
                className="dark-chrome group relative block overflow-hidden rounded-card"
                aria-label={`${facility.title} — read more`}
              >
                <ImageReveal src={facility.image} alt={facility.title} className="aspect-[16/10]" zoom />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white md:text-2xl">
                      {facility.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-mist-400">
                      Facility {String(i + 1).padStart(2, '0')}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeTeaser() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="programmes-heading">
      <div className="container-site">
        <SectionHeading
          eyebrow="Training Programmes"
          title="Find your way to stronger."
          accentWords={['stronger.']}
          description="Seven clear training paths — whichever your goal, there is a programme built for it."
          align="center"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Strength Training', image: '/images/strength-lat-pulldown.jpg' },
            { title: 'Cardio & Endurance', image: '/images/cross-trainer.jpg' },
            { title: 'Weight Training', image: '/images/machine-lat-pulldown.jpg' },
            { title: 'Functional Fitness', image: '/images/coach-guidance.jpg' },
            { title: 'General Fitness', image: '/images/gym-floor-members.jpg' },
            { title: 'Weight Management', image: '/images/rowing-floor.jpg' },
          ].map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <Link to="/programmes" className="dark-chrome group relative block overflow-hidden rounded-card" aria-label={`${p.title} programme`}>
                <ImageReveal src={p.image} alt={p.title} className="aspect-[4/3]" zoom />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6">
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white">{p.title}</h3>
                  <ArrowRight className="h-5 w-5 text-accent transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MemberExperience() {
  return (
    <section className="bg-panel py-24 md:py-32" aria-labelledby="members-heading">
      <div className="container-site">
        <SectionHeading
          eyebrow="Member Experience"
          title="Every journey matters."
          accentWords={['matters.']}
          description="Real stories from real members — this is what training at OKAVE is about."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              quote:
                'The atmosphere here is different — everyone pushes each other. I have never felt this strong or this consistent.',
              name: '[Member story — placeholder]',
              detail: 'Strength Training journey',
              image: '/images/gym-floor-community.jpg',
            },
            {
              quote:
                'I walked in knowing nothing about training. The team guided me step by step until the gym felt like home.',
              name: '[Member story — placeholder]',
              detail: 'General Fitness journey',
              image: '/images/members-posing-2.jpg',
            },
            {
              quote:
                'Six months of showing up changed everything — my energy, my confidence, my discipline. Best decision I made.',
              name: '[Member story — placeholder]',
              detail: 'Weight Management journey',
              image: '/images/stretch-mat.jpg',
            },
          ].map((story, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-card border border-line bg-well p-7">
                <blockquote className="flex-1 text-sm leading-relaxed text-mist-200">“{story.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-line pt-5">
                  <img
                    src={story.image}
                    alt="Member training"
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-heading">{story.name}</p>
                    <p className="text-xs text-mist-500">{story.detail}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrainerTeaser() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="trainers-heading">
      <div className="container-site">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Our Team"
            title="Guidance that moves you forward."
            accentWords={['forward.']}
            description="Coaching that meets you where you are — and takes you where you want to be."
          />
          <Reveal delay={0.2}>
            <Link to="/personal-training" className="btn-outline group shrink-0">
              Meet The Team
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              image: '/images/coach-member-wall.jpg',
              role: 'Strength & Conditioning',
            },
            {
              image: '/images/coach-guidance.jpg',
              role: 'Weight Management & General Fitness',
            },
            {
              image: '/images/cable-training.jpg',
              role: 'Functional & Group Training',
            },
          ].map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Link to="/personal-training" className="dark-chrome group relative block overflow-hidden rounded-card" aria-label={`Trainer — ${t.role}`}>
                <ImageReveal src={t.image} alt={`Trainer specialising in ${t.role}`} className="aspect-[3/4]" zoom />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="placeholder-note inline-flex items-center gap-1.5 !border-warning/40">
                    <HelpCircle className="h-3 w-3" /> Profile placeholder
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-tight text-white">{t.role}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="dark-chrome relative overflow-hidden" aria-labelledby="final-cta-heading">
      <div className="absolute inset-0">
        <img
          src="/images/cta-overhead-press.jpg"
          alt="Athlete lifting weights in a dark gym"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" aria-hidden />
      </div>
      <div className="container-site relative z-10 py-32 text-center md:py-44">
        <Reveal>
          <span className="eyebrow">No more waiting</span>
        </Reveal>
        <AnimatedHeadline
          text="Your journey starts now."
          accentWords={['now.']}
          className="mx-auto mt-6 max-w-4xl font-display text-display-lg font-black uppercase text-white"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base text-snow-300 md:text-lg">
            Every transformation begins with a decision. Make yours today.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/memberships#enquiry" className="btn-primary">
              Join OKAVE Fitness Gym
            </Link>
            <a
              href={whatsappLink("Hi OKAVE! I'd like to join the gym.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section className="bg-panel py-24 md:py-32" aria-labelledby="location-heading">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Find Us"
              title="Find your fitness home."
              accentWords={['home.']}
              description="We are located in Oshakati East, in the Oshana Region of northern Namibia. Tap below for directions, or reach out any time — we would love to show you around."
            />
            <Reveal delay={0.2}>
              <ul className="mt-10 space-y-6">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-heading">Location</h3>
                    <a
                      href={business.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm text-mist-300 hover:text-accent"
                    >
                      {business.location} — open in Google Maps
                    </a>
                    <p className="mt-1 text-xs tracking-wide text-mist-500">{business.coordinates}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-heading">Opening Hours</h3>
                    <ul className="mt-1 space-y-0.5 text-sm text-mist-300">
                      {business.openingHours.map((h) => (
                        <li key={h.days}>
                          {h.days}: {h.hours}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-heading">WhatsApp</h3>
                    <a
                      href={whatsappLink(defaultWhatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm text-mist-300 hover:text-accent"
                    >
                      Message us any time — quick replies during opening hours
                    </a>
                  </div>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.3}>
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-10">
                Get Directions
                <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-card border border-line">
              {business.mapsEmbedUrl ? (
                <iframe
                  src={business.mapsEmbedUrl}
                  title={`${business.name} location map`}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-well p-8 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <MapPin className="h-8 w-8" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-heading">{business.name}</h3>
                    <p className="mt-1 text-sm text-mist-400">{business.location}</p>
                  </div>
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !py-3">
                    Open in Google Maps
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="flex max-w-xs items-start gap-2 text-xs leading-relaxed text-mist-500">
                    <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" />
                    Interactive map coming soon — the verified Google Maps embed will be connected here.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function VisitInfoBar() {
  return (
    <section className="border-y border-line bg-panel py-16" aria-label="Visit summary">
      <div className="container-site grid gap-10 md:grid-cols-3">
        {[
          { icon: MapPin, title: 'Where', text: business.location },
          { icon: Clock, title: 'When', text: 'Open 7 days — see hours on the Contact page' },
          { icon: CheckCircle2, title: 'Who', text: 'Every level — beginners to athletes' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="flex items-start gap-4"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
              <item.icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-accent">{item.title}</h3>
              <p className="mt-1 text-sm text-mist-300">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, accentWords, description, image, imagePosition = 'center' }: { eyebrow: string; title: string; accentWords?: string[]; description?: string; image: string; imagePosition?: string }) {
  return (
    <section className="dark-chrome relative flex min-h-[64svh] items-end overflow-hidden">
      <motion.img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: imagePosition }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 5, ease: 'easeOut' }}
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/45 to-ink" aria-hidden />
      <div className="container-site relative z-10 pb-20 pt-44">
        <Reveal>
          <span className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-accent" aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
        <AnimatedHeadline
          text={title}
          accentWords={accentWords}
          as="h1"
          className="mt-5 max-w-4xl font-display text-display-lg font-black uppercase text-white"
        />
        {description && (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-base text-snow-300 md:text-lg">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

