import { MapPin, Clock, Phone, Mail, MessageCircle, Navigation } from 'lucide-react';
import { PageHero } from '@/components/sections/SharedSections';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { ContactForm, EnquiryWhatsAppCTA } from '@/components/forms/EnquiryForms';
import { useSEO } from '@/lib/seo';
import { business, whatsappLink, defaultWhatsappMessage } from '@/config/business';

export default function Contact() {
  useSEO(
    'Contact Us',
    'Get in touch with OKAVE FITNESS GYM in Oshakati East, Namibia — send a message, chat on WhatsApp, find directions and opening hours.',
    '/contact'
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk."
        accentWords={['talk.']}
        description="Questions about memberships, training or anything else? Send a message or WhatsApp us — we reply fast."
        image="/images/members-posing.jpg"
        imagePosition="center 15%"
      />

      <section className="py-24 md:py-32" aria-labelledby="contact-form-heading">
        <div className="container-site">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Reach Out"
                title="We're here to help."
                accentWords={['help.']}
                description="However you prefer to communicate, we make it easy — message, WhatsApp or a quick visit."
              />
              <Reveal delay={0.15}>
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
                        {business.location}
                      </a>
                      <p className="mt-1 text-xs tracking-wide text-mist-500">{business.coordinates}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-heading">
                        Opening Hours
                      </h3>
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
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-heading">Phone</h3>
                      <p className="mt-1 text-sm text-mist-300">
                        {business.contactNumber} <span className="text-xs text-mist-500">[to be confirmed]</span>
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-heading">Email</h3>
                      <p className="mt-1 text-sm text-mist-300">
                        {business.email} <span className="text-xs text-mist-500">[to be confirmed]</span>
                      </p>
                    </div>
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <EnquiryWhatsAppCTA message={defaultWhatsappMessage} />
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    <Navigation className="h-4 w-4" />
                    Get Directions
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-card border border-line bg-well p-7 md:p-10">
                <h2 id="contact-form-heading" className="font-display text-xl font-bold uppercase tracking-tight text-heading">
                  Send us a message
                </h2>
                <p className="mt-2 mb-8 text-sm text-mist-400">
                  Fill in the form and we will get back to you as soon as possible.
                </p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-panel py-24 md:py-32" aria-labelledby="map-heading">
        <div className="container-site">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Find Us"
                title="Find your fitness home."
                accentWords={['home.']}
                description="We are in Oshakati East, Namibia — easy to reach, easy to find, and easy to start."
              />
              <Reveal delay={0.2}>
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-10">
                  Open in Google Maps
                  <Navigation className="h-4 w-4" />
                </a>
              </Reveal>
              <Reveal delay={0.25}>
                <a
                  href={whatsappLink("Hi OKAVE! I'd like to visit the gym — what are your hours?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#25D366] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  Not sure about hours? Ask us on WhatsApp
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
                      <Navigation className="h-4 w-4" />
                    </a>
                    <p className="max-w-xs text-xs leading-relaxed text-mist-500">
                      Interactive map coming soon — the verified Google Maps embed will be connected here.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
