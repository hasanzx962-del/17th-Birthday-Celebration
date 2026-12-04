import React, { useState } from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import { MOOD_META } from '../data/birthdayContent';
import type { MeowMood } from '../types/birthday';
import { ThemeIcon } from './VectorIcons';

interface MeowCompanionProps {
  mood: MeowMood;
  message: string;
  hintMessage: string;
  onPet: () => void;
  onMoodSelect: (mood: MeowMood) => void;
  petCount: number;
}

const MOOD_GLOW: Record<MeowMood, string> = {
  happy: 'drop-shadow-[0_0_8px_rgba(255,224,138,0.45)] drop-shadow-[0_0_18px_rgba(244,114,182,0.5)]',
  excited: 'drop-shadow-[0_0_8px_rgba(255,224,138,0.6)] drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]',
  curious: 'drop-shadow-[0_0_8px_rgba(196,181,253,0.5)] drop-shadow-[0_0_18px_rgba(129,140,248,0.5)]',
  proud: 'drop-shadow-[0_0_8px_rgba(255,224,138,0.55)] drop-shadow-[0_0_18px_rgba(251,146,60,0.48)]',
  cozy: 'drop-shadow-[0_0_8px_rgba(249,168,212,0.45)] drop-shadow-[0_0_18px_rgba(192,132,252,0.45)]',
};

const MOOD_OPTIONS: MeowMood[] = ['happy', 'excited', 'curious', 'proud', 'cozy'];

