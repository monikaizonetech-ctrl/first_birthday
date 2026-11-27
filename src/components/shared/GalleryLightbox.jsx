import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export default function GalleryLightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  const currentImage = images[currentIndex];

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!currentImage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 select-none animate-page-fade"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm transition-transform active:scale-90 cursor-pointer"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 z-50 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm transition-transform active:scale-90 cursor-pointer"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 z-50 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm transition-transform active:scale-90 cursor-pointer"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Lightbox Card (Polaroid Frame) */}
      <div
        className="relative max-w-xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col items-center animate-bloom-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Photo Container */}
        <div className="relative w-full aspect-square overflow-hidden rounded-2xl bg-cream-50 border border-gold-200">
          <img
            src={currentImage.src}
            alt={currentImage.title}
            className="w-full h-full object-cover"
          />
          {/* Heart Badge */}
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/85 text-dustypink-400 font-serif text-xs font-semibold shadow-sm flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-dustypink-400" />
            <span>Moment {currentIndex + 1} of {images.length}</span>
          </div>
        </div>

        {/* Caption & Storybook Title */}
        <div className="w-full text-center mt-4 space-y-1">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3E3230]">
            {currentImage.title}
          </h3>
          <p className="font-script text-xl text-dustypink-400">
            "{currentImage.caption}"
          </p>
        </div>
      </div>
    </div>
  );
}
