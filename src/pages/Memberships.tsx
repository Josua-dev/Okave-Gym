import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, BadgeCheck, Sparkles } from 'lucide-react';
import { PageHero, FinalCTA } from '@/components/sections/SharedSections';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import AnimatedHeadline from '@/components/ui/AnimatedHeadline';
import FAQAccordion from '@/components/sections/FAQAccordion';
import { MembershipEnquiryForm, EnquiryWhatsAppCTA } from '@/components/forms/EnquiryForms';
import { useSEO, useFaqSchema } from '@/lib/seo';
import { membershipPlans, membershipFaqs, heroImage } from '@/config/business';

const comparisonRows: { label: string; values: Record<string, string> }[] = [
  { label: 'Full gym floor access', values: {} },
  { label: 'All standard training areas', values: {} },
  { label: 'Access during all opening hours', values: {} },
];

export default function Memberships() {
  useSEO(
    'Gym Memberships in Oshakati',
    'Flexible gym memberships at OKAVE FITNESS GYM, Oshakati East, Namibia — monthly, three, six and twelve month options. Invest in yourself.',
    '/memberships'
  );
  useFaqSchema(membershipFaqs);

  const [params, setParams] = useSearchParams();
  const selectedPlanId = params.get('plan') ?? membershipPlans[0].id;
  const [activePlan, setActivePlan] = useState(selectedPlanId);

  useEffect(() => {
    setActivePlan(params.get('plan') ?? membershipPlans[0].id);
  }, [params]);

  const selectPlan = (id: string) => {
    setActivePlan(id);
    setParams({ plan: id });
  };

  const active = membershipPlans.find((p) => p.id === activePlan) ?? membershipPlans[0];
  const recommended = membershipPlans.find((p) => p.recommended);

  return (
    <>
      <PageHero
        eyebrow="Memberships"
        title="Invest in yourself."
        accentWords={['yourself.']}
        description="Choose the commitment that fits your life. Every membership unlocks the full OKAVE training experience."
        image={heroImage}
        imagePosition="center 36%"
      />

      <section className="py-24 md:py-32" aria-labelledby="plans-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Membership Options"
            title="Pick your timeline."
            accentWords={['timeline.']}
            description="Four straightforward durations — no hidden tiers. Pricing is confirmed directly with our team so you always receive current, accurate rates."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {membershipPlans.map((plan, i) => {
              const isActive = plan.id === activePlan;
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    onClick={() => selectPlan(plan.id)}
                    aria-pressed={isActive}
                    className={`group relative flex h-full w-full flex-col rounded-card border p-7 text-left transition-all duration-300 ease-smooth ${
                      isActive
                        ? 'border-accent bg-well shadow-accentGlow'
                        : 'border-line bg-page hover:border-line-strong'
                    }`}
                  >
                    {recommended?.id === plan.id && (
                      <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-pill bg-accent px-3 py-1 font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">
                        <Sparkles className="h-3 w-3" /> Recommended
                      </span>
                    )}
                    <span className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-mist-500">
                        {plan.duration}
                      </span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                          isActive ? 'border-accent bg-accent text-ink' : 'border-line-strong text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-heading">
                      {plan.name}
                    </h3>
                    <p className="mt-1 font-display text-lg font-bold text-accent">{plan.priceNote}</p>
                    <ul className="mt-6 flex-1 space-y-3">
                      {plan.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-mist-300">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <span
                      className={`mt-7 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.16em] ${
                        isActive ? 'text-accent' : 'text-mist-400 group-hover:text-accent'
                      }`}
                    >
                      Select & Enquire
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse rounded-card" aria-label="Membership comparison">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-5 text-left font-display text-xs font-bold uppercase tracking-[0.2em] text-mist-500">
                    Compare
                  </th>
                  {membershipPlans.map((p) => (
                    <th
                      scope="col"
                      key={p.id}
                      className={`p-5 text-center font-display text-sm font-bold uppercase tracking-[0.14em] ${
                        p.id === activePlan ? 'text-accent' : 'text-heading'
                      }`}
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <td className="p-5 text-sm text-mist-300">{row.label}</td>
                    {membershipPlans.map((p) => (
                      <td key={p.id} className="p-5 text-center">
                        <Check className={`mx-auto h-5 w-5 ${p.id === activePlan ? 'text-accent' : 'text-mist-500'}`} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-5 text-sm text-mist-300">Pricing</td>
                  {membershipPlans.map((p) => (
                    <td key={p.id} className="p-5 text-center text-sm text-mist-400">
                      On enquiry
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 bg-panel py-24 md:py-32" aria-labelledby="enquiry-heading">
        <div className="container-site">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Membership Enquiry"
                title="Ready when you are."
                accentWords={['are.']}
                description={`You've selected the ${active.name} membership. Submit the form and our team will confirm current pricing, answer your questions and get you started.`}
              />
              <Reveal delay={0.2}>
                <div className="mt-8 rounded-card border border-line bg-well p-6">
                  <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.18em] text-accent">
                    <BadgeCheck className="h-5 w-5" /> Selected: {active.name} — {active.duration}
                  </p>
                  <p className="mt-2 text-sm text-mist-400">{active.access}</p>
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-6">
                  <EnquiryWhatsAppCTA message={`Hi OKAVE! I'm interested in the ${active.name} membership. Please send me the current pricing.`} label={`Ask about ${active.name} on WhatsApp`} />
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="rounded-card border border-line bg-well p-7 md:p-10">
                <MembershipEnquiryForm key={activePlan} preselectedPlan={active.name} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="faq-heading">
        <div className="container-site max-w-4xl">
          <SectionHeading eyebrow="Questions" title="Membership FAQs." align="center" />
          <Reveal delay={0.15} className="mt-12">
            <FAQAccordion items={membershipFaqs} idPrefix="membership-faq" />
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-site text-center">
          <AnimatedHeadline
            text="Stronger every day starts today."
            accentWords={['today.']}
            className="mx-auto max-w-3xl font-display text-display-md font-black uppercase text-heading"
          />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
