import { useCallback, useEffect, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { AchievementsModal } from './components/AchievementsModal';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { LoadingScreen } from './components/LoadingScreen';
import { MeowCompanion } from './components/MeowCompanion';
import { TopHud } from './components/TopHud';
import { Level1Welcome } from './components/levels/Level1Welcome';
import { Level2MagicDoor } from './components/levels/Level2MagicDoor';
import { Level3GiftKingdom } from './components/levels/Level3GiftKingdom';
import { Level4ButterflyChallenge } from './components/levels/Level4ButterflyChallenge';
import { Level5BalloonWorld } from './components/levels/Level5BalloonWorld';
import { Level6StarCollection } from './components/levels/Level6StarCollection';
import { Level7TreasureChest } from './components/levels/Level7TreasureChest';
import { Level8BirthdayCake } from './components/levels/Level8BirthdayCake';
import { Level9SecretLetter } from './components/levels/Level9SecretLetter';
import { Level10Finale } from './components/levels/Level10Finale';
import {
  ACHIEVEMENTS_LIST,
  LEVELS,
  MOOD_META,
  toBanglaDigits,
} from './data/birthdayContent';
import type { LevelId, MeowMood } from './types/birthday';

export function App() {
  const [loading, setLoading] = useState(true);
  const [currentLevel, setCurrentLevel] = useState<LevelId>(1);
  const [highestLevel, setHighestLevel] = useState<LevelId>(1);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const [meowMood, setMeowMood] = useState<MeowMood>('happy');
  const [meowMessage, setMeowMessage] = useState<string>(LEVELS[0].meowHint);
  const [petCount, setPetCount] = useState(0);

  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [badgeToast, setBadgeToast] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeLevelMeta = LEVELS.find((l) => l.id === currentLevel) ?? LEVELS[0];

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleFirstTap = () => {
      soundEngine.unlockAndStartBgm();
      window.removeEventListener('pointerdown', handleFirstTap);
      window.removeEventListener('keydown', handleFirstTap);
    };
    window.addEventListener('pointerdown', handleFirstTap, { passive: true });
    window.addEventListener('keydown', handleFirstTap, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstTap);
      window.removeEventListener('keydown', handleFirstTap);
    };
  }, []);

  const unlockBadge = useCallback((badgeId: string) => {
    setUnlockedBadges((prev) => {
      if (prev.includes(badgeId)) return prev;
      const found = ACHIEVEMENTS_LIST.find((b) => b.id === badgeId);
      if (found) {
        setBadgeToast(`New Badge Unlocked: ${found.title}`);
        window.setTimeout(() => setBadgeToast(null), 3200);
      }
      return [...prev, badgeId];
    });
  }, []);

  const goToLevel = useCallback((nextId: LevelId) => {
    soundEngine.unlockAndStartBgm();
    if (nextId !== 8) {
      soundEngine.stopSpecialSong();
    }
    soundEngine.playSoftTap();
    setCurrentLevel(nextId);
    setHighestLevel((prev) => (nextId > prev ? nextId : prev));

    const meta = LEVELS.find((l) => l.id === nextId);
    if (meta) {
      setMeowMood(meta.defaultMood);
      setMeowMessage(meta.meowHint);
    }
  }, []);

  const handleToggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    soundEngine.setMusicEnabled(next);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playSoftTap();
  };

  const handlePetMeow = () => {
    soundEngine.unlockAndStartBgm();
    soundEngine.playSoftMeow(false);
    const nextCount = petCount + 1;
    setPetCount(nextCount);

    const moods: MeowMood[] = ['happy', 'excited', 'curious', 'proud', 'cozy'];
    const nextMood = moods[nextCount % moods.length];
    setMeowMood(nextMood);

    const lines = MOOD_META[nextMood].reactionLines;
    setMeowMessage(lines[nextCount % lines.length]);

    if (nextCount >= 5) {
      unlockBadge('meow_bestie');
    }
  };

  const handleMoodSelect = (mood: MeowMood) => {
    soundEngine.playSoftTap();
    setMeowMood(mood);
    setMeowMessage(MOOD_META[mood].reactionLines[0]);
  };

  const handleReplay = () => {
    soundEngine.playSparkleChime(0);
    goToLevel(1);
  };

  return (
    <div className="app-viewport relative w-full flex flex-col text-pink-50 overflow-hidden">
      <LoadingScreen visible={loading} />

      <AmbientBackdrop mood={meowMood} levelId={currentLevel} />

      {/* Top Zone: Compact HUD */}
      <TopHud
        currentLevel={currentLevel}
        musicEnabled={musicEnabled}
        sfxEnabled={sfxEnabled}
        unlockedBadgesCount={unlockedBadges.length}
        totalBadgesCount={ACHIEVEMENTS_LIST.length}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onOpenMenu={() => {
          soundEngine.playSoftTap();
          setMenuOpen(true);
        }}
      />

      {badgeToast && (
        <div
          role="status"
          className="fixed top-14 left-1/2 -translate-x-1/2 z-[70] px-4 py-2 rounded-2xl bg-[#27123d]/95 border glass-glow-card text-xs sm:text-sm font-medium text-amber-100 whitespace-nowrap"
        >
          {badgeToast}
        </div>
      )}

      {/* Middle + Bottom/Side Flex Shell: Guarantees one-screen fit & zero Meow overlap */}
      <div className="flex-1 min-h-0 w-full flex flex-col landscape:max-lg:flex-row overflow-hidden">
        <main className="flex-1 min-h-0 w-full max-w-[min(96vw,78rem)] mx-auto flex flex-col items-center justify-center overflow-hidden">
          {currentLevel === 1 && (
            <Level1Welcome
              onStart={() => {
                soundEngine.unlockAndStartBgm();
                soundEngine.playSparkleChime(2);
                goToLevel(2);
              }}
              onSecretMoonFound={() => {
                soundEngine.playSparkleChime(4);
                setMeowMood('excited');
                setMeowMessage('বাহ! তুমি তানজিমের লুকানো গোপন তারাটা খুঁজে পেয়েছো!');
              }}
            />
          )}

          {currentLevel === 2 && (
            <Level2MagicDoor
              onUnlockClickSound={() => soundEngine.playPortalUnlockClick()}
              onDoorOpened={() => {
                setMeowMood('happy');
                setMeowMessage('জাদুর দরজা খুলে গেছে! শুভ ১৭তম জন্মদিন আয়েশা!');
                unlockBadge('door_opener');
              }}
              onNext={() => goToLevel(3)}
            />
          )}

          {currentLevel === 3 && (
            <Level3GiftKingdom
              onGiftOpen={(idx) => {
                soundEngine.playSparkleChime(idx);
                setMeowMood(idx % 2 === 0 ? 'excited' : 'happy');
                setMeowMessage('পরের উপহারটা দেখতে নিচের বোতামে ট্যাপ করো।');
              }}
              onAllOpened={() => {
                unlockBadge('gift_unwrapper');
                setMeowMood('proud');
                setMeowMessage('১০টা উপহারই খোলা শেষ! এবার সামনের ধাপে চলো।');
              }}
              onNext={() => goToLevel(4)}
            />
          )}

          {currentLevel === 4 && (
            <Level4ButterflyChallenge
              onCatch={(count) => {
                if (count >= 7) {
                  setMeowMood('excited');
                  setMeowMessage('দারুণ খেলেছো আয়েশা! সবগুলো প্রজাপতি ধরে ফেলেছো!');
                }
              }}
              onFireworkPop={() => soundEngine.playButterflyFireworkPop()}
              onComplete={() => unlockBadge('butterfly_whisperer')}
              onNext={() => goToLevel(5)}
            />
          )}

          {currentLevel === 5 && (
            <Level5BalloonWorld
              onPop={(count) => {
                soundEngine.playSoftPop();
                if (count === 6) {
                  setMeowMood('excited');
                  setMeowMessage('দারুণ! বেলুনগুলো ফাটানো হলো, চলো এবার রাতের আকাশে যাই!');
                }
              }}
              onNext={() => goToLevel(6)}
            />
          )}

          {currentLevel === 6 && (
            <Level6StarCollection
              onStarCollect={(count) => {
                soundEngine.playSparkleChime(count);
                if (count < 5) {
                  setMeowMood('curious');
                }
              }}
              onCollectAll={() => {
                unlockBadge('sky_collector');
                setMeowMood('proud');
                setMeowMessage('৫টা তারাই জ্বলজ্বল করছে! এবার সোনালি সিন্দুক খোলার পালা!');
              }}
              onNext={() => goToLevel(7)}
            />
          )}

          {currentLevel === 7 && (
            <Level7TreasureChest
              onOpenChest={() => {
                soundEngine.playSparkleChime(3);
                setMeowMood('proud');
                setMeowMessage('৩০টা শুভেচ্ছা শুধু তোমার জন্য, আয়েশা! সময় নিয়ে সবগুলো পড়ে দেখো।');
              }}
              onNext={() => goToLevel(8)}
            />
          )}

          {currentLevel === 8 && (
            <Level8BirthdayCake
              onCandleLit={(lit, total) => {
                soundEngine.playSparkleChime(lit);
                if (lit < total) {
                  setMeowMessage(`আর মাত্র ${toBanglaDigits(total - lit)}টা মোমবাতি বাকি!`);
                }
              }}
              onAllCandlesLit={() => {
                setMeowMood('proud');
                setMeowMessage('শুভ জন্মদিন, প্রিয় আয়েশা! এবার নিচের বোতামে ট্যাপ করে মোমবাতি নেভাও।');
                soundEngine.playSpecialBirthdaySong();
              }}
              onCandlesBlown={() => {
                unlockBadge('cake_wisher');
                setMeowMood('excited');
                setMeowMessage('শুভ জন্মদিন আয়েশা! আকাশ ভরে উঠেছে আলোয়!');
              }}
              onNext={() => goToLevel(9)}
            />
          )}

          {currentLevel === 9 && (
            <Level9SecretLetter
              onOpenEnvelope={() => {
                soundEngine.playSparkleChime(0);
                setMeowMood('cozy');
                setMeowMessage('তানজিমের মনের কথাগুলো মন দিয়ে পড়ো, আয়েশা...');
              }}
              onNext={() => goToLevel(10)}
            />
          )}

          {currentLevel === 10 && (
            <Level10Finale
              unlockedCount={unlockedBadges.length}
              totalBadges={ACHIEVEMENTS_LIST.length}
              onLaunchOverlayFireworks={(durationMs) => {
                soundEngine.unlockAndStartBgm();
                soundEngine.duckBgmForFinaleShow(durationMs);
                setMeowMood('excited');
                setMeowMessage('আকাশ ভরে গেছে আতশবাজিতে! শুভ ১৭তম জন্মদিন, স্নেহের মিউ!');
              }}
              onFireworkLaunchSound={() => soundEngine.playFireworkWhoosh()}
              onFireworkBurstSound={() => soundEngine.playFireworkBurst()}
              onReplay={handleReplay}
            />
          )}
        </main>

        {/* Bottom Zone (Portrait) / Side Zone (Phone Landscape): Dedicated non-overlapping Meow Guide */}
        <MeowCompanion
          mood={meowMood}
          message={meowMessage}
          hintMessage={activeLevelMeta.meowHint}
          onPet={handlePetMeow}
          onMoodSelect={handleMoodSelect}
          petCount={petCount}
        />
      </div>

      <AchievementsModal
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentLevel={currentLevel}
        highestLevel={highestLevel}
        unlockedIds={unlockedBadges}
        meowMood={meowMood}
        onJumpLevel={goToLevel}
      />
    </div>
  );
}

export default App;
