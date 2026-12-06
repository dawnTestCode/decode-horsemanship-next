import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

const ACUITY_OWNER = '39789893';
const acuityType = (id: string) =>
  `https://app.acuityscheduling.com/schedule.php?owner=${ACUITY_OWNER}&appointmentType=${id}`;

const LESSON_AT_DECODE_URL = acuityType('95508282');
const INITIAL_CONSULT_URL = acuityType('95507851');
const FOLLOW_UP_URL = acuityType('101259300');
const ACUITY_CATALOG_URL =
  'https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Adult+Lessons';

const filledButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors';
const outlineButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3 border border-red-800/40 text-red-800 hover:border-red-800 font-medium rounded-lg transition-colors';

export default function BookLessonPage() {
  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 mb-3">Book</p>
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-semibold text-stone-900 leading-tight mb-6">
            Book time with us.
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-3xl">
            Two ways in, priced plainly. Pick the one that&apos;s yours — every button goes straight to that
            booking.
          </p>
        </div>
      </section>

      {/* Featured: Lesson at Decode */}
      <section className="pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="p-8 md:p-10 bg-cream-100 rounded-xl border-2 border-red-800/30">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 mb-3">At Decode</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-4">
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-900">
                Private Horsemanship Lesson
              </h2>
              <div className="font-headline text-4xl md:text-5xl font-semibold text-red-800">$75</div>
            </div>
            <p className="text-stone-600 leading-relaxed max-w-3xl mb-8">
              One hour, one-on-one, on Decode&apos;s teaching horses at the farm in Chapel Hill. The main way in —
              most people start here.
            </p>
            <a href={LESSON_AT_DECODE_URL} target="_blank" rel="noopener noreferrer" className={filledButton}>
              Book a Lesson
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* At Your Barn: one path, two steps */}
      <section className="pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-headline text-2xl md:text-3xl font-semibold text-stone-900 mb-2">At your barn</h2>
          <p className="text-stone-600 mb-6">One path, two steps. It starts with the consult.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col p-8 bg-cream-100 rounded-xl border border-cream-300">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 mb-3">Step 1</p>
              <div className="font-headline text-3xl font-semibold text-red-800 mb-2">$250</div>
              <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">
                Initial Consult — At Your Barn
              </h3>
              <p className="text-stone-600 leading-relaxed mb-6 flex-1">
                About two hours at your place. Where every at-your-barn relationship starts — Dawn sees your horse
                at home before anyone coaches anything.
              </p>
              <div>
                <a href={INITIAL_CONSULT_URL} target="_blank" rel="noopener noreferrer" className={filledButton}>
                  Book a Consult
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>

            <div className="flex flex-col p-8 bg-cream-100 rounded-xl border border-cream-300">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 mb-3">Already started?</p>
              <div className="font-headline text-3xl font-semibold text-red-800 mb-2">$125</div>
              <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">
                Follow-Up Session — At Your Barn
              </h3>
              <p className="text-stone-600 leading-relaxed mb-6 flex-1">
                For clients who&apos;ve had their initial consult. Ongoing lessons and training at your place, about
                two hours a visit, as often as you need them.
              </p>
              <div>
                <a href={FOLLOW_UP_URL} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                  Book a Follow-Up
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lesson Packages */}
      <section className="pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-headline text-2xl font-semibold text-stone-900 mb-4">Lesson packages</h2>
          <p className="text-stone-600 mb-6 max-w-3xl">
            Lessons at Decode, bought ahead: <strong className="text-stone-900">$270 for 4 lessons</strong> or{' '}
            <strong className="text-stone-900">$510 for 8</strong>. Buy once and you&apos;ll get a code — book each
            lesson with that code as you go, until the package runs out.
          </p>
          <a href={ACUITY_CATALOG_URL} target="_blank" rel="noopener noreferrer" className={outlineButton}>
            See Lesson Packages
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Kids cross-link + contact */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center p-8 bg-cream-100 rounded-xl border border-cream-300 mb-8">
            <p className="text-stone-700 mb-4">
              <strong className="text-stone-900">Booking for a kid?</strong>{' '}Kids &amp; family lessons (ages 5–15)
              book on their own page.
            </p>
            <Link href="/kids-lessons/book" className={filledButton}>
              Book Kids &amp; Family Lessons
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="text-center">
            <p className="text-stone-500 mb-2">Rather talk first?</p>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-red-800 hover:text-red-900 transition-colors"
            >
              <Phone size={18} />
              {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
