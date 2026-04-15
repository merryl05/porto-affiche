import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryItem {
  type?: "image" | "video";
  src: string;
  videoSrc?: string;
  highResSrc?: string;
  alt: string;
  title?: string;
  photographer?: string;
  client?: string;
  location?: string;
  details?: string;
  category?: string;
  span?: number;
  width?: number;
  height?: number;
}

interface MasonryGalleryProps {
  images: GalleryItem[];
  onImageClick: (index: number) => void;
}

const MasonryGallery = ({ images, onImageClick }: MasonryGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set([0]));
  const preloadedRef = useRef<Set<number>>(new Set());

  // Preload nearby images
  useEffect(() => {
    const toPreload = [activeIndex, (activeIndex + 1) % images.length, (activeIndex + 2) % images.length];
    toPreload.forEach((idx) => {
      if (!preloadedRef.current.has(idx)) {
        preloadedRef.current.add(idx);
        const img = new Image();
        img.src = images[idx].src;
        img.onload = () => setLoadedImages((prev) => new Set(prev).add(idx));
      }
    });
  }, [activeIndex, images]);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setActiveIndex(index);
  }, []);

  const next = useCallback(() => {
    goTo((activeIndex + 1) % images.length, 1);
  }, [activeIndex, images.length, goTo]);

  const prev = useCallback(() => {
    goTo((activeIndex - 1 + images.length) % images.length, -1);
  }, [activeIndex, images.length, goTo]);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 600 : -600,
      opacity: 0,
      scale: 0.85,
      rotateY: dir > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { duration: 0.6, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -600 : 600,
      opacity: 0,
      scale: 0.85,
      rotateY: dir > 0 ? -15 : 15,
      transition: { duration: 0.5, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] },
    }),
  };

  const activeImage = images[activeIndex];

  // Get surrounding images for preview strip
  const getPreviewIndices = () => {
    const indices: number[] = [];
    for (let i = -2; i <= 2; i++) {
      indices.push((activeIndex + i + images.length) % images.length);
    }
    return indices;
  };

  return (
    <div
      className="w-full px-0 pb-10"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Main Carousel */}
      <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] md:aspect-[16/9] rounded-none sm:rounded-2xl overflow-hidden bg-secondary/30 mb-4">
        {/* Glow effect behind active slide */}
        <div
          className="absolute inset-0 opacity-30 blur-3xl transition-colors duration-700"
          style={{ background: `hsl(var(--primary) / 0.2)` }}
        />

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 flex items-center justify-center p-4 md:p-8 cursor-pointer"
            style={{ perspective: 1200 }}
            onClick={() => onImageClick(activeIndex)}
          >
            <div className="relative h-full w-full flex items-center justify-center">
              {!loadedImages.has(activeIndex) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              )}
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                loading="eager"
                decoding="async"
                className={`max-h-full max-w-full object-contain rounded-lg shadow-2xl transition-opacity duration-300 ${loadedImages.has(activeIndex) ? 'opacity-100' : 'opacity-0'}`}
                draggable={false}
                onLoad={() => setLoadedImages((prev) => new Set(prev).add(activeIndex))}
              />

              {/* Overlay info on hover */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 md:p-8 rounded-b-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <p className="text-white font-playfair text-xl md:text-2xl font-bold">
                  {activeImage.title || activeImage.client}
                </p>
                <p className="text-white/70 text-sm mt-1 font-inter">
                  {activeImage.details}
                </p>
                {activeImage.category && (
                  <span className="inline-block mt-2 px-3 py-1 text-[10px] uppercase tracking-widest bg-primary/90 text-primary-foreground rounded-full font-inter font-bold">
                    {activeImage.category}
                  </span>
                )}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg group"
          aria-label="Précédent"
        >
          <ChevronLeft size={22} className="group-hover:scale-110 transition-transform" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); next(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg group"
          aria-label="Suivant"
        >
          <ChevronRight size={22} className="group-hover:scale-110 transition-transform" />
        </button>

        {/* Slide counter */}
        <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur-sm border border-border text-xs font-inter text-foreground/80 font-bold">
          {activeIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="flex items-center justify-center gap-2 md:gap-3">
        {getPreviewIndices().map((idx, i) => {
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={`${idx}-${i}`}
              onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
              className={`relative overflow-hidden rounded-lg transition-all duration-300 flex-shrink-0 ${
                isActive
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background w-20 h-20 md:w-24 md:h-24"
                  : "opacity-50 hover:opacity-80 w-14 h-14 md:w-18 md:h-18"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={images[idx].src}
                alt={images[idx].alt}
                className="w-full h-full object-cover"
              />
              {isActive && (
                <motion.div
                  layoutId="active-thumb"
                  className="absolute inset-0 border-2 border-primary rounded-lg"
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Progress Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-4">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
            className={`rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? "w-8 h-2 bg-primary"
                : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Aller au slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default MasonryGallery;
