// Shared workshop / experience content - used by the homepage and /experiences.
// Edit this file to add, retire, or publish offers. Only `published` cards render publicly.

export type ExperienceStatus = 'published' | 'draft' | 'past';

export type ExperienceGroup = 'women' | 'men' | 'everyone';

export type ExperienceCard = {
  slug: string;
  title: string;
  audience: string;
  description: string;
  details?: string[];
  href?: string;
  ctaLabel?: string;
  status: ExperienceStatus;
  featured?: boolean;
  // Audience grouping for the redesigned grids (homepage + /experiences).
  group?: ExperienceGroup;
  // Key into the program-images store (eal_images) for the card photo, when one exists.
  imageKey?: string;
  // Static photo (public/) that takes precedence over the program-images store.
  image?: { src: string; objectPosition?: string; alt?: string };
  // Shown instead of a CTA for offers that are not bookable yet.
  badge?: string;
  // Cards tied to a dated event drop off automatically once it ends.
  endsAt?: string;
  // Cards shown on /experiences but not in the homepage grid.
  experiencesPageOnly?: boolean;
};

export type FeaturedEvent = {
  slug: string;
  status: ExperienceStatus;
  title: string;
  facilitator: string;
  startDate: string;
  // ISO timestamp after which the event is no longer featured anywhere.
  endsAt: string;
  displayDate: string;
  location: string;
  description: string;
  detailLine: string;
  price: number;
  // Owner-approved destinations. Leave undefined until confirmed; the CTA will not render.
  bookingUrl?: string;
  facilitatorUrl?: string;
  // Optional flyer shown beside the event details
  image?: { src: string; alt: string };
};

// Harmonic Horse Connection registration lives on Victoria Haffer's site.
export const HARMONIC_HORSE_BOOKING_URL: string | null = 'https://victoriahaffer.com/events/';

export const featuredEvents: FeaturedEvent[] = [
  {
    slug: 'harmonic-horse-connection',
    status: 'published',
    title: 'Harmonic Horse Connection',
    facilitator: 'Victoria Haffer',
    startDate: '2026-11-14',
    endsAt: '2026-11-14T23:59:59-05:00',
    displayDate: 'Saturday, November 14, 2026',
    location: 'Chapel Hill, NC',
    description:
      'A one-day immersion with Victoria Haffer for people ready to slow down, listen differently, and explore what becomes possible when connection with a horse is not forced. Come with experience or without it. The work starts with attention.',
    detailLine: 'Hosted at Decode Horsemanship · $255',
    price: 255,
    bookingUrl: HARMONIC_HORSE_BOOKING_URL ?? undefined,
    facilitatorUrl: 'https://victoriahaffer.com/about-victoria/',
    image: {
      src: '/harmonic-horse-flyer.jpg',
      alt: 'Harmonic Horse Connection transformative clinic flyer — Saturday, November 14, 10:00am to 4:00pm, $255, VictoriaHaffer.com',
    },
  },
];

