import React, { useState } from 'react';
import { PERSON } from '../../data/birthdayContent';
import { FireworksCanvas } from '../FireworksCanvas';
import { ThemeIcon } from '../VectorIcons';

interface Level10FinaleProps {
  unlockedCount: number;
  totalBadges: number;
  onLaunchOverlayFireworks: (durationMs: number) => void;
  onFireworkLaunchSound: () => void;
  onFireworkBurstSound: () => void;
  onReplay: () => void;
}

export const Level10Finale: React.FC<Level10FinaleProps> = ({
  unlockedCount,
  totalBadges,
  onLaunchOverlayFireworks,
  onFireworkLaunchSound,
  onFireworkBurstSound,
  onReplay,
}) => {
  const [fireworksActive, setFireworksActive] = useState(false);
  const [triggerKey, setTriggerKey] = useState(0);

  const SHOW_DURATION_MS = 7000;

  const handleLaunchMore = () => {
    setFireworksActive(true);
    setTriggerKey((k) => k + 1);
    onLaunchOverlayFireworks(SHOW_DURATION_MS);
  };

  return (
    <section className="relative flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-2 overflow-hidden text-center">
      {/* FULL-SCREEN TOP-MOST OVERLAY FIREWORKS */}
      <FireworksCanvas
        active={fireworksActive}
        triggerKey={triggerKey}
        mode="overlay"
        durationMs={SHOW_DURATION_MS}
        onLaunchSound={onFireworkLaunchSound}
        onBurstSound={onFireworkBurstSound}
        onShowComplete={() => setFireworksActive(false)}
      />

      {/* Ambient Vector Celebratory Icons with Layered Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-amber-200/80">
        <span className="absolute left-[10%] top-[14%] animate-float-slow text-pink-300 drop-shadow-[0_0_12px_rgba(244,114,182,0.65)]">
          <ThemeIcon kind="balloon" className="w-7 h-7" />
        </span>
        <span className="absolute right-[12%] top-[16%] animate-float-slow text-fuchsia-300 drop-shadow-[0_0_12px_rgba(232,121,249,0.65)]" style={{ animationDelay: '-1.5s' }}>
          <ThemeIcon kind="butterfly" className="w-7 h-7" />
        </span>
        <span className="absolute left-[14%] bottom-[22%] animate-sparkle drop-shadow-[0_0_12px_rgba(255,224,138,0.75)]">
          <ThemeIcon kind="star" className="w-6 h-6" />
        </span>
        <span className="absolute right-[15%] bottom-[24%] animate-sparkle text-rose-300 drop-shadow-[0_0_12px_rgba(251,113,133,0.7)]" style={{ animationDelay: '-1s' }}>
          <ThemeIcon kind="heart" className="w-6 h-6" />
        </span>
      </div>

      {/* Main Celebration Card */}
      <div className="glass-glow-card relative z-10 w-full max-w-[min(92vw,44rem)] max-h-full overflow-y-auto overscroll-contain rounded-3xl bg-white/[0.08] backdrop-blur-xl px-4 py-4 sm:px-10 sm:py-8">
        <p className="text-xs sm:text-sm font-medium text-amber-200/90 mb-1.5 tabular-nums">
          Sweet {PERSON.age} · Badges: {unlockedCount} / {totalBadges}
        </p>

        <h1 className="font-display title-glow text-[clamp(1.7rem,1.3rem+1.8vw,3.1rem)] font-bold tracking-tight text-balance mb-1.5 sm:mb-2.5 bg-gradient-to-r from-pink-200 via-amber-200 to-fuchsia-200 bg-clip-text text-transparent">
          HAPPY BIRTHDAY!
        </h1>

        <p className="font-display title-glow italic text-lg sm:text-2xl text-pink-100 mb-3 sm:mb-5">
          {PERSON.fullName} ({PERSON.nickname})
        </p>

        <div className="font-bn text-xs sm:text-base text-pink-50/95 leading-relaxed space-y-2.5 sm:space-y-3 max-w-xl mx-auto mb-4 sm:mb-7">
          <p>
            তোমার ১৭তম জন্মদিনে মন থেকে দোয়া রইলো—তোমার জীবনে আসুক অফুরন্ত সুখ, দারুণ সফলতা আর
            নিখুঁত সুস্থতা। সামনে অপেক্ষা করুক সুন্দর সুন্দর অভিযান, মধুর স্মৃতি, অটুট আত্মবিশ্বাস আর
            একটা উজ্জ্বল ভবিষ্যৎ!
          </p>
          <p className="text-amber-200/90 text-xs sm:text-sm">
            Made with love by {PERSON.creator} · Happy Sweet 17, {PERSON.shortName}!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={handleLaunchMore}
            className="btn-glow-primary min-h-[44px] sm:min-h-[48px] px-7 py-2.5 sm:py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white font-semibold text-sm sm:text-base hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Launch more fireworks
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="btn-glow-soft min-h-[44px] sm:min-h-[48px] px-6 py-2.5 sm:py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-pink-100 font-medium text-sm sm:text-base transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            Play Again
          </button>
        </div>
      </div>
    </section>
  );
};
