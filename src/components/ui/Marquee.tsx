import { Dumbbell } from 'lucide-react';

interface MarqueeProps {
  items: string[];
  variant?: 'accent' | 'dark';
}

export default function Marquee({ items, variant = 'accent' }: MarqueeProps) {
  const row = [...items, ...items, ...items, ...items];
  const isAccent = variant === 'accent';
  return (
    <div
      className={`relative overflow-hidden border-y py-4 md:py-5 select-none ${
        isAccent ? 'bg-accent border-accent-deep' : 'bg-ink border-white/10'
      }`}
      aria-hidden
    >
      <div className="flex w-max animate-marquee gap-8 md:gap-12">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 md:gap-12">
            <span
              className={`font-display text-lg md:text-2xl font-extrabold uppercase tracking-[0.08em] whitespace-nowrap ${
                isAccent ? 'text-ink' : 'text-stroke'
              }`}
            >
              {item}
            </span>
            <Dumbbell className={`h-5 w-5 md:h-6 md:w-6 ${isAccent ? 'text-ink' : 'text-accent'}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
