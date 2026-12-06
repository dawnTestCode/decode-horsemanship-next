'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import SmallGroupBlockPackage from '@/components/kids-lessons/SmallGroupBlockPackage';

// Duotone filter CSS for crimson + black brand constraint
// Removes color, applies crimson tint via sepia + hue-rotate
// Brightness kept high since opacity handles visibility
const duotoneFilter = 'grayscale(100%) sepia(30%) hue-rotate(300deg) saturate(200%)';
const duotoneFilterStrong = 'grayscale(100%) sepia(40%) hue-rotate(300deg) saturate(250%)';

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
    <div className="bg-[#0c0a09]">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 px-4 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0c0a09 0%, #150c0c 100%)' }}>
        {/* Hero background image - IMG_3327.jpeg */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/kids-lessons/IMG_3327.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 25%',
            backgroundRepeat: 'no-repeat',
            opacity: 0.25,
            filter: duotoneFilter,
          }}
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0c0a09]/60 via-[#0c0a09]/40 to-[#150c0c]/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] uppercase mb-6">
            Kids & Family Lessons · Ages 5–15
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-tight mb-8 tracking-tight">
            <span className="text-[#f5f0eb]">Some kids learn to ride.</span>
            <br />
            <span className="text-[#dc143c] italic">Ours learn to lead.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#b8a8a0] max-w-3xl mx-auto mb-10">
            Real responsibility. Real animals. Real confidence — whether they&apos;re leading their first pony or riding independently.
          </p>
          <div className="flex flex-col items-center gap-3 mb-4">
            <Link
              href="/kids-lessons/book"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#dc143c] hover:bg-[#b01030] text-white font-semibold rounded-lg transition-colors"
            >
              Book a Trial Lesson
              <ArrowRight size={20} />
            </Link>
            <a
              href="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=95758355"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#b8a8a0] hover:text-[#dc143c] transition-colors"
            >
              Or schedule a farm tour first →
            </a>
          </div>
          <p className="text-sm text-[#b8a8a0]">
            No riding required — most kids start on the ground.
          </p>
          <p className="text-xs text-[#8a7a70] mt-2">
            Lessons from <span className="text-[#f5f0eb]">$50</span>/session
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">

        {/* Why Horses - 3 Column Strip */}
        <section className="relative py-16 border-b border-[#3a2020] overflow-hidden">
          {/* Background image - IMG_5933.jpeg (heavy green, needs strong duotone) */}
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(/kids-lessons/IMG_5933.jpeg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 15%',
              backgroundRepeat: 'no-repeat',
              opacity: 0.18,
              filter: duotoneFilterStrong,
            }}
          />
          <div className="relative z-10">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">WHY HORSES</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 bg-[#150c0c]/90 backdrop-blur-sm rounded-xl border border-[#2a1818]">
                <h3 className="text-xl font-serif text-[#f5f0eb] mb-3">Confidence</h3>
                <p className="text-[#b8a8a0]">
                  Leading and handling a 1,000-lb animal builds a kind of self-assurance nothing else does.
                </p>
              </div>
              <div className="p-6 bg-[#150c0c]/90 backdrop-blur-sm rounded-xl border border-[#2a1818]">
                <h3 className="text-xl font-serif text-[#f5f0eb] mb-3">Responsibility</h3>
                <p className="text-[#b8a8a0]">
                  Grooming, tacking, and care come before riding — real chores, real ownership.
                </p>
              </div>
              <div className="p-6 bg-[#150c0c]/90 backdrop-blur-sm rounded-xl border border-[#2a1818]">
                <h3 className="text-xl font-serif text-[#f5f0eb] mb-3">Real Learning</h3>
                <p className="text-[#b8a8a0]">
                  Counts toward homeschool PE, science, and life-skills credit — ask us for documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Two Tracks By Age */}
        <section className="py-16 border-b border-[#3a2020]">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">TWO TRACKS, BY AGE</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Little Hooves Card - with corner/edge bleed background */}
            <div className="relative p-8 bg-[#150c0c] rounded-xl border border-[#2a1818] overflow-hidden">
              {/* Background image - IMG_4784.jpeg (built-in blur, ideal for this treatment) */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: 'url(/kids-lessons/IMG_4784.jpeg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'right 20%',
                  backgroundRepeat: 'no-repeat',
                  opacity: 0.2,
                  filter: duotoneFilter,
                }}
              />
              <div className="relative z-10">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#dc143c] uppercase mb-4 block">
                  Ages 5–9
                </span>
                <h3 className="text-2xl font-serif text-[#f5f0eb] mb-4">Little Hooves</h3>
                <p className="text-[#b8a8a0] leading-relaxed">
                  Ground work, leading, grooming, and basic safety. Short, hands-on sessions matched to a patient, kid-tested horse. No riding pressure — most kids aren&apos;t ready for that yet, and that&apos;s the point.
                </p>
              </div>
            </div>
            {/* Junior Horsemanship Card - distinct crop from Little Hooves */}
            <div className="relative p-8 bg-[#150c0c] rounded-xl border border-[#2a1818] overflow-hidden">
              {/* Background image - IMG_4861.jpeg (bare trees, clean, low green) */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: 'url(/kids-lessons/IMG_4861.jpeg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'left 20%',
                  backgroundRepeat: 'no-repeat',
                  opacity: 0.2,
                  filter: duotoneFilter,
                }}
              />
              <div className="relative z-10">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#dc143c] uppercase mb-4 block">
                  Ages 10–15
                </span>
                <h3 className="text-2xl font-serif text-[#f5f0eb] mb-4">Junior Horsemanship</h3>
                <p className="text-[#b8a8a0] leading-relaxed">
                  More independence on the ground, and a riding progression for kids who are ready. Ties into our milestone system — Foundation through Mastery — so progress is visible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Choose a Format */}
        <section className="py-16 border-b border-[#3a2020]">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">CHOOSE A FORMAT</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Small Group - IMG_6979.jpeg */}
            <div className="group relative p-6 bg-[#150c0c] rounded-xl border border-[#2a1818] hover:border-[#dc143c] transition-colors overflow-hidden">
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: 'url(/kids-lessons/IMG_6979.jpeg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                  backgroundRepeat: 'no-repeat',
                  opacity: 0.15,
                  filter: duotoneFilter,
                }}
              />
              <div className="relative z-10">
                <span className="inline-block text-[10px] font-semibold tracking-wide text-[#dc143c] bg-[#dc143c]/10 px-2 py-1 rounded mb-3">
                  Great for a first lesson
                </span>
                <h3 className="text-xl font-serif text-[#f5f0eb] mb-3 group-hover:text-[#dc143c] transition-colors">Small Group</h3>
                <p className="text-[#b8a8a0] mb-2">
                  2–4 kids, friends or siblings welcome.
                </p>
                <p className="text-xs text-[#8a7a70] mb-2">45 min · Tue & Thu at 5:00pm</p>
                <p className="text-sm text-[#f5f0eb] font-semibold mb-4">
                  $50/session per child{' '}
                  <span className="text-[#dc143c] font-medium">· Save 10% booking 4 at a time</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <Link
                    href="/kids-lessons/book/small-group"
                    className="inline-flex items-center gap-1 text-[#dc143c] hover:text-[#b01030] transition-colors"
                  >
                    Book now <ArrowRight size={14} />
                  </Link>
                  <span className="text-[#3a2020]" aria-hidden="true">|</span>
                  <SmallGroupBlockPackage />
                </div>
              </div>
            </div>
            {/* Homeschool Group Block - IMG_7087.jpeg */}
            <div className="relative p-6 bg-[#dc143c]/10 rounded-xl border-2 border-[#dc143c] overflow-hidden">
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: 'url(/kids-lessons/IMG_7087.jpeg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                  backgroundRepeat: 'no-repeat',
                  opacity: 0.15,
                  filter: duotoneFilter,
                }}
              />
              <div className="relative z-10">
                <span className="inline-block text-[10px] font-semibold tracking-wide text-[#dc143c] bg-[#dc143c]/10 px-2 py-1 rounded mb-3">
                  Great for a first lesson
                </span>
                <h3 className="text-xl font-serif text-[#f5f0eb] mb-3">Homeschool Group Block</h3>
                <p className="text-[#b8a8a0] mb-2">
                  Weekly class for homeschool co-ops and families.
                </p>
                <p className="text-xs text-[#8a7a70] mb-2">45 min · Thu at 11:00am</p>
                <p className="text-sm text-[#f5f0eb] font-semibold mb-4">
                  $50/session per child{' '}
                  <span className="text-[#dc143c] font-medium">· Save 10% booking 4 at a time</span>
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <Link
                    href="/kids-lessons/book/homeschool"
                    className="inline-flex items-center gap-1 text-[#dc143c] hover:text-[#b01030] transition-colors"
                  >
                    Book now <ArrowRight size={14} />
                  </Link>
                  <span className="text-[#3a2020]" aria-hidden="true">|</span>
                  <a
                    href="https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Kids+%26+Family"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#dc143c] hover:text-[#b01030] transition-colors"
                  >
                    Buy 4-Pack &amp; Save <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
            {/* Private Lesson - IMG_3315.jpeg */}
            <Link
              href="/kids-lessons/book/private"
              className="group relative p-6 bg-[#150c0c] rounded-xl border border-[#2a1818] hover:border-[#dc143c] transition-colors overflow-hidden"
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: 'url(/kids-lessons/IMG_3315.jpeg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                  backgroundRepeat: 'no-repeat',
                  opacity: 0.15,
                  filter: duotoneFilter,
                }}
              />
              <div className="relative z-10">
                <h3 className="text-xl font-serif text-[#f5f0eb] mb-3 group-hover:text-[#dc143c] transition-colors">Private Lesson</h3>
                <p className="text-[#b8a8a0] mb-2">
                  One-on-one, fully paced to your kid.
                </p>
                <p className="text-xs text-[#8a7a70] mb-2">45 min · Scheduled individually</p>
                <p className="text-sm text-[#f5f0eb] font-semibold mb-4">$75/session</p>
                <span className="inline-flex items-center gap-1 text-sm text-[#dc143c]">
                  Book now <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* For Parents - Reassurance Strip (flat, no background image) */}
        <section className="py-16 border-b border-[#3a2020]">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">FOR PARENTS</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">Supervision</h3>
              <p className="text-[#b8a8a0]">
                Every session is instructor-led, one-on-one attention even in groups.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">Matched Horses</h3>
              <p className="text-[#b8a8a0]">
                Every kid is paired with a horse suited to their size, confidence, and pace.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">First Lesson</h3>
              <p className="text-[#b8a8a0]">
                No riding on day one — we start with trust, on the ground, together.
              </p>
            </div>
          </div>
        </section>

        {/* Meet Our Kid-Friendly Horses */}
        <section className="relative py-16 border-b border-[#3a2020] overflow-hidden">
          {/* Background image - IMG_5006.jpeg (heavy green, needs strong correction) */}
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(/kids-lessons/IMG_5006.jpeg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 20%',
              backgroundRepeat: 'no-repeat',
              opacity: 0.25,
              filter: duotoneFilterStrong,
            }}
          />
          <div className="relative z-10">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">MEET OUR KID-FRIENDLY HORSES</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Willow */}
              <div className="bg-[#150c0c]/90 backdrop-blur-sm border border-[#2a1818] rounded-lg overflow-hidden">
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
                  <h3 className="text-xl font-serif text-[#f5f0eb] mb-2">Willow</h3>
                  <p className="text-[#b8a8a0]">
                    Patient and intuitive — Willow reads nervous energy and responds with calm, making her perfect for first-timers who need a horse that won&apos;t rush them.
                  </p>
                </div>
              </div>
              {/* Misty */}
              <div className="bg-[#150c0c]/90 backdrop-blur-sm border border-[#2a1818] rounded-lg overflow-hidden">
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
                  <h3 className="text-xl font-serif text-[#f5f0eb] mb-2">Misty</h3>
                  <p className="text-[#b8a8a0]">
                    Sweet and quiet, with the gentle Gypsy Vanner temperament kids love — and sized just right so kids feel like they&apos;re right on her level.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Your Instructor */}
        <section className="py-16 border-b border-[#3a2020]">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">MEET YOUR INSTRUCTOR</h2>
          <div className="max-w-3xl">
            <p className="text-[#b8a8a0] text-lg leading-relaxed">
              Dawn has spent years teaching kids the same way she raised her own five — with patience, structure, and a lot of hands-on time. She homeschooled all five of them, so working with a nervous first-timer or a confident ten-year-old ready to ride is second nature. She runs every part of Decode Horsemanship herself — boarding, mustang gentling, and the full training program — which means your kid&apos;s instructor is on this farm every single day, not just for a Tuesday lesson. Her approach is relationship before riding: trust on the ground first, same as it is with every horse she brings home.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 border-b border-[#3a2020]">
          <h2 className="text-xs font-semibold tracking-[0.2em] text-[#dc143c] mb-10">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="max-w-3xl space-y-6">
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">How much does a lesson cost?</h3>
              <p className="text-[#b8a8a0]">
                Private lessons are $75/session. Small group lessons (2–4 kids) are $50/session per child. Homeschool group blocks are $50/session per child.
              </p>
            </div>
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">How does the Homeschool Group Block 4-pack work?</h3>
              <p className="text-[#b8a8a0]">
                Buy the 4-pack once and save 10% compared to booking four single sessions ($180 vs. $200). After purchase, you&apos;ll get a redemption code by email — use that code to reserve each Thursday session individually, whenever works for your schedule. Single-session booking is still available if you&apos;d rather pay as you go.
              </p>
            </div>
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">What should my kid wear?</h3>
              <p className="text-[#b8a8a0]">
                Closed-toe shoes with a small heel (boots work great), long pants, and clothes that can get dusty. We provide helmets.
              </p>
            </div>
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">What if my child is nervous or has never been near a horse?</h3>
              <p className="text-[#b8a8a0]">
                That&apos;s completely normal — and exactly what we&apos;re set up for. First lessons focus on trust-building from the ground: grooming, leading, and just being around the horse. No pressure to ride until they&apos;re ready.
              </p>
            </div>
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">Can I stay and watch the lesson?</h3>
              <p className="text-[#b8a8a0]">
                Yes — parents are welcome to watch from our viewing area. Some kids do better without an audience, so we&apos;ll let you know if stepping back for a bit might help.
              </p>
            </div>
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">Do you accept total beginners?</h3>
              <p className="text-[#b8a8a0]">
                Absolutely. Most of our kids have never touched a horse before their first lesson. That&apos;s exactly where we like to start.
              </p>
            </div>
            <div className="border-b border-[#2a1818] pb-6">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">What ages do you accept?</h3>
              <p className="text-[#b8a8a0]">
                Our Little Hooves track is for ages 5–9, and Junior Horsemanship is for ages 10–15. Younger or older? Reach out — we can sometimes make exceptions.
              </p>
            </div>
            <div className="pb-2">
              <h3 className="text-lg font-serif text-[#f5f0eb] mb-2">Do you offer sibling or friend discounts for Small Group lessons?</h3>
              <p className="text-[#b8a8a0]">
                Yes — small group pricing is already discounted compared to private lessons. Bring siblings or friends and everyone saves.
              </p>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="relative py-20 text-center overflow-hidden">
          {/* Very faint background - FullSizeRender.jpeg cropped tight behind button area only */}
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(/kids-lessons/FullSizeRender.jpeg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 25%',
              backgroundRepeat: 'no-repeat',
              opacity: 0.1,
              filter: duotoneFilter,
            }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif text-[#f5f0eb] mb-8">
              Ready to see if it&apos;s a fit?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/kids-lessons/book"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#dc143c] hover:bg-[#b01030] text-white font-semibold rounded-lg transition-colors"
              >
                Book a Trial Lesson
                <ArrowRight size={20} />
              </Link>
              <a
                href="https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=95758355"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#3a2020] hover:border-[#dc143c] text-[#f5f0eb] hover:text-[#dc143c] font-semibold rounded-lg transition-colors"
              >
                Schedule a Farm Tour
              </a>
            </div>
            <p className="mt-10">
              <Link
                href="/lessons"
                className="inline-flex items-center gap-2 text-[#f5f0eb] hover:text-[#dc143c] font-medium transition-colors"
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
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#150c0c]/95 backdrop-blur-sm border-t border-[#3a2020]"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#f5f0eb] font-medium">Kids & Family Lessons</p>
              <p className="text-xs text-[#8a7a70]">From $50/session</p>
            </div>
            <Link
              href="/kids-lessons/book"
              className="ml-4 flex-shrink-0 px-4 py-2 bg-[#dc143c] hover:bg-[#b01030] text-white font-medium rounded-lg transition-colors text-sm flex items-center gap-1"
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
