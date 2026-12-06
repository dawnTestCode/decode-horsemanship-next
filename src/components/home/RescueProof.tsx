// Homepage intro to Decode's own horse sales flow: horses Decode takes in,
// rehabilitates and trains, and sells to the right home. This is Decode
// Horsemanship's sales program — it is not Coded Horse Rescue, Inc. (the
// separate 501(c)(3)), and must not be framed as nonprofit rescue work.
const steps = [
  {
    title: 'Take in',
    body: 'Horses come to Decode from auctions, kill buyers, and owners who can no longer keep them.',
  },
  {
    title: 'Rehabilitate & train',
    body: 'Veterinary care, proper nutrition, and patient training for whatever they arrive with — physical or otherwise.',
  },
  {
    title: 'Sell to the right home',
    body: 'Each horse is matched carefully with the right buyer, with support that continues after the sale.',
  },
];

export default function RescueProof() {
  return (
    <section id="mission" className="py-20 px-4 bg-stone-900/30 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500 mb-3">Horses for sale</p>
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-stone-100 mb-4">
            The horses are not teaching tools. They are partners.
          </h2>
          <p className="text-lg text-stone-400">
            Decode takes in horses, rehabilitates and trains them, and sells them to the right home. That work
            shapes every experience here: patience matters, pressure has consequences, and trust cannot be
            rushed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {steps.map((step) => (
            <div key={step.title} className="bg-stone-900/50 p-6 rounded-xl border border-stone-800">
              <h3 className="font-headline text-lg font-semibold text-stone-100 mb-2">{step.title}</h3>
              <p className="text-stone-400">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#horses"
            className="inline-block px-8 py-4 bg-red-800 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            Meet available horses
          </a>
        </div>
      </div>
    </section>
  );
}
