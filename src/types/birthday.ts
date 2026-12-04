export type MeowMood = 'happy' | 'excited' | 'curious' | 'proud' | 'cozy';

export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type IconKind =
  | 'key'
  | 'portal'
  | 'gift'
  | 'butterfly'
  | 'balloon'
  | 'star'
  | 'treasure'
  | 'cake'
  | 'letter'
  | 'celebrate'
  | 'heart'
  | 'sun'
  | 'crown'
  | 'moon'
  | 'sparkle';

export interface LevelMeta {
  id: LevelId;
  title: string;
  shortTitle: string;
  iconKind: IconKind;
  defaultMood: MeowMood;
  meowHint: string;
}

export interface GiftItem {
  id: number;
  title: string;
  wish: string;
  iconKind: IconKind;
  boxColor: string;
  ribbonColor: string;
  accentGlow: string;
}

export interface StarWish {
  id: number;
  name: string;
  message: string;
  x: number;
  y: number;
  size: number;
}

export interface TreasureWish {
  id: number;
  iconKind: IconKind;
  title: string;
  wish: string;
  category: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  iconKind: IconKind;
  secret?: boolean;
}
