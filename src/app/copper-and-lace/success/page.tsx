import Link from "next/link";

/* Styled ampersand component for headlines */
function Amp() {
  return <span className="font-headline italic text-red-800">&amp;</span>;
}

/* Container for content max-width */
function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-[1150px] mx-auto px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/* Eyebrow label */
function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`uppercase tracking-[0.35em] text-xs sm:text-sm ${className}`}
    >
      {children}
    </p>
  );
}

export default function CopperAndLaceSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  return (
    <main className="bg-cream-50 font-sans text-stone-700 antialiased min-h-screen flex flex-col">
      {/* Brand Band */}
      <section className="bg-stone-950 py-3">
        <Container>
          <p className="uppercase tracking-[0.4em] text-stone-300 text-[10px] sm:text-xs text-center">
            Decode Horsemanship &nbsp;·&nbsp; Chapel Hill, NC
          </p>
        </Container>
      </section>

      {/* Success Content */}
      <section className="flex-1 flex items-center py-20 sm:py-32">
        <Container className="text-center">
          <Eyebrow className="text-red-800 font-semibold mb-6">Confirmed</Eyebrow>

          <h1 className="font-headline font-semibold text-stone-900 text-4xl sm:text-5xl md:text-6xl tracking-wide mb-4">
            You&apos;re in.
          </h1>

          <p className="font-headline italic text-stone-500 text-xl sm:text-2xl mb-8">
            The day is yours.
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 my-8">
            <span className="w-2 h-2 rounded-full bg-red-800/60" />
            <span className="w-20 h-px bg-red-800/40" />
            <span className="w-2 h-2 rounded-full bg-red-800/60" />
          </div>

          <div className="max-w-lg mx-auto space-y-6">
            <p className="text-stone-700 text-xl leading-relaxed">
              Check your email for confirmation details. The horsewoman will reach
              out within 48 hours to lock down the date.
            </p>

            <div className="border border-cream-300 bg-cream-100 rounded-xl p-6">
              <p className="uppercase tracking-[0.3em] text-red-800 font-semibold text-sm mb-3">
                What to expect
              </p>
              <ul className="text-stone-600 text-base space-y-2 text-left">
                <li>• Confirmation email with details</li>
                <li>• Call or text to coordinate the date</li>
                <li>• Packing list and directions before your day</li>
              </ul>
            </div>

            <p className="font-headline italic text-stone-500 text-base">
              Questions? Text the horsewoman: (919) 244-2647
            </p>
          </div>

          <div className="mt-12">
            <Link
              href="/copper-and-lace"
              className="inline-block uppercase tracking-[0.3em] text-sm border border-red-800/40 text-red-800 hover:border-red-800 px-8 py-4 transition-colors rounded-lg"
            >
              Back to Copper <Amp /> Lace
            </Link>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <section className="py-8">
        <Container className="text-center">
          <p className="uppercase tracking-[0.3em] text-stone-400 text-[10px]">
            Copper <Amp /> Lace · Decode Horsemanship · Chapel Hill, NC
          </p>
        </Container>
      </section>
    </main>
  );
}
