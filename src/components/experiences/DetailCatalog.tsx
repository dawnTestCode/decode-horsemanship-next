import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ExperienceCard, ExperienceGroup } from '@/config/experiences';

// Decision-grade catalog for /experiences only. The homepage keeps the teaser
// grid (ExperienceGrid); this component renders the full facts a warm visitor
// needs to choose: when, how long, what it costs, what is included.
// All facts below are the verified program facts; titles, descriptions,
// images, hrefs and CTA labels come from the shared config cards.

type Fact = { label: string; value: string };

// Groundwork packs are bought through Acuity's catalog, on the
// Less Talk, More Horse category — same pattern as /lessons/book.
const GROUNDWORK_PACKS_URL =
  'https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Less+Talk%2C+More+Horse';

const programFacts: Record<string, Fact[]> = {
  'no-words': [
    { label: 'First session', value: 'Free — 30 minutes, by appointment' },
    { label: 'After the free one', value: '15s pack 4 × 15 min · $120 · 30s pack 4 × 30 min · $200' },
    { label: 'The deep end', value: "No Reins, the half-day women's retreat" },
  ],
  'no-reins': [
    { label: 'When', value: 'Third Saturday monthly, 10 AM–2 PM' },
    { label: 'Price', value: '$375' },
    { label: 'Group', value: 'Up to 6 women' },
    { label: 'Included', value: 'Lunch' },
    { label: 'Riding', value: 'None — no riding or horse experience needed' },
  ],
  'copper-and-lace': [
    { label: 'When', value: 'Second Saturday monthly' },
    { label: 'Day Pass', value: '$725 — sunup to 4:30; fire-cooked lunch and the horsehair-and-copper bracelet are included' },
    { label: 'Stay Till Moonrise', value: '$895 — the evening tier, private bookings only' },
    { label: 'Group', value: '2–6 women' },
    { label: 'Riding', value: 'None' },
    { label: 'Booking', value: 'Open enrollment, or a private group at the same price' },
  ],
  'less-talk-more-horse': [
    { label: 'First session', value: 'Free — 30 minutes, by appointment' },
    { label: 'The ladder', value: 'Step 2 is Groundwork packs; Step 3 is Dust & Leather' },
  ],
  'groundwork-packs': [
    { label: '15-minute pack', value: '4 × 15 min — $120' },
    { label: '30-minute pack', value: '4 × 30 min — $200' },
    { label: 'Format', value: 'Short 1-on-1 follow-up sessions after your free Less Talk, More Horse session' },
  ],
  'dust-and-leather': [
    { label: 'When', value: 'First Saturday monthly' },
    { label: 'Day Pass', value: '$725 — sunup to 4:30; lunch and a belt are included' },
    { label: 'Stay for the Fire', value: '$895 — adds a Dutch oven supper, cigars, and cards' },
    { label: 'Group', value: '2–4 men' },
  ],
  mustang: [
    { label: 'Format', value: 'Private only' },
    { label: 'Half day', value: '3–4 hours' },
    { label: 'Full day', value: '6–7 hours — lunch included' },
    { label: 'Price', value: 'Contact for pricing' },
  ],
};

const groupMeta: { key: ExperienceGroup; heading: string; note?: string }[] = [
  {
    key: 'women',
    heading: 'For women',
    note: 'One path, three depths: start free in 30 minutes, keep going in short sessions, then take the half-day.',
  },
  {
    key: 'men',
    heading: 'For men',
    note: 'One ladder, three steps: start free, keep going in short sessions, then take the full working day.',
  },
  { key: 'everyone', heading: 'For everyone' },
];

type GlanceRow = {
  slug: string;
  forWhom: string;
  when: string;
  length: string;
  price: string;
};

const glanceRows: GlanceRow[] = [
  { slug: 'no-reins', forWhom: 'Women', when: '3rd Saturday monthly', length: '10 AM–2 PM', price: '$375' },
  { slug: 'copper-and-lace', forWhom: 'Women', when: '2nd Saturday monthly', length: 'Full day, sunup–4:30', price: 'Day Pass $725 · Stay Till Moonrise $895' },
  { slug: 'no-words', forWhom: 'Women', when: 'By appointment', length: '30 minutes', price: 'First session free' },
  { slug: 'less-talk-more-horse', forWhom: 'Men', when: 'By appointment', length: '30 minutes', price: 'First session free' },
  { slug: 'groundwork-packs', forWhom: 'Men · Step 2', when: 'After your free session', length: '4 × 15 min or 4 × 30 min', price: '$120 / $200' },
  { slug: 'dust-and-leather', forWhom: 'Men', when: '1st Saturday monthly', length: 'Full day, sunup–4:30', price: 'Day Pass $725 · Stay for the Fire $895' },
  { slug: 'mustang', forWhom: 'Everyone · private only', when: 'By arrangement', length: 'Half day 3–4 hrs · Full day 6–7 hrs', price: 'Contact for pricing' },
];

// Program cards with their own pages: the whole card links to the program
// page (stretched link, same pattern as the homepage grid), while the
// card's own buttons stay independently clickable above it.
const wholeCardLinkSlugs = new Set([
  'no-words',
  'no-reins',
  'copper-and-lace',
  'less-talk-more-horse',
  'groundwork-packs',
  'dust-and-leather',
]);

