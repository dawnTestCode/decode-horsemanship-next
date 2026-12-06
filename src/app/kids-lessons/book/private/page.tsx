'use client';

import Script from 'next/script';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function BookKidsPrivateLessonPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] text-red-800 uppercase mb-4">
            Kids & Family Lessons
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-semibold text-stone-900 leading-tight mb-6">
            Book a Private Lesson
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mb-4">
            One-on-one instruction, fully paced to your kid.
          </p>
          <p className="text-sm text-stone-500">
            Looking for a different format?{' '}
            <Link href="/kids-lessons/book/small-group" className="text-red-800 hover:underline">
              Small Group
            </Link>
            {' · '}
            <Link href="/kids-lessons/book/homeschool" className="text-red-800 hover:underline">
              Homeschool Group Block
            </Link>
          </p>
        </div>
      </section>

      {/* Acuity Scheduling Embed */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
            <iframe
              src="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=96034297&ref=embedded_csp"
              title="Schedule Kids Private Lesson"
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
