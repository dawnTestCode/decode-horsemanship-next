import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Less Talk, More Horse — UNtherapy at Decode Horsemanship",
  description:
    "Not therapy. And that's the point. No couch, no clipboard. 30 minutes: 15 with a horseman who's been there, 15 in the round pen with a mustang. First session free at Decode Horsemanship in Chapel Hill, NC.",
  openGraph: {
    title: "Less Talk, More Horse — UNtherapy",
    description:
      "Not therapy. And that's the point. 30 minutes with a horseman and a mustang. First one free.",
    type: "website",
    siteName: "Decode Horsemanship",
    url: "https://www.decodehorsemanship.com/less-talk-more-horse",
    images: [
      {
        url: "/og-image-main.png",
        width: 1200,
        height: 630,
        alt: "Less Talk, More Horse — UNtherapy at Decode Horsemanship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Less Talk, More Horse — UNtherapy",
    description:
      "Not therapy. And that's the point. 30 minutes with a horseman and a mustang. First one free.",
    images: ["/og-image-main.png"],
  },
};

const BOOKING_URL =
  "https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101023339";

const PACKS_URL =
  "https://app.acuityscheduling.com/catalog.php?owner=39789893&category=Less+Talk%2C+More+Horse";

function BookButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-red-800 hover:bg-red-900 text-white font-medium rounded-lg transition-colors ${className}`}
    >
      Book your free session
      <ArrowRight size={18} />
    </a>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-headline text-4xl md:text-5xl font-semibold text-stone-900 leading-tight mb-8">
      {children}
    </h2>
  );
}

export default function LessTalkMoreHorsePage() {
  return (
    <main className="bg-cream-50 font-sans antialiased leading-relaxed min-h-screen">
      {/* Brand band */}
      <div className="bg-black border-b border-stone-800">
        <header className="max-w-6xl mx-auto px-4 flex items-center justify-between py-5">
          <a
            href="/"
            className="font-extrabold tracking-[0.2em] text-[13px] text-stone-100"
          >
            DECODE <span className="text-red-500">HORSEMANSHIP</span>
          </a>
          <a
            href={siteConfig.contact.phoneHref}
            className="text-[13px] text-stone-400 hover:text-stone-200 transition-colors"
          >
            {siteConfig.contact.phone}
          </a>
        </header>
      </div>

      {/* Hero */}
      <section className="bg-black">
        <div className="max-w-4xl mx-auto px-4 text-center py-24 md:py-32">
          <div className="w-16 h-0.5 bg-red-800 mx-auto mb-10" />
          <h1 className="font-condensed text-6xl sm:text-8xl uppercase leading-[0.95] tracking-wide text-stone-50">
            Less Talk,
            <br />
            <span className="text-red-600">More Horse.</span>
          </h1>
          <p className="mt-8 font-headline text-2xl sm:text-3xl font-semibold leading-snug text-stone-100">
            UNtherapy at Decode Horsemanship
            <br />
            <span className="text-red-500">
              Not therapy. And that&rsquo;s the point.
            </span>
          </p>
          <p className="mt-4 text-stone-400 text-lg">
            No couch. No clipboard. No one asking you how that makes you feel.
          </p>
          <p className="mt-6 text-base font-bold tracking-[0.2em] uppercase text-stone-100">
            30 minutes &nbsp;·&nbsp; First one free
          </p>
          <BookButton className="mt-9" />
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 pb-16">
        {/* What it is */}
        <section className="py-16">
          <SectionTitle>
            What <span className="text-red-800">it is</span>
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-cream-100 border border-cream-300 border-l-4 border-l-red-800 rounded-xl p-6">
              <p className="font-headline text-4xl font-semibold leading-none text-stone-900">
                15 <span className="text-red-800">min</span>
              </p>
              <p className="font-semibold text-stone-900 mt-3">
                With a horseman — a man who&rsquo;s been there
              </p>
              <p className="text-stone-600 mt-2">
                A man who will talk straight to you about what a mustang can do
                that talking, advice, and working out didn&rsquo;t.
              </p>
            </div>
            <div className="bg-cream-100 border border-cream-300 border-l-4 border-l-red-800 rounded-xl p-6">
              <p className="font-headline text-4xl font-semibold leading-none text-stone-900">
                15 <span className="text-red-800">min</span>
              </p>
              <p className="font-semibold text-stone-900 mt-3">In the round pen with a mustang</p>
              <p className="text-stone-600 mt-2">
                No riding. No task. No one watching you process anything. The
                horse decides the distance.
              </p>
            </div>
          </div>
          <p className="mt-8 text-lg text-stone-700">
            A mustang reads energy, not stories. You can&rsquo;t fake calm to
            one. When your energy changes, the horse changes — right in front of
            you. That&rsquo;s the whole thing, and you have to be in the pen to
            get it.
          </p>
        </section>

        {/* What it is not */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            What it is <span className="text-red-800">not</span>
          </SectionTitle>
          <ul>
            {[
              "Not therapy or counseling",
              "Not exercise",
              "Not a horsemanship lesson",
              "Not a debrief. You will not be asked to talk about what happened in the pen.",
            ].map((item) => (
              <li
                key={item}
                className="relative py-3 pl-7 text-lg text-stone-700 border-b border-cream-300"
              >
                <span
                  className="absolute left-0 font-bold text-red-800"
                  aria-hidden="true"
                >
                  ✕
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* The only homework */}
        <section className="py-16 border-t border-cream-300">
          <div className="text-center bg-stone-950 border border-stone-800 rounded-xl px-6 py-12">
            <p className="text-red-500 uppercase tracking-[0.2em] text-xs font-semibold">
              The only homework
            </p>
            <p className="font-headline text-3xl sm:text-4xl font-semibold text-stone-50 mt-4 leading-tight">
              When it comes to you,{" "}
              <span className="text-red-500">write it down.</span>
            </p>
            <p className="text-stone-300 mt-4 max-w-[640px] mx-auto">
              Nothing, while you&rsquo;re here. In the truck. That night. Three
              days later. It comes later for most men. We give you something to
              write it in. He&rsquo;ll check in with you in about a week — one
              question, that&rsquo;s it.
            </p>
          </div>
        </section>

        {/* Groundwork */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            After the free one: <span className="text-red-800">Groundwork</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-2">
            If it stuck with you, the next step is Groundwork — short, 1-on-1
            sessions with the same mustang.
          </p>
          <div className="py-5 border-b border-cream-300">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-headline text-xl font-semibold text-stone-900">Groundwork 15s</p>
                <p className="text-stone-500 text-sm mt-1">
                  4 sessions × 15 minutes, once a week
                </p>
              </div>
              <p className="font-headline text-3xl font-semibold whitespace-nowrap text-red-800">
                $120
              </p>
            </div>
            <a
              href={PACKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 mt-4 bg-red-800 hover:bg-red-900 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Get the 15s pack
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="py-5 border-b border-cream-300">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-headline text-xl font-semibold text-stone-900">Groundwork 30s</p>
                <p className="text-stone-500 text-sm mt-1">
                  4 sessions × 30 minutes, real groundwork added · $50 per session
                </p>
              </div>
              <p className="font-headline text-3xl font-semibold whitespace-nowrap text-red-800">
                $200
              </p>
            </div>
            <a
              href={PACKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 mt-4 bg-red-800 hover:bg-red-900 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Get the 30s pack
              <ArrowRight size={16} />
            </a>
          </div>
          <p className="text-lg text-stone-700 mt-6">
            Finish Groundwork 15s, you get the shirt. Earned, not sold.
          </p>
          <div className="mt-6 bg-white border border-cream-300 rounded-xl p-4 sm:p-6">
            <img
              src="/images/redesign/less-talk-shirt.jpg"
              alt="The participant shirt — #groundwork on the front, Less Talk, More Horse on the back."
              className="w-full h-auto rounded-lg"
            />
          </div>
        </section>

        {/* Meet the horseman */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            Not a therapist. <span className="text-red-800">A horseman.</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-4">
            Not a clinician. A man who&rsquo;s been there — lived experience of
            carrying a lot of negative energy, and of a mustang showing him —
            without a word — what he was carrying and how to set it down and
            handle it instead. He&rsquo;ll tell you about it in the first 15
            minutes. Then he&rsquo;ll shut up and let the horse talk.
          </p>
          <p className="text-lg text-stone-700 mb-8">
            Every UNtherapy session at Decode is led by a man who has been
            through this program himself. That&rsquo;s the qualification. Not
            credentials — experience.
          </p>
          <BookButton />
        </section>

        {/* The practical part */}
        <section className="py-16 border-t border-cream-300">
          <p className="text-red-800 uppercase tracking-[0.2em] text-xs font-semibold mb-6">
            Before you come
          </p>
          <ul className="space-y-3 text-lg text-stone-700">
            <li>Sessions are at Decode Horsemanship in Chapel Hill.</li>
            <li>Wear closed-toe shoes or boots.</li>
            <li>Clothes that can get dusty are fine.</li>
            <li>Bring water.</li>
          </ul>
        </section>

        {/* Lead it */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            Where this can go: <span className="text-red-800">Lead it</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-4">
            Men who finish Groundwork can train to lead sessions for the next
            man.
          </p>
          <p className="text-lg text-stone-700 mb-4">
            That&rsquo;s built into the design: you get through it, then you
            share your experience with a man who&rsquo;s where you were.
            Teaching it is part of what makes it stick — you heal by teaching
            others, sharing your experience with them.
          </p>
          <p className="text-lg text-stone-700">
            <strong className="text-stone-900">Participant → Groundwork → Leader.</strong>{" "}
            Ask your horseman how the leader path works when you&rsquo;re ready. No
            rush, no pitch — it&rsquo;s there when you&rsquo;ve been through
            it.
          </p>
        </section>

        {/* For her */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            There&rsquo;s one for <span className="text-red-800">her, too.</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-8">
            No Words is the women&rsquo;s side of this. 30 minutes, first one
            free — 15 with a woman who&rsquo;s been there, 15 in the round pen
            with a mustang mare. Therapy gave her the words for it. Here, she
            won&rsquo;t need them.
          </p>
          <a
            href="/no-words"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-red-800/40 text-red-800 hover:border-red-800 font-medium rounded-lg transition-colors"
          >
            See No Words
            <ArrowRight size={18} />
          </a>
        </section>

        {/* Fine print */}
        <footer className="border-t border-cream-300 pt-10 text-stone-500 text-sm">
          <p className="mb-3">
            UNtherapy is an experience program with horses. It is not therapy,
            counseling, mental health or medical treatment, and it is not a
            substitute for professional care. If you&rsquo;re in crisis, call
            or text 988 (US) any time.
          </p>
          <p>
            Decode Horsemanship — Chapel Hill, NC (Chatham County). Sessions by
            appointment. {siteConfig.contact.phone}
          </p>
          <p className="mt-3">
            <a
              href="https://forms.gle/DszFyex1HKBbLDw6A"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-stone-300 transition-colors"
            >
              Waiver
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
