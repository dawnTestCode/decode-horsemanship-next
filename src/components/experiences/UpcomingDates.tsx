'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { usePrograms } from '@/hooks/usePrograms';
import { manualUpcomingEvents } from '@/config/experiences';
import { siteConfig } from '@/config/siteConfig';
import { UPCOMING_PROGRAM_SLUGS, buildUpcomingEvents } from './upcomingEvents';

// Monthly-cadence fallback rows. These show a program's regular rhythm — never
// a specific date — and only appear when the program has no dated sessions in
// the live calendar data for the current window.
const cadenceRows = [
  {
    slug: 'no-reins',
    name: 'No Reins',
    cadence: 'Third Saturday monthly · 10 AM–2 PM · Lunch included',
    priceLabel: '$375',
    href: '/no-reins',
    ctaLabel: 'See No Reins',
  },
  {
    slug: 'copper-and-lace',
    name: 'Copper & Lace',
    cadence: 'Second Saturday monthly · 2–6 women',
    priceLabel: 'Day Pass $725',
    href: '/copper-and-lace',
    ctaLabel: 'See Copper & Lace',
  },
  {
    slug: 'dust-and-leather',
    name: 'Dust & Leather',
    cadence: 'First Saturday monthly · 2–4 men',
    priceLabel: 'From $725',
    href: '/dust-and-leather',
    ctaLabel: 'See Dust & Leather',
  },
];

export default function UpcomingDates() {
  const { programs, loading, formatDate, formatTime } = usePrograms(UPCOMING_PROGRAM_SLUGS);
  // A fetch error leaves `programs` empty, so the section falls back to manual events / empty state
  const events = useMemo(() => buildUpcomingEvents(programs, manualUpcomingEvents, new Date()), [programs]);

  const datedSlugs = useMemo(
    () => new Set(events.filter((e) => e.source === 'database').map((e) => e.slug)),
    [events]
  );
  const fallbackRows = cadenceRows.filter((row) => !datedSlugs.has(row.slug));

  return (
    <section id="upcoming" className="py-16 px-4 bg-cream-100 text-stone-900 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 text-center mb-3">
          Book a date
        </p>
        <h2 className="font-headline text-3xl md:text-4xl font-semibold text-center mb-10">Upcoming dates</h2>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-cream-50 p-5 rounded-xl border border-cream-300 motion-safe:animate-pulse">
                <div className="h-5 bg-cream-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-cream-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {events.length > 0 && (
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                {events.map((event) => (
                  <li key={event.id} className="flex flex-col bg-cream-50 p-5 rounded-xl border border-cream-300">
                    <div className="flex justify-between items-start gap-3 mb-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mb-1">{event.name}</p>
                        <p className="font-semibold text-stone-900">
                          <time dateTime={event.startDate}>{formatDate(event.startDate)}</time>
                        </p>
                        {event.source === 'database' && event.startTime && (
                          <p className="text-sm text-stone-500 flex items-center gap-1 mt-1">
                            <Clock size={14} aria-hidden="true" />
                            {formatTime(event.startTime)}
                            {event.endTime && ` – ${formatTime(event.endTime)}`}
                          </p>
                        )}
                        {event.source === 'manual' && (event.facilitator || event.priceLabel) && (
                          <p className="text-sm text-stone-600 mt-1">
                            {[event.facilitator && `with ${event.facilitator}`, event.priceLabel].filter(Boolean).join(' · ')}
                          </p>
                        )}
                      </div>
                      {event.source === 'database' && (
                        <span
                          className={`flex-shrink-0 text-xs px-2 py-1 rounded-full ${
                            event.isFull ? 'bg-stone-200 text-stone-500' : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {event.isFull ? 'Sold Out' : `${event.spotsRemaining} ${event.spotsRemaining === 1 ? 'spot' : 'spots'} left`}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto">
                      {event.source === 'database' ? (
                        event.isFull ? (
                          <p className="w-full px-4 py-2.5 bg-stone-200 text-stone-500 font-medium rounded-lg text-center text-sm">
                            Sold Out
                          </p>
                        ) : (
                          <Link
                            href={`/${event.slug}/register?date=${event.startDate}`}
                            className="block w-full px-4 py-2.5 bg-red-800 hover:bg-red-700 text-white font-medium rounded-lg transition-colors text-center text-sm"
                          >
                            Reserve Your Spot
                            <span className="sr-only">: {event.name}, {formatDate(event.startDate)}</span>
                          </Link>
                        )
                      ) : event.registrationUrl ? (
                        <a
                          href={event.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full px-4 py-2.5 bg-red-800 hover:bg-red-700 text-white font-medium rounded-lg transition-colors text-center text-sm"
                        >
                          {event.registrationLabel}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="w-full px-4 py-2.5 bg-stone-200 text-stone-500 font-medium rounded-lg text-center text-sm cursor-not-allowed"
                        >
                          Registration link coming soon
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Always-on rows: Less Talk + No Words (bookable weekly via Acuity) + cadence fallbacks */}
            <ul className="divide-y divide-cream-300 border border-cream-300 rounded-xl bg-cream-50 overflow-hidden">
              <li className="flex flex-col sm:flex-row sm:items-center gap-3 p-5">
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mb-1">
                    Less Talk, More Horse — UNtherapy
                  </p>
                  <p className="text-sm text-stone-600">Free first session · 30 minutes · Sessions bookable weekly</p>
                </div>
                <p className="text-sm font-semibold text-stone-900">Free</p>
                <a
                  href={siteConfig.acuity.lessTalkFreeSessionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-red-800 hover:bg-red-700 text-white font-medium rounded-lg transition-colors text-center text-sm"
                >
                  Book your free session
                </a>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-center gap-3 p-5">
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-800 mb-1">
                    No Words — for women
                  </p>
                  <p className="text-sm text-stone-600">Free first session · 30 minutes · Sessions bookable weekly</p>
                </div>
                <p className="text-sm font-semibold text-stone-900">Free</p>
                <a
                  href={siteConfig.acuity.noWordsFreeSessionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-red-800 hover:bg-red-700 text-white font-medium rounded-lg transition-colors text-center text-sm"
                >
                  Book your free session
                </a>
              </li>
              {fallbackRows.map((row) => (
                <li key={row.slug} className="flex flex-col sm:flex-row sm:items-center gap-3 p-5">
                  <div className="flex-1">
                    <p className="font-headline text-xl font-semibold text-stone-900">{row.name}</p>
                    <p className="text-sm text-stone-600">{row.cadence}</p>
                  </div>
                  <p className="text-sm font-semibold text-stone-900">{row.priceLabel}</p>
                  <Link
                    href={row.href}
                    className="px-5 py-2.5 border-2 border-stone-400 hover:border-red-700 text-stone-800 hover:text-red-800 font-medium rounded-lg transition-colors text-center text-sm inline-flex items-center justify-center gap-1"
                  >
                    {row.ctaLabel}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            {events.length === 0 && (
              <p className="text-center text-sm text-stone-500 mt-6">
                Specific dates are added to the calendar as they open.{' '}
                <Link href="/contact" className="text-red-800 hover:text-red-700 font-medium inline-flex items-center gap-1">
                  Get notified
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
