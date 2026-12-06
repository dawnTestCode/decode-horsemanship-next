'use client';

import Script from 'next/script';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

const ACUITY_OWNER = '39789893';
const acuityType = (id: string) =>
  `https://app.acuityscheduling.com/schedule.php?owner=${ACUITY_OWNER}&appointmentType=${id}`;
const acuityEmbed = (id: string) => `${acuityType(id)}&ref=embedded_csp`;
const ACUITY_CATALOG_URL =
  'https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Kids+%26+Family';

const bookingOptions = [
  {
    slug: 'private',
    title: 'Kids Private Lesson',
    price: '$75',
    detail: 'One-on-one instruction, fully paced to your kid. 45 min · scheduled individually.',
    typeId: '96034297',
  },
  {
    slug: 'small-group',
    title: 'Kids Small Group',
    price: '$50',
    detail: '2–4 kids, friends or siblings welcome. 45 min · Tue & Thu at 5:00pm.',
    typeId: '96034331',
  },
  {
    slug: 'homeschool',
    title: 'Homeschool Group Block',
    price: '$50',
    detail: 'Weekly class for homeschool co-ops and families. 45 min · Thu at 11:00am.',
    typeId: '96034374',
  },
];

export default function BookKidsLessonPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] text-red-800 uppercase mb-4">
            Kids & Family Lessons
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-semibold text-stone-900 leading-tight mb-6">
            Book a kids lesson.
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mb-4">
            Tell us a little about your child, and we&apos;ll go from there.
          </p>
          <p className="text-sm text-stone-500">
            Booking for yourself, not your kid?{' '}
            <Link href="/lessons/book" className="text-red-800 hover:underline">
              Book adult lessons here
            </Link>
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
              <p className="text-stone-600 leading-relaxed mb-6 flex-1">{option.detail}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`#book-${option.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
                >
                  Book
                  <ArrowRight size={16} />
                </a>
                <a
                  href={acuityType(option.typeId)}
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

      {/* Per-type Scheduler Embeds */}
      {bookingOptions.map((option) => (
        <section key={option.slug} id={`book-${option.slug}`} className="pb-12 px-4 scroll-mt-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-headline font-semibold text-stone-900 mb-4">
              {option.title} — {option.price}
            </h2>
            <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
              <iframe
                src={acuityEmbed(option.typeId)}
                title={`Schedule: ${option.title}`}
                width="100%"
                height="800"
                frameBorder="0"
                allow="payment"
                className="w-full min-h-[800px]"
              />
            </div>
          </div>
        </section>
      ))}

      {/* Lesson Packages */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-headline font-semibold text-stone-900 mb-4">Purchase a Lesson Package</h2>
          <p className="text-stone-600 mb-6">
            Buy ahead and save: <strong className="text-stone-900">Kids Private 4-Pack $280</strong> ·{' '}
            <strong className="text-stone-900">Kids Small Group 4-Pack $180</strong> ·{' '}
            <strong className="text-stone-900">Homeschool 4-Pack $180</strong>. After purchase you&apos;ll get a
            redemption code by email — use it to book each session individually, whenever works for your schedule.
          </p>
          <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
            <iframe
              src={ACUITY_CATALOG_URL}
              title="Kids Lesson Packages"
              width="100%"
              height="800"
              frameBorder="0"
              allow="payment"
              className="w-full min-h-[800px]"
            />
          </div>

          {/* Contact Info */}
          <div className="mt-8 text-center">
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
