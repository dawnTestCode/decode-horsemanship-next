'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useProgramImages } from '@/hooks/useProgramImages';
import { getPublishedExperiences } from '@/config/experiences';
import ExperienceGrid from '@/components/home/ExperienceGrid';
import UpcomingDates from '@/components/experiences/UpcomingDates';
import WhyDecode from '@/components/home/WhyDecode';

const expectations = [
  {
    title: 'On the ground',
    body: 'Most of the work happens on the ground, beside the horse. No riding required.',
  },
  {
    title: 'Small groups',
    body: 'Small by design, so there is room to notice what is actually happening.',
  },
  {
    title: 'No horse experience needed',
    body: 'You do not need the right horse words. Come curious, unsure, or out of practice.',
  },
];

const faqs = [
  {
    q: 'Do I need horse experience?',
    a: 'No. Most experiences happen on the ground, beside the horse, and no riding is required. You do not need the right horse words — come curious, unsure, or out of practice.',
  },
  {
    q: 'What should I wear?',
    a: 'Closed-toe shoes or boots, long pants, and layers for the weather. Everything else is provided.',
  },
  {
    q: 'Can I come alone?',
    a: 'Yes — most people do. Groups are small by design, and private bookings are available for several programs.',
  },
  {
    q: "What if I don't know which program fits?",
    a: "Start the conversation below. Tell us who is coming and what keeps pulling you toward horses, and we'll point you to the clearest place to start.",
  },
];

export default function ExperiencesPage() {
  const { getImageUrl, getImageStyle } = useProgramImages();
  const cards = getPublishedExperiences({ page: 'experiences' });

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-stone-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-red-500 mb-4">
            Horse-led workshops in Chapel Hill, North Carolina
          </p>
          <h1 className="font-headline text-4xl md:text-5xl font-semibold mb-6">
            Horses respond to who you really are.
          </h1>
          <p className="text-xl text-stone-400 mb-6 max-w-2xl mx-auto">
            Not your title. Not the story you tell about yourself. Your clarity, your pressure, your intent
            — that is what the horse answers. Decode Horsemanship creates hands-on
            experiences for people meeting horses for the first time, leaders building better teams,
            organizations moving through change, and horse people ready to see something new.
          </p>
          <p className="text-sm text-stone-500">
            No horse experience required. Most experiences happen on the ground.
          </p>
        </div>
        <div className="max-w-6xl mx-auto mt-12">
          <div className="rounded-xl overflow-hidden aspect-[16/7] bg-stone-900">
            <img
              src="/images/redesign/woman-grey-face.jpg"
              alt="A woman and a horse, face to face in the arena."
              loading="lazy"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 15%' }}
            />
          </div>
        </div>
      </section>

      {/* Upcoming dates - next 60 days of program dates plus one-off events */}
      <UpcomingDates />

      {/* Personal experiences */}
      <section id="personal-experiences" className="py-16 px-4 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500 mb-3">Workshops and experiences</p>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold mb-4">Come for a day. Leave with something real.</h2>
            <p className="text-lg text-stone-400">
              These are not riding lessons dressed up as retreats. They are small, hands-on experiences built
              around honest attention, useful work, and what a horse notices before people say a word.
            </p>
          </div>
          <ExperienceGrid cards={cards} />
        </div>
      </section>

      {/* Leadership and organizational experiences */}
      <section id="organizations" className="py-16 px-4 bg-stone-900/30 scroll-mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500 mb-3">For teams and organizations</p>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold mb-6">
            When the pattern is hard to name, let the horse make it visible.
          </h2>
          <p className="text-lg text-stone-400 mb-8">
            Leadership gaps, mixed signals, stalled trust, and change fatigue do not disappear because a team has
            discussed them. A ground-based experience with horses gives the group something real to respond
            to—then a skilled facilitator helps turn what happened into useful language and next steps.
          </p>
          <ul className="flex flex-wrap justify-center gap-3 mb-10">
            {['Leadership presence', 'Trust and communication', 'Team dynamics', 'Organizational change'].map((label) => (
              <li
                key={label}
                className="px-4 py-2 text-sm text-stone-200 bg-stone-900/60 border border-stone-700 rounded-full"
              >
                {label}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/corporate#inquiry"
              className="px-8 py-4 bg-red-700 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
            >
              Plan a team experience
            </Link>
            <Link
              href="/corporate"
              className="px-8 py-4 border-2 border-stone-600 hover:border-red-500 text-stone-200 hover:text-red-500 font-semibold rounded-lg transition-colors"
            >
              See how the work happens
            </Link>
          </div>
          <p className="mt-6 text-sm text-stone-500">
            No riding. No horse experience required. Programs are shaped around the organization&rsquo;s actual goals.
          </p>
        </div>
      </section>

      {/* What to expect */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-headline text-3xl font-semibold text-center mb-10">What to expect</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {expectations.map((item) => (
              <div key={item.title} className="bg-stone-900/50 p-6 rounded-xl border border-stone-800">
                <h3 className="text-lg font-semibold text-stone-100 mb-2">{item.title}</h3>
                <p className="text-stone-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dawn and herd credibility */}
      <WhyDecode />

      {/* The Mustang Story */}
      <section className="py-16 px-4 bg-stone-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-semibold mb-4">
              Meet <span className="text-red-500">Glitch & Dub</span>
            </h2>
            <p className="text-stone-400">
              The mustangs at the heart of our work
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-stone-900/50 rounded-2xl overflow-hidden border border-stone-800">
              <div className="aspect-[4/3] bg-stone-800">
                <img
                  src="/images/redesign/glitch-portrait.jpg"
                  alt="Glitch, a grey mustang, in a leather halter."
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 20%' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-100 mb-2">
                  Glitch
                </h3>
                <p className="text-stone-400">
                  A BLM mustang mare from the Spruce-Pequop HMA in Nevada,
                  Glitch came to us with some ground handling already behind her
                  — but the deeper work of building genuine trust has unfolded
                  here, one session at a time.
                </p>
              </div>
            </div>
            <div className="bg-stone-900/50 rounded-2xl overflow-hidden border border-stone-800">
              <div className="aspect-[4/3] bg-stone-800">
                {getImageUrl("dub") ? (
                  <img
                    src={getImageUrl("dub")!}
                    alt="Dub"
                    className="w-full h-full object-cover"
                    style={getImageStyle("dub")}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-600">
                    <span className="text-sm">Dub Photo</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-stone-100 mb-2">Dub</h3>
                <p className="text-stone-400">
                  A BLM mustang mare from the Conant Creek HMA in
                  Wyoming, Dub joined Decode in June 2026. She is at the
                  very beginning of her journey with humans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-semibold text-center mb-10">Questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="bg-stone-900/50 p-6 rounded-xl border border-stone-800">
                <h3 className="font-headline text-lg font-semibold text-stone-100 mb-2">{item.q}</h3>
                <p className="text-stone-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-stone-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-semibold mb-4">You do not have to know which program you need.</h2>
          <p className="text-stone-400 mb-8 max-w-2xl mx-auto">
            Tell us who is coming, what is changing, or what keeps pulling you toward horses. We&rsquo;ll tell you
            the clearest place to start.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-red-800 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              Start the conversation
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <a
              href="tel:+19192442647"
              className="px-8 py-4 border-2 border-stone-600 hover:border-red-500 text-stone-200 hover:text-red-500 font-semibold rounded-lg transition-colors inline-flex items-center justify-center"
            >
              Call (919) 244-2647
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
