import React, { useState } from 'react';
import { Sparkles, ZoomIn, Heart, Star, ArrowDown } from 'lucide-react';
import GalleryLightbox from '../shared/GalleryLightbox';
import ScrollReveal from '../shared/ScrollReveal';

export default function MemoryGalleryPage({ data, onScrollToNext }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);

  const handleOpenPhoto = (idx) => {
    setActivePhotoIdx(idx);
  };

  const handleCloseLightbox = () => {
    setActivePhotoIdx(null);
  };

  const handlePrevPhoto = () => {
    setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : data.galleryImages.length - 1));
  };

  const handleNextPhoto = () => {
    setActivePhotoIdx((prev) => (prev < data.galleryImages.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="gallery"
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-16 md:py-24 select-none overflow-hidden"
    >
      {/* Rich Responsive Full Background Artwork */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame07_gallery_bg_mob.png" />
        <img
          src="/assets/frame07_gallery_bg_desk.png"
          alt="Gallery Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Butterflies Overlay */}
      <div className="absolute top-10 right-10 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-28 sm:w-36 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-dustypink-100 border border-dustypink-300 text-xs md:text-sm font-bold tracking-widest text-dustypink-500 uppercase mb-3 shadow-md">
              <Heart className="w-4 h-4 fill-dustypink-400 text-dustypink-400" />
              Chapter VI &bull; Baby Memory Keepsake Gallery
              <Heart className="w-4 h-4 fill-dustypink-400 text-dustypink-400" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              Little Moments, Big Memories
            </h2>
            <p className="font-script text-2xl sm:text-3xl md:text-4xl text-gold-600 mt-2">
              "Every snapshot captures a precious piece of babyhood we will treasure forever"
            </p>
          </div>
        </ScrollReveal>

        {/* 8 REAL BABY PHOTOSHOOT POLAROID SCRAPBOOK CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 w-full">
          {data.galleryImages.map((photo, idx) => {
            const tilts = ['rotate-1', '-rotate-2', 'rotate-2', '-rotate-1', 'rotate-2', '-rotate-1', 'rotate-1', '-rotate-2'];
            const tiltClass = tilts[idx % tilts.length];

            return (
              <ScrollReveal key={photo.id} animation="fade-up" delay={idx * 75} duration={600}>
                <div
                  onClick={() => handleOpenPhoto(idx)}
                  className={`group relative p-3 sm:p-5 rounded-3xl bg-white border-3 border-gold-300 shadow-[0_12px_30px_-6px_rgba(140,90,50,0.25)] hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:z-20 cursor-pointer ${tiltClass}`}
                >
                  {/* Washi Tape Strip */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-5 bg-peach-300/90 rounded-sm shadow-md rotate-1 z-10 border-t border-b border-peach-400/60" />

                  {/* Real Baby Photograph */}
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FFFDF9] border border-gold-200">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />

                    {/* Zoom Icon Hover Overlay */}
                    <div className="absolute inset-0 bg-gold-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="p-3 rounded-full bg-white/95 text-gold-600 shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                        <ZoomIn className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  {/* Polaroid Storybook Caption */}
                  <div className="mt-3 text-center px-1">
                    <h4 className="font-serif text-sm sm:text-base font-black text-[#362725] truncate">
                      {photo.title}
                    </h4>
                    <p className="font-script text-sm sm:text-base text-dustypink-400 truncate mt-0.5 font-bold">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Note on Real Baby Photos */}
        <p className="text-xs font-sans text-[#7A6A67] mt-8 tracking-wide italic text-center font-medium bg-white/80 px-5 py-1.5 rounded-full border border-gold-200 shadow-sm">
          * Real baby photoshoot gallery collection (easily customizable in invitationData.js)
        </p>

        {/* Next Chapter CTA Button */}
        <div className="mt-8">
          <button
            onClick={() => onScrollToNext('thankyou')}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-peach-400 via-gold-400 to-peach-400 text-white font-serif font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
          >
            <span>With Love & Gratitude (Closing)</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhotoIdx !== null && (
        <GalleryLightbox
          images={data.galleryImages}
          currentIndex={activePhotoIdx}
          onClose={handleCloseLightbox}
          onPrev={handlePrevPhoto}
          onNext={handleNextPhoto}
        />
      )}
    </section>
  );
}