function DetailBlock({ card }: { card: ExperienceCard }) {
  const facts = programFacts[card.slug] ?? [];
  const linkWholeCard = wholeCardLinkSlugs.has(card.slug) && !!card.href;
  return (
    <li
      className={`grid md:grid-cols-5 rounded-xl overflow-hidden bg-cream-100 text-stone-900 border border-cream-300${
        linkWholeCard ? ' relative' : ''
      }`}
    >
      <div className="relative md:col-span-2 aspect-[16/10] md:aspect-auto md:min-h-full bg-stone-900 overflow-hidden">
        {card.image ? (
          <img
            src={card.image.src}
            alt={card.image.alt ?? ''}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: card.image.objectPosition ?? 'center' }}
          />
        ) : (
          <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-br from-stone-900 via-stone-950 to-red-950">
            <span aria-hidden="true" className="font-headline text-2xl text-cream-100">
              {card.title}
            </span>
          </div>
        )}
      </div>
      {linkWholeCard && card.href && (
        <Link
          href={card.href}
          aria-label={card.title}
          className="absolute inset-0 z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-700"
        />
      )}
      <div className="md:col-span-3 p-6 md:p-8 flex flex-col">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mb-2">{card.audience}</p>
        <h4 className="font-headline text-2xl md:text-3xl font-semibold text-stone-900 mb-3">
          {card.title}
          {card.slug === 'less-talk-more-horse' && (
            <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mt-2">
              UNtherapy
            </span>
          )}
        </h4>
        <p className="text-stone-600">{card.description}</p>
        {facts.length > 0 && (
          <dl className="mt-6 space-y-2.5">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="sm:w-36 shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-red-800 sm:pt-1">
                  {fact.label}
                </dt>
                <dd className="text-stone-700 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {card.href && card.ctaLabel && (
          <div className={`mt-auto pt-6 flex flex-wrap gap-3${linkWholeCard ? ' relative z-10' : ''}`}>
            <Link
              href={card.href}
              className="inline-flex items-center gap-2 px-5 py-3 bg-red-800 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
            >
              {card.ctaLabel}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {card.slug === 'groundwork-packs' && (
              <a
                href={GROUNDWORK_PACKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-red-800/40 text-red-800 hover:border-red-800 font-semibold rounded-lg transition-colors"
              >
                Get the packs
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

// Cards carrying a badge (e.g. "In development") keep the teaser treatment:
// photo, badge, the description line — no price, no date, no CTA.
function TeaserBlock({ card }: { card: ExperienceCard }) {
  return (
    <li className="max-w-xl">
      <div className="flex flex-col rounded-xl overflow-hidden bg-cream-100 text-stone-900 border border-cream-300">
        <div className="relative aspect-[16/10] bg-stone-900 overflow-hidden">
          {card.image && (
            <img
              src={card.image.src}
              alt={card.image.alt ?? ''}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: card.image.objectPosition ?? 'center' }}
            />
          )}
          {card.badge && (
            <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] bg-cream-100 text-stone-900 rounded-full">
              {card.badge}
            </span>
          )}
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mb-2">{card.audience}</p>
          <h4 className="font-headline text-2xl font-semibold text-stone-900 mb-3">{card.title}</h4>
          <p className="text-stone-600">{card.description}</p>
        </div>
      </div>
    </li>
  );
}

export default function DetailCatalog({ cards }: { cards: ExperienceCard[] }) {
  const bySlug = (slug: string) => cards.find((c) => c.slug === slug);

  return (
    <div className="space-y-16">
      {/* At a glance */}
      <div className="overflow-x-auto rounded-xl border border-stone-800">
        <table className="w-full min-w-[640px] text-left text-sm md:text-base">
          <caption className="sr-only">All programs at a glance: who each is for, when it runs, how long it lasts, and what it costs</caption>
          <thead>
            <tr className="bg-stone-900/60 text-stone-200">
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em]">Program</th>
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em]">For</th>
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em]">When</th>
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em]">Length</th>
              <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em]">Price</th>
            </tr>
          </thead>
          <tbody>
            {glanceRows.map((row) => {
              const card = bySlug(row.slug);
              if (!card) return null;
              return (
                <tr key={row.slug} className="border-t border-stone-800 text-stone-300">
                  <td className="px-5 py-4 font-headline font-semibold text-stone-100 whitespace-nowrap">
                    {card.href ? (
                      <Link href={card.href} className="hover:text-red-400 transition-colors">
                        {card.title}
                      </Link>
                    ) : (
                      card.title
                    )}
                  </td>
                  <td className="px-5 py-4">{row.forWhom}</td>
                  <td className="px-5 py-4">{row.when}</td>
                  <td className="px-5 py-4">{row.length}</td>
                  <td className="px-5 py-4">{row.price}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Grouped detail blocks */}
      {groupMeta.map(({ key, heading, note }) => {
        const groupCards = cards.filter((c) => (c.group ?? 'everyone') === key);
        if (groupCards.length === 0) return null;
        return (
          <section key={key} id={`for-${key}`} aria-label={heading} className="scroll-mt-24">
            <div className="flex items-baseline gap-4 mb-2">
              <h3 className="font-headline text-2xl md:text-3xl font-semibold text-stone-100">{heading}</h3>
              <span aria-hidden="true" className="flex-1 border-t border-red-900/60 -translate-y-1" />
            </div>
            {note && <p className="text-stone-400 mb-2 max-w-2xl">{note}</p>}
            <ul className="space-y-6 mt-6">
              {groupCards.map((card) =>
                card.badge ? <TeaserBlock key={card.slug} card={card} /> : <DetailBlock key={card.slug} card={card} />
              )}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
