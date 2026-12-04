import React, { useEffect, useState } from 'react';
import { PERSON, SECRET_LETTER_PARAGRAPHS } from '../../data/birthdayContent';
import { ThemeIcon } from '../VectorIcons';

interface Level9SecretLetterProps {
  onOpenEnvelope: () => void;
  onNext: () => void;
}

const FULL_TEXT = SECRET_LETTER_PARAGRAPHS.join('\n\n');

export const Level9SecretLetter: React.FC<Level9SecretLetterProps> = ({
  onOpenEnvelope,
  onNext,
}) => {
  const [opened, setOpened] = useState(false);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (!opened) return;
    if (charCount >= FULL_TEXT.length) return;
    const timer = window.setTimeout(() => {
      setCharCount((c) => Math.min(FULL_TEXT.length, c + 3));
    }, 24);
    return () => window.clearTimeout(timer);
  }, [opened, charCount]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    onOpenEnvelope();
  };

  const isTypingDone = charCount >= FULL_TEXT.length;
  const visibleParagraphs = FULL_TEXT.slice(0, charCount).split('\n\n');

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-2 text-center overflow-hidden">
      <div className="w-full max-w-[min(94vw,44rem)] h-full min-h-0 flex flex-col items-center justify-center">
        <div className="shrink-0 mb-2 sm:mb-3">
          <p className="text-[11px] sm:text-sm text-pink-200/80 mb-0.5">
            Level 9 · Secret Letter
          </p>
          <h2 className="font-display title-glow text-[clamp(1.3rem,1.05rem+1.1vw,2.2rem)] font-semibold text-pink-50 leading-tight">
            A Heartfelt Letter for Ayesha
          </h2>
        </div>

        {!opened ? (
          <div className="relative flex flex-col items-center gap-4 my-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 w-56 h-36 rounded-full bg-pink-400/25 blur-2xl animate-glow-pulse-slow"
            />
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Open sealed birthday envelope"
              className="group relative w-[clamp(14rem,54vw,18rem)] h-[clamp(9.5rem,36vw,12rem)] rounded-2xl bg-gradient-to-br from-rose-100 via-pink-100 to-amber-50 shadow-[0_24px_54px_rgba(0,0,0,0.5),0_0_28px_rgba(244,114,182,0.35)] border border-white/70 flex items-center justify-center animate-float-gentle cursor-pointer hover:scale-105 active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              <svg viewBox="0 0 280 180" className="absolute inset-0 w-full h-full">
                <polygon points="0,0 140,100 280,0" fill="#fbcfe8" opacity="0.85" />
                <polygon points="0,180 140,86 280,180" fill="#fce7f3" opacity="0.95" />
              </svg>
              <span className="relative z-10 w-13 h-13 rounded-full bg-gradient-to-br from-rose-500 to-pink-700 border-2 border-amber-200/80 shadow-[0_0_18px_rgba(244,114,182,0.7)] flex items-center justify-center text-amber-100">
                <ThemeIcon kind="heart" className="w-6 h-6 drop-shadow-[0_0_8px_rgba(255,224,138,0.85)]" />
              </span>
              <span className="absolute bottom-3 text-xs font-medium text-rose-800/85">
                For: {PERSON.fullName}
              </span>
            </button>

            <button
              type="button"
              onClick={handleOpen}
              className="btn-glow-primary min-h-[46px] px-7 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bn font-semibold text-sm sm:text-base hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
            >
              খামটি খোলো
            </button>
          </div>
        ) : (
          <div className="w-full flex-1 min-h-0 flex flex-col items-center gap-2.5 overflow-hidden">
            <article className="glass-glow-card w-full flex-1 min-h-0 flex flex-col rounded-3xl bg-[#fff7fb]/[0.09] backdrop-blur-xl overflow-hidden text-left">
              <div className="shrink-0 px-5 py-3 sm:px-7 sm:py-3.5 border-b border-pink-200/15 flex items-center justify-between gap-2 bg-white/[0.03]">
                <span className="text-xs sm:text-sm font-semibold text-amber-200">
                  For: {PERSON.fullName}
                </span>
                <ThemeIcon kind="letter" className="w-4 h-4 text-pink-300 shrink-0" />
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 sm:px-7 sm:py-5 space-y-3.5 font-bn text-[13px] sm:text-base text-pink-50/95 leading-[1.72]">
                {visibleParagraphs.map((para, idx) => {
                  const isLast = idx === visibleParagraphs.length - 1;
                  return (
                    <p key={idx} className="whitespace-pre-line">
                      {para}
                      {isLast && !isTypingDone && (
                        <span className="inline-block w-0.5 h-4 bg-pink-300 ml-0.5 animate-pulse align-middle" />
                      )}
                    </p>
                  );
                })}
              </div>
            </article>

            <div className="shrink-0 flex flex-wrap items-center justify-center gap-2.5 pb-1">
              {!isTypingDone && (
                <button
                  type="button"
                  onClick={() => setCharCount(FULL_TEXT.length)}
                  className="btn-glow-soft min-h-[44px] px-5 py-2 rounded-2xl bg-white/10 hover:bg-white/15 text-xs sm:text-sm font-medium text-pink-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reveal All
                </button>
              )}

              {isTypingDone && (
                <button
                  type="button"
                  onClick={onNext}
                  className="btn-glow-primary min-h-[46px] px-7 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white font-semibold text-sm sm:text-base hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  Continue to Final Celebration
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
