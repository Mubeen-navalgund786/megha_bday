import React from 'react';
import { motion } from 'motion/react';
import { Check, Heart, Sparkles } from 'lucide-react';
import { CuteBowSVG, GiftBoxSVG, TinyPandaSVG } from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

export type GiftId = 'wish' | 'chocolate' | 'letter';

interface PageGiftsProps {
  openedGifts: Record<GiftId, boolean>;
  onSelectGift: (gift: GiftId) => void;
  onContinueToCelebration: () => void;
}

interface GiftCardConfig {
  id: GiftId;
  variant: 1 | 2 | 3;
  title: string;
  subtitle: string;
  actionLabel: string;
  cardGradient: string;
  borderColor: string;
}

const GIFT_ITEMS: GiftCardConfig[] = [
  {
    id: 'wish',
    variant: 1,
    title: 'Gift 1: Our Sweet Memories 💗',
    subtitle: 'A nostalgic illustrated scrapbook of our friendship.',
    actionLabel: 'Open Memories',
    cardGradient: 'from-[#FFF0F5] via-[#FFFFFF] to-[#FFE4EC]',
    borderColor: 'border-[#F7A8C4]',
  },
  {
    id: 'chocolate',
    variant: 2,
    title: 'Gift 2: Chocolate Matching Game 🍫',
    subtitle: 'Match sweet chocolate pairs for a big celebration!',
    actionLabel: 'Play Game',
    cardGradient: 'from-[#FFF4F8] via-[#FFFFFF] to-[#FFE8DF]',
    borderColor: 'border-[#F497B6]',
  },
  {
    id: 'letter',
    variant: 3,
    title: 'Gift 3: A Letter From Me 💌',
    subtitle: 'A wax-sealed note straight from my heart.',
    actionLabel: 'Read Letter',
    cardGradient: 'from-[#FFF8F4] via-[#FFFFFF] to-[#FFE8F0]',
    borderColor: 'border-[#F7A8C4]',
  },
];

export const PageGifts: React.FC<PageGiftsProps> = ({
  openedGifts,
  onSelectGift,
  onContinueToCelebration,
}) => {
  const completedCount = [
    openedGifts.wish,
    openedGifts.chocolate,
    openedGifts.letter,
  ].filter(Boolean).length;
  const allGiftsCompleted = completedCount === 3;
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-2 pb-12"
    >
      {/* Header Section */}
      <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
        <div className="inline-flex items-center justify-center gap-3 mb-2">
          <TinyPandaSVG className="w-12 h-10" />
          <CuteBowSVG className="w-14 h-10" />
          <Sparkles className="w-5 h-5 text-[#E11D62]" aria-hidden="true" />
        </div>

        <h1 className="font-cursive text-[34px] min-[360px]:text-4xl sm:text-5xl md:text-6xl text-[#C9184A] leading-tight text-balance">
          Your Birthday Gifts Are Waiting! 🎁
        </h1>

        <p className="mt-2.5 sm:mt-3 font-handwritten text-2xl sm:text-3xl text-[#9E1442] font-semibold">
          Three little surprises, made with lots of love.
        </p>
      </div>

      {/* Horizontal 3-Column Gift Grid on Desktop, Vertical Stack on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-7 items-stretch">
        {GIFT_ITEMS.map((gift, index) => {
          const isOpened = openedGifts[gift.id];

          return (
            <motion.button
              key={gift.id}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.09, duration: 0.4 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundFx.playSparkle();
                onSelectGift(gift.id);
              }}
              className={`group relative flex flex-col items-center justify-between text-center rounded-[26px] sm:rounded-[30px] bg-gradient-to-b ${gift.cardGradient} border-2 ${gift.borderColor} p-5 sm:p-8 shadow-[0_14px_36px_rgba(225,29,98,0.1)] hover:shadow-[0_20px_46px_rgba(225,29,98,0.18)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] transition-shadow cursor-pointer`}
            >
              {/* Unboxed status text when already opened */}
              <div className="w-full flex items-center justify-between text-xs font-semibold text-[#B5657F] mb-1.5 sm:mb-2">
                <span>Surprise 0{gift.variant}</span>
                {isOpened ? (
                  <span className="inline-flex items-center gap-1 text-[#C9184A]">
                    <Check className="w-3.5 h-3.5" />
                    Opened
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#D91656]">
                    <Heart className="w-3.5 h-3.5 fill-[#FFB3C6]" />
                    Tap to unwrap
                  </span>
                )}
              </div>

              {/* Animated Gift Box Artwork */}
              <div className="my-2.5 sm:my-4 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
                <GiftBoxSVG variant={gift.variant} className="w-28 h-28 sm:w-40 sm:h-40" />
              </div>

              {/* Gift Title & Description */}
              <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-[#7A1238] leading-snug">
                  {gift.title}
                </h2>
                <p className="text-sm sm:text-base text-[#8C3B58] leading-relaxed">
                  {gift.subtitle}
                </p>
              </div>

              {/* Bubble Action Button */}
              <span className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#D90429] text-white font-bold text-sm sm:text-base shadow-[0_8px_18px_rgba(217,4,41,0.22)] group-hover:shadow-[0_10px_24px_rgba(217,4,41,0.34)] transition-shadow whitespace-nowrap shrink-0">
                {gift.actionLabel}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Continue to Page 4 (Birthday Celebration Page) */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-9 sm:mt-12 text-center"
      >
        <p className="font-handwritten text-2xl sm:text-3xl text-[#9E1442] font-semibold mb-4 px-1">
          {allGiftsCompleted
            ? 'You unwrapped all 3 gifts! Ready for your next birthday surprise? ✨'
            : 'Ready to celebrate? Continue to your birthday celebration! ✨'}
        </p>
        <motion.button
          type="button"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            soundFx.playUnlockFanfare();
            onContinueToCelebration();
          }}
          className="w-full sm:w-auto max-w-full min-h-[54px] px-5 sm:px-9 py-3.5 rounded-full bg-gradient-to-r from-[#FF4D8D] via-[#E11D62] to-[#D90429] text-white font-bold text-[15px] sm:text-lg leading-snug shadow-[0_14px_30px_rgba(217,4,41,0.3)] hover:shadow-[0_18px_38px_rgba(217,4,41,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] cursor-pointer sm:whitespace-nowrap shrink-0"
        >
          Continue to Your Birthday Surprise 💗
        </motion.button>
      </motion.div>
    </motion.section>
  );
};
