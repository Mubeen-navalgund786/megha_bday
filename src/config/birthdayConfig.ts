/**
 * ============================================================================
 *  BIRTHDAY SURPRISE CONFIGURATION — EASY TO CUSTOMIZE
 * ============================================================================
 *  Change SECRET_BIRTHDAY_CODE or PERSONAL_LETTER_LINES below whenever you like!
 */

export const SECRET_BIRTHDAY_CODE = '2005🐼';

export const BIRTHDAY_PERSON = {
  nickname: 'Sony',
  fullName: 'Megha',
  ageLabel: '21st',
  senderName: 'Mubeen',
};

export const IMAGES = {
  pandaGiftWelcome: '/src/assets/images/panda_gift_welcome_1795969290627.jpg',
  welcomeFriendsArt: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.23.53_PM_c76b70fd.jpeg',
  pandaBirthdayCake: '/src/assets/images/panda_birthday_cake_1795969291097.jpg',
  realBirthdayCake: '/src/assets/images/real_birthday_cake_pink_1795974750952.jpg',
  birthdayGirlEntry: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.27.14_PM_f2e88ef3.jpeg',
  pandaCelebration: '/src/assets/images/panda_celebration_1795969291743.jpg',
  chocoPurpleMilk: '/src/assets/images/choco_purple_milk_1795969292181.jpg',
  chocoRedWafer: '/src/assets/images/choco_red_wafer_1795969292748.jpg',
  chocoGoldTruffle: '/src/assets/images/choco_gold_truffle_1795969293452.jpg',
  chocoBlueMilk: '/src/assets/images/choco_blue_milkyway_1795971645668.jpg',
  chocoBrownCaramel: '/src/assets/images/choco_brown_caramel_1795971646710.jpg',
  pandaHoldingChocolate: '/src/assets/images/panda_holding_chocolate_1795971646810.jpg',
  birthdayDoll: '/src/assets/images/birthday_doll_celebration_1795971648147.jpg',
  // Gift 1: High-likeness Studio Ghibli trend illustrations
  memoryChildhoodSchool: '/src/assets/images/ghibli_trend_1_sgv_school_1795971054861.jpg',
  memoryTeenageDays: '/src/assets/images/ghibli_trend_2_teenage_1795971054873.jpg',
  memoryStillUs: '/src/assets/images/ghibli_trend_3_still_us_1795971056467.jpg',
  memoryLittleAdventures: '/src/assets/images/ghibli_trend_4_adventures_1795971058195.jpg',
  memoryLaughingMoments: '/src/assets/images/ghibli_trend_5_laughing_1795971058513.jpg',
  memoryLittleTrio: '/src/assets/images/ghibli_trend_6_trio_1795971058380.jpg',
} as const;

export interface MemoryItem {
  id: string;
  number: string;
  label: string;
  caption: string;
  /**
   * Set to your image path (e.g. '/assets/your-childhood-photo.jpg').
   * Leave empty ('') to show the clearly replaceable scrapbook placeholder.
   */
  image: string;
  alt: string;
  placeholderHint?: string;
}

export const GIFT_1_MEMORIES_CONFIG = {
  heading: 'Our Sweet Memories 💕',
  subtitle: 'Some people make ordinary moments feel magical.',
  closingPrimary:
    'From little girls to grown-up memories, some friendships are forever. 💗',
  closingSecondary:
    "Here's to all the memories we've made, and all the beautiful ones still waiting for us. 💗",
  memories: [
    {
      id: 'childhood',
      number: '01',
      label: 'Our Childhood',
      caption: 'Little us, big dreams. 💗',
      image: IMAGES.memoryChildhoodSchool,
      alt: 'Two sincere schoolgirls in checked shirts and green pleated skirts standing together in front of SGV Convent School',
    },
    {
      id: 'teenage',
      number: '02',
      label: 'Our Teenage Days',
      caption: 'Growing up together was the sweetest part of growing up.',
      image: IMAGES.memoryTeenageDays,
      alt: 'Megha and Mubeen in pastel ice-blue and turquoise ethnic outfits during their teenage days',
    },
    {
      id: 'still-us',
      number: '03',
      label: 'Still Us',
      caption: 'We grew up, but we never grew apart. 🫶',
      image: IMAGES.memoryStillUs,
      alt: 'Megha hugging Mubeen warmly in front of pink sheer curtains and fairy lights',
    },
    {
      id: 'adventures',
      number: '04',
      label: 'Our Little Adventures',
      caption: 'Collecting places, memories, and moments with you. ✈️',
      image: IMAGES.memoryLittleAdventures,
      alt: 'Both best friends standing with outstretched arms in front of a misty waterfall',
    },
    {
      id: 'laughing',
      number: '05',
      label: 'Our Laughing Moments',
      caption: "You're the reason behind so many of my happiest laughs. 😂💗",
      image: IMAGES.memoryLaughingMoments,
      alt: 'Megha and Mubeen smiling brightly together on a green grassy hillside',
    },
    {
      id: 'trio',
      number: '06',
      label: 'Our Little Trio',
      caption: 'My hehehehe 😂💗',
      image: IMAGES.memoryLittleTrio,
      alt: 'All three best friends smiling warmly together in a cozy close-up selfie',
    },
  ] as MemoryItem[],
};

