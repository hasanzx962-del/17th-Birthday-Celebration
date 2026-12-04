import React, { useMemo, useState } from 'react';
import { TREASURE_WISHES, toBanglaDigits } from '../../data/birthdayContent';
import { ThemeIcon } from '../VectorIcons';

interface Level7TreasureChestProps {
  onOpenChest: () => void;
  onNext: () => void;
}

type FilterKey = 'All' | 'Joy & Love' | 'Dreams & Growth' | 'Sweet 17';

const FacetedGemSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id="gemTop" x1="6" y1="6" x2="30" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF5C8" />
        <stop offset="45%" stopColor="#F9A8D4" />
        <stop offset="100%" stopColor="#C084FC" />
      </linearGradient>
      <filter id="gemGlow" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blurGold" />
        <feFlood floodColor="#FFE08A" floodOpacity="0.9" result="colorGold" />
        <feComposite in="colorGold" in2="blurGold" operator="in" result="glowGold" />
        <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="blurPink" />
        <feFlood floodColor="#F472B6" floodOpacity="0.5" result="colorPink" />
        <feComposite in="colorPink" in2="blurPink" operator="in" result="glowPink" />
        <feMerge>
          <feMergeNode in="glowPink" />
          <feMergeNode in="glowGold" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#gemGlow)">
      <polygon points="10,6 26,6 32,14 18,31 4,14" fill="url(#gemTop)" stroke="#FFE08A" strokeWidth="1.4" strokeLinejoin="round" />
      <polyline points="4,14 32,14" stroke="#FFF7DB" strokeWidth="1" opacity="0.85" />
      <polyline points="10,6 13,14 18,31 23,14 26,6" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.7" fill="none" />
      <path d="M29 4L30 7L33 8L30 9L29 12L28 9L25 8L28 7L29 4Z" fill="#FFE08A" />
    </g>
  </svg>
);

