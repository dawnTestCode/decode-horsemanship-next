'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone, Check } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteConfig } from '@/config/siteConfig';

const DISCOVERY_CALL_URL =
  'https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101278197';

const credentials = [
  '25+ years in corporate leadership and organizational change',
  'Founded, scaled, and sold a software startup',
  'Conference speaker — national and international — on software development methods, team dynamics, and organizational change',
  'Left corporate in 2017; horses full-time since 2020',
  'Founder of Decode Horsemanship, Chapel Hill',
];

const formats = [
  {
    title: 'Half-Day Session',
    duration: '~4 hours',
    description:
      'A first experience, or a focused half-day on one thing: how the team communicates, where trust is thin, how pressure moves through the group.',
    includes: [
      'Welcome and orientation',
      'Meeting the herd',
      '2–3 ground exercises with the horses',
      'Group debrief — what the horses showed you, in plain language',
      'Light refreshments',
    ],
  },
  {
    title: 'Full-Day Session',
    duration: '6–8 hours',
    description:
      'The deeper version. Time for the pattern to show up more than once, and for the team to practice doing it differently while the horses are still in front of them.',
    includes: [
      'Everything in the half-day, plus',
      '4–5 ground exercises',
      'Individual and team challenges',
      'Extended reflection and action planning before you leave',
      'Catered lunch',
    ],
  },
  {
    title: 'Leadership Series',
    duration: '3–6 sessions',
    description:
      'For a leadership team working on something specific over time. Sessions build on each other; what the horses showed you last month is where this month starts.',
    includes: [
      'Goal-setting conversation before the first session',
      'Monthly half-day sessions',
      'Progressive work with the same herd',
    ],
  },
];

const practicalDetails = [
  'Wear closed-toe shoes or boots and clothes that can get dusty.',
  'All activities are outdoors or in the covered arena.',
  'Restrooms on site.',
  'Decode is in Chapel Hill, NC — an easy drive from anywhere in the Triangle.',
];

const faqs = [
  {
    q: 'Does anyone need horse experience?',
    a: "No. Most people who come have none. Everything is on the ground, nobody rides, and the horses are Decode's teaching herd — horses that work with beginners every week.",
  },
  {
    q: 'How many people can we bring?',
    a: "There's no set cap. Bring who you need — the day is designed around your group, so tell Dawn who's coming and she'll build it to fit.",
  },
  {
    q: 'What does it cost?',
    a: "It depends on the format, the group, and what you're asking the day to do. Book a discovery call or call (919) 244-2647 — you'll get a straight answer, not a sales process.",
  },
  {
    q: 'What should people wear?',
    a: "Closed-toe shoes or boots, and clothes that can get dusty. You're outdoors, on the ground, with horses.",
  },
  {
    q: 'What if the weather turns?',
    a: "Sessions run outdoors or in the covered arena. If the weather is genuinely dangerous, the day moves — Dawn will call you before you call her.",
  },
  {
    q: 'Is this therapy?',
    a: "No. It's professional development. Nobody is asked to process anything personal, and nothing is disclosed to the employer beyond what the team itself chooses to say.",
  },
];

