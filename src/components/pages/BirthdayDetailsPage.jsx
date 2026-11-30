import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ExternalLink, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';
import ChapterBadge from '../shared/ChapterBadge';

export default function BirthdayDetailsPage({ data, onScrollToNext }) {
  const [demoCelebration, setDemoCelebration] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCelebration: false,
  });

  useEffect(() => {
    function calculateTime() {
      if (demoCelebration) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCelebration: true });
        return;
      }

      const targetString = `${data.birthdayDate}T${data.birthdayTime}:00`;
      const targetTime = new Date(targetString).getTime();
      const now = new Date().getTime();
      const diff = targetTime - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCelebration: true });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          isCelebration: false,
        });
      }
    }

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [data.birthdayDate, data.birthdayTime, demoCelebration]);

  useEffect(() => {
    if (timeLeft.isCelebration) {
      confetti({
        particleCount: 60,
        spread: 85,
        origin: { y: 0.5 },
        colors: ['#D4AF37', '#FF9B7D', '#E786A0', '#ADC4B4', '#FFFDF9']
      });
    }
  }, [timeLeft.isCelebration]);

  return (
    <section
      id="celebration"
      className="relative isolate w-full min-h-screen min-h-[216.67vw] md:min-h-screen flex flex-col justify-center items-center px-3 sm:px-4 py-3 sm:py-12 md:py-16 lg:py-3 select-none overflow-hidden bg-[#FDECF2] md:bg-transparent"
    >
      {/* Anchor for birthday navigation alias */}
      <div id="birthday" className="absolute top-0 pointer-events-none" />

      {/* Rich Responsive Full Background Artwork (object-cover on mobile and desktop) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame06_celebration_bg_mob.webp" />
        <img
          src="/assets/frame06_celebration_bg_desk.webp"
          alt="Birthday Celebration Background"
          className="w-full h-full object-cover md:object-cover object-center"
        />
      </picture>

      <div className="relative z-10 max-w-5xl xl:max-w-6xl w-full mx-auto my-auto flex flex-col items-center px-[40px] py-3 sm:p-0">

        {/* 1. TOP CHAPTER BADGE */}
        <ScrollReveal animation="fade-up" duration={600}>
          <ChapterBadge label="Chapter V • Birthday Celebration Details" />
        </ScrollReveal>

        {/* 2. "Let's Celebrate!" TITLE WITH CROWN & SPARKLES */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="flex flex-col items-center justify-center relative mb-1.5 sm:mb-2">
            {/* Little Gold Crown on top */}
            <div className="text-xl sm:text-3xl -mb-1 animate-bounceGentle">👑</div>
            
            {/* Main Headline with pink glowing stroke & 3D shadow */}
            <div className="relative inline-block text-center">
              <span className="absolute -left-6 top-1 text-gold-400 text-lg hidden sm:inline">✨</span>
              <h2 className="font-serif text-3xl sm:text-6xl lg:text-5xl font-black text-[#D42B6A] tracking-tight drop-shadow-[0_4px_12px_rgba(255,255,255,0.95)] italic">
                Let's Celebrate!
              </h2>
              <span className="absolute -right-6 top-1 text-gold-400 text-lg hidden sm:inline">✨</span>
            </div>

            {/* 3. PINK FOLDED RIBBON BANNER FOR SUBTITLE */}
            <div className="relative mt-0.5 sm:mt-1 flex items-center justify-center">
              <div className="relative px-3 sm:px-10 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#FF7EA7] via-[#FF5D8F] to-[#FF7EA7] text-white shadow-[0_6px_20px_rgba(255,93,143,0.45)] border border-white/60 flex items-center justify-center gap-1 sm:gap-2">
                <span className="text-[9px] sm:text-xs">💖</span>
                <p className="font-serif text-[9px] sm:text-base font-bold tracking-wide drop-shadow-sm whitespace-nowrap text-center">
                  You are warmly invited to <span className="underline decoration-white/70">Yazhini's</span> First Birthday Party
                </p>
                <span className="text-[9px] sm:text-xs">💖</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 4. PROMINENT LIVE COUNTDOWN HERO CARD WITH CUTE PINK TAGS */}
        <div className="w-full max-w-xl lg:max-w-2xl mb-2 sm:mb-3">
          <ScrollReveal animation="scale-up" duration={800}>
            <div className="relative p-2.5 sm:p-5 lg:p-4 rounded-[24px] sm:rounded-[36px] bg-[#FFFBF7]/95 border-2 sm:border-3 border-[#F7C687] shadow-[0_12px_32px_rgba(247,198,135,0.4)] text-center overflow-visible">
              
              {/* Pink Bow Centered at the top */}
              <div className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 text-lg sm:text-2xl drop-shadow-md z-20">
                🎀
              </div>

              {/* Title inside card */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1 sm:mb-2 mt-0.5">
                <span className="text-gold-500 text-xs sm:text-sm">✨</span>
                <h3 className="font-serif text-[10px] sm:text-sm uppercase tracking-widest text-[#7C3A21] font-black">
                  Live Countdown to the Celebration
                </h3>
                <span className="text-gold-500 text-xs sm:text-sm">✨</span>
              </div>

              {/* Countdown Row flanked by Party Popper & Cake Accents */}
              <div className="flex items-center justify-center gap-2 sm:gap-4 mt-3.5 sm:mt-4 mb-1.5 sm:mb-2">
                {/* Left Party Popper Accent */}
                <div className="text-2xl sm:text-3xl hidden sm:block animate-floatGentle">🎉</div>

                {/* 4 Pink Rounded Tags with Colons in between */}
                <div className="flex items-center gap-1 sm:gap-2.5">
                  {[
                    { label: 'DAYS', value: timeLeft.days },
                    { label: 'HOURS', value: timeLeft.hours },
                    { label: 'MINUTES', value: timeLeft.minutes },
                    { label: 'SECONDS', value: timeLeft.seconds },
                  ].map((unit, i, arr) => (
                    <React.Fragment key={i}>
                      <div className="flex flex-col items-center justify-between w-[48px] sm:w-20 h-[52px] sm:h-[86px] rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#FFF5F8] to-[#FFE3EC] border-2 border-[#FF94BA] shadow-[0_6px_14px_rgba(255,148,186,0.35)] overflow-hidden hover:scale-105 transition-transform">
                        {/* Little hole accent on top of tag */}
                        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#FF7EA7] mt-0.5 sm:mt-1 opacity-70" />
                        <span className="font-serif text-xl sm:text-3xl font-black text-[#4A1E2B] tracking-tight leading-none my-auto">
                          {String(unit.value).padStart(2, '0')}
                        </span>
                        <div className="w-full bg-[#E91E63] py-0.5 sm:py-1 text-center">
                          <span className="text-[8px] sm:text-[10px] font-sans tracking-wider uppercase text-white font-black block">
                            {unit.label}
                          </span>
                        </div>
                      </div>
                      {/* Pink separator colon */}
                      {i < arr.length - 1 && (
                        <span className="font-serif text-base sm:text-2xl font-black text-[#FF7EA7] animate-pulse">:</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Right Birthday Cake Accent */}
                <div className="text-2xl sm:text-3xl hidden sm:block animate-floatGentle">🎂</div>
              </div>

              {/* CELEBRATION IS LIVE BANNER (Visible only when countdown reaches 0) */}
              {timeLeft.isCelebration && (
                <div className="mt-2 inline-block w-full max-w-md animate-pulse">
                  <div className="px-3 sm:px-4 py-1 rounded-xl bg-gradient-to-r from-[#FFF6DE] via-[#FFE9B3] to-[#FFF6DE] border border-[#E8C56B] shadow-xs text-center">
                    <span className="font-serif text-xs sm:text-sm font-black text-[#7C3A21] uppercase tracking-wide">
                      🎂 THE CELEBRATION HAS BEGUN! 🎂
                    </span>
                  </div>
                </div>
              )}

            </div>
          </ScrollReveal>
        </div>

        {/* 5. SIDE-BY-SIDE EVENT DETAILS CARDS WITH RIBBON BOWS & PINK-GOLD ACCENTS */}
        <div className="w-full max-w-xl lg:max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-4 items-stretch mb-2 sm:mb-3">

          {/* Left Column: Date & Hours & Star Details Card */}
          <div className="lg:col-span-6">
            <ScrollReveal animation="slide-left" duration={800}>
              <div className="relative p-2.5 sm:p-5 lg:p-4 rounded-[22px] sm:rounded-[32px] bg-[#FFFBF7]/95 border-2 sm:border-3 border-[#FFB8D0] shadow-[0_10px_28px_rgba(255,184,208,0.35)] space-y-1.5 sm:space-y-2.5 h-full flex flex-col justify-between">
                
                {/* Little pink ribbon bow centered at top of card */}
                <div className="absolute -top-2.5 sm:-top-3 left-1/2 -translate-x-1/2 text-base sm:text-xl drop-shadow-sm">
                  🎀
                </div>

                {/* Row 1: Date */}
                <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#FFEAF1] to-[#FFD1E0] border border-[#FF94BA] flex items-center justify-center text-base sm:text-lg shrink-0 shadow-xs">
                      📅
                    </div>
                    <div>
                      <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#9E4D69] font-bold block leading-tight">Party Date & Day</span>
                      <h4 className="font-serif text-sm sm:text-xl font-black text-[#4A1E2B] leading-tight">
                        {data.formattedDate}
                      </h4>
                    </div>
                  </div>
                  <span className="text-xs text-[#FF85AC]">🤍</span>
                </div>

                {/* Row 2: Hours */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#FFF6E5] to-[#FFE7BA] border border-[#E8C56B] flex items-center justify-center text-base sm:text-lg shrink-0 shadow-xs">
                      ⏰
                    </div>
                    <div>
                      <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#8B4828] font-bold block leading-tight">Celebration Hours</span>
                      <h4 className="font-serif text-sm sm:text-xl font-black text-[#4A1E2B] leading-tight">
                        {data.startTime} – {data.endTime}
                      </h4>
                    </div>
                  </div>
                  <span className="text-xs text-[#FF85AC]">🤍</span>
                </div>

                {/* Row 3: Star */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#FFEAF1] to-[#FFD1E0] border border-[#FF94BA] flex items-center justify-center text-base sm:text-lg shrink-0 shadow-xs">
                      ⭐
                    </div>
                    <div>
                      <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#9E4D69] font-bold block leading-tight">Birthday Star</span>
                      <h4 className="font-serif text-sm sm:text-xl font-black text-[#4A1E2B] leading-tight">
                        {data.babyName} ({data.nickname})
                      </h4>
                    </div>
                  </div>
                  <span className="text-xs text-[#FF85AC]">🤍</span>
                </div>

              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Venue & Google Maps Navigation */}
          <div className="lg:col-span-6">
            <ScrollReveal animation="slide-right" duration={800}>
              <div className="relative p-2.5 sm:p-5 lg:p-4 rounded-[22px] sm:rounded-[32px] bg-[#FFFBF7]/95 border-2 sm:border-3 border-[#FFB8D0] shadow-[0_10px_28px_rgba(255,184,208,0.35)] space-y-1.5 sm:space-y-2.5 h-full flex flex-col justify-between">

                {/* Little pink ribbon bow centered at top of card */}
                <div className="absolute -top-2.5 sm:-top-3 left-1/2 -translate-x-1/2 text-base sm:text-xl drop-shadow-sm">
                  🎀
                </div>

                <div className="space-y-0.5 sm:space-y-1 pt-0.5 sm:pt-1">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#FFEAF1] to-[#FFD1E0] border border-[#FF94BA] flex items-center justify-center text-base sm:text-lg shrink-0 mt-0.5 shadow-xs">
                      📍
                    </div>
                    <div>
                      <span className="text-[9px] sm:text-[11px] uppercase tracking-wider text-[#9E4D69] font-bold block leading-tight">Party Venue</span>
                      <h4 className="font-serif text-sm sm:text-xl font-black text-[#4A1E2B] leading-snug">
                        {data.venueName}
                      </h4>
                      <p className="font-serif text-[11px] sm:text-sm text-[#6E424E] mt-0.5 leading-snug sm:leading-relaxed">
                        {data.venueAddress}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Google Maps Location Link Button - Magenta Pink Gradient Pill */}
                <div className="pt-0.5">
                  <a
                    href={data.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-[#D81B60] via-[#E91E63] to-[#D81B60] hover:from-[#C2185B] hover:to-[#C2185B] text-white font-serif font-black text-xs sm:text-sm shadow-[0_6px_20px_rgba(216,27,96,0.4)] hover:shadow-xl hover:scale-102 active:scale-95 transition-all cursor-pointer border-2 border-white"
                  >
                    <span className="text-sm sm:text-base">🗺️</span>
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* 6. BOTTOM RIBBON BUTTON: "View Memory Keepsake Gallery ↓" */}
        <div className="mt-1 sm:mt-3 lg:mt-2">
          <button
            onClick={() => onScrollToNext('gallery')}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-[#D81B60] via-[#E91E63] to-[#D81B60] hover:from-[#C2185B] hover:to-[#C2185B] text-white font-serif font-black text-xs sm:text-sm shadow-[0_8px_25px_rgba(216,27,96,0.45)] hover:shadow-[0_12px_32px_rgba(216,27,96,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white"
          >
            <span className="text-sm sm:text-base">🖼️</span>
            <span>View Memory Keepsake Gallery</span>
            <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}
