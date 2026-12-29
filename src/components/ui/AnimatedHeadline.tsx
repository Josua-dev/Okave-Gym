import { motion, useReducedMotion, type Variants } from 'framer-motion';

interface AnimatedHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  stagger?: number;
  accentWords?: string[];
  once?: boolean;
}

export default function AnimatedHeadline({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.07,
  accentWords = [],
  once = true,
}: AnimatedHeadlineProps) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  // The observer sits on the un-transformed clipping wrapper: the inner word
  // starts translated 110% down (clipped out of view), so observing it directly
  // would never report an intersection and the reveal would never fire.
  const wordVariants: Variants = {
    hidden: { y: '110%', opacity: 0 },
    visible: (i: number) => ({
      y: '0%',
      opacity: 1,
      transition: { duration: 0.7, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => {
        const clean = word.replace(/[.,]/g, '');
        const isAccent = accentWords.includes(clean);
        return (
          <motion.span
            key={i}
            className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: '-60px' }}
          >
            <motion.span
              className={`inline-block will-change-transform ${isAccent ? 'text-accent' : ''}`}
              variants={wordVariants}
              custom={i}
            >
              {word}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </motion.span>
        );
      })}
    </Tag>
  );
}
