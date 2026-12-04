import React from 'react';
import { Award, Map, Music, Volume2, VolumeX } from 'lucide-react';
import { LEVELS } from '../data/birthdayContent';
import type { LevelId } from '../types/birthday';
import { ThemeIcon } from './VectorIcons';

interface TopHudProps {
  currentLevel: LevelId;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onOpenMenu: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  currentLevel,
  musicEnabled,
  sfxEnabled,
  unlockedBadgesCount,
  totalBadgesCount,
  onToggleMusic,
  onToggleSfx,
  onOpenMenu,
}) => {
  const levelInfo = LEVELS.find((l) => l.id === currentLevel) ?? LEVELS[0];
  const progressPercent = Math.round((currentLevel / LEVELS.length) * 100);

  return (
    <header className="shrink-0 z-40 w-full backdrop-blur-xl bg-[#140a22]/85 border-b border-amber-200/20 shadow-[0_4px_24px_rgba(244,114,182,0.12)]">
      <div className="max-w-[min(96vw,78rem)] mx-auto px-2 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Left: Segmented Glowing Progress Bar & Pure-English Level Title */}
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open adventure map and achievements"
          className="flex items-center gap-2 min-h-[44px] px-1.5 sm:px-2.5 py-1 rounded-xl hover:bg-white/10 transition-colors cursor-pointer text-left min-w-0"
        >
          <Map className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-300 shrink-0 drop-shadow-[0_0_6px_rgba(244,114,182,0.65)]" />
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] sm:text-sm font-medium text-pink-50 whitespace-nowrap tabular-nums flex items-center gap-1 truncate">
              <ThemeIcon kind={levelInfo.iconKind} className="w-3.5 h-3.5 text-amber-300 shrink-0 drop-shadow-[0_0_6px_rgba(255,224,138,0.65)]" />
              <span>
                Level {currentLevel}/{LEVELS.length}
              </span>
              <span className="text-pink-200/55">·</span>
              <span className="truncate">{levelInfo.shortTitle}</span>
              <span className="hidden md:inline text-xs text-amber-200/85">
                ({progressPercent}%)
              </span>
            </span>

            {/* 10-Segment Progress Bar: completed segments glow gently, active segment has glowing pink-to-gold gradient */}
            <span className="flex items-center gap-[2px] w-28 sm:w-44 h-1.5 mt-1" aria-hidden="true">
              {LEVELS.map((lvl) => {
                const isActive = lvl.id === currentLevel;
                const isDone = lvl.id < currentLevel;
                return (
                  <span
                    key={lvl.id}
                    className={`flex-1 h-full rounded-full transition-all duration-500 ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300 shadow-[0_0_10px_rgba(255,224,138,0.85),0_0_6px_rgba(244,114,182,0.8)] scale-y-125'
                        : isDone
                        ? 'bg-pink-400/80 shadow-[0_0_6px_rgba(244,114,182,0.5)]'
                        : 'bg-white/15'
                    }`}
                  />
                );
              })}
            </span>
          </div>
        </button>

        {/* Right: Badges + SFX + Music (>=44px tap targets with soft glow) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="View achievement badges"
            className="min-w-[44px] min-h-[44px] px-2 sm:px-3 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-amber-200/20 btn-glow-soft flex items-center justify-center gap-1 text-[11px] sm:text-xs font-medium text-amber-200 transition-all cursor-pointer whitespace-nowrap tabular-nums"
          >
            <Award className="w-3.5 h-3.5" />
            <span>
              {unlockedBadgesCount}/{totalBadgesCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? 'Mute SFX' : 'Enable SFX'}
            title={sfxEnabled ? 'SFX ON' : 'SFX OFF'}
            className={`min-w-[44px] min-h-[44px] px-2 rounded-xl border btn-glow-soft flex items-center justify-center gap-1 transition-all cursor-pointer ${
              sfxEnabled
                ? 'bg-white/[0.07] border-pink-200/25 text-pink-100 hover:bg-white/14'
                : 'bg-white/[0.03] border-white/10 text-pink-200/40 hover:bg-white/10'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden lg:inline text-xs">SFX</span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? 'Mute Music' : 'Play Music'}
            title={musicEnabled ? 'Music ON' : 'Music OFF'}
            className={`min-w-[44px] min-h-[44px] px-2 sm:px-3 rounded-xl border flex items-center justify-center gap-1 text-xs font-medium transition-all cursor-pointer ${
              musicEnabled
                ? 'bg-pink-500/25 border-pink-300/45 text-pink-50 btn-glow-primary hover:bg-pink-500/35'
                : 'bg-white/[0.04] border-white/15 text-pink-200/50 btn-glow-soft hover:bg-white/10'
            }`}
          >
            <Music className={`w-4 h-4 ${musicEnabled ? 'animate-pulse text-amber-200' : 'opacity-50'}`} />
            <span className="hidden sm:inline">Music</span>
          </button>
        </div>
      </div>
    </header>
  );
};
