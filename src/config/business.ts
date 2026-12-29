// ============================================================
// OKAVE FITNESS GYM — CENTRAL BUSINESS CONFIGURATION
// Every business detail on the website is edited from this file.
// Values marked [PLACEHOLDER] must be replaced with verified info.
// ============================================================

export const business = {
  name: 'OKAVE FITNESS GYM',
  shortName: 'OKAVE',
  tagline: 'STRONGER EVERY DAY.',
  supportingMessage: 'Your fitness journey starts here.',
  location: 'Oshakati East, Namibia',
  coordinates: '17°47\'35.4"S 15°42\'52.1"E',
  geo: { lat: -17.7931667, lng: 15.7144722 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=-17.7931667,15.7144722',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=-17.7931667,15.7144722&z=16&output=embed',
  // [PLACEHOLDER] Replace with the verified contact number.
  contactNumber: '+264 00 000 0000',
  // [PLACEHOLDER] Replace with the gym's WhatsApp number in full
  // international format, digits only (e.g. '264811234567').
  whatsappNumber: '000000000000',
  // [PLACEHOLDER] Replace with the verified email address.
  email: 'hello@okavefitness.example',
  openingHours: [
    { days: 'Monday – Friday', hours: '[PLACEHOLDER] 05:00 – 21:00' },
    { days: 'Saturday', hours: '[PLACEHOLDER] 06:00 – 18:00' },
    { days: 'Sunday', hours: '[PLACEHOLDER] 08:00 – 13:00' },
  ],
  social: {
    // [PLACEHOLDER] Replace with verified profile URLs, or set '' to hide.
    instagram: '',
    facebook: '',
    tiktok: '',
  },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const defaultWhatsappMessage = `Hi ${business.shortName}! I'd like to know more about your gym.`;

// ------------------------------------------------------------
// FACILITIES
// `verified: false` items are placeholders for confirmation —
// they render with a "To be confirmed" badge on the site.
// ------------------------------------------------------------
export interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  verified: boolean;
}

export const facilities: Facility[] = [
  {
    id: 'strength',
    title: 'Strength Training',
    description:
      'A dedicated strength zone with racks, benches and plate-loaded equipment — built for progressing from your first squat to your personal best. [PLACEHOLDER — confirm equipment list with the gym.]',
    image: '/images/strength-lat-pulldown.jpg',
    verified: false,
  },
  {
    id: 'cardio',
    title: 'Cardio Equipment',
    description:
      'Treadmills and cardio machines to build endurance, burn energy and strengthen your heart at your own pace. [PLACEHOLDER — confirm machine count and brands with the gym.]',
    image: '/images/cardio-room.jpg',
    verified: false,
  },
  {
    id: 'free-weights',
    title: 'Free Weights',
    description:
      'A complete dumbbell range and open lifting space for training that builds real-world strength and control. [PLACEHOLDER — confirm weight range with the gym.]',
    image: '/images/free-weights-bench.jpg',
    verified: false,
  },
  {
    id: 'machines',
    title: 'Weight Machines',
    description:
      'Guided resistance machines that make strength training safe and approachable for beginners while giving experienced members precise targeting. [PLACEHOLDER — confirm with the gym.]',
    image: '/images/machine-lat-pulldown.jpg',
    verified: false,
  },
  {
    id: 'functional',
    title: 'Functional Training',
    description:
      'Open space for movement-based training — kettlebells, ropes and dynamic work that improves how you move in everyday life. [PLACEHOLDER — confirm with the gym.]',
    image: '/images/mat-dumbbells.jpg',
    verified: false,
  },
  {
    id: 'general',
    title: 'General Workout Areas',
    description:
      'Spacious, welcoming floor space for stretching, core work and circuits — room to train without waiting. [PLACEHOLDER — confirm layout with the gym.]',
    image: '/images/gym-floor-members.jpg',
    verified: false,
  },
];

// ------------------------------------------------------------
// TRAINING PROGRAMMES
// ------------------------------------------------------------
export interface Programme {
  id: string;
  title: string;
  short: string;
  description: string;
  image: string;
  benefits: string[];
}

export const programmes: Programme[] = [
  {
    id: 'strength',
    title: 'Strength Training',
    short: 'Build a powerful foundation with structured barbell and machine work.',
    description:
      'Learn to lift with confidence. Our strength programme progresses you through the fundamental lifts with clear coaching points, sensible programming and steady, measurable progress — whether it is your first month or your fifth year under the bar.',
    image: '/images/strength-lat-pulldown.jpg',
    benefits: ['Structured progression', 'Fundamental lift technique', 'Measurable strength gains'],
  },
  {
    id: 'cardio',
    title: 'Cardio & Endurance',
    short: 'Strengthen your heart and build all-day energy.',
    description:
      'From steady treadmill sessions to interval conditioning, our cardio training improves stamina, supports weight management and leaves you with more energy for everything else in your life.',
    image: '/images/cross-trainer.jpg',
    benefits: ['Improved stamina', 'Heart health', 'Energy for daily life'],
  },
  {
    id: 'weight-training',
    title: 'Weight Training',
    short: 'Sculpt and tone with guided resistance training.',
    description:
      'Machine and free-weight sessions designed to build lean muscle, tone your physique and raise your metabolism — approachable for complete beginners, challenging for experienced lifters.',
    image: '/images/machine-lat-pulldown.jpg',
    benefits: ['Lean muscle development', 'Body toning', 'Metabolic health'],
  },
  {
    id: 'functional',
    title: 'Functional Fitness',
    short: 'Move better in sport and everyday life.',
    description:
      'Dynamic, full-body training using kettlebells, ropes and bodyweight movement. Functional sessions build the strength, mobility and coordination that carry over into real life — lifting, carrying, playing, working.',
    image: '/images/coach-guidance.jpg',
    benefits: ['Full-body conditioning', 'Mobility & coordination', 'Real-world strength'],
  },
  {
    id: 'general',
    title: 'General Fitness',
    short: 'A balanced introduction to training for every body.',
    description:
      'The perfect starting point if you are new to fitness or returning after a break. Mixed sessions combine light cardio, resistance work and flexibility so you build the habit — and the confidence — one session at a time.',
    image: '/images/gym-floor-members.jpg',
    benefits: ['Beginner friendly', 'Balanced full-body sessions', 'Habit building'],
  },
  {
    id: 'personal',
    title: 'Personal Training',
    short: 'One-on-one coaching built entirely around your goals.',
    description:
      'Work directly with a trainer who designs every session around your body, your goals and your schedule. Ideal for faster progress, technique mastery and accountability that keeps you showing up.',
    image: '/images/coach-and-member.jpg',
    benefits: ['Fully personalised plans', 'Expert technique coaching', 'Accountability'],
  },
  {
    id: 'weight-management',
    title: 'Weight Management',
    short: 'Sustainable training and guidance for long-term results.',
    description:
      'No quick fixes. This programme pairs sensible training with practical lifestyle guidance so you can lose weight, keep it off, and feel stronger throughout the process.',
    image: '/images/rowing-floor.jpg',
    benefits: ['Sustainable approach', 'Lifestyle guidance', 'Long-term results'],
  },
];

// ------------------------------------------------------------
// MEMBERSHIPS
// Prices are [PLACEHOLDER] — NEVER display invented prices.
// `recommended` stays false until the business confirms its
// preferred plan; set it to the plan id when confirmed.
// ------------------------------------------------------------
export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string | null;
  priceNote: string;
  benefits: string[];
  access: string;
  recommended: boolean;
}

