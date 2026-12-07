'use client';

import Link from 'next/link';
import { Wind, Heart, Eye, ArrowRight, Clock, Phone } from 'lucide-react';
import { useProgramImages } from '@/hooks/useProgramImages';
import { siteConfig } from '@/config/siteConfig';

export default function MustangPage() {
  const { getImageUrl, getImageStyle } = useProgramImages();

  return (
    <div className="bg-cream-50 font-sans antialiased leading-relaxed">
      {/* Hero Section */}
      <section className="bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center py-24 md:py-32">
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-10" />
          <p className="text-base font-bold tracking-[0.2em] uppercase text-stone-100 mb-6">
            Private sessions only
          </p>
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-semibold text-stone-50 leading-tight tracking-tight">
            Mustang <span className="text-red-500">Immersion</span>
          </h1>
          <p className="mt-8 text-xl text-stone-400 max-w-2xl mx-auto">
            Private time with a BLM mustang, on her terms. A half-day (3–4
            hours) or a full day (6–7 hours) — and a chance to discover what a
            wild horse can teach you about trust, patience, and presence.
          </p>
          <div className="mt-12 rounded-xl overflow-hidden aspect-[16/8] bg-stone-900 text-left">
            <img
              src="/images/redesign/mustang-round-pen.jpg"
              alt="Alexis sitting in the round pen with Dub and Phantom, two mustangs"
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 40%' }}
            />
          </div>
        </div>
      </section>

      {/* The Story */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-cream-100 p-8 md:p-12 rounded-xl border border-cream-300 mb-16">
            <h2 className="font-headline text-3xl font-semibold text-stone-900 mb-6">
              This is <span className="text-red-800">Different</span>
            </h2>
            <p className="text-lg text-stone-700 mb-6">
              Our mustangs — Glitch and Dub — each came to us through the BLM
              adoption program, carrying the instincts and wariness of horses
              shaped by life on the range. Glitch, a dapple grey mare from the
              Spruce-Pequop HMA in Nevada, arrived with some ground handling
              already behind her — but building a genuine partnership has been
              an entirely different kind of work. Dub, a grey mare from the
              Conant Creek HMA in Wyoming, joined us in June 2026 at the very
              start of her journey with humans. She&apos;s part of the teaching
              herd now, and she is still teaching us how trust actually gets
              built.
            </p>
            <p className="text-stone-600 mb-6">
              Working with them isn&apos;t about training or techniques. It&apos;s about
              earning something that can&apos;t be forced: trust from an animal that
              has every reason to be wary of humans.
            </p>
            <p className="text-stone-600">
              This experience is for those ready to slow down, set aside their
              usual ways of &quot;getting results,&quot; and learn what it means to simply
              be present with another being.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Mustangs */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-semibold text-stone-900 mb-4">
              Meet <span className="text-red-800">Glitch &amp; Dub</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl overflow-hidden border border-cream-300">
              <div className="aspect-[4/3] bg-cream-100">
                {getImageUrl("glitch") ? (
                  <img
                    src={getImageUrl("glitch")!}
                    alt="Glitch"
                    className="w-full h-full object-cover"
                    style={getImageStyle("glitch")}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-400">
                    <span className="text-sm">Glitch Photo</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">
                  Glitch
                </h3>
                <p className="text-stone-600 text-sm mb-4">
                  Glitch teaches us about the power of patience. Every
                  meaningful step forward with her is earned — and that makes
                  each breakthrough significant in a way that&apos;s hard to
                  describe.
                </p>
                <p className="text-stone-500 text-sm italic">
                  &quot;Glitch showed me that trust isn&apos;t given or taken—it&apos;s built,
                  one moment at a time.&quot;
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-cream-300">
              <div className="aspect-[4/3] bg-cream-100">
                {/* Dub's card uses the static redesign portrait — the same
                    file as the /experiences Meet Glitch & Dub card — rather
                    than the eal_images row, which still holds her old photo. */}
                <img
                  src="/images/redesign/dub-portrait.jpg"
                  alt="Dub, a grey mustang mare, in a rope halter."
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 20%' }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">Dub</h3>
                <p className="text-stone-600 text-sm mb-4">
                  Dub joined us in June 2026, at the very beginning of her
                  relationship with humans — and she&apos;s a teaching-herd horse
                  now. She still asks us to show up without agenda, without
                  force — just presence. Every small step she offers means
                  something.
                </p>
                <p className="text-stone-500 text-sm italic">
                  &quot;The most honest relationships are built from nothing. That&apos;s what Dub teaches.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Experience */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-semibold text-stone-900 mb-4">
              The <span className="text-red-800">Experience</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-100 border border-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="text-red-800" size={28} />
              </div>
              <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">Observe</h3>
              <p className="text-stone-600 text-sm">
                We begin by simply watching—learning to read the mustangs&apos; body
                language, understanding their world on their terms.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-100 border border-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wind className="text-red-800" size={28} />
              </div>
              <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">
                Approach
              </h3>
              <p className="text-stone-600 text-sm">
                Guided exercises help you explore what it feels like to enter
                their space—slowly, respectfully, without expectation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-cream-100 border border-cream-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-red-800" size={28} />
              </div>
              <h3 className="font-headline text-xl font-semibold text-stone-900 mb-3">Connect</h3>
              <p className="text-stone-600 text-sm">
                When connection happens—a soft eye, a step toward you, a moment
                of mutual curiosity—it&apos;s unlike anything else.
              </p>
            </div>
          </div>

          <div className="bg-stone-950 p-8 rounded-xl border border-stone-800">
            <h3 className="font-headline text-xl font-semibold text-stone-50 mb-4">
              What This Isn&apos;t
            </h3>
            <p className="text-stone-300 mb-4">
              This isn&apos;t a training clinic. You won&apos;t be &quot;gentling&quot; a wild horse
              in an afternoon. This is about being present with an animal that
              hasn&apos;t been shaped by human expectations—and seeing what that
              mirror reveals about you.
            </p>
            <p className="text-stone-300">
              If you&apos;re used to achieving, performing, or controlling outcomes,
              the mustangs will invite you to try something different. And that
              discomfort is where the learning lives.
            </p>
          </div>
        </div>
      </section>

      {/* The Offer */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-semibold text-stone-900 mb-4">
              Half a day, <span className="text-red-800">or the whole day</span>
            </h2>
            <p className="text-stone-600">
              Two ways to do this — both private, both one-on-one with the
              mustangs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-cream-100 border border-cream-300 border-l-4 border-l-red-800 rounded-xl p-8">
              <h3 className="font-headline text-2xl font-semibold text-stone-900 mb-4">
                Half-Day
              </h3>
              <div className="flex items-center gap-4 mb-4 text-sm">
                <span className="flex items-center gap-2 text-stone-600">
                  <Clock size={14} />
                  3–4 hours
                </span>
                <span className="text-stone-600">Private session</span>
              </div>
              <p className="text-stone-600 mb-6">
                An introduction to mustang work. We&apos;ll spend time observing,
                learning about wild horse behavior, and doing gentle exercises
                in and around their space.
              </p>
              <p className="text-stone-500 text-sm mb-6">
                Perfect for those curious about the experience or looking for a
                meaningful few hours of reflection.
              </p>
              <p className="font-headline text-lg font-semibold text-red-800 mb-6">
                Contact for pricing
              </p>
              <Link
                href="/contact"
                className="w-full px-6 py-3 border-2 border-stone-600 hover:border-red-800 text-stone-800 hover:text-red-800 font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                Start the Conversation
              </Link>
            </div>

            <div className="bg-cream-100 border border-red-800/40 border-l-4 border-l-red-800 rounded-xl p-8">
              <h3 className="font-headline text-2xl font-semibold text-stone-900 mb-4">
                Full-Day
              </h3>
              <div className="flex items-center gap-4 mb-4 text-sm">
                <span className="flex items-center gap-2 text-stone-600">
                  <Clock size={14} />
                  6–7 hours
                </span>
                <span className="text-stone-600">Private session</span>
              </div>
              <p className="text-stone-600 mb-6">
                A full day with the mustangs, including extended time for deeper
                exercises, reflection, and the possibility of more meaningful
                breakthroughs.
              </p>
              <p className="text-stone-500 text-sm mb-6">
                Includes lunch. Recommended for those seeking a more immersive
                and transformative experience.
              </p>
              <p className="font-headline text-lg font-semibold text-red-800 mb-6">
                Contact for pricing
              </p>
              <Link
                href="/contact"
                className="w-full px-6 py-3 bg-red-800 hover:bg-red-900 text-white font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                Start the Conversation
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <p className="text-center text-stone-500 text-sm mt-8">
            Private experiences only. Limited availability to protect the
            mustangs&apos; well-being.
          </p>
          <p className="text-center text-stone-600 mt-4">
            Prefer to talk first?{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-red-800 hover:text-red-900 transition-colors"
            >
              <Phone size={15} />
              {siteConfig.contact.phone}
            </a>
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-semibold text-stone-50 mb-4">Ready to Meet the Wild?</h2>
          <p className="text-stone-400 mb-8 max-w-2xl mx-auto">
            This experience isn&apos;t for everyone—and that&apos;s by design. If
            something in you is drawn to this work, let&apos;s talk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-red-800 hover:bg-red-900 text-white font-semibold rounded-lg transition-colors inline-flex items-center gap-2"
            >
              Start the Conversation
              <ArrowRight size={20} />
            </Link>
            <a
              href={siteConfig.contact.phoneHref}
              className="px-8 py-4 border-2 border-stone-600 hover:border-red-500 text-stone-200 hover:text-red-500 font-semibold rounded-lg transition-colors inline-flex items-center gap-2"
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
