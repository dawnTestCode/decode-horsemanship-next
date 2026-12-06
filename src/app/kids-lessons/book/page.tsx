'use client';

import Script from 'next/script';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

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

      {/* Individual Lessons Embed */}
      <section className="pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-headline font-semibold text-stone-900 mb-4">Book a Single Lesson</h2>
          <p className="text-stone-500 mb-6">Schedule an individual kids or family lesson.</p>
          <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
            <iframe
              src="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=category:Kids%20%26%20Family"
              title="Schedule Kids Lesson"
              width="100%"
              height="800"
              frameBorder="0"
              allow="payment"
              className="w-full min-h-[800px]"
            />
          </div>
        </div>
      </section>

      {/* Lesson Packages Embed */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-headline font-semibold text-stone-900 mb-4">Purchase a Lesson Package</h2>
          <p className="text-stone-500 mb-6">
            Save 10% on Homeschool Group Block sessions by buying 4 at once. After purchase
            you&apos;ll get a redemption code by email — use it to book each Thursday session
            individually.
          </p>
          <div className="bg-white rounded-xl border border-cream-300 overflow-hidden">
            <iframe
              src="https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Kids+%26+Family"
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
