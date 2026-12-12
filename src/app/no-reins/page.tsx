'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Users, MapPin, Clock, ArrowRight } from 'lucide-react';
import { usePrograms } from '@/hooks/usePrograms';

// Booking split (Dec 2026 migration): sessions through Dec 2026 —
// including Sat Dec 19, 2026 — still book through the native register
// flow. Sessions from Jan 2027 on book through Acuity.
const ACUITY_BOOKING_URL =
  'https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101476177';

const isAcuityDate = (startDate: string) => startDate >= '2027-01-01';

const bookingHref = (startDate: string) =>
  isAcuityDate(startDate)
    ? ACUITY_BOOKING_URL
    : `/no-reins/register?date=${startDate}`;

export default function NoReinsPage() {
  // Support both slugs for backwards compatibility during migration
  const { loading, getProgram, formatDate, formatTime, getSpotsRemaining } = usePrograms([
    'no-reins',
    'womens-retreat',
  ]);

  // Try new slug first, fallback to old slug
  const noReins = getProgram('no-reins') || getProgram('womens-retreat');

  // Sticky mobile bar: show after scrolling past hero
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling ~500px (past hero on mobile)
      setShowStickyBar(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get next available (non-full) date
  const nextAvailableDate = noReins?.dates?.find((date) => {
    const spotsRemaining = getSpotsRemaining(date, noReins);
    return spotsRemaining > 0;
  });

  // Format short date for sticky bar (e.g., "Sat, Aug 15")
  const formatShortDate = (dateStr: string) => {
    return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-[#1a1d24]">
      {/* Hero - Full Width Infographic */}
      <section className="w-full">
        {/* Desktop hero - 21:9 aspect ratio */}
        <div className="hidden md:block relative w-full" style={{ aspectRatio: '21/9' }}>
          <Image
            src="/no-reins/no-reins-hero.png"
            alt="No Reins — A half-day retreat for women at Decode Horsemanship"
            fill
            className="object-cover object-left"
            priority
          />
        </div>
        {/* Mobile hero - 9:16 aspect ratio to match image */}
        <div className="md:hidden relative w-full" style={{ aspectRatio: '9/16' }}>
          <Image
            src="/no-reins/no-reins-hero-mobile.png"
            alt="No Reins — A half-day retreat for women at Decode Horsemanship"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* Section 1 — Opening line */}
        <section className="py-20 md:py-28 border-b border-stone-800">
          <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#f5f0e8] leading-relaxed max-w-4xl">
            Some women have done all the right things and have started to feel like everyone else in their life is holding the reins.
          </p>
          <p className="text-lg md:text-xl font-serif italic text-stone-500 mt-6">
            That&apos;s all. That&apos;s enough.
          </p>
        </section>

        {/* Two Column Layout for main content + booking */}
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 py-16">

          {/* Left Column - Content (2/3 width) */}
          <div className="lg:col-span-2 space-y-16">

            {/* Section 2 — What it is */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">WHAT IT IS</h2>
              <p className="text-lg text-stone-300 mb-4">
                A half-day at a working horse farm in Chapel Hill, North Carolina.
              </p>
              <p className="text-lg text-stone-300 mb-6">
                A small group of women. One to four horses. No riding. Coffee in the morning, real food at midday.
              </p>
              <p className="text-lg font-serif italic text-stone-500">
                No journaling prompts. No sharing circle. No one will ask you to set an intention.
              </p>
            </section>

            {/* Section 3 — Who it's for */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">WHO IT&apos;S FOR</h2>
              <ul className="space-y-4 text-lg text-stone-300">
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>The woman who is fine, and is tired of being fine.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>The woman who can read everyone else in the room but has stopped reading herself.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>The woman who is good at her job and good at her people and quietly running on empty.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>The woman who would never call this a retreat to her friends. <em className="text-stone-500">Especially her.</em></span>
                </li>
              </ul>
            </section>

            {/* Mid-page contextual CTA — Fix 2 */}
            {!loading && nextAvailableDate && (
              <div className="py-6 border-t border-b border-stone-800/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-stone-500 text-sm">
                    Next retreat: <span className="text-stone-300">{formatDate(nextAvailableDate.start_date)}</span>
                  </p>
                  {isAcuityDate(nextAvailableDate.start_date) ? (
                    <a
                      href={ACUITY_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-500 font-medium text-sm transition-colors"
                    >
                      Reserve Your Spot
                      <ArrowRight size={14} />
                    </a>
                  ) : (
                    <Link
                      href={bookingHref(nextAvailableDate.start_date)}
                      className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-500 font-medium text-sm transition-colors"
                    >
                      Reserve Your Spot
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Section 4 — What happens */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">WHAT HAPPENS</h2>
              <div className="space-y-4 text-lg text-stone-300">
                <p>You arrive. You don&apos;t have to be anyone yet.</p>
                <p>You watch the herd for a while. No agenda.</p>
                <p>You go into a round pen with a horse. No saddle, no bridle, no reins. You and her, and whatever you brought with you.</p>
                <p>She tells you the truth. You leave with it.</p>
              </div>
            </section>

            {/* Section 5 — The shape of the morning */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">THE SHAPE OF THE MORNING</h2>
              <div className="space-y-6">
                <div className="flex gap-6 border-l-2 border-amber-600/30 pl-6">
                  <div>
                    <p className="font-semibold text-[#f5f0e8] mb-1">First 90 minutes · 10:00–11:30</p>
                    <p className="text-stone-400 italic">Coffee. The herd. You&apos;re allowed to just watch.</p>
                  </div>
                </div>
                <div className="flex gap-6 border-l-2 border-amber-600/30 pl-6">
                  <div>
                    <p className="font-semibold text-[#f5f0e8] mb-1">Lunch · 11:30–12:00</p>
                    <p className="text-stone-400 italic">A meal together. We talk if you want to. Otherwise we don&apos;t.</p>
                  </div>
                </div>
                <div className="flex gap-6 border-l-2 border-amber-600/30 pl-6">
                  <div>
                    <p className="font-semibold text-[#f5f0e8] mb-1">The work · 12:00–2:00</p>
                    <p className="text-stone-400 italic">One horse. No tack. Just you, asking — without words — for her to walk with you.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6 — The horses */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">THE HORSES</h2>
              <div className="space-y-4 text-lg text-stone-300">
                <p>The horses you&apos;ll meet are part of the Decode herd. Some came here rescued. Some came here broken. All of them have learned, with time, what a quiet human feels like.</p>
                <p>They&apos;re not props. They&apos;re not trained to do anything in particular with you. They will respond to whoever you actually are when you walk through the gate. That&apos;s the whole point.</p>
              </div>
            </section>

            {/* Section 7 — What you don't have to do */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">WHAT YOU DON&apos;T HAVE TO DO</h2>
              <ul className="space-y-3 text-lg text-stone-300">
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>You don&apos;t have to ride.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>You don&apos;t have to share anything about your life.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>You don&apos;t have to cry, or not cry.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>You don&apos;t have to know anything about horses.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600">—</span>
                  <span>You don&apos;t have to be &quot;ready.&quot;</span>
                </li>
              </ul>
            </section>

            {/* Section 8 — Testimonials */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-8">WHAT THEY SAY</h2>
              <div className="space-y-8">
                {[
                  {
                    quote: "I didn't know that little girl was still inside me.",
                    name: "Emma A.",
                  },
                  {
                    quote: "Dawn is exceptionally gifted with horses... This unique experience taught me things about myself that I didn't know I needed in my life.",
                    name: "Gail M.",
                    image: "/no-reins/no-reins-testimonial-gail.jpeg",
                  },
                ].map((testimonial, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-5">
                    {testimonial.image && (
                      <div className="flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={`${testimonial.name} at No Reins retreat`}
                          width={120}
                          height={120}
                          className="rounded-lg object-cover w-24 h-24 sm:w-28 sm:h-28"
                        />
                      </div>
                    )}
                    <div className={testimonial.image ? '' : 'sm:pl-0'}>
                      <p className="text-lg font-serif italic text-stone-300 mb-3">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                      <p className="text-sm text-stone-500">— {testimonial.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 9 — The practical part */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">THE PRACTICAL PART</h2>
              <div className="space-y-4">
                <div className="flex gap-4 py-3 border-b border-stone-800">
                  <span className="font-semibold text-[#f5f0e8] w-32 flex-shrink-0">When</span>
                  <span className="text-stone-400">The third Saturday of every month. 10:00 AM – 2:00 PM.</span>
                </div>
                <div className="flex gap-4 py-3 border-b border-stone-800">
                  <span className="font-semibold text-[#f5f0e8] w-32 flex-shrink-0">Where</span>
                  <span className="text-stone-400">Decode Horsemanship, Chapel Hill, NC. Directions sent on booking.</span>
                </div>
                <div className="flex gap-4 py-3 border-b border-stone-800">
                  <span className="font-semibold text-[#f5f0e8] w-32 flex-shrink-0">Group size</span>
                  <span className="text-stone-400">One to eight women.</span>
                </div>
                <div className="flex gap-4 py-3 border-b border-stone-800">
                  <span className="font-semibold text-[#f5f0e8] w-32 flex-shrink-0">What to bring</span>
                  <span className="text-stone-400">Boots or closed-toe shoes. Long pants. A jacket in the cooler months.</span>
                </div>
                <div className="flex gap-4 py-3 border-b border-stone-800">
                  <span className="font-semibold text-[#f5f0e8] w-32 flex-shrink-0">Lunch</span>
                  <span className="text-stone-400">Included. Real food.</span>
                </div>
                <div className="flex gap-4 py-3 border-b border-stone-800">
                  <span className="font-semibold text-[#f5f0e8] w-32 flex-shrink-0">What it costs</span>
                  <span className="text-stone-400">$375, paid in full at booking.</span>
                </div>
              </div>
            </section>

            {/* Section 10 — Questions (FAQ) */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">QUESTIONS</h2>
              <div className="space-y-6">
                {[
                  {
                    q: "Is this therapy?",
                    a: "No. It's equine-assisted learning, not clinical treatment. Dawn isn't a therapist. What you feel in there might still be real. That's not the same thing.",
                  },
                  {
                    q: "What if I've never been around horses?",
                    a: "Good. You don't have to know anything about horses. The horse isn't grading you on technique. She's responding to who you are, not what you know.",
                  },
                  {
                    q: "Can I bring a friend?",
                    a: "You can come together. You'll each book your own spot — this isn't a shared experience, even if you walked in the same door.",
                  },
                  {
                    q: "What if only one person signs up for a date?",
                    a: "It still happens. There's no minimum. If it's just you, it's just you and the horse.",
                  },
                  {
                    q: "What's the weather policy?",
                    a: "We have an indoor round pen. Sessions run in almost everything — rain, cold, heat. In truly extreme weather, we'll be in touch to reschedule.",
                  },
                  {
                    q: "Are there physical requirements?",
                    a: "Nothing extreme. You'll be on gravel and dirt, standing and walking for a few hours. If you have concerns about mobility, reach out before you book and we'll talk it through.",
                  },
                  {
                    q: "What if I need to cancel?",
                    a: "Full refund up to 14 days before your date. Inside 14 days, you'll get a credit toward a future session, good for one year — and your seat is always transferable to another person. If we have to cancel, you choose: a full refund or credit.",
                  },
                ].map((faq, index) => (
                  <div key={index}>
                    <p className="font-semibold text-[#f5f0e8] mb-2">{faq.q}</p>
                    <p className="text-stone-400">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 11 — Who runs it */}
            <section>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">WHO RUNS IT</h2>
              <p className="text-lg text-stone-300">
                Dawn — founder of Decode Horsemanship. She&apos;s worked with horses every day for years and with people in leadership for longer than that. She&apos;ll be in the round pen with you. She doesn&apos;t perform. She doesn&apos;t push. She&apos;ll be there if you need her and out of the way if you don&apos;t.
              </p>
            </section>

            {/* Section 11 — Other programs at Decode (hidden on mobile, shown below dates) */}
            <section className="hidden lg:block">
              <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">OTHER PROGRAMS AT DECODE</h2>
              <div className="space-y-4">
                <Link href="/no-words" className="block p-4 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-amber-900/50 transition-colors">
                  <p className="font-semibold text-[#f5f0e8]">No Words</p>
                  <p className="text-stone-500 text-sm">Not ready for a half-day? Start with 30 free minutes in the round pen with a mustang mare.</p>
                </Link>
                <Link href="/dust-and-leather" className="block p-4 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-amber-900/50 transition-colors">
                  <p className="font-semibold text-[#f5f0e8]">Dust & Leather</p>
                  <p className="text-stone-500 text-sm">A working ranch day for men, first Saturday of the month.</p>
                </Link>
                <Link href="/mustang" className="block p-4 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-amber-900/50 transition-colors">
                  <p className="font-semibold text-[#f5f0e8]">Mustang Immersion</p>
                  <p className="text-stone-500 text-sm">Private half-day and full-day sessions with a mustang.</p>
                </Link>
              </div>
            </section>

            {/* Ladder handoff to Lessons */}
            <section className="hidden lg:block mt-12 pt-8 border-t border-stone-800">
              <p className="text-lg font-serif text-stone-400 mb-4">
                Some women want a day. Some want to keep going.
              </p>
              <Link
                href="/lessons"
                className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-500 font-medium transition-colors"
              >
                Lessons
                <ArrowRight size={16} />
              </Link>
            </section>

          </div>

          {/* Right Column - Booking (1/3 width) */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">UPCOMING DATES</h3>

              {!loading && noReins?.dates && noReins.dates.length > 0 ? (
                <div className="space-y-4">
                  {noReins.dates.slice(0, 3).map((date) => {
                    const spotsRemaining = getSpotsRemaining(date, noReins);
                    const isFull = spotsRemaining <= 0;
                    return (
                      <div
                        key={date.id}
                        className="bg-stone-900/50 p-5 rounded-xl border border-stone-800"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="font-semibold text-[#f5f0e8]">{formatDate(date.start_date)}</div>
                            {date.start_time && (
                              <div className="text-sm text-stone-500 flex items-center gap-1 mt-1">
                                <Clock size={14} />
                                {formatTime(date.start_time)} – {formatTime(date.end_time)}
                              </div>
                            )}
                          </div>
                          <div className={`text-xs px-2 py-1 rounded-full ${isFull ? 'bg-stone-800 text-stone-500' : 'bg-amber-900/20 text-amber-600'}`}>
                            {isFull ? 'Full' : `${spotsRemaining} spots`}
                          </div>
                        </div>
                        {!isFull &&
                          (isAcuityDate(date.start_date) ? (
                            <a
                              href={ACUITY_BOOKING_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block w-full px-4 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors text-center text-sm"
                            >
                              Reserve Your Spot
                            </a>
                          ) : (
                            <Link
                              href={bookingHref(date.start_date)}
                              className="block w-full px-4 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors text-center text-sm"
                            >
                              Reserve Your Spot
                            </Link>
                          ))}
                      </div>
                    );
                  })}
                </div>
              ) : !loading ? (
                <div className="bg-stone-900/50 p-6 rounded-xl border border-stone-800 text-center">
                  <p className="text-stone-500 text-sm mb-4">No upcoming dates scheduled yet.</p>
                  <Link
                    href="/contact"
                    className="text-amber-600 hover:text-amber-500 font-medium text-sm inline-flex items-center gap-1"
                  >
                    Get notified
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-stone-900/50 p-5 rounded-xl border border-stone-800 animate-pulse">
                      <div className="h-5 bg-stone-800 rounded w-1/2 mb-2"></div>
                      <div className="h-4 bg-stone-800 rounded w-1/3"></div>
                    </div>
                  ))}
                </div>
              )}

              {/* Contact link */}
              <div className="mt-8 pt-6 border-t border-stone-800">
                <p className="text-stone-600 text-sm mb-2">Questions?</p>
                <Link
                  href="/contact"
                  className="text-amber-600 hover:text-amber-500 font-medium text-sm inline-flex items-center gap-1"
                >
                  Get in touch
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Section 11 — Other programs at Decode (mobile only, after dates) */}
              <section className="lg:hidden mt-12 pt-8 border-t border-stone-800">
                <h2 className="text-xs font-semibold tracking-[0.2em] text-amber-600 mb-6">OTHER PROGRAMS AT DECODE</h2>
                <div className="space-y-4">
                  <Link href="/no-words" className="block p-4 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-amber-900/50 transition-colors">
                    <p className="font-semibold text-[#f5f0e8]">No Words</p>
                    <p className="text-stone-500 text-sm">Not ready for a half-day? Start with 30 free minutes in the round pen with a mustang mare.</p>
                  </Link>
                  <Link href="/dust-and-leather" className="block p-4 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-amber-900/50 transition-colors">
                    <p className="font-semibold text-[#f5f0e8]">Dust & Leather</p>
                    <p className="text-stone-500 text-sm">A working ranch day for men, first Saturday of the month.</p>
                  </Link>
                  <Link href="/mustang" className="block p-4 bg-stone-900/50 rounded-lg border border-stone-800 hover:border-amber-900/50 transition-colors">
                    <p className="font-semibold text-[#f5f0e8]">Mustang Immersion</p>
                    <p className="text-stone-500 text-sm">Private half-day and full-day sessions with a mustang.</p>
                  </Link>
                </div>

                {/* Ladder handoff to Lessons (mobile) */}
                <div className="mt-8 pt-6 border-t border-stone-800">
                  <p className="text-lg font-serif text-stone-400 mb-4">
                    Some women want a day. Some want to keep going.
                  </p>
                  <Link
                    href="/lessons"
                    className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-500 font-medium transition-colors"
                  >
                    Lessons
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </section>
            </div>
          </div>

        </div>
      </div>

      {/* Sticky mobile booking bar — Fix 1 */}
      {showStickyBar && nextAvailableDate && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-stone-900/95 backdrop-blur-sm border-t border-stone-800"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#f5f0e8] font-medium truncate">
                No Reins · {formatShortDate(nextAvailableDate.start_date)} · $375
              </p>
            </div>
            {isAcuityDate(nextAvailableDate.start_date) ? (
              <a
                href={ACUITY_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 flex-shrink-0 px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors text-sm flex items-center gap-1"
              >
                Reserve
                <ArrowRight size={14} />
              </a>
            ) : (
              <Link
                href={bookingHref(nextAvailableDate.start_date)}
                className="ml-4 flex-shrink-0 px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors text-sm flex items-center gap-1"
              >
                Reserve
                <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Spacer to prevent sticky bar from covering content on mobile */}
      {nextAvailableDate && (
        <div className="h-16 md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} />
      )}
    </div>
  );
}
