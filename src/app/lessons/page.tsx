'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteConfig } from '@/config/siteConfig';

const ACUITY_OWNER = '39789893';
const acuityType = (id: string) =>
  `https://app.acuityscheduling.com/schedule.php?owner=${ACUITY_OWNER}&appointmentType=${id}`;

const LESSON_AT_DECODE_URL = acuityType('95508282');
const INITIAL_CONSULT_URL = acuityType('95507851');
const FOLLOW_UP_URL = acuityType('101259300');

const herd = [
  {
    name: 'Willow',
    line: 'Patient and intuitive — the mare first-timers meet.',
    photo: '/images/redesign/willow-water.jpg',
    objectPosition: 'center 10%',
    alt: 'Willow looking at the camera, water droplets in the air.',
  },
  {
    name: 'Cali',
    line: 'Gypsy Vanner mare, raising her foal Ace at Decode.',
    photo: '/images/redesign/cali-profile.jpg',
    objectPosition: 'center',
    alt: 'Cali standing in the paddock.',
  },
  {
    name: 'Dub',
    line: 'BLM mustang mare at the start of her journey with humans.',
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
    alt: 'Misty, a Gypsy Vanner/Paint mare',
  },
  {
    name: 'Ethan',
    line: "Steady and forgiving. He was born quiet and doesn't spook easy.",
    photo: '/images/redesign/ethan-dawn.jpg',
    objectPosition: 'center 25%',
    alt: 'Dawn riding Ethan.',
  },
];

const anchorLinks = [
  { href: '#at-decode', label: 'At Decode' },
  { href: '#at-your-barn', label: 'At Your Barn' },
  { href: '#packages', label: 'Packages' },
  { href: '#faq', label: 'FAQ' },
  { href: '#book', label: 'Book' },
];

