import { PageHero, FinalCTA } from '@/components/sections/SharedSections';
import MasonryGallery from '@/components/sections/MasonryGallery';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { useSEO } from '@/lib/seo';

export default function Gallery() {
  useSEO(
    'Gallery',
    'Photos from OKAVE FITNESS GYM in Oshakati East, Namibia — the gym floor, training in action, equipment and our community.',
    '/gallery'
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at OKAVE."
        accentWords={['OKAVE.']}
        description="A look inside the gym — the spaces, the training, the equipment and the people who make it what it is."
        image="/images/stretch-pair.jpg"
      />

      <section className="py-24 md:py-32" aria-label="Photo gallery">
        <div className="container-site">
          <SectionHeading
            eyebrow="Inside The Gym"
            title="Every image tells a story."
            description="Filter by category and tap any photo to view it full-screen."
          />
          <div className="mt-12">
            <MasonryGallery showFilters />
          </div>
          <Reveal delay={0.1}>
            <p className="notice-warning mt-12">
              Every photograph in this gallery was taken inside OKAVE FITNESS GYM in Oshakati East.
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
