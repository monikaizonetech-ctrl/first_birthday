import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { toggleLullabyMusic } from '../../utils/soundEffects';

export default function BackgroundMusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleToggleMusic = () => {
    const active = toggleLullabyMusic();
    setIsPlaying(active);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
      }
    } catch (err) {
      console.warn('Fullscreen request failed:', err);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-40 select-none flex items-center gap-2">
      {/* Fullscreen Toggle Button */}
      <button
        onClick={handleToggleFullscreen}
        className="group flex items-center justify-center p-2 rounded-full backdrop-blur-md border border-gold-200/80 shadow-sm bg-white/85 text-[#4A3E3D] hover:bg-cream-100 transition-all duration-300 cursor-pointer"
        title={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
        aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
      >
        {isFullscreen ? (
          <Minimize2 className="w-4 h-4 text-[#7A6A67]" />
        ) : (
          <Maximize2 className="w-4 h-4 text-[#7A6A67]" />
        )}
      </button>

      {/* Background Lullaby Music Toggle Button */}
      <button
        onClick={handleToggleMusic}
        className={`group flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-md border shadow-lg transition-all duration-300 cursor-pointer ${
          isPlaying
            ? 'bg-gold-400 text-white border-gold-300 shadow-gold-300/40 animate-pulse'
            : 'bg-white/85 text-[#4A3E3D] hover:bg-cream-100 border-gold-200/80 shadow-sm'
        }`}
        title={isPlaying ? 'Mute storybook music' : 'Play storybook music box'}
        aria-label={isPlaying ? 'Mute storybook music' : 'Play storybook music box'}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 animate-bounce" />
            <span className="text-xs font-serif font-semibold hidden md:inline">Music: On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-[#7A6A67]" />
            <span className="text-xs font-serif font-medium text-[#7A6A67] hidden md:inline">Lullaby Music</span>
          </>
        )}
      </button>
    </div>
  );
}