export const PERSONAL_LETTER_CONFIG = {
  envelopeLabel: 'A letter from your Mubeen 💗',
  envelopePrompt: 'Someone has something special to tell you...',
  openButtonLabel: 'Open your letter 💌',
  salutation: 'Dear Chatterbox,',
  paragraphs: [
    'Happiest 21st Birthday, Duumi (Megha)! 🎂💗',
    'Thank you, dear, for always being there for me. I am so happy to have you by my side, just as you have me by yours. 🫂💕',
    "Even though we haven't talked to each other for the last 1.5 months, you are still in my mind. I know this because I miss you too, dear Sony... 🥹💗",
    "Lots of love for you! And I'm sorry for nothing in particular, but for everything — if I ever hurt you in any way. I'm here to make you laugh again, and I hope you can be your free-hearted, silly self with me, just like always. 😂🫶",
    "We have travelled together, and I hope we get to travel so much more. Let's grow together, make more memories, and go on many more adventures. ✈️🌸",
    "I know you have lots of friends, but I must be special to you too. If I'm not, then you know... there will be a war between us! 😂❤️",
    'You will always find me by your side, dear. Lots and lots of love from my side. 💕',
    'Our 15–18 years of friendship have been completed, and there are still so many more years to go with you. I hope you achieve all your dreams. One day, we will all celebrate your achievements together. 🥹🎉',
    'Wishing you a year filled with lots of love, fun, travel, happiness, and all your wishes coming true. May this year bring you everything your heart desires. 🎂🌷✨',
    "Think of me as being right by your side, even when I'm not physically there. I am missing you so much. 💗",
    'Love you........ 💋',
  ],
  signature: 'Your Chatterbox (Mubeen) 💌',
  closingQuote: '15–18 years of friendship, and forever more... 💗',
};

export interface ChocolateType {
  id: 'purple' | 'red' | 'gold' | 'blue' | 'brown';
  title: string;
  subtitle: string;
  image: string;
  accentBg: string;
  accentBorder: string;
  wrapperGradient: string;
  badgeText: string;
}

export const CHOCOLATE_TYPES: ChocolateType[] = [
  {
    id: 'purple',
    title: 'Velvet Dairy Milk',
    subtitle: 'Creamy Silk Bar',
    image: IMAGES.chocoPurpleMilk,
    accentBg: 'bg-[#F5EEFF]',
    accentBorder: 'border-[#B98AF0]',
    wrapperGradient: 'from-[#7E3AF2] to-[#5B21B6]',
    badgeText: 'text-[#5B21B6]',
  },
  {
    id: 'red',
    title: 'Crispy Cocoa Wafer',
    subtitle: 'Cherry Crunch Bar',
    image: IMAGES.chocoRedWafer,
    accentBg: 'bg-[#FFF0F3]',
    accentBorder: 'border-[#F48AA4]',
    wrapperGradient: 'from-[#E11D48] to-[#9F1239]',
    badgeText: 'text-[#B81D46]',
  },
  {
    id: 'gold',
    title: 'Golden Hazelnut Truffle',
    subtitle: 'Praline Delight',
    image: IMAGES.chocoGoldTruffle,
    accentBg: 'bg-[#FFF9E8]',
    accentBorder: 'border-[#E6B84C]',
    wrapperGradient: 'from-[#F59E0B] to-[#B45309]',
    badgeText: 'text-[#8C580A]',
  },
  {
    id: 'blue',
    title: 'Starry Nougat Cloud',
    subtitle: 'Milky Swirl Bar',
    image: IMAGES.chocoBlueMilk,
    accentBg: 'bg-[#EEF7FF]',
    accentBorder: 'border-[#7AB8F5]',
    wrapperGradient: 'from-[#3B82F6] to-[#1D4ED8]',
    badgeText: 'text-[#1E40AF]',
  },
  {
    id: 'brown',
    title: 'Caramel Nut Crunch',
    subtitle: 'Toffee Peanut Bar',
    image: IMAGES.chocoBrownCaramel,
    accentBg: 'bg-[#FDF4ED]',
    accentBorder: 'border-[#C98A5B]',
    wrapperGradient: 'from-[#78350F] to-[#451A03]',
    badgeText: 'text-[#6B2F0E]',
  },
];