export const MeowCompanion: React.FC<MeowCompanionProps> = ({
  mood,
  message,
  hintMessage,
  onPet,
  onMoodSelect,
  petCount,
}) => {
  const [showMoodPicker, setShowMoodPicker] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleCatTap = () => {
    setBounce(true);
    setShowHint(false);
    onPet();
    window.setTimeout(() => setBounce(false), 380);
  };

  const displayedText = showHint ? hintMessage : message;

  return (
    <aside
      aria-label="Meow birthday guide"
      className="relative shrink-0 z-30 w-full landscape:max-lg:w-56 landscape:max-lg:h-full bg-[#150b24]/82 backdrop-blur-md border-t landscape:max-lg:border-t-0 landscape:max-lg:border-l border-amber-200/20 px-2 py-1.5 sm:px-5 sm:py-2 select-none shadow-[0_-6px_26px_rgba(244,114,182,0.1)]"
    >
      {/* Tucked Mood Picker Popover (stays out of the way until tapped) */}
      {showMoodPicker && (
        <div className="absolute bottom-full right-3 mb-2 p-1.5 rounded-2xl bg-[#1f1230]/95 border border-amber-200/35 glass-glow-card backdrop-blur-md flex flex-wrap items-center gap-1 z-50">
          {MOOD_OPTIONS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                onMoodSelect(m);
                setShowMoodPicker(false);
              }}
              className={`min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                mood === m
                  ? 'bg-pink-500/35 text-white ring-1 ring-amber-200/60 btn-glow-primary'
                  : 'text-pink-100/85 hover:bg-white/10 btn-glow-soft'
              }`}
            >
              <ThemeIcon kind={MOOD_META[m].iconKind} className="w-3.5 h-3.5 text-amber-200" />
              <span>{MOOD_META[m].label}</span>
            </button>
          ))}
        </div>
      )}

      <div className="max-w-[min(96vw,56rem)] mx-auto flex flex-row landscape:max-lg:flex-col items-center justify-center gap-1.5 sm:gap-3 h-full">
        {/* Compact Glowing Anime Cat SVG on the left */}
        <button
          type="button"
          onClick={handleCatTap}
          aria-label="Pet Meow companion"
          className={`relative shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-full transition-transform duration-200 cursor-pointer w-12 h-12 sm:w-15 sm:h-15 flex items-center justify-center ${
            bounce ? '-translate-y-1.5 scale-105' : 'hover:scale-105 active:scale-95'
          }`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-pink-400/20 blur-md animate-glow-pulse-slow pointer-events-none"
          />
          <svg
            viewBox="0 0 120 120"
            className={`relative z-10 w-full h-full ${MOOD_GLOW[mood]} transition-all duration-500`}
          >
            <path
              d="M25 88 C 8 84, 6 60, 20 56 C 28 54, 29 64, 22 68 C 16 72, 18 82, 30 84"
              fill="#fff7fb"
              stroke="#f9a8d4"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-cat-tail"
            />
            <ellipse cx="60" cy="86" rx="28" ry="22" fill="#fff7fb" stroke="#f9a8d4" strokeWidth="2.2" />
            <ellipse cx="60" cy="88" rx="16" ry="13" fill="#ffe4ef" opacity="0.7" />
            <path d="M39 71 Q60 79 81 71" fill="none" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
            <circle cx="60" cy="76" r="4.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
            <g className="animate-cat-ear">
              <path d="M27 42 L22 14 L46 28 Z" fill="#fff7fb" stroke="#f9a8d4" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M29 37 L26 20 L41 29 Z" fill="#fbcfe8" />
            </g>
            <path d="M93 42 L98 14 L74 28 Z" fill="#fff7fb" stroke="#f9a8d4" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M91 37 L94 20 L79 29 Z" fill="#fbcfe8" />
            {mood === 'proud' && (
              <path
                d="M46 24 L50 12 L60 19 L70 12 L74 24 Z"
                fill="#fbbf24"
                stroke="#fde68a"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            )}
            <ellipse
              cx="60"
              cy="49"
              rx="32"
              ry="26"
              fill="#fff7fb"
              stroke="#f9a8d4"
              strokeWidth="2.2"
              transform={mood === 'curious' ? 'rotate(-5 60 49)' : undefined}
            />
            <path d="M56 26 L56 32 M60 25 L60 33 M64 26 L64 32" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <ellipse cx="38" cy="55" rx="6" ry="3.2" fill="#f472b6" opacity="0.45" />
            <ellipse cx="82" cy="55" rx="6" ry="3.2" fill="#f472b6" opacity="0.45" />
            {mood === 'cozy' ? (
              <>
                <path d="M40 48 Q46 42 52 48" fill="none" stroke="#3b1d4a" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M68 48 Q74 42 80 48" fill="none" stroke="#3b1d4a" strokeWidth="2.6" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx="46" cy="48" rx="6" ry="6.8" fill="#2e1640" />
                <ellipse cx="74" cy="48" rx="6" ry="6.8" fill="#2e1640" />
                <circle cx="44" cy="45.5" r="2.3" fill="#ffffff" />
                <circle cx="72" cy="45.5" r="2.3" fill="#ffffff" />
                <circle cx="48" cy="50.5" r="1.1" fill={mood === 'excited' ? '#fde047' : '#fbcfe8'} />
                <circle cx="76" cy="50.5" r="1.1" fill={mood === 'excited' ? '#fde047' : '#fbcfe8'} />
              </>
            )}
            <polygon points="58,53 62,53 60,55.5" fill="#fb7185" />
            <path d="M54 57 Q57 60 60 56.5 Q63 60 66 57" fill="none" stroke="#4c1d59" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M24 49 L35 51 M23 55 L35 55" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M96 49 L85 51 M97 55 L85 55" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <ellipse cx="47" cy={mood === 'excited' ? 92 : 98} rx="6.5" ry="5" fill="#fff7fb" stroke="#f9a8d4" strokeWidth="2" />
            <ellipse cx="73" cy={mood === 'excited' ? 92 : 98} rx="6.5" ry="5" fill="#fff7fb" stroke="#f9a8d4" strokeWidth="2" />
          </svg>
        </button>

        {/* Glowing Speech Bubble — 2–3 lines compact, tap to expand */}
        <div
          onClick={() => setExpanded((e) => !e)}
          className="flex-1 min-w-0 rounded-2xl bg-[#201134]/92 border border-amber-200/35 px-3 py-1.5 sm:px-4 sm:py-2 text-left cursor-pointer shadow-[0_0_16px_rgba(244,114,182,0.2),inset_0_1px_0_rgba(255,245,200,0.16)]"
        >
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <span className="text-[10px] sm:text-xs font-semibold text-pink-300 truncate">
              Meow · {MOOD_META[mood].label}
              {petCount > 0 ? ` · Pets: ${petCount}` : ''}
            </span>
          </div>

          <p
            className={`font-bn text-[11px] sm:text-[13px] text-pink-50/95 leading-snug ${
              expanded ? 'max-h-[4.6rem] overflow-y-auto' : 'line-clamp-2'
            }`}
          >
            {displayedText}
          </p>
        </div>

        {/* >=44px Tap-Target Hint & Mood Buttons */}
        <div className="flex flex-row landscape:max-lg:flex-row items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className={`min-w-[44px] min-h-[44px] px-2 sm:px-2.5 rounded-xl border btn-glow-soft flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs font-medium transition-all cursor-pointer ${
              showHint
                ? 'bg-amber-400/25 border-amber-200/45 text-amber-100'
                : 'bg-white/[0.07] border-pink-200/20 text-pink-100 hover:bg-white/14'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Hint</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMoodPicker((v) => !v)}
            className={`min-w-[44px] min-h-[44px] px-2 sm:px-2.5 rounded-xl border btn-glow-soft flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs font-medium transition-all cursor-pointer ${
              showMoodPicker
                ? 'bg-pink-500/30 border-amber-200/45 text-amber-100'
                : 'bg-white/[0.07] border-pink-200/20 text-amber-200 hover:bg-white/14'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Mood</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
