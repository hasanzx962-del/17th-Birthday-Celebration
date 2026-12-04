import React from 'react';
import { HelpCircle, Lock, X } from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  LEVELS,
  MOOD_META,
  PERSON,
  toBanglaDigits,
} from '../data/birthdayContent';
import type { LevelId, MeowMood } from '../types/birthday';
import { ThemeIcon } from './VectorIcons';

interface AchievementsModalProps {
  open: boolean;
  onClose: () => void;
  currentLevel: LevelId;
  highestLevel: LevelId;
  unlockedIds: string[];
  meowMood: MeowMood;
  onJumpLevel: (level: LevelId) => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  open,
  onClose,
  currentLevel,
  highestLevel,
  unlockedIds,
  meowMood,
  onJumpLevel,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Adventure map and achievements"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[min(94vw,42rem)] max-h-[85dvh] overflow-y-auto rounded-3xl bg-[#1c0f2d]/95 border glass-glow-card p-5 sm:p-6 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-pink-50 title-glow">
              {PERSON.shortName}&apos;s Adventure Map
            </h2>
            <p className="text-xs text-pink-200/75 mt-0.5 flex items-center gap-1.5">
              <span>Mood:</span>
              <ThemeIcon kind={MOOD_META[meowMood].iconKind} className="w-3.5 h-3.5 text-amber-300" />
              <span>{MOOD_META[meowMood].label}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 btn-glow-soft flex items-center justify-center text-pink-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unlocked Levels Quick Jump (10 Levels) */}
        <h3 className="text-xs font-semibold uppercase tracking-wider text-pink-200/70 mb-2">
          Story Levels
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          {LEVELS.map((lvl) => {
            const unlocked = lvl.id <= highestLevel;
            const active = lvl.id === currentLevel;
            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  onJumpLevel(lvl.id);
                  onClose();
                }}
                className={`min-h-[46px] px-2.5 py-2 rounded-xl border text-xs font-medium flex flex-col items-center justify-center gap-1 transition-all ${
                  active
                    ? 'bg-pink-500/30 border-amber-200/55 text-white btn-glow-primary'
                    : unlocked
                    ? 'bg-white/[0.06] border-white/15 text-pink-100 hover:bg-white/12 btn-glow-soft cursor-pointer'
                    : 'bg-white/[0.02] border-white/5 text-white/30 cursor-not-allowed'
                }`}
              >
                {unlocked ? (
                  <ThemeIcon kind={lvl.iconKind} className="w-4 h-4 text-amber-200" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-white/35" />
                )}
                <span className="truncate max-w-full">
                  {lvl.id}. {lvl.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Achievement Badges */}
        <h3 className="text-xs font-semibold uppercase tracking-wider text-pink-200/80 mb-2 tabular-nums">
          Unlocked Badges ({unlockedIds.length} / {ACHIEVEMENTS_LIST.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ACHIEVEMENTS_LIST.map((badge) => {
            const isUnlocked = unlockedIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-3 flex items-start gap-3 ${
                  isUnlocked
                    ? 'bg-amber-400/10 border-amber-200/35 shadow-[0_0_16px_rgba(245,185,66,0.16)]'
                    : 'bg-white/[0.03] border-white/10 opacity-60'
                }`}
              >
                <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-amber-200">
                  {isUnlocked ? (
                    <ThemeIcon kind={badge.iconKind} className="w-5 h-5" />
                  ) : (
                    <HelpCircle className="w-4 h-4 text-pink-200/60" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-pink-50">
                    {isUnlocked || !badge.secret ? badge.title : 'Secret Meow Badge'}
                  </p>
                  <p className="font-bn text-xs text-pink-100/80 leading-snug mt-0.5">
                    {isUnlocked
                      ? badge.description
                      : badge.secret
                      ? 'মিউ-কে আদর করে দেখো কী হয়!'
                      : badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
