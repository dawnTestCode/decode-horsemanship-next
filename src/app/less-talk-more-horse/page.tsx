import type { Metadata } from "next";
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

const CRIMSON = "#c8102e";

const BOOKING_URL =
  "https://app.acuityscheduling.com/schedule.php?owner=39789893&appointmentType=101023339";

function BookButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block bg-[#c8102e] text-white font-extrabold tracking-wide uppercase px-8 py-4 rounded text-[15px] ${className}`}
    >
      Book your free session — {siteConfig.contact.phone}
    </a>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-extrabold uppercase tracking-wide mb-5">
      {children}
    </h2>
  );
}

export default function LessTalkMoreHorsePage() {
  return (
    <main className="bg-[#0d0d0d] text-[#f2f2f2] font-sans antialiased leading-relaxed min-h-screen">
      <div className="max-w-[860px] mx-auto px-5 pb-16">
        {/* Brand band */}
        <header className="flex items-center justify-between py-5 border-b border-[#2a2a2a]">
          <p className="font-extrabold tracking-[0.2em] text-[13px]">
            DECODE <span style={{ color: CRIMSON }}>HORSEMANSHIP</span>
          </p>
          <a
            href={siteConfig.contact.phoneHref}
            className="text-[13px] text-[#bbbbbb]"
          >
            {siteConfig.contact.phone}
          </a>
        </header>

        {/* Hero */}
        <section className="text-center py-16 sm:py-[72px]">
          <h1 className="text-5xl sm:text-7xl font-black uppercase leading-[0.95] tracking-wide">
            Less Talk,
            <br />
            <span style={{ color: CRIMSON }}>More Horse.</span>
          </h1>
          <p className="mt-6 text-xl sm:text-[28px] font-bold leading-snug">
            UNtherapy at Decode Horsemanship
            <br />
            <span style={{ color: CRIMSON }}>
              Not therapy. And that&rsquo;s the point.
            </span>
          </p>
          <p className="mt-3 text-[#bbbbbb] text-[17px]">
            No couch. No clipboard. No one asking you how that makes you feel.
          </p>
          <p className="mt-5 text-[19px] font-extrabold tracking-wide uppercase">
            30 minutes &nbsp;·&nbsp; First one free
          </p>
          <BookButton className="mt-7" />
        </section>

        {/* What it is */}
        <section className="py-9 border-t border-[#2a2a2a]">
          <SectionTitle>
            What <span style={{ color: CRIMSON }}>it is</span>
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-[18px]">
            <div className="bg-[#171717] border border-[#2a2a2a] border-l-4 border-l-[#c8102e] rounded p-5">
              <p className="text-[34px] font-black leading-none">
                15 <span style={{ color: CRIMSON }}>min</span>
              </p>
              <p className="font-bold mt-2">
                With a horseman — a man who&rsquo;s been there
              </p>
              <p className="text-[#cccccc] text-[15.5px] mt-2">
                A man who will talk straight to you about what a mustang can do
                that talking, advice, and working out didn&rsquo;t.
              </p>
            </div>
            <div className="bg-[#171717] border border-[#2a2a2a] border-l-4 border-l-[#c8102e] rounded p-5">
              <p className="text-[34px] font-black leading-none">
                15 <span style={{ color: CRIMSON }}>min</span>
              </p>
              <p className="font-bold mt-2">In the round pen with a mustang</p>
              <p className="text-[#cccccc] text-[15.5px] mt-2">
                No riding. No task. No one watching you process anything. The
                horse decides the distance.
              </p>
            </div>
          </div>
          <p className="mt-5 text-[#dddddd]">
            A mustang reads energy, not stories. You can&rsquo;t fake calm to
            one. When your energy changes, the horse changes — right in front of
            you. That&rsquo;s the whole thing, and you have to be in the pen to
            get it.
          </p>
        </section>

        {/* What it is not */}
        <section className="py-9 border-t border-[#2a2a2a]">
          <SectionTitle>
            What it is <span style={{ color: CRIMSON }}>not</span>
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
                className="relative py-[9px] pl-7 text-[#dddddd] border-b border-[#222222]"
              >
                <span
                  className="absolute left-0 font-black"
                  style={{ color: CRIMSON }}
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
        <section className="py-9 border-t border-[#2a2a2a]">
          <div className="text-center bg-[#171717] border border-[#2a2a2a] rounded px-5 py-11">
            <p className="text-[#aaaaaa] uppercase tracking-[0.2em] text-[13px] font-bold">
              The only homework
            </p>
            <p className="text-3xl sm:text-4xl font-black uppercase mt-3 leading-tight">
              When it comes to you,{" "}
              <span style={{ color: CRIMSON }}>write it down.</span>
            </p>
            <p className="text-[#cccccc] mt-3 max-w-[640px] mx-auto">
              Nothing, while you&rsquo;re here. In the truck. That night. Three
              days later. It comes later for most men. We give you something to
              write it in. He&rsquo;ll check in with you in about a week — one
              question, that&rsquo;s it.
            </p>
          </div>
        </section>

        {/* Groundwork */}
        <section className="py-9 border-t border-[#2a2a2a]">
          <SectionTitle>
            After the free one: <span style={{ color: CRIMSON }}>Groundwork</span>
          </SectionTitle>
          <p className="text-[#dddddd] mb-2">
            If it stuck with you, the next step is Groundwork — short, 1-on-1
            sessions with the same mustang.
          </p>
          <div className="flex items-baseline justify-between gap-4 py-4 border-b border-[#222222]">
            <div>
              <p className="font-extrabold text-lg">Groundwork 15s</p>
              <p className="text-[#aaaaaa] text-sm">
                4 sessions × 15 minutes, once a week
              </p>
            </div>
            <p
              className="text-[26px] font-black whitespace-nowrap"
              style={{ color: CRIMSON }}
            >
              $120
            </p>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-4 border-b border-[#222222]">
            <div>
              <p className="font-extrabold text-lg">Groundwork 30s</p>
              <p className="text-[#aaaaaa] text-sm">
                4 sessions × 30 minutes, real groundwork added · $50 per session
              </p>
            </div>
            <p
              className="text-[26px] font-black whitespace-nowrap"
              style={{ color: CRIMSON }}
            >
              $200
            </p>
          </div>
          <p className="text-[#dddddd] mt-4">
            Finish Groundwork 15s and you get the shirt:{" "}
            <strong>#groundwork</strong> on the front, LESS TALK, MORE HORSE on
            the back. Earned, not sold.
          </p>
        </section>

        {/* Meet the horseman */}
        <section className="py-9 border-t border-[#2a2a2a]">
          <SectionTitle>
            Not a therapist. <span style={{ color: CRIMSON }}>A horseman.</span>
          </SectionTitle>
          <p className="text-[#dddddd] mb-4">
            Not a clinician. A man who&rsquo;s been there — lived experience of
            carrying a lot of negative energy, and of a mustang showing him —
            without a word — what he was carrying and how to set it down and
            handle it instead. He&rsquo;ll tell you about it in the first 15
            minutes. Then he&rsquo;ll shut up and let the horse talk.
          </p>
          <p className="text-[#dddddd] mb-6">
            Every UNtherapy session at Decode is led by a man who has been
            through this program himself. That&rsquo;s the qualification. Not
            credentials — experience.
          </p>
          <BookButton />
        </section>

        {/* Lead it */}
        <section className="py-9 border-t border-[#2a2a2a]">
          <SectionTitle>
            Where this can go: <span style={{ color: CRIMSON }}>Lead it</span>
          </SectionTitle>
          <p className="text-[#dddddd] mb-4">
            Men who finish Groundwork can train to lead sessions for the next
            man.
          </p>
          <p className="text-[#dddddd] mb-4">
            That&rsquo;s built into the design: you get through it, then you
            share your experience with a man who&rsquo;s where you were.
            Teaching it is part of what makes it stick — you heal by teaching
            others, sharing your experience with them.
          </p>
          <p className="text-[#dddddd]">
            <strong>Participant → Groundwork → Leader.</strong> Ask your
            horseman how the leader path works when you&rsquo;re ready. No
            rush, no pitch — it&rsquo;s there when you&rsquo;ve been through
            it.
          </p>
        </section>

        {/* Fine print */}
        <footer className="border-t border-[#2a2a2a] pt-7 text-[#888888] text-[13.5px]">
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
        </footer>
      </div>
    </main>
  );
}
