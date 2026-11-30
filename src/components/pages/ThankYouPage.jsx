import React from 'react';
import { RotateCcw, ArrowUp } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';
import ChapterBadge from '../shared/ChapterBadge';

export default function ThankYouPage({ data, onRestart, onScrollToTop }) {
  return (
    <section
      id="thankyou"
      className="relative isolate w-full min-h-[216.67vw] md:min-h-screen flex flex-col justify-center items-center px-3 sm:px-4 py-3 sm:py-5 select-none overflow-hidden bg-[#FDECF2] md:bg-transparent"
    >
      {/* Rich Responsive Full Background Artwork (object-contain on mobile, object-cover on desktop) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame08_thankyou_bg_mob.webp" />
        <img
          src="/assets/frame08_thankyou_bg_desk.webp"
          alt="Thank You Background"
          className="w-full h-full object-contain md:object-cover object-center"
        />
      </picture>

      {/* Floating Animated Balloons & Butterflies in background */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-8 lg:left-12 pointer-events-none opacity-85 animate-floatSlow hidden sm:block z-0">
        <img src="/assets/shared_butterflies.webp" alt="Butterflies" className="w-16 sm:w-24 drop-shadow-md" />
      </div>
      <div className="absolute top-3 sm:top-5 right-4 sm:right-8 lg:right-12 pointer-events-none opacity-85 animate-float-slow hidden sm:block z-0">
        <img src="/assets/frame08_thankyou_balloon_exit.webp" alt="Floating Balloons" className="w-20 sm:w-32 drop-shadow-xl" />
      </div>

      {/* Full-screen natural composition scaled up boldly to fill the canvas */}
      <div className="relative z-10 max-w-5xl xl:max-w-6xl 2xl:max-w-7xl w-full mx-auto my-auto pb-16 sm:pb-0 flex flex-col items-center text-center px-3 sm:px-6">

        {/* 1. TOP CHAPTER BADGE */}
        <ScrollReveal animation="fade-up" duration={600}>
          <ChapterBadge label="Chapter VII • With Sincere Gratitude" />
        </ScrollReveal>

        {/* 2. TWO-LINE PROMINENT HEADING (BOLD & WIDE) */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center relative mb-1">
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-5.5xl font-black text-[#3E1825] tracking-tight drop-shadow-[0_2px_12px_rgba(255,255,255,0.95)]">
              Thank You for Being Part of
            </h2>
            <div className="relative inline-block mt-0.5">
              <span className="absolute -left-8 sm:-left-12 top-1 text-gold-400 text-xl sm:text-2xl hidden sm:inline animate-pulse">✨</span>
              <span className="font-script text-4xl sm:text-6xl md:text-7xl lg:text-7.5xl text-[#D81B60] font-normal leading-tight drop-shadow-[0_4px_20px_rgba(255,182,193,0.95)]">
                Our Little Story!
              </span>
              <span className="absolute -right-8 sm:-right-12 top-1 text-gold-400 text-xl sm:text-2xl hidden sm:inline animate-pulse">✨</span>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. CENTERPIECE: FAMILY PORTRAIT IN GRAND GOLD CIRCLE + CROWN + TEDDY BEAR + FLORAL GARLAND */}
        <ScrollReveal animation="scale-up" duration={800}>
          <div className="relative flex items-center justify-center my-1 sm:my-1.5">
            
            {/* Left little decorative floating heart */}
            <div className="text-2xl sm:text-4xl mr-3 sm:mr-6 text-[#FF5D8F] animate-bounceGentle hidden sm:block drop-shadow-md">
              💖
            </div>

            {/* Circular Golden Frame for Family Portrait */}
            <div className="relative">
              {/* Little Gold Crown on top of frame */}
              <div className="absolute -top-5 sm:-top-7 left-1/2 -translate-x-1/2 text-3xl sm:text-4xl md:text-5xl z-20 drop-shadow-xl animate-bounceGentle">
                👑
              </div>

              {/* Large Gold Ring Frame with Inner Family Photo */}
              <div className="relative w-52 h-52 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full p-2.5 sm:p-3 bg-gradient-to-tr from-[#D4A040] via-[#FFE29A] to-[#C9932E] shadow-[0_16px_40px_rgba(212,160,64,0.45)] border-3 sm:border-4 border-white flex items-center justify-center">
                <div className="w-full h-full rounded-full overflow-hidden border-2 sm:border-3 border-[#FFF5DC] shadow-inner bg-white">
                  <img
                    src={data.familyImage || "/assets/frame04_family_photo.webp"}
                    alt="Our Family"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Arched Floral Bouquet with Pink Ribbon Bow nestled at bottom base */}
              <div className="absolute -bottom-6 sm:-bottom-8 md:-bottom-9 left-1/2 -translate-x-1/2 w-48 sm:w-64 md:w-72 z-20 pointer-events-none drop-shadow-xl flex flex-col items-center">
                {/* 3D Satin Pink Ribbon Bow */}
                <div className="text-xl sm:text-2xl md:text-3xl -mb-2 sm:-mb-3 z-30 drop-shadow-lg">🎀</div>
                {/* Lush Hibiscus Floral Arrangement positioned at bottom rim */}
                <img
                  src="/assets/Hibiscus Blossom Bouquet Cutout.webp"
                  alt="Floral Garland"
                  className="w-full h-auto object-contain max-h-16 sm:max-h-20 md:max-h-22"
                />
              </div>
            </div>

            {/* Waving Plush Teddy Bear: anchored bottom-right on mobile so family photo stays centered, inline on sm+ */}
            <div className="w-[84px] sm:w-36 md:w-44 lg:w-48 absolute -right-14 -bottom-4 sm:static sm:-ml-10 md:-ml-12 sm:-mb-3 z-10 animate-floatGentle drop-shadow-2xl">
              <img
                src="/assets/frame08_thankyou_teddy.webp"
                alt="Teddy Waving"
                className="w-full h-auto md:ml-[61px] md:-mt-[3px]"
              />
            </div>

          </div>
        </ScrollReveal>

        {/* 4. APPRECIATION MESSAGE INSIDE WIDE SOFT IVORY PLAQUE WITH GOLD BORDERS (WIDE & FULL) */}
        <ScrollReveal animation="fade-up" duration={750}>
          <div className="mt-4 sm:mt-5 max-w-xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto w-full px-2 sm:px-4">
            <div className="relative px-6 sm:px-14 md:px-16 py-2.5 sm:py-3.5 rounded-full bg-[#FFFBF7]/95 md:bg-transparent md:mt-[38px] border-2 sm:border-3 border-[#E8C56B] shadow-[0_10px_30px_rgba(232,197,107,0.35)] text-center">
              
              {/* Little side heart gem accents */}
              <span className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-sm sm:text-xl text-[#FF5D8F] drop-shadow-sm">💖</span>
              <span className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-sm sm:text-xl text-[#FF5D8F] drop-shadow-sm">💖</span>

              <p className="font-serif font-black text-xs sm:text-base md:text-xl lg:text-2xl text-[#3E1825] tracking-tight leading-snug">
                "One tiny star, one big year, and a lifetime of beautiful memories ahead."
              </p>
              <p className="font-serif italic text-[11px] sm:text-sm md:text-base lg:text-lg text-[#6E3B4B] font-semibold mt-0.5">
                Thank you for filling our little world with love, blessings and happiness.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 5. SIGNATURE SECTION WITH PROMINENT PINK FOLDED RIBBON BANNER */}
        <ScrollReveal animation="fade-up" duration={800}>
          <div className="mt-2.5 sm:mt-3 flex flex-col items-center">
            
            <div className="flex items-center gap-1.5 text-xs sm:text-sm md:text-base font-serif italic font-bold text-[#7C3A21]">
              <span>🌿</span>
              <span>With Endless Love,</span>
              <span>🌿</span>
            </div>

            {/* Pink Folded Ribbon Banner for Family Title (Wide & Bold) */}
            <div className="relative my-1 inline-flex items-center justify-center">
              {/* Swallowtail Left Tail */}
              <div className="hidden sm:block absolute -left-5 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-[#FF5D8F] to-[#E91E63] shadow-md -z-10 [clip-path:polygon(100%_0,0_50%,100%_100%,70%_50%)]" />

              {/* Main Ribbon Body */}
              <div className="relative px-6 sm:px-14 md:px-20 py-1.5 sm:py-2 rounded-full sm:rounded-xl bg-gradient-to-r from-[#FF7EA7] via-[#FF5D8F] to-[#FF7EA7] text-white shadow-[0_8px_24px_rgba(255,93,143,0.45)] border-2 border-white/90">
                <h3 className="font-serif font-black text-xs sm:text-lg md:text-xl lg:text-2xl text-white tracking-wide drop-shadow-md whitespace-nowrap">
                  Our Little Birthday Star & Family
                </h3>
              </div>

              {/* Swallowtail Right Tail */}
              <div className="hidden sm:block absolute -right-5 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-l from-[#FF5D8F] to-[#E91E63] shadow-md -z-10 [clip-path:polygon(0_0,100%_50%,0_100%,30%_50%)]" />
            </div>

            {/* Names subtitle */}
            <p className="font-serif italic text-xs sm:text-sm md:text-base text-[#5C2B38] font-bold mt-0.5">
              ({data.babyName}, {data.motherName} & {data.fatherName})
            </p>

          </div>
        </ScrollReveal>

        {/* 6. BOTTOM ACTION BUTTONS */}
        <ScrollReveal animation="fade-up" duration={850}>
          <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-5">
            
            {/* Replay the Magic Button - Deep Raspberry Pill with Circular White Icon Badge */}
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-2.5 px-6 sm:px-9 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#D81B60] via-[#E91E63] to-[#D81B60] hover:from-[#C2185B] hover:to-[#C2185B] text-white font-serif font-black text-xs sm:text-sm md:text-base shadow-[0_8px_22px_rgba(216,27,96,0.48)] hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white"
            >
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/25 flex items-center justify-center shrink-0">
                <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
              </span>
              <span>Replay the Magic ✨</span>
            </button>

            {/* Back to Opening Button - Soft Gold/Cream Pill */}
            <button
              onClick={onScrollToTop}
              className="inline-flex items-center gap-2.5 px-6 sm:px-9 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#FFF9E6] to-[#FFECA8] hover:from-[#FFECA8] hover:to-[#FFE28A] text-[#7C3A21] font-serif font-black text-xs sm:text-sm md:text-base border-2 border-[#E8C56B] shadow-[0_6px_20px_rgba(232,197,107,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C3A21]" />
              <span>Back to Opening</span>
            </button>

          </div>
        </ScrollReveal>

        {/* Cute Baby Footprints at Bottom Center */}
        <div className="mt-1.5 text-xl sm:text-2xl opacity-85 animate-pulse drop-shadow-sm select-none">
          👣
        </div>

      </div>

      {/* Footer text pinned inside the frame background */}
      <footer className="absolute bottom-14 sm:bottom-2 left-0 right-0 z-20 px-3 py-1 text-center text-[10px] sm:text-xs md:text-[13px] font-serif text-[#5C2B38]/90 pointer-events-auto">
        <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2.5 px-4 sm:px-6 py-1 sm:py-1.5 rounded-2xl sm:rounded-full bg-[#FFFBF7]/90 backdrop-blur-sm border border-[#E8C56B]/80 shadow-[0_4px_16px_rgba(232,197,107,0.3)] leading-relaxed">
          <span>
            Designed &amp; Developed by{' '}
            <a
              href="https://www.izonetech.in/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-black text-[#8B2643] hover:text-[#D81B60] underline decoration-[#E8C56B] underline-offset-2 transition-colors"
            >
              iZone Technologies
            </a>
          </span>
          <span className="hidden sm:inline text-[#D4A040]" aria-hidden="true">
            |
          </span>
          <span>
            Want an e-invitation like this?{' '}
            <a
              href="https://wa.me/919943077284?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-black text-[#8B2643] hover:text-[#D81B60] underline decoration-[#E8C56B] underline-offset-2 transition-colors"
            >
              Contact us on WhatsApp
            </a>
          </span>
        </div>
      </footer>
    </section>
  );
}
