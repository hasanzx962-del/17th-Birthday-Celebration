import type {
  AchievementBadge,
  GiftItem,
  LevelMeta,
  MeowMood,
  StarWish,
  TreasureWish,
} from '../types/birthday';

export const PERSON = {
  fullName: 'Tanjema Akhter Ayesha',
  shortName: 'Ayesha',
  nickname: 'Meow',
  age: 17,
  gender: 'Girl',
  creator: 'Tanjim',
} as const;

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    title: 'Magical Welcome',
    shortTitle: 'Welcome',
    iconKind: 'key',
    defaultMood: 'happy',
    meowHint: 'শুভ ১৭তম জন্মদিন আয়েশা! নিচের বোতামে ট্যাপ করে তোমার জন্মদিনের জাদুর সফরে চলো।',
  },
  {
    id: 2,
    title: '17th Portal',
    shortTitle: 'Portal',
    iconKind: 'portal',
    defaultMood: 'curious',
    meowHint: 'এই সোনালি চাবিওয়ালা দরজার ওপাশে তোমার জন্য সুন্দর একটা বার্তা অপেক্ষা করছে, ট্যাপ করো!',
  },
  {
    id: 3,
    title: 'Gift Kingdom',
    shortTitle: 'Gifts',
    iconKind: 'gift',
    defaultMood: 'excited',
    meowHint: 'একটা একটা করে ১০টা উপহারের বাক্স খোলো, প্রতিটাতেই তোমার জন্য মিষ্টি শুভেচ্ছা রাখা আছে।',
  },
  {
    id: 4,
    title: 'Butterfly Challenge',
    shortTitle: 'Butterflies',
    iconKind: 'butterfly',
    defaultMood: 'curious',
    meowHint: 'উড়ে বেড়ানো রঙিন প্রজাপতিগুলো ধরো! ধরলেই আকাশে আতশবাজি আর সুন্দর একটা শুভেচ্ছা ফুটে উঠবে।',
  },
  {
    id: 5,
    title: 'Balloon World',
    shortTitle: 'Balloons',
    iconKind: 'balloon',
    defaultMood: 'happy',
    meowHint: 'বেলুনগুলোতে ট্যাপ করো! প্রতিটা বেলুনের ভেতরে তোমার জন্য একটুকরো ভালোবাসার কথা আছে।',
  },
  {
    id: 6,
    title: 'Star Collection',
    shortTitle: 'Stars',
    iconKind: 'star',
    defaultMood: 'curious',
    meowHint: 'রাতের আকাশের ৫টা উজ্জ্বল তারা ছুঁয়ে সংগ্রহ করো, মিষ্টি সতেরোর গল্প শুনতে!',
  },
  {
    id: 7,
    title: 'Treasure Chest',
    shortTitle: 'Treasure',
    iconKind: 'treasure',
    defaultMood: 'proud',
    meowHint: 'সোনালি সিন্দুকটা খোলো! ভেতরে তোমার জন্য ৩০টা বিশেষ জন্মদিনের শুভেচ্ছা সাজানো আছে।',
  },
  {
    id: 8,
    title: 'Birthday Cake',
    shortTitle: 'Cake',
    iconKind: 'cake',
    defaultMood: 'proud',
    meowHint: 'সবগুলো মোমবাতিতে ট্যাপ করে আলো জ্বালাও! তারপর দেখো কী সুন্দর গান বাজে।',
  },
  {
    id: 9,
    title: 'Secret Letter',
    shortTitle: 'Letter',
    iconKind: 'letter',
    defaultMood: 'cozy',
    meowHint: 'খামটার ওপর ট্যাপ করে তানজিমের পাঠানো মনের কথাগুলো পড়ে দেখো।',
  },
  {
    id: 10,
    title: 'Final Celebration',
    shortTitle: 'Finale',
    iconKind: 'celebrate',
    defaultMood: 'excited',
    meowHint: 'শুভ জন্মদিন আয়েশা! নিচের বোতামে ট্যাপ করে আকাশে রঙিন আতশবাজি ফোটাও!',
  },
];

