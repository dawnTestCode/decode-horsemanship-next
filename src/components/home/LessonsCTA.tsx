import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LessonsCTA() {
  return (
    <section id="lessons" className="py-20 px-4 bg-black border-b border-stone-800 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500 mb-3">Lessons & kids</p>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-100 mb-4">
            Want to keep going with horses?
          </h2>
          <p className="text-lg text-stone-400">
            Workshops are one way in. Lessons are how it becomes an ongoing relationship — for adults with
            their own horse or one of ours, and for kids just starting out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-stone-900/50 p-8 rounded-xl border border-stone-800 flex flex-col">
            <div className="mb-6 grid grid-cols-2 gap-3">
              <div className="rounded-lg overflow-hidden aspect-[16/10] bg-stone-900">
                <img
                  src="/images/redesign/kids-carrots.jpg"
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 25%' }}
                />
              </div>
              <div className="rounded-lg overflow-hidden aspect-[16/10] bg-stone-900">
                <img
                  src="/images/redesign/kids-grooming.jpg"
                  alt="Two kids grooming a grey pony in the wash rack"
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 40%' }}
                />
              </div>
            </div>
            <h3 className="font-headline text-2xl font-semibold text-stone-100 mb-3">Kids & family lessons</h3>
            <p className="text-stone-400 mb-4 flex-1">
              Ages 5–15, ground-first and confidence-led. Little Hooves for ages 5–9, Junior Horsemanship for
              ages 10–15 — plus a homeschool class Thursday mornings and summer camp for ages 6–14.
            </p>
            <p className="text-sm font-medium text-stone-300 mb-6">
              $75 private · $50 group · Homeschool Thursdays 11 AM · Camp $375/week
            </p>
            <Link
              href="/kids-lessons"
              className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 font-medium"
            >
              See kids & family lessons
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-stone-900/50 p-8 rounded-xl border border-stone-800 flex flex-col">
            <div className="mb-6 rounded-lg overflow-hidden aspect-[16/10] bg-stone-900">
              <img
                src="/images/redesign/lessons-onyx-willow.jpg"
                alt="Dawn coaching from the arena rail while a student rides Willow"
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ objectPosition: 'center 30%' }}
              />
            </div>
            <h3 className="font-headline text-2xl font-semibold text-stone-100 mb-3">Private lessons</h3>
            <p className="text-stone-400 mb-4 flex-1">
              One-on-one natural horsemanship for people who want an ongoing relationship with horses — or who
              already own one and are tired of guessing. At your barn, within two hours of Chapel Hill.
            </p>
            <p className="text-sm font-medium text-stone-300 mb-6">$250/session · $450 2-pack</p>
            <Link
              href="/lessons"
              className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 font-medium"
            >
              Explore private lessons
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