export const recommendedPlanId: string | null = null;

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 month',
    price: null,
    priceNote: 'Price to be confirmed',
    benefits: ['Full gym floor access', 'All standard training areas', 'Flexible month-to-month'],
    access: 'Access during all opening hours',
    recommended: false,
  },
  {
    id: 'three-month',
    name: '3 Months',
    duration: '3 months',
    price: null,
    priceNote: 'Price to be confirmed',
    benefits: ['Full gym floor access', 'All standard training areas', 'Commit to your first real phase of progress'],
    access: 'Access during all opening hours',
    recommended: false,
  },
  {
    id: 'six-month',
    name: '6 Months',
    duration: '6 months',
    price: null,
    priceNote: 'Price to be confirmed',
    benefits: ['Full gym floor access', 'All standard training areas', 'Ideal for visible transformation timelines'],
    access: 'Access during all opening hours',
    recommended: false,
  },
  {
    id: 'annual',
    name: 'Annual',
    duration: '12 months',
    price: null,
    priceNote: 'Price to be confirmed',
    benefits: ['Full gym floor access', 'All standard training areas', 'Best value for a full year of training'],
    access: 'Access during all opening hours',
    recommended: false,
  },
];

// ------------------------------------------------------------
// TRAINERS — placeholders until real profiles are supplied
// ------------------------------------------------------------
export interface Trainer {
  id: string;
  name: string;
  specialisation: string;
  qualifications: string;
  experience: string;
  bio: string;
  image: string;
}