export const MOOD_META: Record<
  MeowMood,
  { label: string; iconKind: 'heart' | 'sparkle' | 'star' | 'crown' | 'moon'; reactionLines: string[] }
> = {
  happy: {
    label: 'Happy',
    iconKind: 'heart',
    reactionLines: [
      'আজকের দিনটা একদম শুধু তোমার, আয়েশা! সবসময় এমন হাসিখুশি থেকো।',
      'তুমি হাসলে চারপাশটা যেন আরও উজ্জ্বল আর সুন্দর হয়ে ওঠে।',
      '১৭তম জন্মদিনে তোমাকে অনেক অনেক আদর আর ভালোবাসা, প্রিয় মিউ!',
    ],
  },
  excited: {
    label: 'Excited',
    iconKind: 'sparkle',
    reactionLines: [
      'আজকে তো দারুণ উৎসব হবে, আয়েশা! চলো সব চমক একে একে দেখি!',
      'একটা একটা করে প্রতিটা ধাপ খুলতে আমার নিজেরই ভীষণ আনন্দ হচ্ছে।',
      'তুমি সত্যিই ভীষণ অমূল্য, তাই আজকের এই সমস্ত আয়োজন শুধু তোমার জন্য।',
    ],
  },
  curious: {
    label: 'Curious',
    iconKind: 'star',
    reactionLines: [
      'সামনে কী চমক অপেক্ষা করছে চলো তাড়াতাড়ি দেখে আসি!',
      'প্রতিটা তারা আর প্রজাপতি তোমার জন্য মিষ্টি একটা দোয়া নিয়ে এসেছে।',
      'এমন জাদুর রাত যেন বারবার ফিরে আসে, তাই না আয়েশা?',
    ],
  },
  proud: {
    label: 'Proud',
    iconKind: 'crown',
    reactionLines: [
      'দেখো তো, ১৭ বছরে পা দিয়ে কতটা সুন্দর আর পরিপূর্ণ হয়ে উঠেছো তুমি!',
      'মন থেকে বড় একটা ইচ্ছা করো আয়েশা, তোমার সব স্বপ্ন যেন পূরণ হয়।',
      'তানজিম তোমার এই দিনটার জন্য মন দিয়ে সবকিছু সাজিয়েছে।',
    ],
  },
  cozy: {
    label: 'Cozy',
    iconKind: 'moon',
    reactionLines: [
      'মনটা খুব নরম আর শান্ত লাগছে, তানজিমের চিঠিটা মন দিয়ে পড়ো, আয়েশা।',
      'সবসময় ভালো থেকো, নিজের খেয়াল রেখো, স্নেহের মিউ।',
      'অনেক ভালোবাসা আর শুভকামনা রইলো তোমার আগামী দিনগুলোর জন্য।',
    ],
  },
};

export const DOOR_MESSAGE = {
  heading: 'স্বাগতম, আমাদের স্নেহের আয়েশা',
  body: 'আজকে তোমার মিষ্টি ১৭তম জন্মদিন! এই দরজার ওপাশে প্রতিটি মুহূর্ত সাজানো হয়েছে শুধু তোমার মুখের ওই সুন্দর হাসিটার জন্য। জীবনের এই নতুন অধ্যায়ে তোমার প্রতিটি সকাল হোক রোদ্দুরের মতো উজ্জ্বল আর প্রতিটি সন্ধ্যা হোক শান্তিময়।',
  subnote: '— তোমার জন্য তানজিমের ছোট্ট জাদুর উপহার',
};

