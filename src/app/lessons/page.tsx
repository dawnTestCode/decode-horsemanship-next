'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const herd = [
  {
    name: 'Willow',
    line: 'Patient and intuitive — the mare first-timers meet.',
    photo: '/images/redesign/willow-lying-down.jpg',
    objectPosition: 'center',
    alt: 'Willow, a black and white mare, lying down in the pasture',
  },
  {
    name: 'Cali',
    line: 'Gypsy Vanner mare, raising her foal Ace at Decode.',
    photo: '/images/redesign/cali-braids.jpg',
    objectPosition: 'center 65%',
    alt: 'Cali, a grulla Gypsy Vanner mare, with braided mane',
  },
  {
    name: 'Phantom',
    line: 'Mustang mare, learning people on her own terms.',
    photo: '/images/redesign/phantom-red-bucket.jpg',
    objectPosition: 'center',
    alt: 'Phantom, a black and white mustang mare',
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

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* Three Ways In */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">THREE WAYS IN</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Door 1 - Lessons at Decode */}
            <Link
              href="/lessons/at-decode"
              className="group relative flex flex-col p-8 bg-cream-100 rounded-xl border-2 border-red-800/30 hover:border-red-800 transition-all duration-300"
            >
              <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                At Our Farm
              </span>
              <h3 className="font-headline text-xl md:text-2xl font-semibold text-stone-900 mb-4 leading-snug">
                Lessons at Decode
              </h3>
              <p className="text-stone-600 mb-8 leading-relaxed flex-1">
                Never had a horse, but you think about it more than you say out loud? Lessons here are on our horses — patient teachers who won&apos;t rush you. You don&apos;t have to own a horse, or even know if you want to ride, to start.
              </p>
              <span className="inline-flex items-center gap-2 self-start px-5 py-2.5 bg-red-800 group-hover:bg-red-900 text-white font-medium rounded-lg transition-colors">
                $75 a lesson
                <ArrowRight size={18} />
              </span>
            </Link>

            {/* Door 2 - At Your Barn */}
            <Link
              href="/lessons/at-your-barn"
              className="group relative flex flex-col p-8 bg-cream-100 rounded-xl border-2 border-red-800/30 hover:border-red-800 transition-all duration-300"
            >
              <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                At Your Barn
              </span>
              <h3 className="font-headline text-xl md:text-2xl font-semibold text-stone-900 mb-4 leading-snug">
                Lessons &amp; Training at Your Barn
              </h3>
              <p className="text-stone-600 mb-8 leading-relaxed flex-1">
                Already have a horse? Between the internet, the barn aisle, and three conflicting trainers, you don&apos;t need one more opinion. Dawn comes to you — works your horse, coaches you, and tells you what&apos;s actually true.
              </p>
              <span className="inline-flex items-center gap-2 self-start px-5 py-2.5 bg-red-800 group-hover:bg-red-900 text-white font-medium rounded-lg transition-colors">
                Consult $250 · Follow-ups $125
                <ArrowRight size={18} />
              </span>
            </Link>

            {/* Door 3 - Kids & Family */}
            <Link
              href="/kids-lessons"
              className="group relative flex flex-col p-8 bg-cream-100 rounded-xl border-2 border-red-800/30 hover:border-red-800 transition-all duration-300"
            >
              <span className="text-[10px] font-semibold tracking-[0.2em] text-red-800 uppercase mb-4 block">
                Ages 5–15
              </span>
              <h3 className="font-headline text-xl md:text-2xl font-semibold text-stone-900 mb-4 leading-snug">
                Kids &amp; Family Lessons
              </h3>
              <p className="text-stone-600 mb-8 leading-relaxed flex-1">
                Got a kid? Ground-first, confidence-led lessons for ages 5–15 — Little Hooves, Junior Horsemanship, and a homeschool class on Thursday mornings.
              </p>
              <span className="inline-flex items-center gap-2 self-start px-5 py-2.5 bg-red-800 group-hover:bg-red-900 text-white font-medium rounded-lg transition-colors">
                $75 private · $50 group
                <ArrowRight size={18} />
              </span>
            </Link>
          </div>

          {/* Price strip */}
          <div className="bg-cream-100 border border-cream-300 rounded-xl px-6 py-6 mb-8">
            <p className="text-center text-stone-700 leading-relaxed">
              <strong className="text-stone-900">What it costs:</strong>{' '}
              Lesson at Decode <strong className="text-red-800">$75</strong> ·{' '}
              Initial consult at your barn <strong className="text-red-800">$250</strong> ·{' '}
              Follow-ups <strong className="text-red-800">$125</strong> ·{' '}
              Lesson packages <strong className="text-red-800">$270</strong> (4 lessons) · <strong className="text-red-800">$510</strong> (8 lessons) ·{' '}
              Kids <strong className="text-red-800">$75</strong> private / <strong className="text-red-800">$50</strong> group
            </p>
          </div>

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

        {/* What It Is */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHAT IT IS</h2>
          <div className="text-lg text-stone-700 max-w-3xl space-y-4">
            <p>
              Private, one-on-one lessons in natural horsemanship. Not a one-day event. Not a retreat. Ongoing instruction, roughly an hour at a time, built around wherever you actually are — on the ground, in the saddle, or figuring out which one comes first.
            </p>
            <p>
              The method is relationship-based: pressure and release, leading through influence rather than force. It&apos;s the same read Dawn uses with people — a horse just gives you the honest answer faster.
            </p>
            <p>
              <strong className="text-stone-900">You do not have to already ride to start.</strong> A lot of what we do happens before anyone gets on a horse — building trust, reading body language, learning to lead and handle safely. If and when riding becomes part of it, that&apos;s a conversation we have together, at your pace.
            </p>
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

        {/* Who Runs It */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">WHO RUNS IT</h2>
          <p className="text-lg text-stone-700 max-w-3xl">
            Dawn — founder of Decode Horsemanship. She&apos;s worked with horses every day for years, and with people for longer than that. She&apos;s not selling a method. She&apos;s telling you what&apos;s true for your horse, or the horse you haven&apos;t met yet.
          </p>
        </section>

        {/* Other Ways to Start */}
        <section className="py-16 border-t border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-6">OTHER WAYS TO START</h2>
          <p className="text-lg text-stone-700">
            Not ready for lessons yet? <Link href="/no-reins" className="text-red-800 hover:text-red-900 transition-colors">No Reins</Link> is a single-day way to find out if this is for you — and the <Link href="/experiences" className="text-red-800 hover:text-red-900 transition-colors">experiences page</Link> has the rest of what happens at the farm.
          </p>
        </section>

      </div>
    </div>
  );
}
