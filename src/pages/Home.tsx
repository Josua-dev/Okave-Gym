import CinematicHero from '@/components/sections/CinematicHero';
import BrandIntroduction from '@/components/sections/BrandIntroduction';
import { FacilityShowcase, ProgrammeTeaser, MemberExperience, TrainerTeaser, FinalCTA, LocationSection, VisitInfoBar } from '@/components/sections/SharedSections';
import { useSEO } from '@/lib/seo';

export default function Home() {
  useSEO(
    'Gym in Oshakati East, Namibia',
    'OKAVE FITNESS GYM — a modern, welcoming fitness destination in Oshakati East, Namibia. Strength training, cardio, free weights, functional training and personal training. Your fitness journey starts here.',
    '/'
  );

  return (
    <>
      <CinematicHero
        title={'STRONGER\nEVERY DAY.'}
        subtitle="Your journey. Your strength. Your transformation. Discover a place where every workout brings you closer to your strongest self."
        image="/images/home-hero-gym-floor.jpg"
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
    </>
  );
}
