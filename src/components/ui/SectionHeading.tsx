import Reveal from './Reveal';
import AnimatedHeadline from './AnimatedHeadline';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWords?: string[];
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  accentWords = [],
  description,
  align = 'left',
  dark = false,
}: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignCls}`}>
      <Reveal>
        <span className="eyebrow flex items-center gap-3">
          {align === 'left' && <span className="h-px w-8 bg-accent inline-block" aria-hidden />}
          {eyebrow}
          {align === 'center' && <span className="h-px w-8 bg-accent inline-block" aria-hidden />}
        </span>
      </Reveal>
      <AnimatedHeadline
        text={title}
        accentWords={accentWords}
        className={`font-display text-display-md font-bold ${dark ? 'text-ink' : 'text-heading'}`}
      />
      {description && (
        <Reveal delay={0.15}>
          <p className={`text-base md:text-lg leading-relaxed ${dark ? 'text-mist-500' : 'text-mist-400'}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
