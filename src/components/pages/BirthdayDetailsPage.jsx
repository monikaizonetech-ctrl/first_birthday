import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, Clock, MapPin, ExternalLink, Sparkles, Star, PartyPopper, ArrowDown } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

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
      className="relative isolate w-full min-h-screen flex flex-col justify-center items-center px-4 py-16 md:py-24 select-none overflow-hidden"
    >
      {/* Anchor for birthday navigation alias */}
      <div id="birthday" className="absolute top-0 pointer-events-none" />

      {/* Rich Responsive Full Background Artwork */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <source media="(max-width: 767px)" srcSet="/assets/frame06_celebration_bg_mob.png" />
        <img
          src="/assets/frame06_celebration_bg_desk.png"
          alt="Birthday Celebration Background"
          className="w-full h-full object-cover object-center"
        />
      </picture>

      {/* Floating Balloons & Butterflies Overlay */}
      <div className="absolute top-12 left-6 md:left-12 pointer-events-none opacity-85 animate-float">
        <img src="/assets/frame06_celebration_balloons.png" alt="Balloons" className="w-28 sm:w-40 md:w-52 drop-shadow-xl" />
      </div>
      <div className="absolute top-16 right-10 pointer-events-none opacity-80 animate-floatSlow">
        <img src="/assets/shared_butterflies.png" alt="Butterflies" className="w-24 sm:w-36 drop-shadow-md" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center">

        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={700}>
          <div className="text-center mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-peach-100 border border-peach-300 text-xs md:text-sm font-bold tracking-widest text-[#5C4542] uppercase mb-3 shadow-md">
              <PartyPopper className="w-4 h-4 text-gold-600" />
              Chapter V &bull; Birthday Celebration Details
              <PartyPopper className="w-4 h-4 text-gold-600" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#362725] font-black tracking-tight drop-shadow-sm">
              Let's Celebrate!
            </h2>
            <p className="font-script text-2xl sm:text-3xl md:text-4xl text-dustypink-400 mt-2">
              You are warmly invited to Yazhini's First Birthday Party
            </p>
          </div>
        </ScrollReveal>

        {/* PROMINENT LIVE COUNTDOWN HERO CARD */}
        <div className="w-full max-w-3xl mb-12">
          <ScrollReveal animation="scale-up" duration={800}>
            <div className="relative p-6 sm:p-10 rounded-[40px] bg-[#FFFDF9]/95 backdrop-blur-xl border-3 border-gold-400 shadow-[0_25px_60px_-15px_rgba(180,120,60,0.3)] text-center overflow-hidden">

              {/* Corner Decorative Starbursts */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-gold-400" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-gold-400" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-gold-400" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-gold-400" />

              {!timeLeft.isCelebration ? (
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-gold-500 fill-gold-400" />
                  <h3 className="font-serif text-sm sm:text-base md:text-lg uppercase tracking-widest text-gold-600 font-black">
                    Live Countdown to the Celebration
                  </h3>
                  <Sparkles className="w-5 h-5 text-gold-500 fill-gold-400" />
                </div>
              ) : (
                <div className="py-3 px-6 rounded-2xl bg-gradient-to-r from-peach-200 via-gold-200 to-dustypink-200 border-2 border-gold-400 mb-6 animate-bounceGentle shadow-lg">
                  <div className="flex items-center justify-center gap-2">
                    <PartyPopper className="w-7 h-7 text-gold-600" />
                    <h3 className="font-serif text-2xl sm:text-3xl font-black text-gold-600 tracking-wide uppercase">
                      THE CELEBRATION HAS BEGUN! 🎂
                    </h3>
                    <PartyPopper className="w-7 h-7 text-gold-600" />
                  </div>
                  <p className="font-script text-2xl text-dustypink-500 mt-1">Let the sweet memories and joyful laughs begin!</p>
                </div>
              )}

              {/* 4 Prominent High-Contrast Countdown Units */}
              <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto">
                {[
                  { label: 'DAYS', value: timeLeft.days },
                  { label: 'HOURS', value: timeLeft.hours },
                  { label: 'MINUTES', value: timeLeft.minutes },
                  { label: 'SECONDS', value: timeLeft.seconds },
                ].map((unit, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-gradient-to-b from-[#FFF5ED] via-[#FFFDF9] to-[#FDF0F3] border-2 border-gold-300 shadow-md group hover:border-gold-500 hover:scale-105 transition-all"
                  >
                    <span className="font-serif text-3xl sm:text-5xl md:text-6xl font-black text-[#362725] tracking-tight">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] sm:text-xs font-sans tracking-widest uppercase text-[#7A605D] font-bold mt-1">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Demo Celebration Toggle */}
              <div className="mt-6 pt-4 border-t border-gold-200 flex items-center justify-center gap-2">
                <span className="text-xs text-[#7A6A67] font-sans">Preview countdown zero state:</span>
                <button
                  onClick={() => setDemoCelebration(!demoCelebration)}
                  className="text-xs font-sans px-3.5 py-1 rounded-full bg-cream-200 hover:bg-gold-200 text-[#362725] font-bold border border-gold-400 transition-colors cursor-pointer shadow-sm"
                >
                  {demoCelebration ? 'Reset to Live Timer' : 'Simulate Celebration 🎉'}
                </button>
              </div>

            </div>
          </ScrollReveal>
        </div>

        {/* INVITATION DETAILS SPREAD: EVENT CARDS + VENUE + REAL BABY PHOTO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">

          {/* Left Column: Date & Time Info Card with Baby Photo */}
          <div className="lg:col-span-6">
            <ScrollReveal animation="slide-left" duration={800}>
              <div className="p-6 sm:p-8 rounded-[36px] bg-white/95 backdrop-blur-md border-3 border-gold-300 shadow-xl space-y-5 h-full flex flex-col justify-between">

                <div className="flex items-center gap-4 border-b border-gold-100 pb-4">
                  <div className="w-14 h-14 rounded-2xl bg-peach-100 border border-peach-200 flex items-center justify-center text-peach-500 shrink-0 shadow-sm">
                    <Calendar className="w-7 h-7 text-peach-500" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Party Date & Day</span>
                    <h4 className="font-serif text-2xl sm:text-3xl font-black text-[#362725]">
                      {data.eventDate} ({data.eventDay})
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-4 border-b border-gold-100 pb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gold-100 border border-gold-200 flex items-center justify-center text-gold-600 shrink-0 shadow-sm">
                    <Clock className="w-7 h-7 text-gold-600" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Celebration Hours</span>
                    <h4 className="font-serif text-2xl sm:text-3xl font-black text-[#362725]">
                      {data.startTime} – {data.endTime}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-dustypink-100 border border-dustypink-200 flex items-center justify-center text-dustypink-500 shrink-0 shadow-sm">
                    <Star className="w-7 h-7 text-dustypink-500 fill-dustypink-400" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Birthday Star</span>
                    <h4 className="font-serif text-2xl sm:text-3xl font-black text-[#362725]">
                      {data.babyName} ({data.nickname})
                    </h4>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Venue & Google Maps Navigation */}
          <div className="lg:col-span-6">
            <ScrollReveal animation="slide-right" duration={800}>
              <div className="p-6 sm:p-8 rounded-[36px] bg-white/95 backdrop-blur-md border-3 border-gold-300 shadow-xl space-y-6 h-full flex flex-col justify-between">

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-500 shrink-0 mt-0.5 shadow-sm">
                      <MapPin className="w-7 h-7 text-sky-500" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-[#7A605D] font-bold">Party Venue</span>
                      <h4 className="font-serif text-2xl sm:text-3xl font-black text-[#362725] leading-snug">
                        {data.venueName}
                      </h4>
                      <p className="font-serif text-base sm:text-lg text-[#5C4744] mt-2 leading-relaxed">
                        {data.venueAddress}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Google Maps Location Link Button */}
                <div className="pt-2">
                  <a
                    href={data.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 hover:from-sky-500 hover:to-sky-700 text-white font-serif font-black text-lg shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white/80"
                  >
                    <MapPin className="w-5 h-5 text-white" />
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-5 h-5 text-white/90 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* Next Chapter CTA Button */}
        <div className="mt-10">
          <button
            onClick={() => onScrollToNext('gallery')}
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-dustypink-400 via-peach-400 to-gold-400 text-white font-serif font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
          >
            <span>View Memory Keepsake Gallery</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}
