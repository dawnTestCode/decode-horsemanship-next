import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const doors = [
  { label: 'For Men', detail: 'Less Talk, More Horse — first session free', href: '/less-talk-more-horse' },
  { label: 'For Teams', detail: 'Leadership & organizational change work', href: '/corporate' },
  { label: 'Kids & Families', detail: 'Lessons for ages 5–15, homeschool Thursdays', href: '/kids-lessons' },
  { label: 'Lessons & Training', detail: 'Private lessons with your horse or ours — and training for your horse, at your barn or ours.', href: '/lessons' },
];

export default function AlsoHere() {
  return (
    <section aria-label="Also at Decode" className="bg-cream-100 text-stone-900 border-b border-cream-300">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-800 mb-4">Also here</p>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {doors.map((door) => (
            <li key={door.label}>
              <Link
                href={door.href}
                className="group flex flex-col gap-1 p-4 rounded-lg border border-cream-300 bg-cream-50 hover:border-red-800 transition-colors h-full"
              >
                <span className="inline-flex items-center gap-2 font-headline font-semibold text-lg text-stone-900">
                  {door.label}
                  <ArrowRight size={16} aria-hidden="true" className="text-red-800" />
                </span>
                <span className="text-sm text-stone-600">{door.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
