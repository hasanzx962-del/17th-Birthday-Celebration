import React from 'react';
import { Sparkles } from 'lucide-react';
import { PERSON } from '../data/birthdayContent';

interface LoadingScreenProps {
  visible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      aria-live="polite"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#160b24] via-[#241034] to-[#12091d] px-6 text-center transition-opacity duration-500"
    >
      <div className="relative flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-pink-500/15 border border-amber-300/40 flex items-center justify-center text-amber-200 animate-bounce shadow-[0_0_40px_rgba(244,114,182,0.4)] mb-5">
          <Sparkles className="w-9 h-9" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-pink-100 title-glow mb-2">
          Preparing {PERSON.shortName}&apos;s Sweet {PERSON.age} Surprise...
        </h2>
        <p className="font-bn text-sm text-pink-200/80 mb-6">
          মিউ জাদুর উপহার আর মোমবাতি সাজাচ্ছে, একটু অপেক্ষা করো...
        </p>
        <div className="w-52 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-pink-400 via-amber-300 to-fuchsia-400 animate-pulse rounded-full" />
        </div>
      </div>
    </div>
  );
};
