import { HelpCircle, GraduationCap, Award, Clock3 } from 'lucide-react';
import { PageHero, FinalCTA } from '@/components/sections/SharedSections';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ImageReveal from '@/components/ui/ImageReveal';
import AnimatedHeadline from '@/components/ui/AnimatedHeadline';
import { TrainerEnquiryForm, EnquiryWhatsAppCTA } from '@/components/forms/EnquiryForms';
import { useSEO } from '@/lib/seo';
import { trainers } from '@/config/business';

const ptBenefits = [
  {
    title: 'Fully personalised',
    text: 'Every session is designed around your goals, fitness level and schedule — nothing generic.',
  },
  {
    title: 'Technique first',
    text: 'Learn to move correctly from day one, so you train safely and get results faster.',
  },
  {
    title: 'Real accountability',
    text: 'A coach who notices when you skip, celebrates when you progress, and keeps you honest.',
  },
  {
    title: 'Faster progress',
    text: 'Structured programming and expert adjustment beat guesswork every single time.',
  },
];

export default function PersonalTraining() {
  useSEO(
    'Personal Training in Oshakati East',
    'One-on-one personal training at OKAVE FITNESS GYM, Oshakati East, Namibia. Expert coaching, personalised programmes and real accountability.',
    '/personal-training'
  );

  return (
    <>
      <PageHero
        eyebrow="Personal Training"
        title="Guidance that moves you forward."
        accentWords={['forward.']}
        description="One-on-one coaching built entirely around your body, your goals and your schedule."
        image="/images/coach-guidance.jpg"
        imagePosition="center 44%"
      />

      <section className="py-24 md:py-32" aria-labelledby="pt-benefits">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Personal Training?"
            title="Train smarter, not just harder."
            description="A personal trainer does more than count your reps. They build the plan, correct the details and hold the standard — so every session moves you forward."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ptBenefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.07}>
                <div className="h-full rounded-card border border-line bg-well p-7">
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-heading">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel py-24 md:py-32" aria-labelledby="trainers-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Trainers"
            title="Meet your coaches."
            description="Profiles below are placeholders awaiting the gym's confirmed trainer information."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {trainers.map((trainer, i) => (
              <Reveal key={trainer.id} delay={i * 0.1}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-well">
                  <ImageReveal src={trainer.image} alt={`Trainer specialising in ${trainer.specialisation}`} className="aspect-[4/5]" zoom />
                  <div className="flex flex-1 flex-col p-7">
                    <p className="placeholder-note inline-flex w-fit items-center gap-1.5">
                      <HelpCircle className="h-3 w-3" /> Profile placeholder
                    </p>
                    <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-tight text-heading">
                      {trainer.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-accent">{trainer.specialisation}</p>
                    <dl className="mt-5 flex-1 space-y-3 text-sm">
                      <div className="flex items-start gap-2.5">
                        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-mist-500" />
                        <div>
                          <dt className="sr-only">Qualifications</dt>
                          <dd className="text-mist-400">{trainer.qualifications}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-mist-500" />
                        <div>
                          <dt className="sr-only">Experience</dt>
                          <dd className="text-mist-400">{trainer.experience}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-mist-500" />
                        <div>
                          <dt className="sr-only">Biography</dt>
                          <dd className="leading-relaxed text-mist-400">{trainer.bio}</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32" aria-labelledby="pt-enquiry">
        <div className="container-site">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Start Training"
                title="Book your first session."
                accentWords={['session.']}
                description="Tell us where you are and where you want to be. We will match you with the right coach and arrange your first session."
              />
              <Reveal delay={0.2}>
                <div className="mt-8">
                  <EnquiryWhatsAppCTA message="Hi OKAVE! I'd like to enquire about personal training." label="Enquire via WhatsApp" />
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="rounded-card border border-line bg-well p-7 md:p-10">
                <TrainerEnquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site text-center">
          <AnimatedHeadline
            text="One coach. One plan. One goal — yours."
            accentWords={['yours.']}
            className="mx-auto max-w-4xl font-display text-display-sm font-black uppercase text-heading md:text-display-md"
          />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
