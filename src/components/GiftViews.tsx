import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Camera, Heart, Sparkles, X } from 'lucide-react';
import { GIFT_1_MEMORIES_CONFIG } from '../config/birthdayConfig';
import {
  CuteBowSVG,
  GiftBoxSVG,
  IllustrationFrame,
  PageFloatingStickers,
  TinyPandaSVG,
} from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface GiftMemoriesViewProps {
  onClose: () => void;
  onCompleteAndBack: () => void;
}

/* ============================================================================
 *  GIFT 1: OUR SWEET MEMORIES SCRAPBOOK GALLERY
 * ============================================================================ */
export const GiftMemoriesView: React.FC<GiftMemoriesViewProps> = ({
  onClose,
  onCompleteAndBack,
}) => {
  const [isUnwrapping, setIsUnwrapping] = useState(true);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [burstMap, setBurstMap] = useState<Record<string, number>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsUnwrapping(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleHeart = (id: string) => {
    setLikedMap((prev) => {
      const nextLiked = !prev[id];
      if (nextLiked) {
        soundFx.playSparkle();
        setBurstMap((b) => ({ ...b, [id]: (b[id] || 0) + 1 }));
      } else {
        soundFx.playTap();
      }
      return { ...prev, [id]: nextLiked };
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-xl mx-auto px-4 sm:px-6 pt-2 pb-12"
    >
      <PageFloatingStickers page="memories" />

      <AnimatePresence mode="wait">
        {isUnwrapping ? (
          /* Gift Wrapper Opening Animation */
          <motion.div
            key="gift-unwrapping"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08, y: -12 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 min-h-[320px] sm:min-h-[380px] rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_24px_60px_rgba(36,87,197,0.14)] p-6 sm:p-8 flex flex-col items-center justify-center text-center"
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{
                  rotate: [-4, 5, -5, 4, 0],
                  scale: [1, 1.08, 0.96, 1.12, 1.2],
                }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
              >
                <GiftBoxSVG variant={1} className="w-36 h-36 sm:w-44 sm:h-44" />
              </motion.div>

              {[...Array(6)].map((_, idx) => {
                const angle = (idx / 6) * Math.PI * 2;
                return (
                  <motion.div
                    key={idx}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                    animate={{
                      x: Math.cos(angle) * 86,
                      y: Math.sin(angle) * 86 - 10,
                      opacity: [0, 1, 0],
                      scale: [0.5, 1.15, 0.9],
                    }}
                    transition={{ duration: 0.85, delay: 0.18 }}
                    className="absolute pointer-events-none"
                  >
                    {idx % 2 === 0 ? (
                      <Heart className="w-6 h-6 text-[#2457C5] fill-[#87CEEB]" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-[#173B8F]" />
                    )}
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-4 font-handwritten text-3xl text-[#2457C5] font-bold">
              Opening your sweet memories... ✨
            </p>
          </motion.div>
        ) : (
          /* Revealed Single-Column Friendship Scrapbook Timeline */
          <motion.div
            key="memories-gallery"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-6 sm:space-y-7"
          >
            {/* Top Utility Row */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  onClose();
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] text-sm font-bold hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Gifts</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  onClose();
                }}
                aria-label="Close memories gallery"
                className="min-h-[44px] min-w-[44px] rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] flex items-center justify-center hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrapbook Title Header */}
            <header className="relative rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_14px_38px_rgba(36,87,197,0.11)] px-4 py-5 sm:px-8 sm:py-7 text-center">
              <div className="flex items-center justify-center gap-3 mb-1.5">
                <Sparkles className="w-5 h-5 text-[#2457C5] animate-twinkle" aria-hidden="true" />
                <CuteBowSVG className="w-14 h-10" />
                <TinyPandaSVG className="w-11 h-9" />
              </div>

              <h1 className="font-cursive text-[34px] min-[360px]:text-4xl sm:text-5xl text-[#2457C5] leading-tight text-balance">
                {GIFT_1_MEMORIES_CONFIG.heading}
              </h1>

              <p className="mt-1.5 font-handwritten text-xl sm:text-2xl text-[#355C8A] font-semibold">
                {GIFT_1_MEMORIES_CONFIG.subtitle}
              </p>
            </header>

            {/* STRICT SINGLE VERTICAL COLUMN: Six Compact Memories One Below Another */}
            <div className="flex flex-col gap-6 sm:gap-7">
              {GIFT_1_MEMORIES_CONFIG.memories.map((memory, index) => {
                const isLiked = Boolean(likedMap[memory.id]);
                const burstKey = burstMap[memory.id] || 0;

                return (
                  <motion.article
                    key={memory.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: index === 0 ? 0.05 : 0 }}
                    className="relative rounded-[26px] bg-gradient-to-b from-[#FFFDF8] to-[#EAF6FF] border-2 border-[#C5E3F6] shadow-[0_12px_32px_rgba(36,87,197,0.1)] p-4 sm:p-5"
                  >
                    {/* 1. Small Memory Title / Label */}
                    <div className="flex items-center justify-between gap-2 mb-3 px-1">
                      <h2 className="text-sm sm:text-base font-bold text-[#16345C] tracking-wide">
                        <span className="text-[#2457C5] mr-1.5 tabular-nums">{memory.number}.</span>
                        {memory.label}
                      </h2>
                      <Heart
                        className="w-4 h-4 text-[#87CEEB] fill-[#DCEEFF] shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    {/* 2. Compact Centered Photo (Mobile <= 240px height, Desktop <= 400x300px) */}
                    {memory.image ? (
                      <div className="w-full sm:max-w-[400px] mx-auto flex justify-center">
                        <div className="inline-flex overflow-hidden rounded-2xl border-2 border-[#C5E3F6] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(22,52,92,0.1)] max-w-full">
                          <IllustrationFrame
                            src={memory.image}
                            alt={memory.alt}
                            className="w-auto max-w-full max-h-[240px] sm:max-h-[300px] h-auto block object-contain"
                            fallbackTitle={memory.label}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full max-w-[230px] sm:max-w-[260px] h-[230px] sm:h-[285px] mx-auto rounded-2xl border-2 border-dashed border-[#87CEEB] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-inner">
                        <TinyPandaSVG className="w-16 h-13 mb-2" />
                        <div className="w-10 h-10 rounded-full bg-[#DCEEFF] text-[#2457C5] flex items-center justify-center mb-2">
                          <Camera className="w-5 h-5" />
                        </div>
                        <p className="font-handwritten text-xl sm:text-2xl font-bold text-[#173B8F]">
                          Our Childhood Photo Spot
                        </p>
                        <p className="mt-1 text-xs text-[#355C8A] leading-snug">
                          {memory.placeholderHint}
                        </p>
                      </div>
                    )}

                    {/* 3. Sweet Caption + 4. Independent Heart Button */}
                    <div className="mt-3.5 flex flex-col items-center text-center gap-2">
                      <p className="font-handwritten text-xl sm:text-2xl text-[#16345C] font-semibold leading-snug max-w-md text-balance">
                        {memory.caption}
                      </p>

                      <div className="relative flex flex-col items-center">
                        <motion.button
                          type="button"
                          onClick={() => toggleHeart(memory.id)}
                          whileTap={{ scale: 0.88 }}
                          aria-pressed={isLiked}
                          aria-label={
                            isLiked
                              ? `Unlike ${memory.label}`
                              : `Like ${memory.label}`
                          }
                          className={`min-h-[44px] min-w-[44px] px-4 py-2 rounded-full border inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer ${
                            isLiked
                              ? 'bg-[#DCEEFF] border-[#2457C5] text-[#173B8F] shadow-sm'
                              : 'bg-white border-[#87CEEB] text-[#16345C] hover:bg-[#EAF6FF]'
                          }`}
                        >
                          <Heart
                            className={`w-5 h-5 transition-transform duration-200 ${
                              isLiked
                                ? 'fill-[#2457C5] text-[#173B8F] scale-110'
                                : 'text-[#2457C5]'
                            }`}
                          />
                          <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                            {isLiked ? 'Loved' : 'Keep'}
                          </span>
                        </motion.button>

                        {/* Tiny Blue Heart-Burst Particles when liked */}
                        <AnimatePresence>
                          {isLiked && burstKey > 0 && (
                            <div
                              key={burstKey}
                              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2"
                              aria-hidden="true"
                            >
                              {[-26, 0, 26].map((offsetX, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                                  animate={{
                                    x: offsetX,
                                    y: -28 - (i % 2) * 10,
                                    opacity: 0,
                                    scale: 1.15,
                                  }}
                                  transition={{ duration: 0.65, ease: 'easeOut' }}
                                  className="absolute"
                                >
                                  <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB]" />
                                </motion.div>
                              ))}
                            </div>
                          )}
                        </AnimatePresence>

                        {/* Tiny message shown when liked */}
                        <div className="min-h-[24px] mt-1.5">
                          <AnimatePresence>
                            {isLiked && (
                              <motion.p
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.22 }}
                                className="text-xs sm:text-sm font-semibold text-[#2457C5]"
                              >
                                A memory to keep forever 💙
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Final Closing Emotional Message Section */}
            <footer className="relative rounded-[28px] sm:rounded-[32px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_18px_46px_rgba(36,87,197,0.12)] px-5 py-7 sm:px-10 sm:py-10 text-center overflow-hidden">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Heart className="w-5 h-5 text-[#2457C5] fill-[#87CEEB] animate-twinkle" aria-hidden="true" />
                <TinyPandaSVG className="w-16 h-14" />
                <Sparkles className="w-5 h-5 text-[#173B8F] animate-twinkle" aria-hidden="true" />
              </div>

              <p className="font-cursive text-[30px] min-[360px]:text-3xl sm:text-4xl md:text-5xl text-[#2457C5] leading-snug text-balance">
                {GIFT_1_MEMORIES_CONFIG.closingPrimary}
              </p>

              <p className="mt-4 font-handwritten text-2xl sm:text-3xl text-[#16345C] font-semibold leading-relaxed max-w-lg mx-auto">
                {GIFT_1_MEMORIES_CONFIG.closingSecondary}
              </p>

              {/* Rounded Bubble-Style Back to Gifts Button */}
              <div className="mt-7 sm:mt-8">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    soundFx.playSparkle();
                    onCompleteAndBack();
                  }}
                  className="w-full sm:w-auto max-w-full min-h-[52px] px-7 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-base sm:text-lg shadow-[0_12px_26px_rgba(23,59,143,0.28)] hover:shadow-[0_16px_32px_rgba(23,59,143,0.4)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer sm:whitespace-nowrap shrink-0"
                >
                  Back to Gifts 🎁
                </motion.button>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};