export const trainers: Trainer[] = [
  {
    id: 'trainer-1',
    name: '[TRAINER NAME — PLACEHOLDER]',
    specialisation: 'Strength & Conditioning',
    qualifications: '[Qualifications — to be confirmed]',
    experience: '[Years of experience — to be confirmed]',
    bio: 'Replace this biography with the trainer’s real story: where they coach from, what they love about training people, and the results they help members achieve.',
    image: '/images/coach-member-wall.jpg',
  },
  {
    id: 'trainer-2',
    name: '[TRAINER NAME — PLACEHOLDER]',
    specialisation: 'Weight Management & General Fitness',
    qualifications: '[Qualifications — to be confirmed]',
    experience: '[Years of experience — to be confirmed]',
    bio: 'Replace this biography with the trainer’s real story: their coaching style, their focus areas, and how they support beginners through every first step.',
    image: '/images/coach-guidance.jpg',
  },
  {
    id: 'trainer-3',
    name: '[TRAINER NAME — PLACEHOLDER]',
    specialisation: 'Functional & Group Training',
    qualifications: '[Qualifications — to be confirmed]',
    experience: '[Years of experience — to be confirmed]',
    bio: 'Replace this biography with the trainer’s real story: the energy they bring to sessions and the community they help build on the gym floor.',
    image: '/images/cable-training.jpg',
  },
];

// ------------------------------------------------------------
// GALLERY — real OKAVE photographs
// ------------------------------------------------------------
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'Gym' | 'Training' | 'Equipment' | 'Community';
}

export const galleryImages: GalleryImage[] = [
  { id: 'g1', src: '/images/strength-lat-pulldown.jpg', alt: 'Member training on the lat pulldown machine in the strength zone', category: 'Training' },
  { id: 'g2', src: '/images/gym-floor-members.jpg', alt: 'Members training across the main OKAVE gym floor', category: 'Gym' },
  { id: 'g3', src: '/images/free-weights-bench.jpg', alt: 'Free weights and benches on the OKAVE gym floor', category: 'Equipment' },
  { id: 'g4', src: '/images/cable-training.jpg', alt: 'Member working the cable machine with a coach nearby', category: 'Training' },
  { id: 'g5', src: '/images/cross-trainer.jpg', alt: 'Member training on the cross-trainer in the cardio area', category: 'Training' },
  { id: 'g6', src: '/images/group-class-floor.jpg', alt: 'Group training session on the OKAVE turf', category: 'Community' },
  { id: 'g7', src: '/images/machine-lat-pulldown.jpg', alt: 'Lat pulldown machine in the machines area', category: 'Equipment' },
  { id: 'g8', src: '/images/cardio-room.jpg', alt: 'Spin bikes and cardio machines in the OKAVE cardio room', category: 'Gym' },
  { id: 'g9', src: '/images/mat-dumbbells.jpg', alt: 'Member training on a mat with dumbbells', category: 'Training' },
  { id: 'g10', src: '/images/rowing-floor.jpg', alt: 'Rowing machine in the cardio corner', category: 'Equipment' },
  { id: 'g11', src: '/images/group-class-turf.jpg', alt: 'Group class working out on the green turf', category: 'Community' },
  { id: 'g12', src: '/images/gym-floor-community.jpg', alt: 'Member on the main gym floor with the motivational walls behind', category: 'Gym' },
  { id: 'g13', src: '/images/stretch-pair.jpg', alt: 'Two members stretching together on exercise mats', category: 'Community' },
  { id: 'g14', src: '/images/coach-member-wall.jpg', alt: 'Coach and member talking on the gym floor', category: 'Community' },
  { id: 'g15', src: '/images/rowing-member.jpg', alt: 'Member pulling on the rowing machine', category: 'Training' },
  { id: 'g16', src: '/images/members-posing.jpg', alt: 'Two members posing together on the gym floor', category: 'Community' },
  { id: 'g17', src: '/images/stretch-mat.jpg', alt: 'Member stretching on a mat with dumbbells nearby', category: 'Training' },
  { id: 'g18', src: '/images/coach-guidance.jpg', alt: 'Coach guiding a member through floor work', category: 'Community' },
  { id: 'g19', src: '/images/cable-station.jpg', alt: 'Member training at the cable station', category: 'Training' },
  { id: 'g20', src: '/images/spin-bike-rest.jpg', alt: 'Member resting on a spin bike between sets', category: 'Training' },
  { id: 'g21', src: '/images/stretch-floor.jpg', alt: 'Member stretching on a gym floor mat', category: 'Training' },
  { id: 'g22', src: '/images/coach-mat.jpg', alt: 'Coach supporting a member during floor work', category: 'Community' },
  { id: 'g23', src: '/images/members-posing-2.jpg', alt: 'Two OKAVE members smiling on the gym floor', category: 'Community' },
  { id: 'g24', src: '/images/members-posing-3.jpg', alt: 'Two friends posing after a workout at OKAVE', category: 'Community' },
  { id: 'g25', src: '/images/coach-and-member.jpg', alt: 'Member and coach talking through a cable exercise', category: 'Community' },
  { id: 'g26', src: '/images/coach-floor.jpg', alt: 'Coach helping a member on the gym floor', category: 'Community' },
];