export const Level7TreasureChest: React.FC<Level7TreasureChestProps> = ({
  onOpenChest,
  onNext,
}) => {
  const [openingAnim, setOpeningAnim] = useState(false);
  const [opened, setOpened] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [filter, setFilter] = useState<FilterKey>('All');

  const handleOpen = () => {
    if (opened || openingAnim) return;
    setOpeningAnim(true);
    onOpenChest();
    window.setTimeout(() => {
      setOpened(true);
    }, 950);
  };

  const filteredWishes = useMemo(() => {
    if (filter === 'All') return TREASURE_WISHES;
    if (filter === 'Joy & Love') {
      return TREASURE_WISHES.filter((w) =>
        ['Joy', 'Love', 'Peace', 'Fun', 'Friendship', 'Comfort', 'Treats', 'Calm'].includes(
          w.category
        )
      );
    }
    if (filter === 'Dreams & Growth') {
      return TREASURE_WISHES.filter((w) =>
        [
          'Freedom',
          'Future',
          'Hope',
          'Confidence',
          'Wisdom',
          'Growth',
          'Victory',
          'Creativity',
          'Positivity',
          'Wishes',
        ].includes(w.category)
      );
    }
    return TREASURE_WISHES.filter((w) =>
      [
        'Magic',
        'Cute',
        'Celebrate',
        'Health',
        'Style',
        'Rhythm',
        'Sweetness',
        'Rare',
        'Serenity',
        'Glow',
        'Spark',
        'Always',
      ].includes(w.category)
    );
  }, [filter]);

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-2 text-center overflow-hidden">
      <div className="w-full max-w-[min(94vw,64rem)] h-full min-h-0 flex flex-col items-center justify-center">
        <div className="shrink-0 mb-2">
          <p className="text-[11px] sm:text-sm text-amber-200/85">
            Level 7 · Royal Treasure Chest
          </p>
          <h2 className="font-display title-glow text-[clamp(1.25rem,1.05rem+1.1vw,2.2rem)] font-semibold text-pink-50 leading-tight">
            {opened ? 'আয়েশার জন্য ৩০টি সোনালি শুভেচ্ছা' : 'Unlock the Magic Treasure Chest'}
          </h2>
        </div>

        {!opened ? (
          <div className="glass-glow-card w-full max-w-[min(90vw,30rem)] rounded-3xl bg-white/[0.06] backdrop-blur-xl px-5 py-5 sm:px-8 sm:py-7 flex flex-col items-center justify-center gap-4">
            {/* Royal Fantasy Treasure Chest Stage */}
            <div className="relative flex items-center justify-center">
              {/* Pulsing Golden Glow Behind Chest */}
              <div
                aria-hidden="true"
                className="absolute w-[clamp(10rem,34vw,15rem)] h-[clamp(8rem,28vw,12rem)] rounded-full bg-amber-400/30 blur-2xl animate-glow-pulse-slow pointer-events-none"
              />

              {/* Warm Golden Light Beam & Flying Coins/Gems with Glowing Trails on Open */}
              {openingAnim && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-36 h-40 -translate-y-12 bg-gradient-to-t from-amber-300/70 via-amber-200/30 to-transparent blur-md rounded-t-full transition-opacity duration-500" />
                  {/* Flying SVG Coins & Gems with Glowing Trails */}
                  <svg viewBox="0 0 24 24" className="absolute w-6 h-6 text-amber-300 animate-coin-left drop-shadow-[0_0_10px_rgba(255,224,138,0.95)]" fill="currentColor">
                    <circle cx="12" cy="12" r="9" stroke="#FFF5C8" strokeWidth="2" />
                    <circle cx="12" cy="22" r="1.8" fill="#FFE08A" opacity="0.7" />
                  </svg>
                  <svg viewBox="0 0 24 24" className="absolute w-7 h-7 text-pink-300 animate-coin-center drop-shadow-[0_0_12px_rgba(244,114,182,0.95)]" fill="currentColor">
                    <polygon points="12,3 21,10 12,21 3,10" stroke="#FFE08A" strokeWidth="1.5" />
                    <circle cx="12" cy="22.5" r="1.8" fill="#F9A8D4" opacity="0.75" />
                  </svg>
                  <svg viewBox="0 0 24 24" className="absolute w-6 h-6 text-amber-200 animate-coin-right drop-shadow-[0_0_10px_rgba(255,224,138,0.95)]" fill="currentColor">
                    <circle cx="12" cy="12" r="9" stroke="#FFE08A" strokeWidth="2" />
                    <circle cx="12" cy="22" r="1.8" fill="#FFE08A" opacity="0.7" />
                  </svg>
                </div>
              )}

              {/* Tiny Gold Sparkles & Light Rays Rising Slowly from Lock */}
              {!openingAnim && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                  <svg viewBox="0 0 24 24" className="absolute -top-2 left-1/3 w-3.5 h-3.5 text-[#FFE08A] animate-rise-fade" fill="currentColor">
                    <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    className="absolute top-2 right-1/3 w-3 h-3 text-[#F5B942] animate-rise-fade"
                    style={{ animationDelay: '1.1s' }}
                    fill="currentColor"
                  >
                    <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />
                  </svg>
                </div>
              )}

              <button
                type="button"
                onClick={handleOpen}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                aria-label="Open Royal Treasure Chest"
                className={`relative z-10 w-[clamp(11.5rem,42vw,16.5rem)] h-[clamp(9.5rem,34vw,13.5rem)] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-3xl overflow-visible ${
                  openingAnim
                    ? 'scale-105 transition-transform duration-300'
                    : hovered
                    ? 'animate-chest-shake'
                    : 'animate-chest-breathe'
                }`}
              >
                <svg viewBox="0 0 240 195" fill="none" className="w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)] drop-shadow-[0_0_24px_rgba(245,185,66,0.3)]">
                  <defs>
                    <filter id="chestGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur1" />
                      <feFlood floodColor="#FFE08A" floodOpacity="0.6" result="gold1" />
                      <feComposite in="gold1" in2="blur1" operator="in" result="glow1" />
                      <feMerge>
                        <feMergeNode in="glow1" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <linearGradient id="velvetBody" x1="30" y1="88" x2="210" y2="174" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#5B2A8C" />
                      <stop offset="55%" stopColor="#431B6E" />
                      <stop offset="100%" stopColor="#2E1050" />
                    </linearGradient>
                    <linearGradient id="velvetLid" x1="30" y1="24" x2="210" y2="92" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6D36A3" />
                      <stop offset="60%" stopColor="#4A1E7A" />
                      <stop offset="100%" stopColor="#2E1050" />
                    </linearGradient>
                    <linearGradient id="royalGold" x1="20" y1="20" x2="220" y2="180" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFE08A" />
                      <stop offset="45%" stopColor="#F5B942" />
                      <stop offset="100%" stopColor="#E0A52E" />
                    </linearGradient>
                    <linearGradient id="roseRim" x1="24" y1="24" x2="216" y2="88" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FBCFE8" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FFE08A" stopOpacity="0.4" />
                    </linearGradient>
                    <radialGradient id="heartGemGrad" cx="50%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#FFF5F8" />
                      <stop offset="45%" stopColor="#F472B6" />
                      <stop offset="100%" stopColor="#BE185D" />
                    </radialGradient>
                  </defs>

                  {/* Soft ground shadow */}
                  <ellipse cx="120" cy="176" rx="84" ry="11" fill="#090312" opacity="0.55" />

                  {/* Inner glowing cavity visible when lid opens */}
                  {openingAnim && (
                    <ellipse cx="120" cy="92" rx="80" ry="16" fill="#FFE08A" opacity="0.75" />
                  )}

                  {/* Chest Lower Velvet Body */}
                  <path
                    d="M32 90 H208 L200 162 C199 168 193 172 186 172 H54 C47 172 41 168 40 162 L32 90 Z"
                    fill="url(#velvetBody)"
                    stroke="url(#royalGold)"
                    strokeWidth="4.5"
                  />

                  {/* Subtle Vertical Velvet Rib Shading */}
                  <path d="M56 94 L60 168" stroke="#220A3D" strokeWidth="2" opacity="0.45" />
                  <path d="M184 94 L180 168" stroke="#220A3D" strokeWidth="2" opacity="0.45" />

                  {/* Ornate Gold Corner Plates & Vertical Straps */}
                  <path d="M32 90 H52 L56 172 H44 C41 172 39 169 39 165 L32 90 Z" fill="url(#royalGold)" opacity="0.95" />
                  <path d="M208 90 H188 L184 172 H196 C199 172 201 169 201 165 L208 90 Z" fill="url(#royalGold)" opacity="0.95" />
                  <rect x="74" y="92" width="12" height="78" fill="url(#royalGold)" opacity="0.92" />
                  <rect x="154" y="92" width="12" height="78" fill="url(#royalGold)" opacity="0.92" />

                  {/* Gold Trim Band along top of base */}
                  <rect x="28" y="86" width="184" height="10" rx="4" fill="url(#royalGold)" stroke="#FFF3C4" strokeWidth="1" />

                  {/* Rivets on Corner Plates */}
                  <circle cx="42" cy="106" r="2.2" fill="#FFF3C4" />
                  <circle cx="45" cy="154" r="2.2" fill="#FFF3C4" />
                  <circle cx="198" cy="106" r="2.2" fill="#FFF3C4" />
                  <circle cx="195" cy="154" r="2.2" fill="#FFF3C4" />

                  {/* Rounded Arched Lid (swings open smoothly on tap) */}
                  <g
                    style={{
                      transformOrigin: '120px 86px',
                      transform: openingAnim
                        ? 'translateY(-18px) rotate(-18deg) scaleY(0.86)'
                        : 'translateY(0px) rotate(0deg)',
                      transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <path
                      d="M30 86 C30 34, 210 34, 210 86 Z"
                      fill="url(#velvetLid)"
                      stroke="url(#royalGold)"
                      strokeWidth="4.5"
                    />
                    {/* Thin Rose-Gold Rim Highlight */}
                    <path
                      d="M36 82 C38 40, 202 40, 204 82"
                      stroke="url(#roseRim)"
                      strokeWidth="1.8"
                      fill="none"
                    />
                    {/* Lid Gold Straps */}
                    <path d="M74 86 C76 48, 86 44, 86 86 Z" fill="url(#royalGold)" />
                    <path d="M154 86 C154 44, 164 48, 166 86 Z" fill="url(#royalGold)" />
                    {/* Lid Arch Gold Crest */}
                    <path d="M110 42 Q120 34 130 42 L126 52 H114 Z" fill="url(#royalGold)" />
                  </g>

                  {/* Decorative Gold Lock Plate + Glowing Heart Gem */}
                  <g filter="url(#chestGlow)">
                    <path
                      d="M104 80 H136 V108 C136 119 120 126 120 126 C120 126 104 119 104 108 V80 Z"
                      fill="url(#royalGold)"
                      stroke="#FFF3C4"
                      strokeWidth="1.6"
                    />
                    {/* Glowing Heart-Shaped Gem in Center */}
                    <path
                      d="M120 96 C117.5 92.5, 112 93, 112 97.5 C112 102.5, 120 108, 120 108 C120 108, 128 102.5, 128 97.5 C128 93, 122.5 92.5, 120 96 Z"
                      fill="url(#heartGemGrad)"
                      stroke="#FFE08A"
                      strokeWidth="1"
                    />
                    <circle cx="116.5" cy="96.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </svg>
              </button>
            </div>

            <button
              type="button"
              onClick={handleOpen}
              disabled={openingAnim}
              className="btn-glow-primary min-h-[46px] px-7 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 text-white font-semibold text-sm sm:text-base hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 disabled:opacity-75"
            >
              <FacetedGemSvg className="w-5 h-5 shrink-0" />
              <span>Tap Chest to Open</span>
            </button>
          </div>
        ) : (
          <div className="w-full flex-1 min-h-0 flex flex-col items-center gap-2.5 overflow-hidden">
            <div className="w-full shrink-0 flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl bg-white/[0.06] border border-white/15">
                {(['All', 'Joy & Love', 'Dreams & Growth', 'Sweet 17'] as FilterKey[]).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`min-h-[44px] px-3 py-1 rounded-lg text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        filter === tab
                          ? 'bg-pink-500 text-white shadow-[0_0_12px_rgba(244,114,182,0.55)]'
                          : 'text-pink-100/80 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={onNext}
                className="btn-glow-primary min-h-[44px] px-6 py-2 rounded-2xl bg-gradient-to-r from-pink-500 to-amber-400 text-white font-semibold text-xs sm:text-sm hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                Continue to Birthday Cake
              </button>
            </div>

            {/* Internally scrollable 30-wishes grid so page never scrolls */}
            <div className="w-full flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 overflow-y-auto pr-1 pb-2 text-left">
              {filteredWishes.map((item) => (
                <article
                  key={item.id}
                  className="glass-glow-card rounded-2xl bg-white/[0.07] backdrop-blur-md p-3.5 hover:border-amber-200/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-bn text-sm font-semibold text-amber-200 flex items-center gap-1.5">
                      <ThemeIcon kind={item.iconKind} className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>{item.title}</span>
                    </h3>
                    <span className="font-bn text-xs text-pink-200/60 tabular-nums">
                      #{toBanglaDigits(item.id)}
                    </span>
                  </div>
                  <p className="font-bn text-xs sm:text-sm text-pink-50/92 leading-relaxed">
                    {item.wish}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
