import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import { galleryImages, type GalleryImage } from '@/config/business';
import ImageLightbox from './ImageLightbox';
import LazyImage from '@/components/ui/LazyImage';

const filters = ['All', 'Gym', 'Training', 'Equipment', 'Community'] as const;
type Filter = (typeof filters)[number];

interface MasonryGalleryProps {
  limit?: number;
  showFilters?: boolean;
}

export default function MasonryGallery({ limit, showFilters = true }: MasonryGalleryProps) {
  const [filter, setFilter] = useState<Filter>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const images: GalleryImage[] = useMemo(() => {
    const pool = filter === 'All' ? galleryImages : galleryImages.filter((g) => g.category === filter);
    return limit ? pool.slice(0, limit) : pool;
  }, [filter, limit]);

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery category filters">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-pill border px-5 py-2 font-display text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                filter === f
                  ? 'border-accent bg-accent text-ink'
                  : 'border-line text-mist-300 hover:border-accent hover:text-accent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        <AnimatePresence mode="popLayout">
          {images.map((image, i) => (
            <motion.button
              layout
              key={image.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightbox(i)}
              className="group relative block w-full overflow-hidden rounded-card"
              aria-label={`Open image: ${image.alt}`}
            >
              <LazyImage
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105 ${
                  i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'
                }`}
              />
              <div
                className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/85 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden
              >
                <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  {image.category}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <ImageLightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
    </div>
  );
}