// ------------------------------------------------------------
// MEMBER EXPERIENCE — placeholder content, labelled for replacement
// ------------------------------------------------------------
export interface MemberStory {
  id: string;
  name: string;
  detail: string;
  quote: string;
  image: string;
}

export const memberStories: MemberStory[] = [
  {
    id: 'story-1',
    name: '[MEMBER NAME — PLACEHOLDER]',
    detail: 'Member since [DATE] · [GOAL, e.g. Strength]',
    quote: 'Replace this placeholder with a real member story collected with their written permission. Real stories build real trust.',
    image: '/images/gym-floor-community.jpg',
  },
  {
    id: 'story-2',
    name: '[MEMBER NAME — PLACEHOLDER]',
    detail: 'Member since [DATE] · [GOAL, e.g. Weight Management]',
    quote: 'Replace this placeholder with a real member story collected with their written permission. Celebrate their journey honestly.',
    image: '/images/members-posing-2.jpg',
  },
  {
    id: 'story-3',
    name: '[MEMBER NAME — PLACEHOLDER]',
    detail: 'Member since [DATE] · [GOAL, e.g. General Fitness]',
    quote: 'Replace this placeholder with a real member story collected with their written permission. Keep it authentic and specific.',
    image: '/images/stretch-mat.jpg',
  },
];

export const heroImage = '/images/coach-member-wall.jpg';
export const introImage = '/images/cable-training.jpg';
export const ctaImage = '/images/cta-overhead-press.jpg';
export const aboutImage = '/images/gym-floor-community.jpg';
export const communityImage = '/images/group-class-floor.jpg';

// ------------------------------------------------------------
// FAQ
// ------------------------------------------------------------
export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    question: 'Is there a gym in Oshakati East, Namibia?',
    answer:
      'Yes — OKAVE Fitness Gym is in Oshakati East, in the Oshana Region of northern Namibia. The gym is easy to reach from Oshakati and nearby towns, and everyone is welcome.',
  },
  {
    question: 'What makes OKAVE Fitness Gym a good choice in northern Namibia?',
    answer:
      'OKAVE brings strength training, cardio, free weights, machines, functional training and personal training together under one roof. It is open to every level — from your first workout to your best — with friendly members and new members joining every day.',
  },
  {
    question: 'Is OKAVE suitable for beginners?',
    answer:
      'Absolutely. OKAVE is built for every level. Start with General Fitness and grow at your own pace, or ask about personal training for one-on-one guidance.',
  },
  {
    question: 'Does OKAVE Fitness Gym offer personal training in Oshakati?',
    answer:
      'Yes — one-on-one personal training is available at OKAVE Fitness Gym, with coaching, personalised programmes and accountability to help you reach your goals.',
  },
  {
    question: 'How do I join OKAVE Fitness Gym?',
    answer:
      'Choose the membership that suits you and send an enquiry through the website, or WhatsApp us directly. Our team will confirm pricing, answer your questions and get you started.',
  },
];

export const membershipFaqs: FaqItem[] = [
  {
    question: 'How do I join OKAVE FITNESS GYM?',
    answer:
      'Choose the membership that suits you, submit an enquiry through the website or WhatsApp us directly. Our team will confirm pricing, answer your questions and get you started.',
  },
  {
    question: 'I have never trained before. Is this gym for me?',
    answer:
      'Absolutely. OKAVE is built for every level — from complete beginners to experienced lifters. Start with General Fitness and grow from there, at your own pace.',
  },
  {
    question: 'How much do memberships cost?',
    answer:
      'Pricing for each membership duration is confirmed directly with our team so you always get current, accurate information. Submit an enquiry or WhatsApp us and we will send you the latest rates.',
  },
  {
    question: 'Can I freeze or transfer my membership?',
    answer:
      'Membership terms are confirmed at sign-up. Contact us and we will walk you through the options that apply to your plan.',
  },
  {
    question: 'What are your opening hours?',
    answer:
      'Our opening hours are listed on the Contact page and will be confirmed with you when you enquire. [PLACEHOLDER — confirm final hours with the gym.]',
  },
];
