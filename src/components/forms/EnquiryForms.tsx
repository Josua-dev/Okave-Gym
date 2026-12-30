import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, Send, MessageCircle } from 'lucide-react';
import { submitEnquiry, type EnquiryPayload } from '@/lib/supabase';
import { membershipPlans, whatsappLink } from '@/config/business';
import { notifyEnquiry, enquiryWhatsAppUrl } from '@/lib/notify';

const contactSchema = z.object({
  full_name: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  subject: z.string().min(2, 'Please add a subject'),
  message: z.string().min(10, 'Please write a message of at least 10 characters'),
});

const enquirySchema = z.object({
  full_name: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  membership: z.string().min(1, 'Please select a membership'),
  preferred_contact: z.enum(['phone', 'whatsapp', 'email']),
  message: z.string().optional(),
});

const trainerSchema = z.object({
  full_name: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  preferred_contact: z.enum(['phone', 'whatsapp', 'email']),
  message: z.string().optional(),
});

type ContactData = z.infer<typeof contactSchema>;
type EnquiryData = z.infer<typeof enquirySchema>;
type TrainerData = z.infer<typeof trainerSchema>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="field-error flex items-center gap-1" role="alert">
      <AlertCircle className="h-3.5 w-3.5" />
      {message}
    </p>
  );
}

