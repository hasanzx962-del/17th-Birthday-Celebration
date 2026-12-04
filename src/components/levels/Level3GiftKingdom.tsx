import React, { useState } from 'react';
import { GIFT_WISHES, toBanglaDigits } from '../../data/birthdayContent';
import { ThemeIcon } from '../VectorIcons';

interface Level3GiftKingdomProps {
  onGiftOpen: (giftIndex: number) => void;
  onAllOpened: () => void;
  onNext: () => void;
}

export const Level3GiftKingdom: React.FC<Level3GiftKingdomProps> = ({
  onGiftOpen,
  onAllOpened,
  onNext,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpened, setIsOpened] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const gift = GIFT_WISHES[currentIndex];
  const isLastGift = currentIndex === GIFT_WISHES.length - 1;

  const handleOpenBox = () => {
    if (isOpened || isTransitioning) return;
    setIsOpened(true);
    onGiftOpen(currentIndex);
    if (isLastGift) {
      onAllOpened();
    }
  };

  const handleNextGift = () => {
    if (isTransitioning) return;
    if (isLastGift) {
      onNext();
      return;
    }

    setIsTransitioning(true);
    window.setTimeout(() => {
      setIsOpened(false);
      setCurrentIndex((prev) => prev + 1);
      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 60);
    }, 260);
  };

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-1.5 overflow-hidden text-center">
      <div className="mb-1.5 sm:mb-3 shrink-0">
        <p className="font-bn text-xs sm:text-sm font-medium text-pink-200/85 tabular-nums">
          উপহার {toBanglaDigits(currentIndex + 1)} / {toBanglaDigits(GIFT_WISHES.length)}
        </p>
        <h2 className="font-display text-[clamp(1.35rem,1.1rem+1.1vw,2.2rem)] font-semibold text-pink-50 title-glow leading-tight">
          Gift Kingdom
        </h2>
      </div>

      <div
        className={`w-full max-w-[min(92vw,30rem)] flex flex-col items-center transition-all duration-300 ${
          isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <div className="relative flex items-center justify-center my-1 sm:my-2">
          {/* Vector Sparkles & Hearts Burst */}
          {isOpened && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-amber-200 drop-shadow-[0_0_8px_rgba(255,224,138,0.8)]">
              <span className="absolute -top-5 -left-6 animate-bounce text-pink-300">
                <ThemeIcon kind="heart" className="w-5 h-5" />
              </span>
              <span className="absolute -top-6 right-0 animate-ping text-amber-200">
                <ThemeIcon kind="sparkle" className="w-5 h-5" />
              </span>
              <span className="absolute -top-3 -right-7 animate-bounce text-fuchsia-300" style={{ animationDelay: '0.15s' }}>
                <ThemeIcon kind="star" className="w-4 h-4" />
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleOpenBox}
            disabled={isOpened}
            aria-label={isOpened ? `Opened ${gift.title}` : `Tap to open Gift ${currentIndex + 1}`}
            className={`relative w-32 h-28 sm:w-40 sm:h-36 flex flex-col items-center justify-end focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded-2xl cursor-pointer disabled:cursor-default drop-shadow-[0_0_18px_rgba(244,114,182,0.42)] ${
              !isOpened ? 'animate-float-gentle hover:scale-105 active:scale-95 transition-transform' : ''
            }`}
          >
            <div
              className={`absolute top-2 z-10 text-amber-200 drop-shadow-[0_0_12px_rgba(255,224,138,0.85)] transition-all duration-500 ${
                isOpened
                  ? '-translate-y-4 opacity-100 scale-125'
                  : 'translate-y-4 opacity-0 scale-50'
              }`}
            >
              <ThemeIcon kind={gift.iconKind} className="w-9 h-9" />
            </div>

            <div
              className={`relative z-20 w-[108%] h-7 sm:h-8 rounded-xl bg-gradient-to-r ${gift.boxColor} border border-white/30 shadow-lg transition-all duration-500 ease-out ${
                isOpened
                  ? '-translate-y-7 -rotate-18 -translate-x-2 opacity-90'
                  : 'translate-y-1 rotate-0'
              }`}
              style={{ transformOrigin: 'left bottom' }}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-0.5">
                <span className={`w-4 h-3.5 rounded-full ${gift.ribbonColor} -rotate-12 shadow-sm`} />
                <span className={`w-2.5 h-2.5 rounded-full ${gift.ribbonColor} shadow-sm`} />
                <span className={`w-4 h-3.5 rounded-full ${gift.ribbonColor} rotate-12 shadow-sm`} />
              </div>
              <div className={`w-4 h-full mx-auto ${gift.ribbonColor} opacity-90`} />
            </div>

            <div
              className={`relative z-10 w-full h-20 sm:h-24 rounded-b-2xl rounded-t-md bg-gradient-to-br ${gift.boxColor} border border-white/25 shadow-2xl ${gift.accentGlow} flex items-center justify-center overflow-hidden`}
            >
              <div className={`w-4 h-full ${gift.ribbonColor} opacity-90`} />
              <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-3.5 ${gift.ribbonColor} opacity-80`} />
            </div>
          </button>
        </div>

        {!isOpened ? (
          <div className="mt-3">
            <button
              type="button"
              onClick={handleOpenBox}
              className="min-h-[44px] px-6 py-2.5 rounded-2xl bg-white/10 hover:bg-white/16 border border-amber-200/35 btn-glow-soft font-bn text-sm sm:text-base font-medium text-pink-100 transition-all active:scale-95 cursor-pointer"
            >
              উপহার #{toBanglaDigits(currentIndex + 1)} খোলো
            </button>
          </div>
        ) : (
          <div className="mt-2 sm:mt-3 w-full flex flex-col items-center gap-3">
            <div className="w-full rounded-2xl bg-white/[0.09] backdrop-blur-xl border glass-glow-card px-4 py-3.5 sm:px-6 sm:py-4">
              <h3 className="font-display text-base sm:text-xl font-semibold text-amber-200 title-glow mb-1 flex items-center justify-center gap-2">
                <ThemeIcon kind={gift.iconKind} className="w-4 h-4 text-amber-200" />
                <span>{gift.title}</span>
              </h3>
              <p className="font-bn text-xs sm:text-[15px] text-pink-50/95 leading-relaxed">
                {gift.wish}
              </p>
            </div>

            <button
              type="button"
              onClick={handleNextGift}
              className="min-h-[46px] px-7 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-amber-400 text-white font-semibold text-sm sm:text-base btn-glow-primary hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              {isLastGift ? 'Continue' : 'Next'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
