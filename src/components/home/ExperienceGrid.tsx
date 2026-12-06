'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ExperienceCard, ExperienceGroup } from '@/config/experiences';
import { useProgramImages } from '@/hooks/useProgramImages';

interface ExperienceGridProps {
  cards: ExperienceCard[];
}

const groupMeta: { key: ExperienceGroup; heading: string; note?: string }[] = [
  { key: 'women', heading: 'For women' },
  {
    key: 'men',
    heading: 'For men',
    note: 'One ladder, three steps: start free, keep going in short sessions, then take the full working day.',
  },
  { key: 'everyone', heading: 'For everyone' },
];

function CardMedia({ card }: { card: ExperienceCard }) {
  const { getImageUrl, getImageStyle } = useProgramImages();
  const url = card.image?.src ?? (card.imageKey ? getImageUrl(card.imageKey) : null);

  return (
    <div className="relative aspect-[16/10] bg-stone-900 overflow-hidden">
      {url ? (
        <img
          src={url}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={
            card.image
              ? { objectPosition: card.image.objectPosition ?? 'center' }
              : card.imageKey
                ? getImageStyle(card.imageKey)
                : undefined
          }
        />
      ) : (
        <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-br from-stone-900 via-stone-950 to-red-950">
          <span
            aria-hidden="true"
            className={
              card.slug === 'less-talk-more-horse'
                ? 'font-condensed uppercase tracking-wide text-2xl text-cream-100'
                : 'font-headline text-2xl text-cream-100'
            }
          >
            {card.title}
          </span>
        </div>
      )}
      {card.badge && (
        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] bg-cream-100 text-stone-900 rounded-full">
          {card.badge}
        </span>
      )}
    </div>
  );
}

export default function ExperienceGrid({ cards }: ExperienceGridProps) {
  return (
    <div className="space-y-16">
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
            <ul className="grid gap-6 mt-6 md:grid-cols-2 lg:grid-cols-3">
              {groupCards.map((card) => (
                <li
                  key={card.slug}
                  className="group relative flex flex-col rounded-xl overflow-hidden bg-cream-100 text-stone-900 border border-cream-300 hover:border-leather-400 focus-within:border-red-700 transition-colors"
                >
                  <CardMedia card={card} />
                  <div className="flex flex-col flex-1 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mb-2">
                      {card.audience}
                    </p>
                    <h4
                      className={
                        card.slug === 'less-talk-more-horse'
                          ? 'font-condensed uppercase tracking-wide text-3xl text-stone-900 mb-3'
                          : 'font-headline text-2xl font-semibold text-stone-900 mb-3'
                      }
                    >
                      {card.title}
                      {card.slug === 'less-talk-more-horse' && (
                        <span className="block text-base text-red-800 mt-1">UNtherapy</span>
                      )}
                    </h4>
                    <p className="text-stone-600 mb-4 flex-1">{card.description}</p>
                    {card.details && card.details.length > 0 && (
                      <p className="text-sm font-medium text-stone-800 mb-6">{card.details.join(' · ')}</p>
                    )}
                    {card.href && card.ctaLabel && (
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 text-red-800 hover:text-red-700 font-semibold after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {card.ctaLabel}
                        <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
