import React from 'react';
import {
  Award,
  Cake,
  Crown,
  DoorOpen,
  Gem,
  Gift,
  Heart,
  KeyRound,
  Mail,
  Moon,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import type { IconKind } from '../types/birthday';

interface ThemeIconProps {
  kind: IconKind;
  className?: string;
}

export const ThemeIcon: React.FC<ThemeIconProps> = ({ kind, className = 'w-4 h-4' }) => {
  switch (kind) {
    case 'key':
      return <KeyRound className={className} />;
    case 'portal':
      return <DoorOpen className={className} />;
    case 'gift':
      return <Gift className={className} />;
    case 'butterfly':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11 10.5C9.5 6.5 4.5 4.5 2.5 7.5C1 9.8 3.2 13 7 13.3C4.2 14.5 3.8 18 6 19.5C8.2 21 10.5 18.2 11 14.8V10.5Z" />
          <path d="M13 10.5C14.5 6.5 19.5 4.5 21.5 7.5C23 9.8 20.8 13 17 13.3C19.8 14.5 20.2 18 18 19.5C15.8 21 13.5 18.2 13 14.8V10.5Z" />
          <rect x="11.3" y="6.5" width="1.4" height="12" rx="0.7" />
        </svg>
      );
    case 'balloon':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <ellipse cx="12" cy="9.5" rx="6.5" ry="8" />
          <path d="M12 17.5L10.5 19.5H13.5L12 17.5Z" />
          <path d="M12 19.5Q10.5 21.5 12.5 23.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case 'star':
      return <Star className={className} />;
    case 'treasure':
      return <Gem className={className} />;
    case 'cake':
      return <Cake className={className} />;
    case 'letter':
      return <Mail className={className} />;
    case 'celebrate':
      return <Award className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'sun':
      return <Sun className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'moon':
      return <Moon className={className} />;
    case 'sparkle':
    default:
      return <Sparkles className={className} />;
  }
};

interface GoldenKeySvgProps {
  className?: string;
  tilted?: boolean;
  turning?: boolean;
}

export const GoldenKeySvg: React.FC<GoldenKeySvgProps> = ({
  className = 'w-10 h-10',
  tilted = false,
  turning = false,
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`${className} transition-transform duration-500 ease-out`}
      style={{
        transform: turning
          ? 'rotate(95deg) scale(1.08)'
          : tilted
          ? 'rotate(-38deg)'
          : undefined,
      }}
    >
      <defs>
        <linearGradient id="goldKeyGrad" x1="18" y1="14" x2="104" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5C8" />
          <stop offset="32%" stopColor="#FFE08A" />
          <stop offset="72%" stopColor="#F5B942" />
          <stop offset="100%" stopColor="#C98718" />
        </linearGradient>
        <linearGradient id="goldKeyHighlight" x1="25" y1="20" x2="88" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
        </linearGradient>
        <filter id="goldKeyShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="tightBlur" />
          <feFlood floodColor="#FFF5C8" floodOpacity="0.65" result="tightColor" />
          <feComposite in="tightColor" in2="tightBlur" operator="in" result="tightGlow" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="6.5" result="wideBlur" />
          <feFlood floodColor="#F5B942" floodOpacity="0.6" result="wideColor" />
          <feComposite in="wideColor" in2="wideBlur" operator="in" result="wideGlow" />
          <feMerge>
            <feMergeNode in="wideGlow" />
            <feMergeNode in="tightGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="keyShapeClip">
          <path d="M40 18C29 18 20 27 20 38C20 49 31 58 40 66C49 58 60 49 60 38C60 27 51 18 40 18Z" />
          <rect x="36" y="61" width="8" height="44" rx="4" />
        </clipPath>
      </defs>

      <g filter="url(#goldKeyShadow)" transform="translate(20, 0)">
        {/* Heart-shaped ornate bow/head */}
        <path
          d="M40 18C34.5 18 30.2 21.6 28.5 25.2C26.8 21.6 22.5 18 17 18C9.8 18 4 23.8 4 31C4 43.2 19.5 53.6 28.5 61C37.5 53.6 53 43.2 53 31C53 23.8 47.2 18 40 18Z"
          transform="translate(11.5, 0)"
          fill="url(#goldKeyGrad)"
          stroke="#FFF3C4"
          strokeWidth="1.6"
        />
        {/* Inner filigree heart cutout */}
        <path
          d="M40 28C36.8 28 34.4 30.2 33.4 32.3C32.4 30.2 30 28 26.8 28C22.8 28 19.6 31.2 19.6 35.2C19.6 42.1 28.3 48 33.4 52.2C38.5 48 47.2 42.1 47.2 35.2C47.2 31.2 44 28 40 28Z"
          transform="translate(6.6, 0)"
          fill="#241038"
          stroke="#FFE08A"
          strokeWidth="1.4"
        />
        {/* Ornate Collar Ring */}
        <rect x="31" y="58" width="18" height="6" rx="3" fill="url(#goldKeyGrad)" stroke="#FFF5C8" strokeWidth="1" />
        {/* Key Shaft */}
        <rect x="35.5" y="63" width="9" height="42" rx="4.5" fill="url(#goldKeyGrad)" stroke="#FFF5C8" strokeWidth="1" />
        {/* Key Teeth */}
        <rect x="44" y="83" width="14" height="6" rx="2.5" fill="url(#goldKeyGrad)" />
        <rect x="44" y="94" width="18" height="6.5" rx="2.5" fill="url(#goldKeyGrad)" />
        {/* Highlight edge */}
        <path
          d="M38 66V101"
          stroke="url(#goldKeyHighlight)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

interface CrescentMoonSvgProps {
  className?: string;
}

export const CrescentMoonSvg: React.FC<CrescentMoonSvgProps> = ({
  className = 'w-12 h-12',
}) => {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="crescentMoonGrad" x1="16" y1="10" x2="62" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7DB" />
          <stop offset="50%" stopColor="#FFF3C4" />
          <stop offset="100%" stopColor="#F5D77A" />
        </linearGradient>
        <filter id="moonGlow" x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="innerBlur" />
          <feFlood floodColor="#FFF7DB" floodOpacity="0.85" result="innerColor" />
          <feComposite in="innerColor" in2="innerBlur" operator="in" result="innerGlow" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="7.5" result="outerBlur" />
          <feFlood floodColor="#F5D77A" floodOpacity="0.7" result="outerColor" />
          <feComposite in="outerColor" in2="outerBlur" operator="in" result="outerGlow" />
          <feMerge>
            <feMergeNode in="outerGlow" />
            <feMergeNode in="innerGlow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#moonGlow)">
        <path
          d="M48.5 14C34.2 14 22.5 25.7 22.5 40C22.5 54.3 34.2 66 48.5 66C53.6 66 58.3 64.5 62.3 61.9C50.9 60.4 42 51.2 42 40C42 28.8 50.9 19.6 62.3 18.1C58.3 15.5 53.6 14 48.5 14Z"
          fill="url(#crescentMoonGrad)"
        />
      </g>
      {/* Tiny crisp vector stars around the moon */}
      <path d="M58 24L59.5 28L63.5 29.5L59.5 31L58 35L56.5 31L52.5 29.5L56.5 28L58 24Z" fill="#FFF7DB" />
      <path d="M64 42L65 44.8L67.8 45.8L65 46.8L64 49.6L63 46.8L60.2 45.8L63 44.8L64 42Z" fill="#F5D77A" />
      <circle cx="17" cy="24" r="1.8" fill="#FFF3C4" opacity="0.85" />
    </svg>
  );
};
