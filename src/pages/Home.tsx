import CinematicHero from '@/components/sections/CinematicHero';
import BrandIntroduction from '@/components/sections/BrandIntroduction';
import { FacilityShowcase, ProgrammeTeaser, MemberExperience, TrainerTeaser, FinalCTA, LocationSection, VisitInfoBar } from '@/components/sections/SharedSections';
import FAQAccordion from '@/components/sections/FAQAccordion';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { homeFaqs } from '@/config/business';
import { useSEO, useFaqSchema } from '@/lib/seo';

export default function Home() {
  useSEO(
    'Gym in Oshakati East, Namibia',
    'OKAVE FITNESS GYM — a modern, welcoming fitness destination in Oshakati East, Namibia. Strength training, cardio, free weights, functional training and personal training. Your fitness journey starts here.',
    '/'
  );
  useFaqSchema(homeFaqs);

  return (
    <>
      <CinematicHero
        title={'STRONGER\nEVERY DAY.'}
        subtitle="Your journey. Your strength. Your transformation. Discover a place where every workout brings you closer to your strongest self."
        image="/images/home-hero-okave-gym.jpg"
        imagePosition="center 44%"
      />
      <VisitInfoBar />
      <BrandIntroduction />
      <FacilityShowcase />
      <ProgrammeTeaser />
      <MemberExperience />
      <TrainerTeaser />
      <FinalCTA />
      <LocationSection />
      <section className="scroll-mt-24 py-24 md:py-32" aria-labelledby="home-faq-heading">
        <div className="container-site max-w-4xl">
          <SectionHeading eyebrow="Questions" title="Gym in Oshakati — FAQs." align="center" />
          <Reveal delay={0.15} className="mt-12">
            <FAQAccordion items={homeFaqs} idPrefix="home-faq" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