export const PAGE_4_CELEBRATION_CONFIG = {
  heading: 'Happiest 21st Birthday, Sony! 🎂💗',
  subheading: 'Today is all about you, my dear Duumi! ✨',
  subtitle:
    'One more year of beautiful memories, endless smiles, and dreams waiting to come true.',
  /**
   * Replace '' below with Megha's uploaded photo path (e.g., '/assets/aistudio/megha-photo.jpg')
   * when ready. When left empty, the elegant photo placeholder will be shown.
   */
  photo: '/src/assets/images/birthday_group_pink_bg_1795974581118.jpg',
  photoAlt: 'Megha cutting her birthday cake surrounded by her friends in front of a glowing pink Happy Birthday backdrop',
  photoPlaceholder: 'Your beautiful smile belongs here 💗',
  wishButtonLabel: 'Make a Wish & Blow the Candle 💨',
  wishPreparingMessage: 'Close your eyes, make a beautiful wish, and get ready! 💗',
  wishCelebrationMessage: 'Your wish is in the stars! ✨💗',
  wishCardHeading: 'A Special Birthday Wish 💌',
  wishParagraphs: [
    'Happiest 21st Birthday, my dear Sony! 🎂💗',
    'May your life always be filled with happiness, love, laughter, and beautiful adventures.',
    'May all your dreams come true, and may you achieve everything your heart wishes for.',
    'Keep smiling, keep shining, and never stop being your crazy, beautiful self.',
    'Lots of love, hugs, and endless wishes from your Chatterbox, Mubeen! 🫂💕',
  ],
  continueButtonLabel: 'One Last Little Surprise 💗',
};

/**
 * ============================================================================
 *  PAGE 5 ("MY SAFE PLACE 💗") PHOTO SLOTS — EASY TO REPLACE LATER
 * ============================================================================
 * Replace '' with your uploaded image path (e.g., '/assets/aistudio/photo1.jpg').
 * If fewer than 8 photos are added, only the uploaded photos are shown.
 * When all 8 are left empty (''), all 8 scrapbook placeholders are displayed.
 */
export const SAFE_PLACE_PHOTOS = {
  safePlacePhoto1: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.12_PM__2__2112e4fe.jpeg',
  safePlacePhoto2: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.13_PM_3e81c476.jpeg',
  safePlacePhoto3: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_7.01.02_PM_94c3f5eb.jpeg',
  safePlacePhoto4: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.11_PM_03735d3b.jpeg',
  safePlacePhoto5: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.12_PM_527c6bee.jpeg',
  safePlacePhoto6: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.06_PM__1__18904d62.jpeg',
  safePlacePhoto7: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.06_PM_b3ca06f5.jpeg',
  safePlacePhoto8: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_10.59.14_PM_20dc333d.jpeg',
};