function SuccessPanel({
  title,
  text,
  onReset,
  whatsappUrl,
}: {
  title: string;
  text: string;
  onReset: () => void;
  whatsappUrl?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-4 rounded-card border border-success/30 bg-success/10 p-10 text-center"
      role="status"
    >
      <CheckCircle2 className="h-12 w-12 text-success" />
      <h3 className="font-display text-xl font-bold text-heading">{title}</h3>
      <p className="max-w-sm text-sm text-mist-300">{text}</p>
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !bg-[#25D366] !border-[#25D366] hover:!bg-[#1faa52] hover:!border-[#1faa52] !py-2.5 !text-xs"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        )}
        <button onClick={onReset} className="btn-outline !py-2.5 !text-xs">
          Send Another Enquiry
        </button>
      </div>
    </motion.div>
  );
}

function SubmitButton({ submitting, label }: { submitting: boolean; label: string }) {
  return (
    <button type="submit" disabled={submitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
      {submitting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Sending…
        </>
      ) : (
        <>
          {label}
          <Send className="h-4 w-4" />
        </>
      )}
    </button>
  );
}

function FailPanel({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      role="alert"
      className="mt-4 flex items-center justify-between gap-3 rounded-card border border-error/40 bg-error/10 px-4 py-3 text-sm text-error"
    >
      <span className="flex items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0" />
        {message}
      </span>
      <button onClick={onDismiss} className="text-xs font-semibold uppercase tracking-wide underline">
        Dismiss
      </button>
    </motion.p>
  );
}

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'success' | 'error'>('idle');
  const [sentPayload, setSentPayload] = useState<EnquiryPayload | null>(null);
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactData) => {
    setState('idle');
    const payload: EnquiryPayload = {
      type: 'general',
      full_name: data.full_name,
      phone: data.phone,
      email: data.email || undefined,
      subject: data.subject,
      message: data.message,
    };
    const [result, emailed] = await Promise.all([
      submitEnquiry(payload),
      notifyEnquiry(payload),
    ]);
    if (result.ok || emailed) {
      setSentPayload(payload);
      setState('success');
      reset();
    } else {
      setServerError(result.error ?? 'Something went wrong.');
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Message sent!"
        text="Thank you for reaching out. The OKAVE team will get back to you shortly."
        whatsappUrl={sentPayload ? enquiryWhatsAppUrl(sentPayload) : undefined}
        onReset={() => {
          setSentPayload(null);
          setState('idle');
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">
            Full Name *
          </label>
          <input id="c-name" className="field-input" placeholder="Your name" {...register('full_name')} />
          <FieldError message={errors.full_name?.message} />
        </div>
        <div>
          <label htmlFor="c-phone" className="field-label">
            Phone Number *
          </label>
          <input id="c-phone" type="tel" className="field-input" placeholder="+264 …" {...register('phone')} />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="c-email" className="field-label">
          Email
        </label>
        <input id="c-email" type="email" className="field-input" placeholder="you@example.com" {...register('email')} />
        <FieldError message={errors.email?.message} />
      </div>
      <div>
        <label htmlFor="c-subject" className="field-label">
          Subject *
        </label>
        <input id="c-subject" className="field-input" placeholder="How can we help?" {...register('subject')} />
        <FieldError message={errors.subject?.message} />
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">
          Message *
        </label>
        <textarea id="c-message" rows={5} className="field-input resize-none" placeholder="Tell us more…" {...register('message')} />
        <FieldError message={errors.message?.message} />
      </div>
      <SubmitButton submitting={isSubmitting} label="Send Message" />
      <AnimatePresence>
        {state === 'error' && <FailPanel message={serverError} onDismiss={() => setState('idle')} />}
      </AnimatePresence>
    </form>
  );
}

export function MembershipEnquiryForm({ preselectedPlan }: { preselectedPlan?: string }) {
  const [state, setState] = useState<'idle' | 'success' | 'error'>('idle');
  const [sentPayload, setSentPayload] = useState<EnquiryPayload | null>(null);
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { membership: preselectedPlan ?? '', preferred_contact: 'phone' },
  });

  const onSubmit = async (data: EnquiryData) => {
    setState('idle');
    const payload: EnquiryPayload = {
      type: 'membership',
      full_name: data.full_name,
      phone: data.phone,
      membership: data.membership,
      preferred_contact: data.preferred_contact,
      message: data.message || undefined,
    };
    const [result, emailed] = await Promise.all([
      submitEnquiry(payload),
      notifyEnquiry(payload),
    ]);
    if (result.ok || emailed) {
      setSentPayload(payload);
      setState('success');
      reset({ membership: data.membership, preferred_contact: 'phone', full_name: '', phone: '', message: '' });
    } else {
      setServerError(result.error ?? 'Something went wrong.');
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Enquiry received!"
        text="Thank you for your interest in OKAVE FITNESS GYM. Our team will contact you using your preferred method."
        whatsappUrl={sentPayload ? enquiryWhatsAppUrl(sentPayload) : undefined}
        onReset={() => {
          setSentPayload(null);
          setState('idle');
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="m-name" className="field-label">
            Full Name *
          </label>
          <input id="m-name" className="field-input" placeholder="Your name" {...register('full_name')} />
          <FieldError message={errors.full_name?.message} />
        </div>
        <div>
          <label htmlFor="m-phone" className="field-label">
            Phone Number *
          </label>
          <input id="m-phone" type="tel" className="field-input" placeholder="+264 …" {...register('phone')} />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>
      <div>
        <label htmlFor="m-plan" className="field-label">
          Selected Membership *
        </label>
        <select id="m-plan" className="field-input appearance-none" {...register('membership')}>
          <option value="" disabled className="bg-panel">
            Choose a membership…
          </option>
          {membershipPlans.map((p) => (
            <option key={p.id} value={p.name} className="bg-panel">
              {p.name}
            </option>
          ))}
        </select>
        <FieldError message={errors.membership?.message} />
      </div>
      <div>
        <span className="field-label">Preferred Contact Method *</span>
        <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Preferred contact method">
          {(['phone', 'whatsapp', 'email'] as const).map((method) => (
            <label key={method} className="cursor-pointer">
              <input type="radio" value={method} className="peer sr-only" {...register('preferred_contact')} />
              <span className="block rounded-card border border-line bg-well py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.14em] text-mist-400 transition-colors peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-accent">
                {method === 'whatsapp' ? 'WhatsApp' : method.charAt(0).toUpperCase() + method.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="m-message" className="field-label">
          Additional Message
        </label>
        <textarea
          id="m-message"
          rows={4}
          className="field-input resize-none"
          placeholder="Any questions or details you'd like to share…"
          {...register('message')}
        />
      </div>
      <SubmitButton submitting={isSubmitting} label="Request Membership Info" />
      <AnimatePresence>
        {state === 'error' && <FailPanel message={serverError} onDismiss={() => setState('idle')} />}
      </AnimatePresence>
    </form>
  );
}

export function TrainerEnquiryForm({ trainerName }: { trainerName?: string }) {
  const [state, setState] = useState<'idle' | 'success' | 'error'>('idle');
  const [sentPayload, setSentPayload] = useState<EnquiryPayload | null>(null);
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TrainerData>({ resolver: zodResolver(trainerSchema), defaultValues: { preferred_contact: 'whatsapp' } });

  const onSubmit = async (data: TrainerData) => {
    setState('idle');
    const payload: EnquiryPayload = {
      type: 'personal_training',
      full_name: data.full_name,
      phone: data.phone,
      preferred_contact: data.preferred_contact,
      subject: trainerName ? `Personal training with ${trainerName}` : 'Personal training enquiry',
      message: data.message || undefined,
    };
    const [result, emailed] = await Promise.all([
      submitEnquiry(payload),
      notifyEnquiry(payload),
    ]);
    if (result.ok || emailed) {
      setSentPayload(payload);
      setState('success');
      reset();
    } else {
      setServerError(result.error ?? 'Something went wrong.');
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <SuccessPanel
        title="Request sent!"
        text="Thank you for your interest in personal training. The team will be in touch to arrange your sessions."
        whatsappUrl={sentPayload ? enquiryWhatsAppUrl(sentPayload) : undefined}
        onReset={() => {
          setSentPayload(null);
          setState('idle');
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="t-name" className="field-label">
            Full Name *
          </label>
          <input id="t-name" className="field-input" placeholder="Your name" {...register('full_name')} />
          <FieldError message={errors.full_name?.message} />
        </div>
        <div>
          <label htmlFor="t-phone" className="field-label">
            Phone Number *
          </label>
          <input id="t-phone" type="tel" className="field-input" placeholder="+264 …" {...register('phone')} />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>
      <div>
        <span className="field-label">Preferred Contact Method *</span>
        <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Preferred contact method">
          {(['phone', 'whatsapp', 'email'] as const).map((method) => (
            <label key={method} className="cursor-pointer">
              <input type="radio" value={method} className="peer sr-only" {...register('preferred_contact')} />
              <span className="block rounded-card border border-line bg-well py-2.5 text-center font-display text-xs font-bold uppercase tracking-[0.14em] text-mist-400 transition-colors peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-accent">
                {method === 'whatsapp' ? 'WhatsApp' : method.charAt(0).toUpperCase() + method.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="t-message" className="field-label">
          Your Goals
        </label>
        <textarea
          id="t-message"
          rows={4}
          className="field-input resize-none"
          placeholder="Tell us about your goals and availability…"
          {...register('message')}
        />
      </div>
      <SubmitButton submitting={isSubmitting} label="Request Personal Training" />
      <AnimatePresence>
        {state === 'error' && <FailPanel message={serverError} onDismiss={() => setState('idle')} />}
      </AnimatePresence>
    </form>
  );
}

export function EnquiryWhatsAppCTA({ message, label }: { message: string; label?: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-outline w-full !border-[#25D366]/50 !text-[#25D366] hover:!bg-[#25D366]/10 sm:w-auto"
    >
      {label ?? 'Enquire via WhatsApp'}
    </a>
  );
}
