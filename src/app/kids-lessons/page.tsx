'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import SmallGroupBlockPackage from '@/components/kids-lessons/SmallGroupBlockPackage';

export default function KidsLessonsPage() {
  // Sticky mobile bar: show after scrolling past hero
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling ~400px (past hero on mobile)
      setShowStickyBar(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #faf7ef 0%, #f4eee1 100%)' }}>
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-red-800 uppercase mb-6">
              Kids & Family Lessons · Ages 5–15
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-semibold leading-tight mb-8 tracking-tight">
              <span className="text-stone-900">Some kids learn to ride.</span>
              <br />
              <span className="text-red-800 italic">Ours learn to lead.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-xl mb-10">
              Real responsibility. Real animals. Real confidence — whether they&apos;re leading their first pony or riding independently.
            </p>
            <div className="flex flex-col items-start gap-3 mb-4">
              <Link
                href="/kids-lessons/book"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-800 hover:bg-red-900 text-white font-semibold rounded-lg transition-colors"
              >
                Book a Trial Lesson
                <ArrowRight size={20} />
              </Link>
              <a
                href="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=95758355"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-stone-600 hover:text-red-800 transition-colors"
              >
                Or schedule a farm tour first →
              </a>
            </div>
            <p className="text-sm text-stone-600">
              No riding required — most kids start on the ground.
            </p>
            <p className="text-xs text-stone-500 mt-2">
              Lessons from <span className="text-stone-900">$50</span>/session
            </p>
          </div>
          <div className="relative rounded-2xl border border-cream-300 bg-white p-2.5 shadow-lg">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="/images/redesign/kids-leading-away.jpg"
                alt="A young student leading a tall grey horse along a gravel path"
                fill
                priority
                className="object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* Why Horses - 3 Column Strip */}
        <section className="py-16 border-b border-cream-300">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">WHY HORSES</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 bg-cream-100 rounded-xl border border-cream-300">
                <h3 className="text-xl font-headline font-semibold text-stone-900 mb-3">Confidence</h3>
                <p className="text-stone-600">
                  Leading and handling a 1,000-lb animal builds a kind of self-assurance nothing else does.
                </p>
              </div>
              <div className="p-6 bg-cream-100 rounded-xl border border-cream-300">
                <h3 className="text-xl font-headline font-semibold text-stone-900 mb-3">Responsibility</h3>
                <p className="text-stone-600">
                  Grooming, tacking, and care come before riding — real chores, real ownership.
                </p>
              </div>
              <div className="p-6 bg-cream-100 rounded-xl border border-cream-300">
                <h3 className="text-xl font-headline font-semibold text-stone-900 mb-3">Real Learning</h3>
                <p className="text-stone-600">
                  Counts toward homeschool PE, science, and life-skills credit — ask us for documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How Lessons Work - one program, ages 5–15 */}
        <section className="py-16 border-b border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">HOW LESSONS WORK</h2>
          <div className="relative p-8 bg-cream-100 rounded-xl border border-cream-300 overflow-hidden mb-6">
            <div className="relative z-10 max-w-3xl space-y-4">
              <p className="text-stone-600 leading-relaxed">
                Every kid starts the same way: on the ground. Ground work, leading, grooming, and basic safety come first, in hands-on sessions matched to a patient, kid-tested horse. No riding pressure — most kids aren&apos;t ready for that yet, and that&apos;s the point.
              </p>
              <p className="text-stone-600 leading-relaxed">
                As confidence grows, kids take on more independence on the ground, and a riding progression when they&apos;re ready. It all ties into our milestone system — Foundation through Mastery — so progress is visible at every age, 5 to 15.
              </p>
            </div>
          </div>
        </section>

        {/* Lesson Moments */}
        <section className="py-16 border-b border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-4">LESSON MOMENTS</h2>
          <p className="text-3xl md:text-4xl font-headline font-semibold text-stone-900 mb-10">Ground first, always.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <figure>
              <div className="relative h-[320px] rounded-[14px] border border-cream-300 overflow-hidden">
                <Image
                  src="/images/redesign/kids-grooming.jpg"
                  alt="Two kids grooming a grey pony in the wash stall, one picking a hoof"
                  fill
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <span className="block w-[22px] h-[3px] bg-red-800 mb-2" aria-hidden="true" />
                <span className="font-headline text-[17px] font-semibold text-stone-900">Grooming comes before riding.</span>
              </figcaption>
            </figure>
            <figure>
              <div className="relative h-[320px] rounded-[14px] border border-cream-300 overflow-hidden">
                <Image
                  src="/images/redesign/kids-carrots.jpg"
                  alt="A student hand-feeding carrots to a dapple grey horse at a stall gate"
                  fill
                  className="object-cover"
                  style={{ objectPosition: '50% 24%' }}
                />
              </div>
              <figcaption className="mt-4">
                <span className="block w-[22px] h-[3px] bg-red-800 mb-2" aria-hidden="true" />
                <span className="font-headline text-[17px] font-semibold text-stone-900">Trust, earned one carrot at a time.</span>
              </figcaption>
            </figure>
            <figure>
              <div className="relative h-[320px] rounded-[14px] border border-cream-300 overflow-hidden">
                <Image
                  src="/images/redesign/kids-leading-smile.jpg"
                  alt="A young student smiling while holding the lead rope of a grey horse"
                  fill
                  className="object-cover"
                  style={{ objectPosition: '50% 25%' }}
                />
              </div>
              <figcaption className="mt-4">
                <span className="block w-[22px] h-[3px] bg-red-800 mb-2" aria-hidden="true" />
                <span className="font-headline text-[17px] font-semibold text-stone-900">A lead rope, held with confidence.</span>
              </figcaption>
            </figure>
            <figure>
              <div className="relative h-[320px] rounded-[14px] border border-cream-300 overflow-hidden">
                <Image
                  src="/images/redesign/kids-leading-poles.jpg"
                  alt="A young student leading a horse over ground poles toward the barn"
                  fill
                  className="object-cover"
                  style={{ objectPosition: '50% 35%' }}
                />
              </div>
              <figcaption className="mt-4">
                <span className="block w-[22px] h-[3px] bg-red-800 mb-2" aria-hidden="true" />
                <span className="font-headline text-[17px] font-semibold text-stone-900">Over the poles, one careful step at a time.</span>
              </figcaption>
            </figure>
            <figure>
              <div className="relative h-[320px] rounded-[14px] border border-cream-300 overflow-hidden">
                <Image
                  src="/images/redesign/kids-willow-firepit.jpg"
                  alt="A young rider in a helmet sitting up on a black-and-white horse by the firepit"
                  fill
                  className="object-cover"
                  style={{ objectPosition: '50% 30%' }}
                />
              </div>
              <figcaption className="mt-4">
                <span className="block w-[22px] h-[3px] bg-red-800 mb-2" aria-hidden="true" />
                <span className="font-headline text-[17px] font-semibold text-stone-900">First time up — no reins required.</span>
              </figcaption>
            </figure>
            <figure>
              <div className="relative h-[320px] rounded-[14px] border border-cream-300 overflow-hidden">
                <Image
                  src="/images/redesign/kids-riding-solo.jpg"
                  alt="A student riding a brown pony independently in the arena"
                  fill
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <span className="block w-[22px] h-[3px] bg-red-800 mb-2" aria-hidden="true" />
                <span className="font-headline text-[17px] font-semibold text-stone-900">Riding on her own.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Choose a Format */}
        <section className="py-16 border-b border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">CHOOSE A FORMAT</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Small Group */}
            <div className="group relative p-6 bg-cream-100 rounded-xl border border-cream-300 hover:border-red-800 transition-colors overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block text-[10px] font-semibold tracking-wide text-red-800 bg-red-800/10 px-2 py-1 rounded mb-3">
                  Great for a first lesson
                </span>
                <h3 className="text-xl font-headline font-semibold text-stone-900 mb-3 group-hover:text-red-800 transition-colors">Small Group</h3>
                <p className="text-stone-600 mb-2">
                  2–4 kids, friends or siblings welcome.
                </p>
                <p className="text-xs text-stone-500 mb-2">45 min · Tue & Thu at 5:00pm</p>
                <p className="text-sm text-stone-900 font-semibold mb-4">
                  $50/session per child{' '}
                  <span className="text-red-800 font-medium">· Save 10% booking 4 at a time</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <Link
                    href="/kids-lessons/book"
                    className="inline-flex items-center gap-1 text-red-800 hover:text-red-900 transition-colors"
                  >
                    Book now <ArrowRight size={14} />
                  </Link>
                  <span className="text-cream-300" aria-hidden="true">|</span>
                  <SmallGroupBlockPackage />
                </div>
              </div>
            </div>
            {/* Homeschool Group Block */}
            <div className="relative p-6 bg-cream-100 rounded-xl border-2 border-red-800 overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block text-[10px] font-semibold tracking-wide text-red-800 bg-red-800/10 px-2 py-1 rounded mb-3">
                  Great for a first lesson
                </span>
                <h3 className="text-xl font-headline font-semibold text-stone-900 mb-3">Homeschool Group Block</h3>
                <p className="text-stone-600 mb-2">
                  Weekly class for homeschool co-ops and families.
                </p>
                <p className="text-xs text-stone-500 mb-2">45 min · Thu at 11:00am</p>
                <p className="text-sm text-stone-900 font-semibold mb-4">
                  $50/session per child{' '}
                  <span className="text-red-800 font-medium">· Save 10% booking 4 at a time</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <Link
                    href="/kids-lessons/book"
                    className="inline-flex items-center gap-1 text-red-800 hover:text-red-900 transition-colors"
                  >
                    Book now <ArrowRight size={14} />
                  </Link>
                  <span className="text-cream-300" aria-hidden="true">|</span>
                  <a
                    href="https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Kids+%26+Family"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-red-800 hover:text-red-900 transition-colors"
                  >
                    Buy 4-Pack &amp; Save <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
            {/* Private Lesson */}
            <Link
              href="/kids-lessons/book"
              className="group relative p-6 bg-cream-100 rounded-xl border border-cream-300 hover:border-red-800 transition-colors overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-xl font-headline font-semibold text-stone-900 mb-3 group-hover:text-red-800 transition-colors">Private Lesson</h3>
                <p className="text-stone-600 mb-2">
                  One-on-one, fully paced to your kid.
                </p>
                <p className="text-xs text-stone-500 mb-2">45 min · Scheduled individually</p>
                <p className="text-sm text-stone-900 font-semibold mb-4">$75/session</p>
                <span className="inline-flex items-center gap-1 text-sm text-red-800">
                  Book now <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* For Parents - Reassurance Strip (flat, no background image) */}
        <section className="py-16 border-b border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">FOR PARENTS</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">Supervision</h3>
              <p className="text-stone-600">
                Every session is instructor-led, one-on-one attention even in groups.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">Matched Horses</h3>
              <p className="text-stone-600">
                Every kid is paired with a horse suited to their size, confidence, and pace.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">First Lesson</h3>
              <p className="text-stone-600">
                No riding on day one — we start with trust, on the ground, together.
              </p>
            </div>
          </div>
        </section>

        {/* Meet Our Kid-Friendly Horses */}
        <section className="py-16 border-b border-cream-300">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">MEET OUR KID-FRIENDLY HORSES</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Willow */}
              <div className="bg-cream-100 border border-cream-300 rounded-lg overflow-hidden">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/horses/willow.jpeg"
                    alt="Willow, a patient and intuitive horse perfect for first-timers"
                    fill
                    className="object-cover"
                    style={{ objectPosition: 'center 30%' }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-headline font-semibold text-stone-900 mb-2">Willow</h3>
                  <p className="text-stone-600">
                    Patient and intuitive — Willow reads nervous energy and responds with calm, making her perfect for first-timers who need a horse that won&apos;t rush them.
                  </p>
                </div>
              </div>
              {/* Misty */}
              <div className="bg-cream-100 border border-cream-300 rounded-lg overflow-hidden">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/horses/misty.jpeg"
                    alt="Misty, a sweet and gentle Gypsy Vanner"
                    fill
                    className="object-cover"
                    style={{ objectPosition: 'center 30%' }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-headline font-semibold text-stone-900 mb-2">Misty</h3>
                  <p className="text-stone-600">
                    Sweet and quiet, with the gentle Gypsy Vanner temperament kids love — and sized just right so kids feel like they&apos;re right on her level.
                  </p>
                </div>
              </div>
              {/* Ethan */}
              <div className="bg-cream-100 border border-cream-300 rounded-lg overflow-hidden">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/redesign/ethan-arena.jpg"
                    alt="Ethan, a black horse, being ridden in the arena."
                    fill
                    className="object-cover"
                    style={{ objectPosition: 'center 30%' }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-headline font-semibold text-stone-900 mb-2">Ethan</h3>
                  <p className="text-stone-600">
                    Steady and forgiving. He was born quiet and doesn&apos;t spook easy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Your Instructor */}
        <section className="py-16 border-b border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">MEET YOUR INSTRUCTOR</h2>
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
            <div>
              <p className="text-stone-600 text-lg leading-relaxed">
                Dawn has spent years teaching kids the same way she raised her own five — with patience, structure, and a lot of hands-on time. She homeschooled all five of them, so working with a nervous first-timer or a confident ten-year-old ready to ride is second nature. She runs every part of Decode Horsemanship herself — boarding, mustang gentling, and the full training program — which means your kid&apos;s instructor is on this farm every single day, not just for a Tuesday lesson. Her approach is relationship before riding: trust on the ground first, same as it is with every horse she brings home.
              </p>
            </div>
            <div className="relative rounded-2xl border border-cream-300 bg-white p-2.5 shadow-lg">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image
                  src="/images/redesign/dawn-willow-smile.jpg"
                  alt="Dawn Code, owner of Decode Horsemanship, riding Willow."
                  fill
                  className="object-cover"
                  style={{ objectPosition: '50% 20%' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 border-b border-cream-300">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-red-800 mb-10">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="max-w-3xl space-y-6">
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">How much does a lesson cost?</h3>
              <p className="text-stone-600">
                Private lessons are $75/session. Small group lessons (2–4 kids) are $50/session per child. Homeschool group blocks are $50/session per child.
              </p>
            </div>
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">How does the Homeschool Group Block 4-pack work?</h3>
              <p className="text-stone-600">
                Buy the 4-pack once and save 10% compared to booking four single sessions ($180 vs. $200). After purchase, you&apos;ll get a redemption code by email — use that code to reserve each Thursday session individually, whenever works for your schedule. Single-session booking is still available if you&apos;d rather pay as you go.
              </p>
            </div>
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">What should my kid wear?</h3>
              <p className="text-stone-600">
                Closed-toe shoes with a small heel (boots work great), long pants, and clothes that can get dusty. We provide helmets.
              </p>
            </div>
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">What if my child is nervous or has never been near a horse?</h3>
              <p className="text-stone-600">
                That&apos;s completely normal — and exactly what we&apos;re set up for. First lessons focus on trust-building from the ground: grooming, leading, and just being around the horse. No pressure to ride until they&apos;re ready.
              </p>
            </div>
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">Can I stay and watch the lesson?</h3>
              <p className="text-stone-600">
                Yes — parents are welcome to watch from our viewing area. Some kids do better without an audience, so we&apos;ll let you know if stepping back for a bit might help.
              </p>
            </div>
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">Do you accept total beginners?</h3>
              <p className="text-stone-600">
                Absolutely. Most of our kids have never touched a horse before their first lesson. That&apos;s exactly where we like to start.
              </p>
            </div>
            <div className="border-b border-cream-300 pb-6">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">What ages do you accept?</h3>
              <p className="text-stone-600">
                We accept kids ages 5–15. Younger or older? Reach out — we can sometimes make exceptions.
              </p>
            </div>
            <div className="pb-2">
              <h3 className="text-lg font-headline font-semibold text-stone-900 mb-2">Do you offer sibling or friend discounts for Small Group lessons?</h3>
              <p className="text-stone-600">
                Yes — small group pricing is already discounted compared to private lessons. Bring siblings or friends and everyone saves.
              </p>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-20 text-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-headline font-semibold text-stone-900 mb-8">
              Ready to see if it&apos;s a fit?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/kids-lessons/book"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-800 hover:bg-red-900 text-white font-semibold rounded-lg transition-colors"
              >
                Book a Trial Lesson
                <ArrowRight size={20} />
              </Link>
              <a
                href="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=95758355"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-red-800/40 hover:border-red-800 text-red-800 font-semibold rounded-lg transition-colors"
              >
                Schedule a Farm Tour
              </a>
            </div>
            <p className="mt-10">
              <Link
                href="/lessons"
                className="inline-flex items-center gap-2 text-red-800 hover:text-red-900 font-medium transition-colors"
              >
                Lessons for grown-ups
                <ArrowRight size={18} />
              </Link>
            </p>
          </div>
        </section>

      </div>

      {/* Sticky mobile booking bar */}
      {showStickyBar && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-cream-100/95 backdrop-blur-sm border-t border-cream-300"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-stone-900 font-medium">Kids & Family Lessons</p>
              <p className="text-xs text-stone-500">From $50/session</p>
            </div>
            <Link
              href="/kids-lessons/book"
              className="ml-4 flex-shrink-0 px-4 py-2 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors text-sm flex items-center gap-1"
            >
              Book now
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

      {/* Spacer to prevent sticky bar from covering content on mobile */}
      <div className="h-16 md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} />
    </div>
  );
}
