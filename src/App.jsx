import React, { useState } from 'react';
import { invitationData } from './data/invitationData';
import LoadingScreen from './components/shared/LoadingScreen';
import OpeningScene from './components/opening/OpeningScene';
import WelcomePage from './components/pages/WelcomePage';
import BabyIntroductionPage from './components/pages/BabyIntroductionPage';
import FamilyPage from './components/pages/FamilyPage';
import BabyTimelinePage from './components/pages/BabyTimelinePage';
import BirthdayDetailsPage from './components/pages/BirthdayDetailsPage';
import MemoryGalleryPage from './components/pages/MemoryGalleryPage';
import ThankYouPage from './components/pages/ThankYouPage';
import BackgroundMusicToggle from './components/shared/BackgroundMusicToggle';
import StorybookNav from './components/shared/StorybookNav';
import FallingPetals from './components/shared/FallingPetals';
import BabyJourneyPath from './components/shared/BabyJourneyPath';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FAF6ED] text-[#362725] flex flex-col font-sans selection:bg-peach-200 selection:text-dustypink-400 overflow-x-hidden">
      
      {/* 1. ASSET PRELOADER / LOADING SCREEN */}
      {isLoading && (
        <LoadingScreen onLoaded={() => setIsLoading(false)} />
      )}

      {/* 2. FLOATING CONTROLS & GLOBAL FALLING PETALS */}
      {!isLoading && (
        <>
          <FallingPetals />
          <BackgroundMusicToggle />
          <StorybookNav />
        </>
      )}

      {/* 3. CONTINUOUS SCROLLING STORYBOOK WEBSITE */}
      {!isLoading && (
        <main className="relative w-full flex flex-col">
          {/* Left-Side Scroll-Driven Baby Growth Journey Path */}
          <BabyJourneyPath />

          {/* Section 0: Interactive Opening & Candle Lighting */}
          <OpeningScene data={invitationData} onOpenInvitation={() => scrollToSection('welcome')} />

          {/* Section 1: Welcome Storybook Spread */}
          <WelcomePage data={invitationData} onScrollToNext={scrollToSection} />

          {/* Section 2: Meet the Birthday Star Profile */}
          <BabyIntroductionPage data={invitationData} onScrollToNext={scrollToSection} />

          {/* Section 3: Mommy & Daddy (Family Love) */}
          <FamilyPage data={invitationData} onScrollToNext={scrollToSection} />

          {/* Section 4: Baby's First Year Winding Timeline */}
          <BabyTimelinePage data={invitationData} onScrollToNext={scrollToSection} />

          {/* Section 5: Birthday Celebration & Live Countdown */}
          <BirthdayDetailsPage data={invitationData} onScrollToNext={scrollToSection} />

          {/* Section 6: Memory Keepsake Scrapbook Gallery with Lightbox */}
          <MemoryGalleryPage data={invitationData} onScrollToNext={scrollToSection} />

          {/* Section 7: Thank You Closing Page */}
          <ThankYouPage
            data={invitationData}
            onRestart={() => scrollToSection('opening')}
            onScrollToTop={() => scrollToSection('opening')}
          />
        </main>
      )}

    </div>
  );
}
