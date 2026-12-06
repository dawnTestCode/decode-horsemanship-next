'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const herd: { name: string; line: string; photo: string; objectPosition: string; alt?: string }[] = [
  {
    name: 'Willow',
    line: 'Patient and intuitive — the mare first-timers meet.',
    photo: '/images/redesign/willow-water.jpg',
    objectPosition: 'center 5%',
    alt: 'Willow looking at the camera, water droplets in the air.',
  },
  {
    name: 'Cali',
    line: 'Gypsy Vanner mare, raising her foal Ace at Decode.',
    photo: '/images/redesign/cali-profile.jpg',
    objectPosition: 'left center',
    alt: 'Cali standing in the paddock.',
  },
  {
    name: 'Dub',
    line: 'BLM mustang mare. Bold, fearless, strong — she sizes you up first, then learns in leaps.',
    photo: '/images/redesign/dub-portrait.jpg',
    objectPosition: 'center 30%',
    alt: 'Dub, a grey mustang mare, in a rope halter.',
  },
  {
    name: 'Glitch',
    line: 'Mustang; works in Mustang Immersion and the workshops — and makes the whole arena laugh.',
    photo: '/images/redesign/glitch-portrait.jpg',
    objectPosition: 'center 30%',
    alt: 'Glitch, a grey mustang, in a leather halter.',
  },
  {
    name: 'Misty',
    line: 'Gypsy Vanner/Paint mare who works in lessons and programs.',
    photo: '/horses/misty.jpeg',
    objectPosition: 'center',
  },
  {
    name: 'Ethan',
    line: "Steady and forgiving. He was born quiet and doesn't spook easy.",
    photo: '/images/redesign/ethan-dawn.jpg',
    objectPosition: 'center 25%',
    alt: 'Dawn riding Ethan.',
  },
];

export default function WhyDecode() {
  return (
    <section id="why-decode" className="py-20 px-4 bg-stone-900/30 border-b border-stone-800 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500 mb-3">Why this works</p>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-100 mb-4">
            A horse responds to the energy, not the résumé.
          </h2>
          <p className="text-lg text-stone-400">
            People can agree with your words and still brace against your pressure. A horse makes that gap
            visible. Not as a judgment. As information you can use.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Dawn — credibility */}
          <div className="bg-cream-100 text-stone-900 rounded-xl overflow-hidden border border-cream-300">
            <div className="aspect-[16/8] bg-stone-900 overflow-hidden">
              <img
                src="/images/redesign/dawn-presenting.jpg"
                alt="Dawn Code presenting to a group"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ objectPosition: 'center 22%' }}
              />
            </div>
            <div className="p-8">
              <h3 className="font-headline text-2xl font-semibold mb-3">Fluent in both worlds</h3>
              <p className="text-stone-600 mb-4">
                None of this impresses the horse — and that&apos;s the point. The résumé isn&apos;t for the horse. It&apos;s for the translation: it&apos;s how Dawn turns what the horse shows you into language your team can use.
              </p>
              <p className="text-stone-600 mb-4">
                Dawn brings more than two decades of corporate leadership across tech, healthcare, and
                finance — alongside over a decade training, rehabilitating, and partnering with horses.
              </p>
              <p className="text-stone-600 mb-4">
                Small groups leave room to notice what is actually happening and connect it to the person,
                team, or change in front of us. Small by design — that is the whole method.
              </p>
              <p className="text-stone-600 mb-4">
                The pattern work is the same one she did in boardrooms — only the feedback is faster. In a
                conference room, a pattern can hide behind good talk for months. A horse shows it in minutes:
                where your pressure lands, whether your ask is clear, what happens when you back off. Her
                method is the one she used with teams — relationship-based, pressure and release, leading
                through influence rather than force — and the horse gives you the honest read.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  '25+ years in corporate leadership and organizational change',
                  'Founded, scaled, and sold a software startup',
                  'Conference speaker — national and international — on team dynamics and organizational change',
                  'Left corporate in 2017; horses full-time since 2020',
                  'Founder of Decode Horsemanship, Chapel Hill',
                  '15+ horses rescued, rehabilitated, and rehomed through Decode’s own program',
                ].map((fact) => (
                  <li key={fact} className="flex gap-3 text-stone-600">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-red-800" aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The herd — named partners */}
          <div className="bg-stone-900/50 rounded-xl border border-stone-800 p-8">
            <h3 className="font-headline text-2xl font-semibold text-stone-100 mb-3">The herd you&apos;ll work with</h3>
            <p className="text-stone-400 mb-6">
              These are the teaching partners — rescued horses and mustangs with real histories. They are not
              props. Their boundaries, attention, and choices are part of the work.
            </p>
            <ul className="divide-y divide-stone-800">
              {herd.map((horse) => (
                <li key={horse.name} className="py-3 flex items-center gap-4">
                  <img
                    src={horse.photo}
                    alt={horse.alt ?? horse.name}
                    loading="lazy"
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    style={{ objectPosition: horse.objectPosition }}
                  />
                  <span className="font-headline text-lg font-semibold text-cream-100 w-24 flex-shrink-0">
                    {horse.name}
                  </span>
                  <span className="text-stone-400 text-sm">{horse.line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="/images/redesign/ace-newborn.jpg"
                  alt="Ace, Cali's foal, as a newborn"
                  loading="lazy"
                  className="w-full aspect-[4/3] rounded-lg object-cover"
                  style={{ objectPosition: 'center 30%' }}
                />
                <img
                  src="/images/redesign/ace-first-halter.jpg"
                  alt="Ace in his first halter, beside Cali"
                  loading="lazy"
                  className="w-full aspect-[4/3] rounded-lg object-cover"
                />
              </div>
              <p className="text-sm text-stone-500 text-center mt-3">Ace — Cali&apos;s foal, born August 2026</p>
            </div>
            <p className="text-sm text-stone-500 mt-6 pt-4 border-t border-stone-800">
              Also at home at Decode: Bazooka and MECa.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/about/dawn"
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 font-medium transition-colors"
          >
            Meet Dawn and the herd
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
