import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallax?: boolean;
  zoom?: boolean;
  eager?: boolean;
}

export default function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallax = false,
  zoom = false,
  eager = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        style={parallax && !reduce ? { y, scale: 1.18 } : undefined}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700 ${imgClassName}`}
          initial={reduce ? undefined : { scale: zoom ? 1.15 : 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-ink origin-top"
        initial={reduce ? { opacity: 0 } : { scaleY: 1 }}
        whileInView={reduce ? { opacity: 0 } : { scaleY: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
}
