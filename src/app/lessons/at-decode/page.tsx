'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function LessonsAtDecodePage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-8" />
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-semibold text-stone-900 leading-tight mb-8 tracking-tight">
            A horse doesn&apos;t care if this is your first day or your comeback.
          </h1>
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-8" />
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto">
            Lessons at Decode are on our horses — the teaching herd that lives here. You bring yourself; we&apos;ll match you with the right horse.
          </p>
          <div className="mt-12 rounded-xl overflow-hidden aspect-[16/8] bg-stone-900 text-left">
            <img
              src="/images/redesign/lessons-onyx-willow.jpg"
              alt="Dawn coaching from the arena rail while a student rides Willow"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 30%' }}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* Who It's For */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO IT&apos;S FOR</h2>
          <ul className="space-y-4 text-lg text-stone-700 max-w-3xl">
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You never had a horse growing up. You still think about it more than you&apos;d admit.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You rode as a kid, or maybe just a few times as an adult — and life got in the way. You&apos;re not sure how much you remember, or whether your nerve came back with it.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You&apos;ve stood at a fence and wondered what it would feel like, and never taken the next step.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You&apos;re not sure you want to own a horse. You just want to know if the pull you feel is real — or real again.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You don&apos;t want a performance, a test, or a class where everyone else already knows what they&apos;re doing.</span>
            </li>
          </ul>
          <p className="text-lg text-stone-700 max-w-3xl mt-8">
            <strong className="text-stone-900">Have a horse of your own?</strong> Lessons at Decode are on Decode&apos;s horses only — we don&apos;t do trailer-in lessons here. Your path is <Link href="/lessons/at-your-barn" className="text-red-800 hover:text-red-900 transition-colors">lessons &amp; training at your barn</Link>, where Dawn works with you and your horse at home.
          </p>
        </section>

        {/* What It Is */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT IT IS</h2>
          <p className="text-lg text-stone-700 max-w-3xl">
            Low-stakes, one-on-one time with a horse and someone who can answer your actual questions. Not a lesson in the school sense. Not a retreat. Whether you&apos;re starting from zero or picking up something you set down years ago, it&apos;s a real, unhurried look at where you actually are right now.
          </p>
        </section>

        {/* What Happens */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT HAPPENS</h2>
          <p className="text-lg text-stone-700 max-w-3xl">
            You show up. If you&apos;ve never ridden, we start on the ground — haltering, leading, grooming, learning to read what a horse is actually telling you. If you&apos;ve ridden before, we meet you there: maybe that&apos;s groundwork to rebuild trust, maybe it&apos;s back in the saddle at your pace. Either way, you find out what this feels like, not what it looks like online.
          </p>
        </section>

        {/* The Horses */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">THE HORSES YOU&apos;LL MEET</h2>
          <div className="text-lg text-stone-700 max-w-3xl space-y-4">
            <p>
              <strong className="text-stone-900">Willow</strong> is usually the first hello — patient and intuitive, the mare first-timers meet. Around her is the rest of the teaching herd: <strong className="text-stone-900">Cali</strong>, a Gypsy Vanner raising her foal Ace here; <strong className="text-stone-900">Dub</strong>, a mustang mare learning people on her own terms; <strong className="text-stone-900">Glitch</strong>, who makes the whole arena laugh; and <strong className="text-stone-900">Misty</strong>, a Gypsy Vanner/Paint mare who works in lessons and programs; and <strong className="text-stone-900">Ethan</strong>, steady and forgiving — he was born quiet and doesn&apos;t spook easy.
            </p>
            <p>
              You&apos;ll be matched with the horse suited to exactly where you are — not the other way around.
            </p>
          </div>
        </section>

        {/* The Practical Part */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">THE PRACTICAL PART</h2>

          <div className="bg-cream-100 border-y border-cream-300 py-10 -mx-4 px-4 mb-10">
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">~1 hr</div>
                <div className="text-stone-600 text-sm">Per Lesson</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Our Farm</div>
                <div className="text-stone-600 text-sm">Chapel Hill</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Private</div>
                <div className="text-stone-600 text-sm">Just You</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Flexible</div>
                <div className="text-stone-600 text-sm">Start with One</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">$75</div>
                <div className="text-stone-600 text-sm">Per Lesson</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">$270</div>
                <div className="text-stone-600 text-sm">4-Lesson Package</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">$510</div>
                <div className="text-stone-600 text-sm">8-Lesson Package</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Our Horses</div>
                <div className="text-stone-600 text-sm">Matched to You</div>
              </div>
            </div>
          </div>

          <p className="text-stone-600 text-center max-w-3xl mx-auto mb-10">
            Packages work simply: buy one once, and you&apos;ll get a code — book each lesson with that code as you go, until the package runs out. No expiration pressure, no schedule you have to keep up with.
          </p>

          <div className="text-center">
            <Link
              href="/lessons/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
            >
              Book a Lesson
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Who Runs It */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO RUNS IT</h2>
          <p className="text-lg text-stone-700 max-w-3xl">
            Dawn, founder of Decode Horsemanship. She&apos;s worked with horses every day for years, and with people for longer than that. She&apos;s not selling a method. She&apos;s telling you what&apos;s true for your horse, or the horse you haven&apos;t met yet.
          </p>
        </section>

        {/* Questions */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">QUESTIONS</h2>
          <Accordion type="single" collapsible className="max-w-3xl">
            <AccordionItem value="item-1" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Do I have to know I want a horse before I book this?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No. Most people who book this don&apos;t know yet. That&apos;s the point.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                What if I try it and decide it&apos;s not for me?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                Then you&apos;ll know, and you&apos;ll know for real reasons instead of guesses. That&apos;s a good outcome too.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Can I bring my own horse?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                Not to Decode — lessons here are on our horses. If you have your own horse, Dawn comes to you: start with an initial consult at your barn, then follow-up lessons there. See <Link href="/lessons/at-your-barn" className="text-red-800 hover:text-red-900">lessons &amp; training at your barn</Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Is this like No Reins?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No Reins is a single half-day, built around what a horse can show you about yourself. This is about the horse itself — handling, care, what owning one actually involves — in case you want to keep going.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

      </div>
    </div>
  );
}
