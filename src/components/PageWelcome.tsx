import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Star } from 'lucide-react';
import { IMAGES } from '../config/birthdayConfig';
import { CuteBowSVG, IllustrationFrame, TinyPandaSVG } from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface PageWelcomeProps {
  onAccept: () => void;
}

const NO_OFFSETS = [
  { x: 16, y: -12, rotate: 5 },
  { x: -18, y: 10, rotate: -6 },
  { x: 14, y: 14, rotate: 4 },
  { x: -14, y: -14, rotate: -4 },
];

export const PageWelcome: React.FC<PageWelcomeProps> = ({ onAccept }) => {
  const [noAttempts, setNoAttempts] = useState(0);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const handleNoClick = () => {
    soundFx.playPlayfulBoing();
    setNoAttempts((prev) => prev + 1);
  };

  const handleYesClick = () => {
    if (isCelebrating) return;
    soundFx.playSparkle();
    setIsCelebrating(true);
    window.setTimeout(() => {
      onAccept();
    }, 950);
  };

  const currentNoOffset =
    noAttempts === 0 ? { x: 0, y: 0, rotate: 0 } : NO_OFFSETS[(noAttempts - 1) % NO_OFFSETS.length];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 pt-2 pb-10 flex flex-col items-center"
    >
      {/* Large Half-Circle / Semicircle Welcome Arch */}
      <div className="relative w-full max-w-xl mx-auto flex flex-col items-center">
        {/* Top satin bow crowning the semicircle */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-20 -mb-5"
        >
          <CuteBowSVG className="w-20 h-14 sm:w-24 sm:h-16 drop-shadow-sm" />
        </motion.div>

        {/* Semicircle Dome */}
        <div className="relative w-full rounded-t-[260px] rounded-b-[36px] sm:rounded-b-[42px] bg-gradient-to-b from-[#FFE0EB] via-[#FFF4F8] to-[#FFFFFF] border-2 border-[#F7A8C4] shadow-[0_20px_50px_rgba(225,29,98,0.12)] px-4 pt-9 pb-7 sm:px-10 sm:pt-12 sm:pb-10 text-center overflow-hidden">
          {/* Decorative inner scalloped ring */}
          <div
            className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-t-[246px] rounded-b-[28px] sm:rounded-b-[32px] border border-dashed border-[#FF8FAB]/70"
            aria-hidden="true"
          />

          {/* Tiny stars & hearts inside semicircle */}
          <div className="pointer-events-none absolute top-11 left-6 sm:top-9 sm:left-14 animate-twinkle" aria-hidden="true">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#E11D62]/65 fill-[#FFB3C6]" />
          </div>
          <div
            className="pointer-events-none absolute top-11 right-6 sm:top-9 sm:right-14 animate-twinkle"
            style={{ animationDelay: '0.7s' }}
            aria-hidden="true"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#D90429]/65 fill-[#FF75A0]" />
          </div>
          <div
            className="pointer-events-none absolute bottom-10 left-5 sm:left-10 hidden sm:block animate-twinkle"
            style={{ animationDelay: '1.2s' }}
            aria-hidden="true"
          >
            <Sparkles className="w-5 h-5 text-[#FF4D8D]/70" />
          </div>
          <div
            className="pointer-events-none absolute bottom-10 right-5 sm:right-10 hidden sm:block animate-twinkle"
            style={{ animationDelay: '0.4s' }}
            aria-hidden="true"
          >
            <Star className="w-4 h-4 text-[#FF4D8D]/70 fill-[#FFD166]" />
          </div>

          {/* Cute panda illustration nested in the semicircle */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-32 h-32 min-[360px]:w-36 min-[360px]:h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_28px_rgba(225,29,98,0.16)] bg-[#FFF5F8] mb-4 sm:mb-5"
            >
              <IllustrationFrame
                src={IMAGES.welcomeFriendsArt}
                alt="Two best friends hugging in front of a pink Happy Birthday banner, balloons, and birthday cake"
                className="w-full h-full object-cover"
                fallbackTitle="Happy Birthday Best Friends"
              />
            </motion.div>

            <h1 className="font-cursive text-[36px] min-[360px]:text-4xl sm:text-5xl md:text-6xl text-[#C9184A] leading-tight text-balance drop-shadow-[0_2px_8px_rgba(255,143,171,0.35)] px-1">
              This is a special gift for you
            </h1>

            <div className="mt-3.5 sm:mt-4 flex items-center justify-center gap-2.5 sm:gap-3 text-[#B5174B]/80 text-sm font-medium">
              <TinyPandaSVG className="w-9 h-7 sm:w-10 sm:h-8 shrink-0" />
              <span>Wrapped with love for Sony</span>
              <Heart className="w-4 h-4 text-[#E11D62] fill-[#FF75A0] shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Question & Interactive Bubble Buttons */}
      <div className="relative z-10 mt-8 sm:mt-10 text-center w-full max-w-md">
        <p className="font-handwritten text-3xl sm:text-4xl font-bold text-[#9E1442] mb-5">
          Are you excited?
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 min-[360px]:gap-4 sm:gap-6 min-h-[72px]">
          {/* YES Bubble Button */}
          <motion.button
            type="button"
            onClick={handleYesClick}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="min-h-[50px] min-w-[120px] sm:min-w-[140px] px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#FF4D8D] via-[#E11D62] to-[#D90429] text-white font-bold text-base sm:text-lg shadow-[0_10px_24px_rgba(217,4,41,0.3)] hover:shadow-[0_14px_30px_rgba(217,4,41,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] transition-shadow cursor-pointer whitespace-nowrap shrink-0"
          >
            YES 💗
          </motion.button>

          {/* Playful NO Bubble Button */}
          <motion.button
            type="button"
            onClick={handleNoClick}
            animate={{
              x: currentNoOffset.x,
              y: currentNoOffset.y,
              rotate: currentNoOffset.rotate,
            }}
            transition={{ type: 'spring', stiffness: 360, damping: 16 }}
            whileTap={{ scale: 0.92 }}
            className="min-h-[50px] min-w-[116px] sm:min-w-[132px] px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/95 border-2 border-[#F497B6] text-[#9E1442] font-bold text-base sm:text-lg shadow-[0_8px_20px_rgba(225,29,98,0.1)] hover:bg-[#FFF0F5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB3C6] cursor-pointer whitespace-nowrap shrink-0"
          >
            NO 🙈
          </motion.button>
        </div>

        {/* Playful Try Again Message */}
        <AnimatePresence mode="wait">
          {noAttempts > 0 && !isCelebrating && (
            <motion.p
              key={noAttempts}
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-4 font-handwritten text-2xl text-[#C9184A] font-semibold"
              role="status"
            >
              Try again, birthday girl! 🥺
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Heart & Sparkle Burst Transition Overlay on YES */}
      <AnimatePresence>
        {isCelebrating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#FFF0F5]/60 backdrop-blur-[2px]"
          >
            <div className="relative flex items-center justify-center">
              {[...Array(12)].map((_, idx) => {
                const angle = (idx / 12) * Math.PI * 2;
                const dist = 110 + (idx % 3) * 35;
                return (
                  <motion.div
                    key={idx}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist,
                      scale: [0.6, 1.3, 0.9],
                      opacity: 0,
                    }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="absolute"
                  >
                    {idx % 2 === 0 ? (
                      <Heart className="w-7 h-7 text-[#E11D62] fill-[#FF4D8D]" />
                    ) : (
                      <Sparkles className="w-6 h-6 text-[#D90429]" />
                    )}
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1.04, opacity: 1 }}
                className="mx-4 rounded-3xl bg-white/95 border-2 border-[#FF8FAB] px-6 sm:px-8 py-5 shadow-xl text-center"
              >
                <p className="font-cursive text-3xl sm:text-4xl text-[#C9184A]">Yay! Let&apos;s go! ✨</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