export interface SafePlaceMemoryItem {
  id: string;
  number: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const PAGE_5_SAFE_PLACE_CONFIG = {
  heading: 'MY SAFE PLACE 💗',
  subheading: 'Some people feel like home, no matter where life takes us.',
  handwrittenLine:
    'And for me, some of my happiest memories will always have you in them. 🫂💕',
  introParagraphs: [
    'Dear Sony,',
    'You are not just someone in my life. You are one of those people with whom I can be completely myself.',
    'With you, even ordinary moments become special. The silly conversations, random laughter, little adventures, and memories we have made mean more to me than words can explain.',
    'Some friendships are not about being together every single day. They are about knowing that no matter how much time passes, that person will always have a special place in your heart.',
    "And that's what you are to me.",
    'My comfort person. My favourite chaos. My safe place. 💗',
  ],
  galleryHeading: 'A Little Piece of My Heart – Our Memories 💕',
  gallerySubtitle: 'Every picture holds a little piece of happiness.',
  placeholderText: 'Our memory goes here 💗',
  memories: [
    {
      id: 'safe-1',
      number: 'Memory 01',
      title: 'My Favourite People',
      caption: 'My favourite people, my favourite memories. 💗',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto1,
      alt: 'Memory 01 – My Favourite People',
    },
    {
      id: 'safe-2',
      number: 'Memory 02',
      title: 'Our Crazy Moments',
      caption: "Life is never boring when we're together. 😂",
      image: SAFE_PLACE_PHOTOS.safePlacePhoto2,
      alt: 'Memory 02 – Our Crazy Moments',
    },
    {
      id: 'safe-3',
      number: 'Memory 03',
      title: 'Endless Laughter',
      caption: 'Some of my happiest laughs have you behind them. 🫶',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto3,
      alt: 'Memory 03 – Endless Laughter',
    },
    {
      id: 'safe-4',
      number: 'Memory 04',
      title: 'Together Always',
      caption: 'Different journeys, but one beautiful bond. 💞',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto4,
      alt: 'Memory 04 – Together Always',
    },
    {
      id: 'safe-5',
      number: 'Memory 05',
      title: 'Our Little Adventures',
      caption: 'Every adventure becomes special with my favourite people. ✈️',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto5,
      alt: 'Memory 05 – Our Little Adventures',
    },
    {
      id: 'safe-6',
      number: 'Memory 06',
      title: 'The Unforgettable Days',
      caption: 'Some days pass, but the memories stay forever. 🥹',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto6,
      alt: 'Memory 06 – The Unforgettable Days',
    },
    {
      id: 'safe-7',
      number: 'Memory 07',
      title: 'My Comfort Zone',
      caption: 'With my people, I never have to pretend to be anyone else. 💗',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto7,
      alt: 'Memory 07 – My Comfort Zone',
    },
    {
      id: 'safe-8',
      number: 'Memory 08',
      title: 'Forever Us',
      caption: 'More memories, more madness, and more years together. ❤️',
      image: SAFE_PLACE_PHOTOS.safePlacePhoto8,
      alt: 'Memory 08 – Forever Us',
    },
  ] as SafePlaceMemoryItem[],
  homeSectionHeading: 'You Feel Like Home 💗',
  homeParagraphs: [
    'Not every safe place is a place.',
    "Sometimes, it's a person.",
    'Someone you can laugh with, cry with, talk nonsense with, and be your completely silly self around.',
    'Someone who makes you feel accepted without having to explain everything.',
    'And I hope you always know that you can be that person with me too.',
    'No matter where we go or how busy life gets, I hope we never lose this little world we have created together.',
  ],
  promiseHeading: 'A Little Promise From Your Chatterbox',
  promiseParagraphs: [
    'Dear Duumi,',
    'I cannot promise that every day will be perfect, but I can promise that I will always treasure the memories we make.',
    'I want more trips, more silly conversations, more random laughter, more photographs, more celebrations, and more beautiful years of friendship.',
    'I hope we keep growing together without ever losing the crazy little versions of ourselves.',
    'And whenever life gets difficult, remember that you have your Chatterbox cheering for you.',
    'You will always have a special place in my heart.',
    'Lots of love, always. 💗',
  ],
  promiseSignature: 'Your Chatterbox, Mubeen 💌',
  endingHeading: 'MY SAFE PLACE, MY FAVOURITE PEOPLE, MY FOREVER MEMORIES 💗',
  endingSubparagraphs: [
    'Some stories are too special to have an ending.',
    "So here's to more memories, more laughter, more adventures, and a friendship that keeps growing with every passing year.",
  ],
  endingBirthdayLine: 'Happy 21st Birthday, My Dear Sony! 🎂💗',
  endingFinalParagraphs: [
    'Wherever life takes us, I hope we always find our way back to these smiles, these memories, and each other.',
    "This isn't goodbye to our memories.",
    "It's a promise to make many more.",
    'Love you, Duumi! 💋',
  ],
  endingSignature: 'Made with endless love by your Chatterbox, Mubeen 💌',
};