export const GIFT_WISHES: GiftItem[] = [
  {
    id: 1,
    title: 'Sweet 17 Sunshine',
    wish: 'শুভ ১৭তম জন্মদিন, আয়েশা! তোমার জীবনের প্রতিটি দিন সকালের মিষ্টি রোদের মতো উজ্জ্বল আর আনন্দে ভরা হোক।',
    iconKind: 'sun',
    boxColor: 'from-pink-500 to-rose-600',
    ribbonColor: 'bg-amber-200',
    accentGlow: 'shadow-pink-500/30',
  },
  {
    id: 2,
    title: 'Endless Smiles',
    wish: 'তোমার মুখের এই সুন্দর হাসিটা যেন কখনোই মলিন না হয়। সবসময় খুশি থেকো, স্নেহের মিউ!',
    iconKind: 'heart',
    boxColor: 'from-fuchsia-500 to-purple-600',
    ribbonColor: 'bg-pink-100',
    accentGlow: 'shadow-fuchsia-500/30',
  },
  {
    id: 3,
    title: 'Wings of Dreams',
    wish: '১৭ বছর মানে নতুন স্বপ্ন দেখার বয়স! তুমি যে স্বপ্নই দেখো না কেন, সাহস নিয়ে এগিয়ে যাও—সফলতা তোমারই হবে।',
    iconKind: 'butterfly',
    boxColor: 'from-violet-500 to-indigo-600',
    ribbonColor: 'bg-amber-200',
    accentGlow: 'shadow-violet-500/30',
  },
  {
    id: 4,
    title: 'Pure & Kind Heart',
    wish: 'তোমার মনটা যেমন নরম আর সুন্দর, তোমার চারপাশের মানুষগুলোও যেন তোমাকে ঠিক তেমনই ভালোবাসে।',
    iconKind: 'heart',
    boxColor: 'from-rose-400 to-pink-600',
    ribbonColor: 'bg-white',
    accentGlow: 'shadow-rose-400/30',
  },
  {
    id: 5,
    title: 'Good Health & Peace',
    wish: 'সবসময় সুস্থ থেকো আর মনে শান্তি রেখো। কোনো দুশ্চিন্তা যেন তোমার মিষ্টি ঘুম নষ্ট করতে না পারে!',
    iconKind: 'moon',
    boxColor: 'from-emerald-400 to-teal-600',
    ribbonColor: 'bg-amber-100',
    accentGlow: 'shadow-emerald-400/30',
  },
  {
    id: 6,
    title: 'Brightest Confidence',
    wish: 'নিজের ওপর সবসময় বিশ্বাস রেখো, আয়েশা! তুমি যতটা ভাবো, তুমি তার চেয়েও অনেক বেশি শক্তিশালী আর প্রতিভাবান।',
    iconKind: 'star',
    boxColor: 'from-amber-400 to-orange-500',
    ribbonColor: 'bg-rose-100',
    accentGlow: 'shadow-amber-400/30',
  },
  {
    id: 7,
    title: 'Golden Memories',
    wish: 'এই ১৭তম বছরে এমন অনেক সুন্দর মুহূর্ত আসুক, যেগুলো মনে পড়লে সারাজীবন মুখে হাসি ফুটে উঠবে!',
    iconKind: 'sparkle',
    boxColor: 'from-sky-400 to-blue-600',
    ribbonColor: 'bg-amber-200',
    accentGlow: 'shadow-sky-400/30',
  },
  {
    id: 8,
    title: 'Precious Meow Magic',
    wish: 'যেমন ছোট্ট একটা বিড়ালছানা সবার মন ভালো করে দেয়, তোমার উপস্থিতিও সবার জীবনে ঠিক তেমনই আনন্দ আনে!',
    iconKind: 'heart',
    boxColor: 'from-pink-400 to-fuchsia-600',
    ribbonColor: 'bg-yellow-100',
    accentGlow: 'shadow-pink-400/30',
  },
  {
    id: 9,
    title: 'Success in Every Step',
    wish: 'পড়াশোনা হোক বা জীবনের বড় কোনো লক্ষ্য—আল্লাহ যেন তোমাকে প্রতিটি পদক্ষেপে সফলতা আর সম্মান দান করেন।',
    iconKind: 'crown',
    boxColor: 'from-indigo-400 to-purple-600',
    ribbonColor: 'bg-pink-200',
    accentGlow: 'shadow-indigo-400/30',
  },
  {
    id: 10,
    title: 'Forever Cherished',
    wish: 'মনে রেখো আয়েশা, তুমি একজন ভীষণ অমূল্য মানুষ। শুভ জন্মদিন! জীবনে অনেক দূর এগিয়ে যাও!',
    iconKind: 'crown',
    boxColor: 'from-rose-500 via-pink-500 to-amber-500',
    ribbonColor: 'bg-amber-100',
    accentGlow: 'shadow-amber-400/40',
  },
];

