import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';

    // Keyboard controls
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  if (currentIndex === null || !images || images.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-60 bg-black/98 flex flex-col justify-center items-center select-none"
      >
        {/* Top Controls */}
        <div className="absolute top-6 left-0 right-0 flex justify-between items-center px-6 md:px-12 z-20 pointer-events-none">
          <div className="text-zinc-500 font-sans text-xs tracking-widest font-bold">
            {currentIndex + 1} / {images.length}
          </div>
          <button
            onClick={onClose}
            className="pointer-events-auto p-2.5 rounded-full border border-white/10 bg-zinc-900/80 text-white hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 shadow-xl"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Previous Navigation Button */}
        <button
          onClick={onPrev}
          className="absolute left-4 md:left-8 z-20 p-3 rounded-full border border-white/5 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Active Image Canvas */}
        <div className="relative max-w-5xl max-h-[80vh] w-full px-6 flex justify-center items-center">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`Lightbox view ${currentIndex + 1}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl pointer-events-none"
          />
        </div>

        {/* Next Navigation Button */}
        <button
          onClick={onNext}
          className="absolute right-4 md:right-8 z-20 p-3 rounded-full border border-white/5 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Bottom Slogan Helper */}
        <div className="absolute bottom-6 text-[10px] text-zinc-600 font-sans uppercase tracking-[0.25em]">
          Use Left / Right Arrows to Navigate • Esc to Exit
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