export const experienceCards: ExperienceCard[] = [
  // ——— For women ———
  {
    slug: 'no-words',
    title: 'No Words',
    audience: 'For women · Step 1',
    description:
      "Therapy gave you the words for it. Here, you won't need them. Work with a horse goes deeper than words can. A free first session: 15 minutes with a woman who's been there, then 15 in the round pen with a mustang mare. No story to tell. No explaining yourself.",
    details: ['First session free', '30 minutes'],
    href: '/no-words',
    ctaLabel: 'Book your free session',
    status: 'published',
    group: 'women',
    image: {
      src: '/images/redesign/no-words.jpg',
      objectPosition: 'center 45%',
      alt: "A woman resting her head against a horse's neck, hand in its mane.",
    },
  },
  {
    slug: 'no-reins',
    title: 'No Reins',
    audience: 'For women',
    description:
      'A half-day with the herd, one horse, and no role to perform. No riding. No forced sharing. No horse experience required. Just enough quiet to notice what follows you through the gate.',
    details: ['Third Saturday monthly', '10 AM–2 PM', 'Lunch included', '$375'],
    href: '/no-reins',
    ctaLabel: 'See No Reins',
    status: 'published',
    group: 'women',
    imageKey: 'retreat_photo',
    image: { src: '/images/redesign/glitch-two-women.jpg', objectPosition: 'center 25%' },
  },
  {
    slug: 'copper-and-lace',
    title: 'Copper & Lace',
    audience: 'For women',
    description:
      "A woman's working day at Decode — horse block, farm work, fire-cooked lunch, horsehair-and-copper bracelet made at the lace bench, roping the dummy. No riding required.",
    details: ['Second Saturday monthly', '2–6 women', 'Day Pass $725', 'Stay Till Moonrise $895'],
    href: '/copper-and-lace',
    ctaLabel: 'See Copper & Lace',
    status: 'published',
    group: 'women',
    image: { src: '/images/redesign/copper-braiding.jpg', objectPosition: 'center 30%' },
  },
  // ——— For men: the ladder ———
  {
    slug: 'less-talk-more-horse',
    title: 'Less Talk, More Horse',
    audience: 'For men · Step 1',
    description:
      'UNtherapy. Not therapy — and that is the point. A free first session: time with a horseman who has been there, then time in the round pen with a mustang. No processing required.',
    details: ['First session free', '30 minutes'],
    href: '/less-talk-more-horse',
    ctaLabel: 'Book your free session',
    status: 'published',
    group: 'men',
    image: { src: '/images/redesign/willow-lying-down.jpg' },
  },
  {
    slug: 'groundwork-packs',
    title: 'Groundwork Packs',
    audience: 'For men · Step 2',
    description:
      'Less Talk, More Horse — follow-up packs. Short 1-on-1 sessions with the same mustang, once a week, after your free session.',
    details: ['4 × 15 min · $120', '4 × 30 min · $200'],
    href: '/less-talk-more-horse',
    ctaLabel: 'See the follow-up packs',
    status: 'published',
    group: 'men',
    image: {
      src: '/images/redesign/cali-braids.jpg',
      objectPosition: 'center 20%',
      alt: 'Alex with Cali, a Gypsy Vanner mare',
    },
  },
  {
    slug: 'dust-and-leather',
    title: 'Dust & Leather',
    audience: 'For men · Step 3',
    description:
      'A working day with horses, fence, fire, leather, and the kind of tired that feels earned. Learn to read and handle a horse, do the work the farm sets, and cut a belt that goes home with you.',
    details: ['First Saturday monthly', '2–4 men', 'Day Pass $725', 'Stay for the Fire $895'],
    href: '/dust-and-leather',
    ctaLabel: 'See Dust & Leather',
    status: 'published',
    group: 'men',
    image: { src: '/images/redesign/dust-fence-tractor.jpg', objectPosition: 'center 40%' },
  },
  // ——— For everyone ———
  {
    slug: 'mustang',
    title: 'Mustang Immersion',
    audience: 'For everyone',
    description:
      'Work directly with a BLM mustang learning to trust humans. Private experiences only, with limited availability to protect the mustangs.',
    details: ['Half-day 3–4 hrs or full-day 6–7 hrs', 'Private only', 'Contact for pricing'],
    href: '/mustang',
    ctaLabel: 'See Mustang Immersion',
    status: 'published',
    group: 'everyone',
    imageKey: 'dub',
    image: {
      src: '/images/redesign/mustang-round-pen.jpg',
      objectPosition: 'center 40%',
      alt: 'Alexis sitting in the round pen with Dub and Phantom, two mustangs',
    },
  },
];

const isOver = (endsAt: string | undefined, now: Date) =>
  endsAt !== undefined && new Date(endsAt).getTime() < now.getTime();

export function getCurrentFeaturedEvent(now = new Date()): FeaturedEvent | undefined {
  return featuredEvents
    .filter((e) => e.status === 'published' && !isOver(e.endsAt, now))
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
}

export function getPublishedExperiences(
  { page, now = new Date() }: { page: 'home' | 'experiences'; now?: Date }
): ExperienceCard[] {
  return experienceCards
    .filter((c) => c.status === 'published' && !isOver(c.endsAt, now))
    .filter((c) => page === 'experiences' || !c.experiencesPageOnly);
}

// Approved testimonials only. Each entry needs the person's permission to show name/initial and program.
export type Testimonial = {
  quote: string;
  attribution: string;
  program: string;
  door: 'personal' | 'newcomer' | 'organization';
};

// Owner-approved Dec 5, 2026: the two testimonials from the live /no-reins page,
// shared to the homepage. Exact wording as published on /no-reins — do not paraphrase.
export const approvedTestimonials: Testimonial[] = [
  {
    quote: "I didn't know that little girl was still inside me.",
    attribution: 'Emma A.',
    program: 'No Reins',
    door: 'personal',
  },
  {
    quote: "Dawn is exceptionally gifted with horses... This unique experience taught me things about myself that I didn't know I needed in my life.",
    attribution: 'Gail M.',
    program: 'No Reins',
    door: 'personal',
  },
];

// One-off events shown in /experiences "Upcoming dates" alongside program_dates rows.
// These are not in Supabase; edit them here.
export type ManualUpcomingEvent = {
  id: string;
  source: 'manual';
  slug: string;
  name: string;
  startDate: string;
  endDate: string;
  facilitator?: string;
  priceLabel?: string;
  availability: 'external';
  registrationType: 'external';
  registrationUrl: string | null;
  registrationLabel: string;
  // Database sessions this event replaces: same slug + start date are hidden.
  replaces?: { slug: string; startDate: string }[];
};

export const manualUpcomingEvents: ManualUpcomingEvent[] = [
  {
    id: 'special-harmonic-horse-2026-11-14',
    source: 'manual',
    slug: 'harmonic-horse-connection',
    name: 'Harmonic Horse Connection',
    startDate: '2026-11-14',
    endDate: '2026-11-14',
    facilitator: 'Victoria Haffer',
    priceLabel: '$255',
    availability: 'external',
    registrationType: 'external',
    registrationUrl: HARMONIC_HORSE_BOOKING_URL,
    registrationLabel: 'Register with Victoria',
    // Harmonic Horse Connection takes Copper & Lace's November date.
    replaces: [{ slug: 'copper-and-lace', startDate: '2026-11-14' }],
  },
];