export const BUTTERFLY_MESSAGES: string[] = [
  'তুমি অনেক মিষ্টি আর দারুণ একজন মেয়ে, আয়েশা!',
  'সবসময় এমনই উজ্জ্বল থেকো, তোমার আলোয় চারপাশ আলোকিত হোক।',
  'মিষ্টি সতেরো! তোমার প্রতিটা দিন রঙিন প্রজাপতির মতো সুন্দর হোক।',
  'তোমার হাসিটা দেখলে সব মন খারাপ এক নিমিষে ভালো হয়ে যায়!',
  'বড় বড় স্বপ্ন দেখো আর নিজের সাহসে সেগুলো জয় করো।',
  'তুমি যেমন আছো, ঠিক তেমনই অনন্য আর অসাধারণ, স্নেহের মিউ!',
  'তোমার সামনে অনেক সুন্দর একটা ভবিষ্যৎ অপেক্ষা করছে।',
  'শুভ জন্মদিন আয়েশা! ভালোবাসা আর দোয়ায় ঘেরা থাকুক তোমার জীবন।',
];

export const BALLOON_COMPLIMENTS: string[] = [
  'তুমি সত্যিই অসাধারণ, আয়েশা!',
  'সবসময় এমনই হাসিখুশি থেকো, তোমার হাসিটা ভীষণ সুন্দর।',
  'সারাজীবন সুখে আর শান্তিতে থেকো, এটাই মন থেকে দোয়া।',
  'রাতের তারার মতো ঝলমল করতে থাকো নিজের আলোয়।',
  'কখনো স্বপ্ন দেখা থামিও না, আকাশ ছোঁয়ার সাহস রেখো।',
  'নিজের ওপর সবসময় বিশ্বাস রেখো, তুমি পারবেই!',
  'তোমার আগামীর পথচলা অনেক উজ্জ্বল আর সুন্দর হবে।',
  'প্রতিদিন আরও সুন্দরভাবে বড় হও আর নিজেকে ভালোবাসো।',
  'আমাদের স্নেহের মিউ, তুমি সবার মাঝে একদম আলাদা।',
  'জীবনের প্রতিটা সুন্দর মুহূর্ত মন ভরে উপভোগ করো!',
  'তোমার মিষ্টি স্বভাব সবাইকে মুগ্ধ করে রাখে।',
  'খাঁটি সোনার মতো সুন্দর একটা মন তোমার!',
];

export const STAR_WISHES: StarWish[] = [
  {
    id: 1,
    name: 'Star of Grace',
    message: 'প্রথম তারাটা বলছে—তোমার ভদ্রতা, মায়া আর সুন্দর মন তোমাকে সবার আদরের করে রাখবে, আয়েশা!',
    x: 18,
    y: 26,
    size: 1.05,
  },
  {
    id: 2,
    name: 'Star of Destiny',
    message: 'দ্বিতীয় তারাটা দিচ্ছে সাহস—তোমার ভাগ্যে লেখা থাকুক অনেক বড় সম্মান আর উজ্জ্বল ভবিষ্যৎ!',
    x: 78,
    y: 22,
    size: 1.15,
  },
  {
    id: 3,
    name: 'Star of Joy',
    message: 'তৃতীয় তারাটা সাক্ষী—তোমার জীবনে আনন্দের কোনো কমতি যেন কখনো না হয়!',
    x: 49,
    y: 19,
    size: 1.2,
  },
  {
    id: 4,
    name: 'Star of Dreams',
    message: 'চতুর্থ তারাটা বলছে—১৭তম জন্মদিনের সব গোপন ইচ্ছা যেন সত্যি হয়ে যায়!',
    x: 27,
    y: 64,
    size: 1.0,
  },
  {
    id: 5,
    name: 'Star of Sweet 17',
    message: 'পঞ্চম তারাটা তোমার মুকুটের হীরে—শুভ ১৭তম জন্মদিন, স্নেহের মিউ!',
    x: 74,
    y: 60,
    size: 1.25,
  },
];