export default function CorporatePage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #faf7ef 0%, #f4eee1 100%)' }}
      >
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-red-800 uppercase mb-6">
              Teams &amp; Organizations · Chapel Hill, NC
            </p>
            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-semibold text-stone-900 leading-tight mb-8 tracking-tight">
              Your team can&apos;t fake its way through this.
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-xl mb-10">
              Ground-based work with horses for leadership teams — led by a woman who spent
              25 years in corporate leadership and organizational change before she ever
              charged for a day at the farm. No riding. No trust falls. A horse shows your
              team its patterns in minutes, because a horse responds to the energy, not the
              résumé.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={DISCOVERY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-800 hover:bg-red-900 text-white font-semibold rounded-lg transition-colors"
              >
                Book a discovery call
                <ArrowRight size={20} />
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-red-800/40 text-red-800 hover:border-red-800 font-semibold rounded-lg transition-colors"
              >
                <Phone size={20} />
                Call (919) 244-2647
              </a>
            </div>
          </div>
          <div className="relative rounded-2xl border border-cream-300 bg-white p-2.5 shadow-lg">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
              <Image
                src="/images/redesign/dawn-presenting.jpg"
                alt="Dawn Code presenting to a group."
                fill
                priority
                className="object-cover"
                style={{ objectPosition: 'center' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* ============ WHY HORSES ============ */}
        <section className="py-16">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHY HORSES</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-semibold text-stone-900 leading-tight mb-8 max-w-3xl">
            The feedback a meeting room can&apos;t give you
          </h3>
          <div className="max-w-3xl space-y-4 text-lg md:text-xl text-stone-600">
            <p>
              In a conference room, a pattern can hide behind good talk for months. People
              agree with your words and still brace against your pressure — and nobody says
              so.
            </p>
            <p>
              A horse says so. Not as a judgment. As information. Where your pressure lands,
              whether your ask is clear, what happens when you back off — a horse shows it
              in minutes, moment by moment, and your team can&apos;t fake their way through
              it.
            </p>
            <p>
              The work is the method Dawn used with teams for 25 years — relationship-based,
              pressure and release, leading through influence rather than force — with one
              upgrade: the feedback is honest, and it is immediate.
            </p>
          </div>
        </section>

        {/* ============ WHY DAWN ============ */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">YOUR FACILITATOR</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-semibold text-stone-900 leading-tight mb-8 max-w-3xl">
            Fluent in both worlds
          </h3>
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-start">
            <div className="space-y-4 text-lg md:text-xl text-stone-600">
              <p>
                Decode is one woman. Dawn Code runs every session herself — there is no
                facilitation team, no hand-off to a junior associate. The person who takes
                your call is the person standing in the arena with your team. Small by
                design: that&apos;s the whole method.
              </p>
              <p>
                None of her background impresses the horse — and that&apos;s the point. The
                résumé isn&apos;t for the horse. It&apos;s for the translation: it&apos;s
                how she turns what the horse shows your team into language you can use on
                Monday.
              </p>
            </div>
            <div className="p-8 bg-cream-100 rounded-xl border border-cream-300">
              <ul className="space-y-4">
                {credentials.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-stone-700 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-800 flex-shrink-0 mt-2.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ FORMATS ============ */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">FORMATS</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-semibold text-stone-900 leading-tight mb-6 max-w-3xl">
            Three ways to work
          </h3>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mb-12">
            Every session is built around your team&apos;s actual goals, set in a
            conversation before the day. Pricing is by conversation too — book a discovery
            call or call (919) 244-2647.
          </p>

          <div className="space-y-8 max-w-5xl">
            {formats.map((format) => (
              <div key={format.title} className="bg-cream-100 rounded-xl border border-cream-300 p-8">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h4 className="font-headline text-2xl md:text-3xl font-semibold text-stone-900">
                    {format.title}
                  </h4>
                  <span className="px-3 py-1 bg-cream-50 border border-cream-300 rounded-full text-sm text-stone-700">
                    {format.duration}
                  </span>
                </div>
                <p className="text-stone-600 mb-6 max-w-3xl">{format.description}</p>
                <h5 className="font-semibold text-stone-900 mb-3">Includes:</h5>
                <ul className="space-y-2">
                  {format.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-stone-600">
                      <Check size={16} className="text-red-800 flex-shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ============ WHAT TO EXPECT ============ */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-900 mb-10">
            What to expect
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-8">
              <div>
                <h3 className="font-headline text-xl font-semibold text-stone-900 mb-2">Before the day</h3>
                <p className="text-stone-600">
                  You and Dawn talk first: what the team is working on, what you&apos;d like
                  to be different. She builds the session around that — there is no
                  off-the-shelf package.
                </p>
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold text-stone-900 mb-2">During the day</h3>
                <p className="text-stone-600">
                  No horse experience needed, and no riding — all the work is on the ground.
                  Dawn guides your team through exercises with the horses and names what
                  she&apos;s seeing as it happens. The horses do the rest.
                </p>
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold text-stone-900 mb-2">After you leave</h3>
                <p className="text-stone-600">
                  You leave knowing what your team saw — and within a few days you&apos;ll
                  have it in writing: a summary of the themes the horses surfaced, plus any
                  follow-ups Dawn recommends. What you do with it on Monday is the real
                  session — and Dawn is a phone call away if you want to talk it through.
                </p>
              </div>
            </div>
            <div className="p-8 bg-cream-100 rounded-xl border border-cream-300">
              <h3 className="font-headline text-xl font-semibold text-stone-900 mb-4">Practical details</h3>
              <ul className="space-y-3 text-stone-600">
                {practicalDetails.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-800 flex-shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ WHO IT'S FOR ============ */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-900 mb-6">
            Who this is for
          </h2>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl">
            Leadership teams in the middle of change — a reorg, a merger, a new leader, a
            team that has grown faster than its trust. Teams whose meetings are polite and
            whose problems live somewhere else. New teams that want to start honest. It is
            not a reward day out and it isn&apos;t therapy; it&apos;s work, done outdoors,
            with immediate feedback.
          </p>
        </section>

        {/* ============ FAQ ============ */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-900 mb-10">
            Questions
          </h2>
          <Accordion type="single" collapsible className="max-w-3xl">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i + 1}`} className="border-cream-300">
                <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-stone-600">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* ============ CLOSING BAND ============ */}
        <section className="py-16 border-t border-cream-300">
          <div className="text-center p-10 bg-cream-100 rounded-xl border border-cream-300">
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-900 mb-4">
              Start with a conversation
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto mb-8">
              Tell Dawn what your team is working on. She&apos;ll tell you honestly whether
              a day with the horses fits — and if it does, what it should look like.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              <a
                href={DISCOVERY_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-800 hover:bg-red-900 text-white font-semibold rounded-lg transition-colors"
              >
                Book a discovery call
                <ArrowRight size={20} />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-red-800/40 text-red-800 hover:border-red-800 font-semibold rounded-lg transition-colors"
              >
                Or write first →
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
