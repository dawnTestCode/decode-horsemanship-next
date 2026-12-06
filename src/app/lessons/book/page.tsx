'use client';

import Link from 'next/link';
import Script from 'next/script';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

// NOTE (Dec 2026): per-type Acuity appointmentType IDs for the three adult
// lesson types are not recorded in this repo and could not be read from the
// public scheduling page, so all three booking paths use the Adult Lessons
// category for now. When the type IDs are available, swap each URL's
// appointmentType parameter to the numeric ID for a true per-type deep link.
const ACUITY_CATEGORY_URL =
  'https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=category:Adult%20Lessons';
const ACUITY_CATALOG_URL =
  'https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Adult+Lessons';

const bookingOptions = [
  {
    title: 'Lesson at Decode',
    price: '$75',
    detail: 'One hour, one-on-one, on our horses at the farm in Chapel Hill.',
    pick: 'In the booking list, choose the $75 Private Horsemanship Lesson.',
  },
  {
    title: 'Initial Consult — At Your Barn',
    price: '$250',
    detail: 'About two hours at your place. Where every at-your-barn relationship starts — Dawn sees your horse at home before anyone coaches anything.',
    pick: 'In the booking list, choose the $250 initial consult.',
  },
  {
    title: 'Follow-Up — At Your Barn',
    price: '$125',
    detail: 'Ongoing lessons and training at your place, weekly or biweekly.',
    pick: 'After your consult only — in the booking list, choose the $125 follow-up.',
  },
];

export default function BookLessonPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 mb-3">Book</p>
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-semibold text-stone-900 leading-tight mb-6">
            Book time with us.
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl">
            Three ways in, priced plainly. Pick the one that&apos;s yours, then choose it in the booking list below.
          </p>
        </div>
      </section>

      {/* Booking options */}
      <section className="pb-12 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {bookingOptions.map((option) => (
            <div
              key={option.title}
              className="flex flex-col p-8 bg-cream-100 rounded-xl border-2 border-red-800/30"
            >
              <div className="font-headline text-4xl font-semibold text-red-800 mb-2">{option.price}</div>
              <h2 className="font-headline text-xl font-semibold text-stone-900 mb-3">{option.title}</h2>
              <p className="text-stone-600 leading-relaxed mb-4 flex-1">{option.detail}</p>
              <p className="text-sm text-stone-500 mb-6">{option.pick}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
                >
                  Book
                  <ArrowRight size={16} />
                </a>
                <a
                  href={ACUITY_CATEGORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-red-800/40 text-red-800 hover:border-red-800 font-medium rounded-lg transition-colors"
                >
                  Open in Acuity
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scheduler Embed */}
      <section id="book" className="pb-12 px-4 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-2xl font-semibold text-stone-900 mb-4">Schedule it here</h2>
          <p className="text-stone-600 mb-6">
            All three options live in this one list — pick yours by name and price.
          </p>
          <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
            <iframe
              src={ACUITY_CATEGORY_URL}
              title="Schedule a Lesson"
              width="100%"
              height="800"
              frameBorder="0"
              allow="payment"
              className="w-full min-h-[800px]"
            />
          </div>
        </div>
      </section>

      {/* Lesson Packages */}
      <section className="pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline text-2xl font-semibold text-stone-900 mb-4">Lesson packages</h2>
          <p className="text-stone-600 mb-6">
            Lessons at Decode, bought ahead: <strong className="text-stone-900">$270 for 4 lessons</strong> or{' '}
            <strong className="text-stone-900">$510 for 8</strong>. Buy once and you&apos;ll get a code — book each
            lesson with that code as you go, until the package runs out.
          </p>
          <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
            <iframe
              src={ACUITY_CATALOG_URL}
              title="Adult Lesson Packages"
              width="100%"
              height="800"
              frameBorder="0"
              allow="payment"
              className="w-full min-h-[800px]"
            />
          </div>
        </div>
      </section>

      {/* Kids cross-link + contact */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center p-8 bg-cream-100 rounded-xl border border-cream-300 mb-8">
            <p className="text-stone-700 mb-4">
              <strong className="text-stone-900">Booking for a kid?</strong> Kids &amp; family lessons (ages 5–15) book on their own page.
            </p>
            <Link
              href="/kids-lessons/book"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
            >
              Book Kids &amp; Family Lessons
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="text-center">
            <p className="text-stone-500 mb-2">Questions before booking?</p>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="inline-flex items-center gap-2 text-red-800 hover:text-red-900 transition-colors"
            >
              <Phone size={18} />
              Text or call: {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Acuity embed script */}
      <Script
        src="https://embed.acuityscheduling.com/js/embed.js"
        strategy="lazyOnload"
      />
    </div>
  );
}
