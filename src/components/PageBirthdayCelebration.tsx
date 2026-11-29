import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, Camera, Flower2, Flame, Heart, Sparkles, Wind } from 'lucide-react';
import { IMAGES, PAGE_4_CELEBRATION_CONFIG } from '../config/birthdayConfig';
import {
  CelebrationSky,
  CuteBowSVG,
  IllustrationFrame,
  PageFloatingStickers,
  PandaHoldingHeartSVG,
  TinyPandaSVG,
} from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface PageBirthdayCelebrationProps {
  onBackToGifts: () => void;
  onContinueToNextSurprise: () => void;
}

type CandleState = 'lit' | 'blowing' | 'blown';

/**
 * Interactive real pastel pink & cream 21st birthday cake with 3 candles,
 * realistic flickering flames, gentle wind-blow effect, and rising smoke wisps.
 */
const InteractiveBirthdayCake: React.FC<{
  candleState: CandleState;
  reduceMotion: boolean;
}> = ({ candleState, reduceMotion }) => {
  // Exact horizontal & vertical wick positions matching the 3 candles on the 1:1 cake photo
  const candleWicks = [
    { id: 'left', left: '43.4%', top: '10.8%' },
    { id: 'center', left: '50.2%', top: '10.8%' },
    { id: 'right', left: '57.0%', top: '10.8%' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Soft warm celebratory glow behind the cake */}
      <div
        className={`pointer-events-none absolute -inset-2 rounded-full blur-2xl transition-opacity duration-700 ${
          candleState === 'blown'
            ? 'bg-[#B9E5FF]/65 opacity-80'
            : 'bg-[#FFE5B4]/75 opacity-95'
        }`}
        aria-hidden="true"
      />

      {/* Gentle wind-puff animation while blowing */}
      <AnimatePresence>
        {candleState === 'blowing' && (
          <motion.div
            initial={{ opacity: 0, x: -56, scale: 0.85 }}
            animate={{ opacity: [0, 1, 0.95, 0], x: [-52, 8, 48, 76], scale: [0.85, 1.08, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 text-[#2457C5]"
            aria-hidden="true"
          >
            <Wind className="w-8 h-8 drop-shadow-sm" />
            <span className="font-handwritten text-xl font-bold text-[#173B8F] drop-shadow-sm">
              whooosh~
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          reduceMotion
            ? { y: 0 }
            : candleState === 'lit'
              ? { y: [0, -4, 0] }
              : { y: 0 }
        }
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-[232px] h-[232px] min-[360px]:w-[264px] min-[360px]:h-[264px] sm:w-[310px] sm:h-[310px] rounded-[26px] sm:rounded-[30px] bg-white/95 p-1.5 sm:p-2 border-2 border-[#87CEEB] shadow-[0_18px_42px_rgba(36,87,197,0.18)]"
      >
        <div
          className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#F4FAFF]"
          role="img"
          aria-label={
            candleState === 'blown'
              ? 'Real two-tier pastel sky blue and cream birthday cake with three unlit candles and rising smoke'
              : 'Real two-tier pastel sky blue and cream birthday cake with three lit glowing candles'
          }
        >
          <img
            src={IMAGES.realBirthdayCake}
            alt="Real two-tier pastel sky blue and cream birthday cake with three candles"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Subtle warm candlelight cast across the top of the cake when lit */}
          {(candleState === 'lit' || candleState === 'blowing') && (
            <motion.div
              animate={
                candleState === 'blowing'
                  ? { opacity: [0.85, 0.4, 0] }
                  : reduceMotion
                    ? { opacity: 0.7 }
                    : { opacity: [0.65, 0.9, 0.72, 0.88, 0.65] }
              }
              transition={
                candleState === 'blowing'
                  ? { duration: 1.1 }
                  : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(255,214,102,0.34),transparent_48%)]"
              aria-hidden="true"
            />
          )}

          {/* Animated Candle Flames & Smoke Wisps aligned to the 3 real candle wicks */}
          {candleWicks.map((wick, idx) => (
            <div
              key={wick.id}
              style={{ left: wick.left, top: wick.top }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-[88%] z-20"
              aria-hidden="true"
            >
              {(candleState === 'lit' || candleState === 'blowing') && (
                <motion.div
                  initial={{ opacity: 1, scale: 1 }}
                  animate={
                    candleState === 'blowing'
                      ? {
                          x: [0, 6, -3, 9, 14],
                          rotate: [0, 22, -10, 32, 40],
                          scaleX: [1, 1.35, 0.7, 0.3, 0],
                          scaleY: [1, 0.65, 1.05, 0.35, 0],
                          opacity: [1, 0.9, 0.7, 0.25, 0],
                        }
                      : reduceMotion
                        ? { opacity: 1, scale: 1 }
                        : {
                            scaleY: [1, 1.15, 0.93, 1.1, 1],
                            scaleX: [1, 0.92, 1.06, 0.95, 1],
                            rotate: [-2, 2.5, -1.5, 2, -2],
                          }
                  }
                  transition={
                    candleState === 'blowing'
                      ? { duration: 1.1, delay: idx * 0.08, ease: 'easeOut' }
                      : { duration: 1.0, repeat: Infinity, delay: idx * 0.18 }
                  }
                  style={{ transformOrigin: '50% 90%' }}
                  className="relative flex items-center justify-center"
                >
                  {/* Warm glowing halo */}
                  <div className="absolute w-9 h-9 -top-2 rounded-full bg-[#FFE066]/45 blur-[6px]" />
                  <svg viewBox="0 0 24 34" className="relative w-5 h-7 sm:w-6 sm:h-8 drop-shadow-[0_0_6px_rgba(255,159,28,0.8)]">
                    <defs>
                      <radialGradient id={`flameGrad-${wick.id}`} cx="50%" cy="68%" r="55%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="35%" stopColor="#FFF3B0" />
                        <stop offset="72%" stopColor="#FF9F1C" />
                        <stop offset="100%" stopColor="#FF5400" stopOpacity="0.88" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M12 2 C6.2 12.5 5.5 24 12 31.5 C18.5 24 17.8 12.5 12 2 Z"
                      fill={`url(#flameGrad-${wick.id})`}
                    />
                    <path
                      d="M12 12 C9.2 17.5 9.2 25 12 28.5 C14.8 25 14.8 17.5 12 12 Z"
                      fill="#FFFBEB"
                      opacity="0.92"
                    />
                  </svg>
                </motion.div>
              )}

              {candleState === 'blown' && (
                <motion.svg
                  viewBox="0 0 28 48"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{
                    opacity: [0, 0.85, 0.55, 0],
                    y: [0, -14, -28, -42],
                    x: [0, idx === 0 ? -4 : 4, idx === 0 ? 4 : -4, 2],
                  }}
                  transition={{ duration: 2.7, delay: idx * 0.14, ease: 'easeOut' }}
                  className="w-6 h-11"
                >
                  <path
                    d="M14 44 Q9 34 16 25 Q20 17 12 8"
                    stroke="#9DB4CC"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="13" cy="6" r="2.6" fill="#C5D6E8" opacity="0.7" />
                </motion.svg>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export const PageBirthdayCelebration: React.FC<PageBirthdayCelebrationProps> = ({
  onBackToGifts,
  onContinueToNextSurprise,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [candleState, setCandleState] = useState<CandleState>('lit');
  const [showCelebrationSky, setShowCelebrationSky] = useState(false);
  const blowTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (blowTimerRef.current !== null) {
        window.clearTimeout(blowTimerRef.current);
      }
    };
  }, []);

  const handleMakeWishAndBlow = () => {
    if (candleState !== 'lit') return;
    soundFx.playSparkle();
    setCandleState('blowing');

    if (blowTimerRef.current !== null) {
      window.clearTimeout(blowTimerRef.current);
    }

    blowTimerRef.current = window.setTimeout(() => {
      setCandleState('blown');
      setShowCelebrationSky(true);
      soundFx.playCelebrationFanfare();
    }, 1350);
  };

  const handleRelightCandles = () => {
    if (blowTimerRef.current !== null) {
      window.clearTimeout(blowTimerRef.current);
      blowTimerRef.current = null;
    }
    soundFx.playTap();
    setShowCelebrationSky(false);
    setCandleState('lit');
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 pt-2 pb-14"
    >
      <PageFloatingStickers page="celebration" />

      {/* Floating Balloons, Hearts & Confetti Celebration Sky when candles are blown out */}
      {showCelebrationSky && <CelebrationSky />}

      {/* Top Back to Gifts Button */}
      <div className="relative z-10 mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundFx.playTap();
            onBackToGifts();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] text-sm font-bold hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Gifts</span>
        </button>
      </div>

      {/* Main Birthday Celebration Container */}
      <div className="relative z-10 rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_24px_64px_rgba(36,87,197,0.15)] px-4 py-7 sm:px-10 sm:py-11 overflow-hidden">
        {/* Subtle Corner Decorations (kept cleanly away from content text) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Heart className="absolute top-4 left-4 sm:top-6 sm:left-6 w-4 h-4 sm:w-5 sm:h-5 text-[#5AB2FF]/60 fill-[#B9E5FF] animate-twinkle" />
          <Sparkles className="absolute top-4 right-4 sm:top-7 sm:right-7 w-4 h-4 sm:w-5 sm:h-5 text-[#2457C5]/55 animate-twinkle" />
          <Flower2 className="hidden sm:block absolute top-1/3 left-5 w-6 h-6 text-[#5AB2FF]/50 animate-float-slow" />
          <Flower2 className="hidden sm:block absolute top-1/3 right-5 w-6 h-6 text-[#2457C5]/40 animate-float-slow" />
          <Heart className="absolute bottom-6 left-5 sm:bottom-8 sm:left-7 w-4 h-4 sm:w-5 sm:h-5 text-[#173B8F]/45 fill-[#87CEEB] animate-twinkle" />
          <Sparkles className="absolute bottom-6 right-5 sm:bottom-9 sm:right-7 w-4 h-4 sm:w-5 sm:h-5 text-[#5AB2FF]/60 animate-twinkle" />
        </div>

        {/* 1. CELEBRATION HEADER */}
        <header className="relative z-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center gap-3 mb-2">
            <TinyPandaSVG className="w-12 h-10" />
            <CuteBowSVG className="w-14 h-10" />
            <Sparkles className="w-5 h-5 text-[#2457C5] animate-twinkle" aria-hidden="true" />
          </div>

          <h1 className="font-cursive text-[34px] min-[360px]:text-4xl sm:text-5xl md:text-6xl text-[#2457C5] leading-tight text-balance">
            {PAGE_4_CELEBRATION_CONFIG.heading}
          </h1>

          <p className="mt-2.5 font-handwritten text-2xl sm:text-3xl text-[#173B8F] font-bold">
            {PAGE_4_CELEBRATION_CONFIG.subheading}
          </p>

          <p className="mt-2 text-sm sm:text-base text-[#355C8A] font-medium max-w-xl mx-auto leading-relaxed">
            {PAGE_4_CELEBRATION_CONFIG.subtitle}
          </p>
        </header>

        {/* 2. MEGHA'S UPLOADED PHOTO FRAME (OR ELEGANT PLACEHOLDER) */}
        <div className="relative z-10 mt-8 flex justify-center">
          <div className="relative w-full max-w-md sm:max-w-xl">
            {/* Tiny hearts & sparkles around the photo frame */}
            <Heart
              className="pointer-events-none absolute -top-3 -left-3 w-6 h-6 text-[#2457C5] fill-[#87CEEB] drop-shadow-sm z-20 animate-twinkle"
              aria-hidden="true"
            />
            <Sparkles
              className="pointer-events-none absolute -top-3 -right-3 w-6 h-6 text-[#2457C5] z-20 animate-twinkle"
              aria-hidden="true"
            />
            <Heart
              className="pointer-events-none absolute -bottom-3 -right-2 w-5 h-5 text-[#173B8F] fill-[#B9E5FF] z-20"
              aria-hidden="true"
            />

            <div className="rounded-[28px] bg-white p-2.5 sm:p-3 border-2 border-[#87CEEB] shadow-[0_16px_40px_rgba(36,87,197,0.14)]">
              {PAGE_4_CELEBRATION_CONFIG.photo ? (
                <div className="w-full rounded-[20px] overflow-hidden bg-[#F4FAFF]">
                  <IllustrationFrame
                    src={PAGE_4_CELEBRATION_CONFIG.photo}
                    alt={PAGE_4_CELEBRATION_CONFIG.photoAlt}
                    className="w-full h-auto block object-contain"
                    fallbackTitle={PAGE_4_CELEBRATION_CONFIG.photoPlaceholder}
                  />
                </div>
              ) : (
                <div className="w-full aspect-[4/4.4] rounded-[20px] border-2 border-dashed border-[#87CEEB] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] p-6 flex flex-col items-center justify-center text-center">
                  <TinyPandaSVG className="w-16 h-13 mb-2" />
                  <div className="w-12 h-12 rounded-full bg-[#DCEEFF] text-[#2457C5] flex items-center justify-center mb-3 shadow-inner">
                    <Camera className="w-6 h-6" />
                  </div>
                  <p className="font-handwritten text-2xl sm:text-[26px] font-bold text-[#173B8F] leading-snug">
                    {PAGE_4_CELEBRATION_CONFIG.photoPlaceholder}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. INTERACTIVE BIRTHDAY CAKE WITH CANDLES & MAKE A WISH INTERACTION */}
        <div className="relative z-10 mt-9 flex flex-col items-center text-center">
          {/* Decorative flanking blue balloons around the cake stage */}
          <div className="relative w-full max-w-lg flex items-center justify-center">
            <svg
              viewBox="0 0 64 110"
              className="hidden sm:block w-14 h-24 shrink-0 opacity-90 animate-float-slow"
              aria-hidden="true"
            >
              <ellipse cx="32" cy="34" rx="22" ry="27" fill="#87CEEB" stroke="#2457C5" strokeWidth="1.5" />
              <ellipse cx="23" cy="24" rx="5" ry="9" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 23 24)" />
              <path d="M32 61 Q28 80 34 94 Q36 102 31 108" stroke="#2457C5" strokeWidth="1.6" fill="none" />
            </svg>

            <InteractiveBirthdayCake
              candleState={candleState}
              reduceMotion={Boolean(shouldReduceMotion)}
            />

            <svg
              viewBox="0 0 64 110"
              className="hidden sm:block w-14 h-24 shrink-0 opacity-90 animate-float-slow"
              style={{ animationDelay: '0.9s' }}
              aria-hidden="true"
            >
              <path
                d="M32 24 C24 10 8 14 8 29 C8 45 32 58 32 58 C32 58 56 45 56 29 C56 14 40 10 32 24 Z"
                fill="#5AB2FF"
                stroke="#173B8F"
                strokeWidth="1.5"
              />
              <ellipse cx="20" cy="26" rx="4" ry="7" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 20 26)" />
              <path d="M32 58 Q28 76 34 90 Q36 99 30 108" stroke="#2457C5" strokeWidth="1.6" fill="none" />
            </svg>
          </div>

          {/* Wish / Candle Status Message */}
          <div className="min-h-[38px] mt-1 flex items-center justify-center px-2">
            <AnimatePresence mode="wait">
              {candleState === 'blowing' && (
                <motion.p
                  key="wish-preparing"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="font-handwritten text-2xl sm:text-3xl font-bold text-[#2457C5]"
                  role="status"
                >
                  {PAGE_4_CELEBRATION_CONFIG.wishPreparingMessage}
                </motion.p>
              )}

              {candleState === 'blown' && (
                <motion.p
                  key="wish-stars"
                  initial={{ opacity: 0, scale: 0.9, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-handwritten text-3xl sm:text-4xl font-bold text-[#2457C5]"
                  role="status"
                >
                  {PAGE_4_CELEBRATION_CONFIG.wishCelebrationMessage}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Make a Wish & Blow the Candle Button */}
          <div className="mt-4 w-full flex flex-wrap items-center justify-center gap-3">
            {candleState !== 'blown' ? (
              <motion.button
                type="button"
                whileHover={candleState === 'lit' ? { scale: 1.04, y: -2 } : undefined}
                whileTap={candleState === 'lit' ? { scale: 0.96 } : undefined}
                onClick={handleMakeWishAndBlow}
                disabled={candleState !== 'lit'}
                className="w-full sm:w-auto max-w-full min-h-[52px] px-5 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-[15px] sm:text-lg leading-snug shadow-[0_12px_26px_rgba(36,87,197,0.3)] hover:shadow-[0_16px_34px_rgba(23,59,143,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer disabled:opacity-80 disabled:cursor-default sm:whitespace-nowrap shrink-0"
              >
                {candleState === 'blowing'
                  ? 'Making your wish... ✨'
                  : PAGE_4_CELEBRATION_CONFIG.wishButtonLabel}
              </motion.button>
            ) : (
              <button
                type="button"
                onClick={handleRelightCandles}
                className="min-h-[46px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#87CEEB] text-[#16345C] text-sm font-bold hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Flame className="w-4 h-4 text-[#FF9F1C]" />
                <span>Relight Candles</span>
              </button>
            )}
          </div>
        </div>

        {/* 4. SWEET 4–5 LINE BIRTHDAY WISH CARD (Revealed After Candles Blown Out) */}
        <AnimatePresence>
          {candleState === 'blown' && (
            <motion.div
              key="birthday-wish-card"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-8 sm:mt-9 max-w-2xl mx-auto"
            >
              <div className="relative rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_18px_46px_rgba(36,87,197,0.13)] p-5 sm:p-8 text-center">
                <div className="flex items-center justify-center gap-2 sm:gap-2.5 mb-2">
                  <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB] shrink-0" aria-hidden="true" />
                  <h2 className="font-handwritten text-[28px] min-[360px]:text-3xl sm:text-4xl font-bold text-[#2457C5] leading-tight">
                    {PAGE_4_CELEBRATION_CONFIG.wishCardHeading}
                  </h2>
                  <Sparkles className="w-4 h-4 text-[#2457C5] shrink-0" aria-hidden="true" />
                </div>

                <div className="mt-4 space-y-3.5 text-[15px] sm:text-[17px] font-semibold text-[#16345C] leading-relaxed">
                  {PAGE_4_CELEBRATION_CONFIG.wishParagraphs.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 + idx * 0.18 }}
                      className={
                        idx === 0 || idx === PAGE_4_CELEBRATION_CONFIG.wishParagraphs.length - 1
                          ? 'font-handwritten text-2xl sm:text-[26px] font-bold text-[#173B8F]'
                          : ''
                      }
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                {/* Cute Panda Holding a Heart below the wish message */}
                <div className="mt-5 flex justify-center">
                  <PandaHoldingHeartSVG className="w-24 h-24 sm:w-28 sm:h-28" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 5. CONTINUE TO ONE MORE SURPRISE (PAGE 5) */}
        <div className="relative z-10 mt-8 sm:mt-9 text-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              soundFx.playSparkle();
              onContinueToNextSurprise();
            }}
            className="w-full sm:w-auto max-w-full min-h-[52px] px-5 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-[15px] sm:text-lg leading-snug shadow-[0_12px_26px_rgba(36,87,197,0.3)] hover:shadow-[0_16px_34px_rgba(23,59,143,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer sm:whitespace-nowrap shrink-0"
          >
            {PAGE_4_CELEBRATION_CONFIG.continueButtonLabel}
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
};
