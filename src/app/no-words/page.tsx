import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "No Words — at Decode Horsemanship",
  description:
    "Therapy gave you the words for it. Here, you won't need them. Work with a horse goes deeper than words can. 30 minutes: 15 with a woman who's been there, 15 in the round pen with a mustang mare. First session free at Decode Horsemanship in Chapel Hill, NC.",
  openGraph: {
    title: "No Words — at Decode Horsemanship",
    description:
      "Therapy gave you the words for it. Here, you won't need them. 30 minutes with a woman who's been there and a mustang mare. First one free.",
    type: "website",
    siteName: "Decode Horsemanship",
    url: "https://www.decodehorsemanship.com/no-words",
    images: [
      {
        url: "/og-image-main.png",
        width: 1200,
        height: 630,
        alt: "No Words at Decode Horsemanship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "No Words — at Decode Horsemanship",
    description:
      "Therapy gave you the words for it. Here, you won't need them. 30 minutes with a woman who's been there and a mustang mare. First one free.",
    images: ["/og-image-main.png"],
  },
};

const BOOKING_URL =
  "https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101346014";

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

export default function NoWordsPage() {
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
            No <span className="text-red-600">Words.</span>
          </h1>
          <p className="mt-8 font-headline text-2xl sm:text-3xl font-semibold leading-snug text-stone-100">
            Therapy gave you the words for it.
            <br />
            <span className="text-red-500">Here, you won&rsquo;t need them.</span>
            <br />
            Work with a horse goes deeper than words can.
          </p>
          <p className="mt-8 text-stone-300 text-lg max-w-2xl mx-auto">
            Somewhere in being everything to everybody, you lost yourself. Not
            all at once — a piece at a time, handed out to everyone who needed
            one.
          </p>
          <p className="mt-4 text-stone-300 text-lg max-w-2xl mx-auto">
            Here, for 30 minutes, you&rsquo;re not anybody&rsquo;s anything.
            No story to tell. No explaining yourself. Nothing asked of you.
          </p>
          <p className="mt-8 font-headline text-xl sm:text-2xl font-semibold leading-snug text-stone-50 max-w-2xl mx-auto">
            You think you are leading a horse. The horse is actually leading
            you back to you.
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
                With a woman who&rsquo;s been there
              </p>
              <p className="text-stone-600 mt-2">
                She talks — you don&rsquo;t have to. Plain talk about carrying
                too much for too long, and what a horse does that people
                don&rsquo;t: a horse needs nothing from you, and responds to
                who you actually are under all the roles.
              </p>
            </div>
            <div className="bg-cream-100 border border-cream-300 border-l-4 border-l-red-800 rounded-xl p-6">
              <p className="font-headline text-4xl font-semibold leading-none text-stone-900">
                15 <span className="text-red-800">min</span>
              </p>
              <p className="font-semibold text-stone-900 mt-3">
                In the round pen with a mustang mare
              </p>
              <p className="text-stone-600 mt-2">
                No riding. No task. No lesson, no checklist, no one watching
                you process anything. You can just stand there if that&rsquo;s
                what happens.
              </p>
            </div>
          </div>
          <p className="mt-8 text-lg text-stone-700">
            And it isn&rsquo;t one-way. You don&rsquo;t have to find the words,
            or say any of it right — she reads you before you speak. She
            answers. You answer back. It&rsquo;s a conversation older than
            language, and it goes both ways the whole time.
          </p>
          <p className="mt-4 text-lg text-stone-700">
            A horse can&rsquo;t be earned, either. You can&rsquo;t buy her
            attention, cook for it, organize it, or be good enough at it. If
            she turns and comes to you, it&rsquo;s because she chose to.
            That&rsquo;s not usefulness. That&rsquo;s being wanted.
          </p>
        </section>

        {/* What it is not */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            What it is <span className="text-red-800">not</span>
          </SectionTitle>
          <ul>
            {[
              "Not therapy or counseling — and not a replacement for it. If therapy gave you the words, this is a different room, not a competing one.",
              "Not a horsemanship lesson",
              "Not a retreat, and not a sampler for one",
              "Not a debrief. You will not be asked to talk about what happened in the pen. There is no sharing circle.",
              "Not fixing, advising, or processing",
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
              Nothing, while you&rsquo;re here. That night. Three days later.
              In the car. It comes later for most women, once it&rsquo;s quiet.
              We give you something to write it in. She&rsquo;ll check in with
              you in about a week — one question, that&rsquo;s it.
            </p>
          </div>
        </section>

        {/* After the free one */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            After the <span className="text-red-800">free one</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-2">
            If it stayed with you, the next step is short 1-on-1 sessions with
            the same mare — same quiet format, a little more time in the pen.
          </p>
          <div className="py-5 border-b border-cream-300">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-headline text-xl font-semibold text-stone-900">15s pack</p>
                <p className="text-stone-500 text-sm mt-1">
                  4 sessions × 15 minutes, once a week
                </p>
              </div>
              <p className="font-headline text-3xl font-semibold whitespace-nowrap text-red-800">
                $120
              </p>
            </div>
          </div>
          <div className="py-5 border-b border-cream-300">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-headline text-xl font-semibold text-stone-900">30s pack</p>
                <p className="text-stone-500 text-sm mt-1">
                  4 sessions × 30 minutes · $50 per session
                </p>
              </div>
              <p className="font-headline text-3xl font-semibold whitespace-nowrap text-red-800">
                $200
              </p>
            </div>
          </div>
          <p className="text-lg text-stone-700 mt-6">
            Finish the 15s and you earn the shirt. Earned, not sold.
          </p>
          <p className="text-lg text-stone-700 mt-4">
            And when you&rsquo;re ready for more than 30 minutes, there&rsquo;s{" "}
            <a
              href="/no-reins"
              className="font-semibold text-red-800 underline underline-offset-4 hover:text-red-900"
            >
              No Reins
            </a>{" "}
            — the half-day women&rsquo;s retreat at Decode. No rush. It&rsquo;s
            there when you are.
          </p>
        </section>

        {/* Who leads it */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            Not a therapist.{" "}
            <span className="text-red-800">A woman who&rsquo;s been there.</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-8">
            Every No Words session at Decode is led by a woman who has been
            through this program herself. That&rsquo;s the qualification. Not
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

        {/* Host it */}
        <section className="py-16 border-t border-cream-300">
          <SectionTitle>
            Where this can go: <span className="text-red-800">Host it</span>
          </SectionTitle>
          <p className="text-lg text-stone-700 mb-4">
            Women who finish can train to host sessions for the next woman.
          </p>
          <p className="text-lg text-stone-700 mb-4">
            That&rsquo;s built into the design: you get through it, then you
            sit with a woman who&rsquo;s where you were. Sharing your
            experience with her is part of what makes it stick.
          </p>
          <p className="text-lg text-stone-700">
            <strong className="text-stone-900">Participant → Sessions → Host.</strong>{" "}
            Ask about the host path when you&rsquo;re ready. No rush, no pitch
            — it&rsquo;s there when you&rsquo;ve been through it.
          </p>
        </section>

        {/* Fine print */}
        <footer className="border-t border-cream-300 pt-10 text-stone-500 text-sm">
          <p className="mb-3">
            No Words is an experience program with horses. It is not therapy,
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