export const TREASURE_WISHES: TreasureWish[] = [
  { id: 1, iconKind: 'sun', category: 'Joy', title: 'সকালের রোদ্দুর', wish: 'প্রতিটা সকাল হোক নতুন আশা আর মিষ্টি হাসির। শুভ জন্মদিন আয়েশা!' },
  { id: 2, iconKind: 'heart', category: 'Love', title: 'ভালোবাসার উষ্ণতা', wish: 'সবসময় তোমাকে ভালোবাসে আর বোঝে এমন মানুষ পাশে থাকুক।' },
  { id: 3, iconKind: 'sparkle', category: 'Magic', title: 'মিষ্টি ১৭-এর ঝলক', wish: '১৭ বছরের এই বয়সটা তোমার জীবনের সবচেয়ে জাদুকরী বছর হোক!' },
  { id: 4, iconKind: 'butterfly', category: 'Freedom', title: 'প্রজাপতির ডানা', wish: 'প্রজাপতির মতো হালকা মন নিয়ে আকাশ ছোঁয়ার স্বপ্ন দেখো।' },
  { id: 5, iconKind: 'heart', category: 'Cute', title: 'মিউ-এর জাদু', wish: 'ছোট্ট মিউ-এর মতোই মিষ্টি আর প্রাণবন্ত থাকুক তোমার স্বভাব!' },
  { id: 6, iconKind: 'star', category: 'Future', title: 'উজ্জ্বল দিগন্ত', wish: 'সামনের দিনগুলোতে অনেক বড় অর্জন আর সম্মান তোমার জন্য অপেক্ষা করছে।' },
  { id: 7, iconKind: 'cake', category: 'Celebrate', title: 'মিষ্টি মুহূর্ত', wish: 'আজকের কেক কাটার মুহূর্তের মতোই মিষ্টি হোক পুরো বছরটা!' },
  { id: 8, iconKind: 'sun', category: 'Health', title: 'সুস্থ ও সবল', wish: 'শরীর ও মন দুটোই যেন সবসময় সুস্থ আর সতেজ থাকে।' },
  { id: 9, iconKind: 'sparkle', category: 'Hope', title: 'রংধনু আশা', wish: 'মেঘলা দিন এলেও তারপরে যেন রঙিন রংধনু হয়ে হাসি ফোটে।' },
  { id: 10, iconKind: 'crown', category: 'Confidence', title: 'নিজের রাজকন্যা', wish: 'নিজের মূল্য কখনো ছোট করে দেখো না—তুমি একজন সত্যিকারের রাজকন্যা!' },
  { id: 11, iconKind: 'star', category: 'Wisdom', title: 'প্রজ্ঞা ও মেধা', wish: 'তোমার মেধা আর বুদ্ধিমত্তা তোমাকে অনেক উঁচুতে নিয়ে যাক।' },
  { id: 12, iconKind: 'heart', category: 'Style', title: 'স্নিগ্ধ আভা', wish: 'তোমার ভদ্রতা আর মিষ্টি ব্যবহার সবাইকে মুগ্ধ করে রাখুক।' },
  { id: 13, iconKind: 'moon', category: 'Peace', title: 'শান্ত রাত্রি', wish: 'রাতের আকাশের মতো শান্ত আর দুশ্চিন্তামুক্ত থাকুক তোমার মন।' },
  { id: 14, iconKind: 'sparkle', category: 'Rhythm', title: 'সুরেলা জীবন', wish: 'জীবনটা যেন একটা মিষ্টি গানের মতো সুন্দর তালে এগিয়ে চলে।' },
  { id: 15, iconKind: 'heart', category: 'Sweetness', title: 'ছোট্ট সুখ', wish: 'ছোট ছোট জিনিস থেকেও যেন অনেক বড় আনন্দ খুঁজে পাও।' },
  { id: 16, iconKind: 'treasure', category: 'Rare', title: 'অমূল্য হৃদয়', wish: 'হীরের মতোই দুর্লভ আর মূল্যবান তোমার সুন্দর হৃদয়টা।' },
  { id: 17, iconKind: 'sun', category: 'Growth', title: '১৭-এর প্রস্ফুটন', wish: '১৭ বছর বয়সে ফুলের মতো নতুন করে ফুটে ওঠো পৃথিবীর বুকে।' },
  { id: 18, iconKind: 'balloon', category: 'Fun', title: 'প্রাণখোলা হাসি', wish: 'প্রাণখুলে হাসার মতো হাজারো কারণ আসুক তোমার জীবনে!' },
  { id: 19, iconKind: 'moon', category: 'Serenity', title: 'নম্র মন', wish: 'তোমার শান্ত মন যেন কখনো কোনো কষ্টে ভেঙে না পড়ে।' },
  { id: 20, iconKind: 'star', category: 'Wishes', title: 'কবুল হওয়া দোয়া', wish: 'নীরবে করা তোমার প্রতিটি ভালো দোয়া যেন কবুল হয়।' },
  { id: 21, iconKind: 'butterfly', category: 'Creativity', title: 'রঙিন ক্যানভাস', wish: 'নিজের পছন্দমতো রঙে সাজিয়ে তোলো তোমার আগামীর ক্যানভাস।' },
  { id: 22, iconKind: 'sun', category: 'Positivity', title: 'আলোর পথে', wish: 'সূর্যমুখীর মতো সবসময় আলোর দিকেই মুখ করে থেকো।' },
  { id: 23, iconKind: 'letter', category: 'Friendship', title: 'সত্যিকারের বন্ধু', wish: 'সত্যিকারের ভালো বন্ধুদের সঙ্গ সবসময় তোমার পাশে থাকুক।' },
  { id: 24, iconKind: 'crown', category: 'Victory', title: 'গর্বের মাইলফলক', wish: 'প্রতিটি পরীক্ষায় আর চ্যালেঞ্জে তুমি সেরা হয়ে ফিরে আসো!' },
  { id: 25, iconKind: 'heart', category: 'Comfort', title: 'নিরাপদ আশ্রয়', wish: 'সবসময় নিরাপদ, আদরের আর নিশ্চিন্ত একটা আশ্রয়ে থেকো।' },
  { id: 26, iconKind: 'sparkle', category: 'Glow', title: 'ভেতরের আলো', wish: 'মনের পবিত্রতা যেন তোমার চোখে-মুখে উজ্জ্বল আভা ছড়ায়।' },
  { id: 27, iconKind: 'gift', category: 'Treats', title: 'অবাক চমক', wish: 'অপ্রত্যাশিত সুন্দর সব উপহারে ভরে থাকুক তোমার বছর।' },
  { id: 28, iconKind: 'moon', category: 'Calm', title: 'স্থির হৃদয়', wish: 'যেমনই পরিস্থিতি আসুক, তোমার মন যেন স্থির আর ধৈর্যশীল থাকে।' },
  { id: 29, iconKind: 'celebrate', category: 'Spark', title: 'অবিস্মরণীয় বছর', wish: '১৭তম বছরটা হয়ে থাকুক তোমার স্মৃতির পাতার সেরা অধ্যায়!' },
  { id: 30, iconKind: 'heart', category: 'Always', title: 'তানজিমের পক্ষ থেকে', wish: 'অনেক অনেক শুভকামনা, ভালোবাসা আর দোয়া—শুভ জন্মদিন তানজিমা আক্তার আয়েশা!' },
];

