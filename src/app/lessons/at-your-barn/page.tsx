'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function LessonsAtYourBarnPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-8" />
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-semibold text-stone-900 leading-tight mb-8 tracking-tight">
            You don&apos;t need one more opinion. You need the truth about your horse.
          </h1>
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-8" />
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto">
            Every corner of the internet has an opinion about your horse. Most of them contradict each other. We&apos;re not here to add one more — Dawn comes to your barn, works your horse, and coaches you, in the place where the problems actually happen.
          </p>
          <div className="mt-12 rounded-xl overflow-hidden aspect-[16/10] max-w-3xl mx-auto bg-stone-900 text-left">
            <img
              src="/images/redesign/training-ponying.jpg"
              alt="Dawn riding Willow and ponying a young chestnut horse — training in action"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 35%' }}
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
              <span>You just brought home your first horse — mini, pony, or full-size — and you&apos;re realizing owning one is nothing like watching videos about one.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You&apos;ve read six methods, watched forty hours of YouTube, and joined three Facebook groups, and you trust your horse&apos;s read on you less than you did on day one.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You don&apos;t want another philosophy. You want someone standing in your barn telling you what&apos;s actually true, for your horse, right now.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-red-800">—</span>
              <span>You&apos;re not in crisis. Your horse isn&apos;t &quot;bad.&quot; You&apos;re just tired of guessing.</span>
            </li>
          </ul>
        </section>

        {/* What Happens */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT HAPPENS</h2>
          <div className="space-y-4 text-lg text-stone-700 max-w-3xl">
            <p>We start with what isn&apos;t working. We watch you and your horse together before we touch anything. We sort out: is this a real problem, or normal horse behavior with a new-owner-shaped panic attached to it? Then we build from there — one visit, one real answer at a time.</p>
            <p>No curriculum sold in modules. No twelve-week program you have to finish to see if it works. Just what you and your horse need this week.</p>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">HOW IT WORKS</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            <div className="p-8 bg-cream-100 rounded-xl border-2 border-red-800/30">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                Step One
              </span>
              <h3 className="font-headline text-2xl font-semibold text-stone-900 mb-3">
                Initial Consult — $250
              </h3>
              <p className="text-stone-600 leading-relaxed">
                About two hours at your barn. Dawn watches you and your horse together before touching anything, works the horse herself, and tells you honestly what&apos;s going on — and what the next right step is. Every at-your-barn relationship starts here.
              </p>
            </div>
            <div className="p-8 bg-cream-100 rounded-xl border-2 border-red-800/30">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                Step Two
              </span>
              <h3 className="font-headline text-2xl font-semibold text-stone-900 mb-3">
                Follow-Ups — $125
              </h3>
              <p className="text-stone-600 leading-relaxed">
                After your consult, ongoing lessons and training at your place — weekly or biweekly, built on what the consult found. You keep handling your horse between visits; each session moves the two of you one real answer further.
              </p>
            </div>
          </div>
        </section>

        {/* The Practical Part */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">THE PRACTICAL PART</h2>

          <div className="bg-cream-100 border-y border-cream-300 py-10 -mx-4 px-4 mb-10">
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">~2 hrs</div>
                <div className="text-stone-600 text-sm">Initial Consult</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Your Place</div>
                <div className="text-stone-600 text-sm">Within 2 hrs of Chapel Hill</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Private</div>
                <div className="text-stone-600 text-sm">Your Household</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">Flexible</div>
                <div className="text-stone-600 text-sm">Weekly / Biweekly</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">$250</div>
                <div className="text-stone-600 text-sm">Initial Consult</div>
              </div>
              <div>
                <div className="font-headline text-3xl md:text-4xl font-semibold text-red-800 mb-2">$125</div>
                <div className="text-stone-600 text-sm">Follow-Up Lessons</div>
              </div>
            </div>
          </div>

          <p className="text-stone-600 text-center mb-10">
            Travel: Free within 30 min of Chapel Hill. $25 (30–60 min), $50 (60–90 min), $75 (90–120 min).
          </p>

          <div className="text-center">
            <Link
              href="/lessons/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
            >
              Book a Consult
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Who Runs It */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO RUNS IT</h2>
          <p className="text-lg text-stone-700 max-w-3xl">
            Dawn — founder of Decode Horsemanship. She&apos;s worked with horses every day for years, and with people for longer than that. She&apos;s not selling a method. She&apos;s telling you what&apos;s true for your horse, based on what she actually sees in front of her.
          </p>
        </section>

        {/* Questions */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">QUESTIONS</h2>
          <Accordion type="single" collapsible className="max-w-3xl">
            <AccordionItem value="item-1" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Do I need to already be doing something &quot;right&quot;?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No. Most people who call are doing several things right and one or two things that are quietly making everything harder. That&apos;s normal. That&apos;s what we&apos;re there to find.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                What if my horse has a real behavioral issue, not just a new-owner thing?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                We&apos;ll tell you honestly which one it is, and what the next right step looks like — including if that step is a vet or a specialist, not us.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Can I skip the consult and book follow-ups?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No — the consult comes first, for everyone. Dawn won&apos;t coach you on a horse she hasn&apos;t seen, in a barn she hasn&apos;t stood in. After the consult, follow-ups are yours to book as you need them.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Is this the same as the one-day programs (like No Reins)?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No. Those are single-day experiences at the farm. This is ongoing instruction with your horse, at your place.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

      </div>
    </div>
  );
}