export default function LessonsPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-8" />
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-semibold text-stone-900 leading-tight mb-8 tracking-tight">
            Not all horse girls start as little girls.
          </h1>
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-8" />
          <div className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto space-y-4">
            <p>
              Some people have wanted this their whole life and never said it out loud. Some just brought a horse home last month and have no idea what they&apos;re doing. Some don&apos;t even know if they want to <em>ride</em> — they just know they want to be around horses, and learn what that could look like.
            </p>
            <p className="text-stone-900 font-medium">
              All of you are in the right place.
            </p>
          </div>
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

      {/* Anchor Bar */}
      <div className="sticky top-20 z-30 bg-cream-50/95 backdrop-blur-sm border-y border-cream-300">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-center gap-2">
          {anchorLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-sm font-medium text-stone-700 border border-cream-300 rounded-full bg-cream-100 hover:border-red-800 hover:text-red-800 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* ============ AT DECODE ============ */}
        <section id="at-decode" className="py-16 scroll-mt-36">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">AT OUR FARM · LESSONS AT DECODE</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-semibold text-stone-900 leading-tight mb-6 max-w-3xl">
            A horse doesn&apos;t care if this is your first day or your comeback.
          </h3>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mb-10">
            Lessons at Decode are on our horses — the teaching herd that lives here. You bring yourself; we&apos;ll match you with the right horse.
          </p>
          <div className="rounded-xl overflow-hidden aspect-[16/8] bg-stone-900 mb-16 max-w-4xl">
            <img
              src="/images/redesign/lessons-door-decode.jpg"
              alt="Two riders in an adult lesson at Decode."
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 20%' }}
            />
          </div>

          {/* Who It's For */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO IT&apos;S FOR</h4>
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
              <strong className="text-stone-900">Have a horse of your own?</strong> Lessons at Decode are on Decode&apos;s horses only — we don&apos;t do trailer-in lessons here. Your path is <a href="#at-your-barn" className="text-red-800 hover:text-red-900 transition-colors">lessons &amp; training at your barn</a>, where Dawn works with you and your horse at home.
            </p>
          </div>

          {/* What It Is */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT IT IS</h4>
            <p className="text-lg text-stone-700 max-w-3xl">
              Low-stakes, one-on-one time with a horse and someone who can answer your actual questions. Not a lesson in the school sense. Not a retreat. Whether you&apos;re starting from zero or picking up something you set down years ago, it&apos;s a real, unhurried look at where you actually are right now.
            </p>
          </div>

          {/* What Happens */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT HAPPENS</h4>
            <p className="text-lg text-stone-700 max-w-3xl">
              You show up. If you&apos;ve never ridden, we start on the ground — haltering, leading, grooming, learning to read what a horse is actually telling you. If you&apos;ve ridden before, we meet you there: maybe that&apos;s groundwork to rebuild trust, maybe it&apos;s back in the saddle at your pace. Either way, you find out what this feels like, not what it looks like online.
            </p>
          </div>

          {/* Your First Lesson */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">YOUR FIRST LESSON</h4>
            <p className="text-lg text-stone-700 max-w-3xl">
              Your first lesson starts on the ground. You&apos;ll meet the herd, get matched with the horse suited to exactly where you are, and begin with haltering, leading, and grooming — learning to read what a horse is actually telling you. If you&apos;ve ridden before, we meet you there. Riding comes in when you&apos;re ready, at your pace — not before.
            </p>
            <p className="text-lg text-stone-700 max-w-3xl mt-4">
              <strong className="text-stone-900">What to wear:</strong> closed-toe shoes or boots, clothes that can get dusty, and bring water.
            </p>
          </div>

          {/* The Horses */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">THE HORSES YOU&apos;LL MEET</h4>
            <div className="text-lg text-stone-700 max-w-3xl space-y-4">
              <p>
                <strong className="text-stone-900">Willow</strong> is usually the first hello — patient and intuitive, the mare first-timers meet. Around her is the rest of the teaching herd: <strong className="text-stone-900">Cali</strong>, a Gypsy Vanner raising her foal Ace here; <strong className="text-stone-900">Dub</strong>, a mustang mare learning people on her own terms; <strong className="text-stone-900">Glitch</strong>, who makes the whole arena laugh; and <strong className="text-stone-900">Misty</strong>, a Gypsy Vanner/Paint mare who works in lessons and programs; and <strong className="text-stone-900">Ethan</strong>, steady and forgiving — he was born quiet and doesn&apos;t spook easy.
              </p>
              <p>
                You&apos;ll be matched with the horse suited to exactly where you are — not the other way around.
              </p>
            </div>
          </div>

          {/* The Practical Part */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">THE PRACTICAL PART</h4>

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
              Buying ahead? <a href="#packages" className="text-red-800 hover:text-red-900 transition-colors">Here&apos;s how packages work</a>.
            </p>

            <div className="text-center">
              <a
                href={LESSON_AT_DECODE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
              >
                Book a Lesson
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* Method Band */}
        <section className="py-12 border-t border-cream-300">
          <p className="text-lg md:text-xl text-stone-700 text-center max-w-3xl mx-auto">
            The method is relationship-based: pressure and release, leading through influence rather than force. It&apos;s the same read Dawn uses with people — a horse just gives you the honest answer faster.
          </p>
        </section>

        {/* ============ AT YOUR BARN ============ */}
        <section id="at-your-barn" className="py-16 border-t border-cream-300 scroll-mt-36">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">AT YOUR BARN · LESSONS &amp; TRAINING</h2>
          <h3 className="font-headline text-4xl md:text-5xl font-semibold text-stone-900 leading-tight mb-6 max-w-3xl">
            You don&apos;t need one more opinion. You need the truth about your horse.
          </h3>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mb-10">
            Every corner of the internet has an opinion about your horse. Most of them contradict each other. We&apos;re not here to add one more — Dawn comes to your barn, works your horse, and coaches you, in the place where the problems actually happen.
          </p>
          <div className="rounded-xl overflow-hidden aspect-[16/10] max-w-3xl bg-stone-900 mb-16">
            <img
              src="/images/redesign/training-ponying.jpg"
              alt="Dawn riding Willow and ponying a young chestnut horse — training in action"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 35%' }}
            />
          </div>

          {/* Who It's For */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO IT&apos;S FOR</h4>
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
          </div>

          {/* What Happens */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT HAPPENS</h4>
            <div className="space-y-4 text-lg text-stone-700 max-w-3xl">
              <p>We start with what isn&apos;t working. We watch you and your horse together before we touch anything. We sort out: is this a real problem, or normal horse behavior with a new-owner-shaped panic attached to it? Then we build from there — one visit, one real answer at a time.</p>
              <p>No curriculum sold in modules. No twelve-week program you have to finish to see if it works. Just what you and your horse need this week.</p>
            </div>
          </div>

          {/* How It Works */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">HOW IT WORKS</h4>
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
              <div className="p-8 bg-cream-100 rounded-xl border-2 border-red-800/30 flex flex-col">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                  Step One
                </span>
                <h5 className="font-headline text-2xl font-semibold text-stone-900 mb-3">
                  Initial Consult — $250
                </h5>
                <p className="text-stone-600 leading-relaxed mb-6 flex-1">
                  About two hours at your barn. Dawn watches you and your horse together before touching anything, works the horse herself, and tells you honestly what&apos;s going on — and what the next right step is. Every at-your-barn relationship starts here.
                </p>
                <a
                  href={INITIAL_CONSULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start px-5 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
                >
                  Book the Initial Consult
                  <ArrowRight size={16} />
                </a>
              </div>
              <div className="p-8 bg-cream-100 rounded-xl border-2 border-red-800/30 flex flex-col">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                  Step Two
                </span>
                <h5 className="font-headline text-2xl font-semibold text-stone-900 mb-3">
                  Follow-Ups — $125
                </h5>
                <p className="text-stone-600 leading-relaxed mb-6 flex-1">
                  After your consult, ongoing lessons and training at your place — weekly or biweekly, built on what the consult found. You keep handling your horse between visits; each session moves the two of you one real answer further.
                </p>
                <a
                  href={FOLLOW_UP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start px-5 py-2.5 border border-red-800/40 text-red-800 hover:border-red-800 font-medium rounded-lg transition-colors"
                >
                  Book a Follow-Up — after your consult
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* After the Consult */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">AFTER THE CONSULT</h4>
            <p className="text-lg text-stone-700 max-w-3xl">
              You&apos;ll leave knowing what Dawn actually saw in your horse, what she&apos;d work on first, and the order she&apos;d work on it — no guessing about where you stand or what comes next. From there, follow-up lessons build on exactly that, one visit at a time.
            </p>
          </div>

          {/* The Practical Part */}
          <div className="mb-16">
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">THE PRACTICAL PART</h4>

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
              <a
                href={INITIAL_CONSULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
              >
                Book a Consult
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Who Runs It */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO RUNS IT</h4>
            <p className="text-lg text-stone-700 max-w-3xl">
              Dawn — founder of Decode Horsemanship. She&apos;s worked with horses every day for years, and with people for longer than that. She&apos;s not selling a method. She&apos;s telling you what&apos;s true for your horse, based on what she actually sees in front of her.
            </p>
          </div>
        </section>

        {/* ============ PACKAGES ============ */}
        <section id="packages" className="py-16 border-t border-cream-300 scroll-mt-36">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">PACKAGES</h2>
          <div className="text-lg text-stone-700 max-w-3xl space-y-4">
            <p>
              Lessons at Decode, bought ahead: <strong className="text-stone-900">$270 for 4 lessons</strong> or <strong className="text-stone-900">$510 for 8</strong>. Packages work simply: buy one once, and you&apos;ll get a code — book each lesson with that code as you go, until the package runs out. No expiration pressure, no schedule you have to keep up with.
            </p>
            <p>
              Kids packages work the same way: <strong className="text-stone-900">Kids Private 4-Pack $280</strong> · <strong className="text-stone-900">Kids Small Group 4-Pack $180</strong> · <strong className="text-stone-900">Homeschool 4-Pack $180</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/lessons/book"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
            >
              See Lesson Packages
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/kids-lessons/book"
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-red-800/40 text-red-800 hover:border-red-800 font-medium rounded-lg transition-colors"
            >
              Kids Packages
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Meet The Horses */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">MEET THE HORSES</h2>
          <p className="text-lg text-stone-700 mb-8">
            You&apos;re not just choosing an instructor — you&apos;re meeting a horse. These are the teaching partners you&apos;ll work with at Decode.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {herd.map((horse) => (
              <div key={horse.name} className="bg-cream-100 border border-cream-300 rounded-lg overflow-hidden">
                <div className="aspect-[4/3] relative">
                  <Image
                    src={horse.photo}
                    alt={horse.alt}
                    fill
                    className="object-cover"
                    style={{ objectPosition: horse.objectPosition }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-headline text-xl font-semibold text-stone-900 mb-1">{horse.name}</h3>
                  <p className="text-stone-600 text-sm">{horse.line}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-stone-500 italic text-center mb-6">
            Every beginner is matched with a horse suited to exactly where they are — not the other way around.
          </p>
          <p className="text-center">
            <Link href="/#horses" className="inline-flex items-center gap-2 text-red-800 hover:text-red-900 font-medium transition-colors">
              Meet the horses looking for homes
              <ArrowRight size={18} />
            </Link>
          </p>
        </section>

        {/* ============ FAQ ============ */}
        <section id="faq" className="py-16 border-t border-cream-300 scroll-mt-36">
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
                Not to Decode — lessons here are on our horses. If you have your own horse, Dawn comes to you: start with an initial consult at your barn, then follow-up lessons there. See <a href="#at-your-barn" className="text-red-800 hover:text-red-900">lessons &amp; training at your barn</a>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Do I need to already be doing something &quot;right&quot;?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No. Most people who call are doing several things right and one or two things that are quietly making everything harder. That&apos;s normal. That&apos;s what we&apos;re there to find.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                What if my horse has a real behavioral issue, not just a new-owner thing?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                We&apos;ll tell you honestly which one it is, and what the next right step looks like — including if that step is a vet or a specialist, not us.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Can I skip the consult and book follow-ups?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No — the consult comes first, for everyone. Dawn won&apos;t coach you on a horse she hasn&apos;t seen, in a barn she hasn&apos;t stood in. After the consult, follow-ups are yours to book as you need them.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7" className="border-cream-300">
              <AccordionTrigger className="text-stone-900 hover:text-red-800 text-left">
                Is this like No Reins, or the other one-day programs?
              </AccordionTrigger>
              <AccordionContent className="text-stone-600">
                No. No Reins is a single half-day at the farm, built around what a horse can show you about yourself — and the other one-day programs are single-day experiences at the farm too. Lessons are ongoing instruction: at Decode, it&apos;s about the horse itself — handling, care, what owning one actually involves — and at your barn, it&apos;s you and your horse, at your place.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Other Ways to Start */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">OTHER WAYS TO START</h2>
          <p className="text-lg text-stone-700 mb-8">
            Not ready for lessons yet? <Link href="/no-reins" className="text-red-800 hover:text-red-900 transition-colors">No Reins</Link> is a single-day way to find out if this is for you — and the <Link href="/experiences" className="text-red-800 hover:text-red-900 transition-colors">experiences page</Link> has the rest of what happens at the farm.
          </p>

          {/* Farm Tour Option */}
          <div className="text-center p-8 bg-cream-100 rounded-xl border border-cream-300">
            <p className="text-stone-700 mb-4">
              <strong className="text-stone-900">Not ready for any of it?</strong> Come see the farm.
            </p>
            <p className="text-stone-600 mb-6">
              No commitment, no pressure. A 30-minute walk-through of the property and horses, and a conversation about what you&apos;d actually want to do here.
            </p>
            <a
              href="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=95758355"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
            >
              Book a Farm Tour
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* ============ BOOK ============ */}
        <section id="book" className="py-16 border-t border-cream-300 scroll-mt-36">
          <div className="text-center p-10 bg-cream-100 rounded-xl border border-cream-300">
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-900 mb-4">Ready when you are.</h2>
            <p className="text-stone-600 max-w-2xl mx-auto mb-8">
              Pick the one that&apos;s yours — every button goes straight to that booking, no list to pick through.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mb-8">
              <a
                href={LESSON_AT_DECODE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
              >
                Book a Lesson at Decode — $75
                <ArrowRight size={18} />
              </a>
              <a
                href={INITIAL_CONSULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors"
              >
                Book an Initial Consult — $250
                <ArrowRight size={18} />
              </a>
              <a
                href={FOLLOW_UP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-red-800/40 text-red-800 hover:border-red-800 font-medium rounded-lg transition-colors"
              >
                Book a Follow-Up — $125, after your consult
                <ArrowRight size={18} />
              </a>
            </div>
            <p className="text-stone-500 mb-2">Questions before booking?</p>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-red-800 hover:text-red-900 transition-colors"
            >
              <Phone size={18} />
              Text or call: {siteConfig.contact.phone}
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