export const SECRET_LETTER_PARAGRAPHS = [
  'Happy Birthday, Tanjema Akhter Ayesha!',
  'Dear Tanjema Akhter Ayesha (আমার মিষ্টি Meow),',
  'আজকের দিনটা তোমার জন্য অনেক বিশেষ। কারণ আজকের এই সুন্দর দিনে পৃথিবীতে এসেছিলে তুমি। তোমাকে জানাই জন্মদিনের অসংখ্য শুভেচ্ছা, ভালোবাসা ও দোয়া।',
  'জানো, জীবনে কিছু মানুষ থাকে যারা খুব সহজেই অন্যদের মনে একটা সুন্দর জায়গা করে নেয়। তুমি তাদের মধ্যে একজন। তোমার হাসি, তোমার কথা, তোমার ছোট ছোট পাগলামি—সবকিছুই যেন তোমাকে অন্যদের থেকে একটু আলাদা করে তোলে।',
  'আজ তোমার জন্মদিনে আমার চাওয়া খুব বেশি কিছু নয়। শুধু চাই, তোমার মুখের হাসিটা যেন কখনো হারিয়ে না যায়। তোমার প্রতিটি সকাল শুরু হোক নতুন আশা নিয়ে, প্রতিটি দিন কাটুক আনন্দে আর প্রতিটি রাত শেষ হোক একরাশ প্রশান্তি নিয়ে।',
  'জীবনে হয়তো অনেক স্বপ্ন আছে তোমার, অনেক ইচ্ছা আছে, অনেক দূর যাওয়ার পরিকল্পনা আছে। আল্লাহ যেন তোমার প্রতিটি ভালো ইচ্ছা পূরণ করেন। জীবনের প্রতিটি পদক্ষেপে সফলতা দান করেন এবং সবসময় ভালো রাখেন।',
  'হয়তো সবসময় কথা হবে না, হয়তো প্রতিদিন খোঁজ নেওয়া হবে না, কিন্তু কিছু বন্ধুত্ব থাকে যেখানে প্রতিদিন কথা না হলেও মনের জায়গাটা ঠিকই থেকে যায়। আমাদের বন্ধুত্বটাও যেন এমন সুন্দর থাকে।',
  'একটা কথা মনে রেখো, তুমি যেমন আছো ঠিক তেমনই সুন্দর। কখনো কারো জন্য নিজের হাসি কিংবা নিজের ব্যক্তিত্ব বদলে ফেলো না। নিজের স্বপ্নকে ভালোবাসবে, নিজেকে গুরুত্ব দেবে আর সবসময় হাসিখুশি থাকবে।',
  'শেষে শুধু এটুকুই বলব, তোমার জীবনের প্রতিটি জন্মদিন যেন আগের বছরের চেয়ে আরও বেশি সুন্দর হয়। আজকের দিনটা তোমার জীবনের অন্যতম সেরা একটি দিন হয়ে থাকুক।',
  'Once Again, Happy Birthday, My Dear Friend!',
  'May Allah bless you with endless happiness, success, good health and a beautiful future.',
  'Keep Smiling, Keep Shining & Stay Blessed!',
  'With lots of love and best wishes,\nYour Friend,\nTanjim',
];

