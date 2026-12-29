import { useState } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export default function LazyImage({ src, alt, className = '', eager = false }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700`}
    />
  );
}