export const ACHIEVEMENTS_LIST: AchievementBadge[] = [
  {
    id: 'door_opener',
    title: '17th Portal Opener',
    description: 'জাদুর চাবি ঘুরিয়ে সতেরোতম তোরণ খুলে ফেলেছো!',
    iconKind: 'key',
  },
  {
    id: 'gift_unwrapper',
    title: 'Gift Kingdom Queen',
    description: '১০টি বিশেষ উপহারের সবগুলো খুলে ফেলেছো!',
    iconKind: 'gift',
  },
  {
    id: 'butterfly_whisperer',
    title: 'Butterfly Whisperer',
    description: 'রঙিন প্রজাপতি ধরে আতশবাজি আর শুভেচ্ছা খুলেছো!',
    iconKind: 'butterfly',
  },
  {
    id: 'sky_collector',
    title: 'Starlight Collector',
    description: 'চাঁদের আলোয় রাতের আকাশের ৫টি তারা সংগ্রহ করেছো!',
    iconKind: 'star',
  },
  {
    id: 'cake_wisher',
    title: 'Sweet 17 Wish Maker',
    description: 'সবগুলো মোমবাতি জ্বালিয়ে আর ফুঁ দিয়ে নিভিয়েছো!',
    iconKind: 'cake',
  },
  {
    id: 'meow_bestie',
    title: "Meow's Best Friend",
    description: 'গোপন রহস্য: মিউ-কে ৫ বার আদর করেছো!',
    iconKind: 'heart',
    secret: true,
  },
];

export const SONG_LYRICS = [
  { text: 'Happy birthday to you', startSec: 0.0, endSec: 3.1 },
  { text: 'Happy birthday to you', startSec: 3.1, endSec: 6.2 },
  { text: 'Happy birthday, dear Ayesha', startSec: 6.2, endSec: 9.7 },
  { text: 'Happy birthday to you', startSec: 9.7, endSec: 13.4 },
];
