import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Camera,
  Flower2,
  Heart,
  Home,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  PAGE_5_SAFE_PLACE_CONFIG,
  SafePlaceMemoryItem,
} from '../config/birthdayConfig';
import {
  CuteBowSVG,
  IllustrationFrame,
  PandaHoldingHeartSVG,
  TinyPandaSVG,
} from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface PageSafePlaceProps {
  onBackToPrevious: () => void;
  onBackToStart: () => void;
}

export const PageSafePlace: React.FC<PageSafePlaceProps> = ({
  onBackToPrevious,
  onBackToStart,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxItem, setLightboxItem] = useState<SafePlaceMemoryItem | null>(
    null
  );

  // If the user has uploaded at least one photo, show only the uploaded photos (no fake/empty fillers).
  // Until then, show all 8 clearly organized scrapbook placeholders.
  const uploadedMemories = PAGE_5_SAFE_PLACE_CONFIG.memories.filter((item) =>
    Boolean(item.image)
  );
  const displayedMemories =
    uploadedMemories.length > 0
      ? uploadedMemories
      : PAGE_5_SAFE_PLACE_CONFIG.memories;

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-14 space-y-8 sm:space-y-10"
    >
      {/* Top Quick Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => {
            soundFx.playTap();
            onBackToPrevious();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/95 border border-[#F497B6] text-[#9E1442] text-xs sm:text-sm font-bold hover:bg-[#FFF0F5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB3C6] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Previous Page</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundFx.playTap();
            onBackToStart();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/95 border border-[#F497B6] text-[#9E1442] text-xs sm:text-sm font-bold hover:bg-[#FFF0F5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB3C6] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Home className="w-4 h-4" />
          <span>Back to Start 🏠</span>
        </button>
      </div>

      {/* ====================================================================
          1. HERO TITLE & FRIENDSHIP SCRAPBOOK HEADER
         ==================================================================== */}
      <header className="relative rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFFDFB] via-[#FFF4F8] to-[#FFE4EE] border-2 border-[#F7A8C4] shadow-[0_22px_58px_rgba(225,29,98,0.13)] px-4 py-7 sm:px-10 sm:py-11 text-center overflow-hidden">
        {/* Delicate Floating Hearts, Flowers & Champagne-Gold Stars */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Heart className="absolute top-4 left-4 sm:top-5 sm:left-6 w-4 h-4 sm:w-5 sm:h-5 text-[#FF75A0]/55 fill-[#FFB3C6] animate-twinkle" />
          <Star className="absolute top-4 right-5 sm:top-6 sm:right-8 w-4 h-4 sm:w-5 sm:h-5 text-[#D97706]/50 fill-[#FDE68A] animate-twinkle" />
          <Flower2 className="hidden sm:block absolute bottom-6 left-8 w-6 h-6 text-[#FF8FAB]/55 animate-float-slow" />
          <Sparkles className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 w-4 h-4 sm:w-5 sm:h-5 text-[#E11D62]/55 animate-twinkle" />
        </div>

        <div className="relative z-10 inline-flex items-center justify-center gap-3 mb-2">
          <TinyPandaSVG className="w-12 h-10 sm:w-14 sm:h-11" />
          <CuteBowSVG className="w-13 h-9 sm:w-15 sm:h-10" />
          <Star className="w-5 h-5 text-[#D97706] fill-[#FDE68A]" aria-hidden="true" />
        </div>

        <h1 className="relative z-10 font-cursive text-[38px] min-[360px]:text-4xl sm:text-5xl md:text-6xl text-[#C9184A] leading-tight text-balance">
          {PAGE_5_SAFE_PLACE_CONFIG.heading}
        </h1>

        <p className="relative z-10 mt-3 text-base sm:text-lg font-bold text-[#7A1238] max-w-xl mx-auto">
          {PAGE_5_SAFE_PLACE_CONFIG.subheading}
        </p>

        <p className="relative z-10 mt-2 font-handwritten text-2xl sm:text-3xl text-[#9E1442] font-semibold max-w-2xl mx-auto leading-snug">
          {PAGE_5_SAFE_PLACE_CONFIG.handwrittenLine}
        </p>
      </header>

      {/* ====================================================================
          2. INTRODUCTION CARD – WHY YOU ARE MY SAFE PLACE
         ==================================================================== */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="relative max-w-3xl mx-auto rounded-[26px] sm:rounded-[30px] letter-paper-texture border-2 border-[#F5B4C9] shadow-[0_18px_46px_rgba(225,29,98,0.11)] p-5 sm:p-9 md:p-10 overflow-hidden"
      >
        {/* Corner Decorations */}
        <Flower2
          className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 w-5 h-5 sm:w-6 sm:h-6 text-[#E11D62]/50"
          aria-hidden="true"
        />
        <Star
          className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 w-4 h-4 sm:w-5 sm:h-5 text-[#D97706]/55 fill-[#FDE68A]"
          aria-hidden="true"
        />
        <Heart
          className="pointer-events-none absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 w-4 h-4 sm:w-5 sm:h-5 text-[#FF4D8D]/50 fill-[#FFB3C6]"
          aria-hidden="true"
        />

        <div className="relative z-10 pt-2 sm:pt-0 space-y-3.5 sm:space-y-4">
          {PAGE_5_SAFE_PLACE_CONFIG.introParagraphs.map((paragraph, idx) => {
            const isFirst = idx === 0;
            const isLast =
              idx === PAGE_5_SAFE_PLACE_CONFIG.introParagraphs.length - 1;

            return (
              <p
                key={idx}
                className={
                  isFirst
                    ? 'font-handwritten text-3xl sm:text-[34px] font-bold text-[#C9184A]'
                    : isLast
                      ? 'font-handwritten text-2xl sm:text-[30px] font-bold text-[#9E1442] pt-1'
                      : 'text-[15px] sm:text-[17px] font-semibold text-[#4A152B] leading-[1.78]'
                }
              >
                {paragraph}
              </p>
            );
          })}
        </div>
      </motion.article>

      {/* ====================================================================
          3. PHOTO SCRAPBOOK – 8 CLEARLY ORGANIZED MEMORY SLOTS
         ==================================================================== */}
      <section aria-labelledby="safe-place-gallery-heading" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto px-2">
          <div className="inline-flex items-center justify-center gap-2 mb-1">
            <Heart className="w-4 h-4 text-[#E11D62] fill-[#FF8FAB]" aria-hidden="true" />
            <CuteBowSVG className="w-12 h-8" />
            <Sparkles className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          </div>
          <h2
            id="safe-place-gallery-heading"
            className="font-cursive text-4xl sm:text-5xl text-[#C9184A] leading-tight text-balance"
          >
            {PAGE_5_SAFE_PLACE_CONFIG.galleryHeading}
          </h2>
          <p className="mt-2 font-handwritten text-2xl sm:text-3xl text-[#8C3B58] font-semibold">
            {PAGE_5_SAFE_PLACE_CONFIG.gallerySubtitle}
          </p>
        </div>

        {/* Balanced Desktop Scrapbook Collage / Neat Single-Column Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {displayedMemories.map((memory, idx) => {
            const isFeatured = idx === 0 && displayedMemories.length > 1;
            const colSpanClass = isFeatured
              ? 'md:col-span-2 lg:col-span-7'
              : idx === 1 && displayedMemories.length > 2
                ? 'lg:col-span-5'
                : 'lg:col-span-4';

            return (
              <motion.article
                key={memory.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className={`${colSpanClass} relative flex flex-col justify-between rounded-[24px] sm:rounded-[26px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF9FB] to-[#FFF2F6] border-2 border-[#F6B2C9] shadow-[0_14px_36px_rgba(225,29,98,0.1)] p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-1 overflow-hidden`}
              >
                {/* Memory Header Row */}
                <div className="flex items-center justify-between gap-2 mb-3 px-1">
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C9184A]/85 block">
                      {memory.number}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#7A1238] truncate">
                      {memory.title}
                    </h3>
                  </div>
                  <Heart
                    className="w-4 h-4 text-[#FF75A0] fill-[#FFE0EB] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                {/* Scrapbook Photo Frame (Hugs Exact Aspect Ratio — Zero Cropped Faces) */}
                {memory.image ? (
                  <div className="flex-1 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playTap();
                        setLightboxItem(memory);
                      }}
                      aria-label={`View larger photo for ${memory.number} – ${memory.title}`}
                      className="group inline-flex max-w-full rounded-2xl border-4 border-white bg-white shadow-[0_8px_22px_rgba(158,20,66,0.12)] overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] cursor-pointer"
                    >
                      <IllustrationFrame
                        src={memory.image}
                        alt={memory.alt}
                        className={`w-auto max-w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
                          isFeatured
                            ? 'max-h-[280px] sm:max-h-[410px]'
                            : 'max-h-[260px] sm:max-h-[330px]'
                        }`}
                        fallbackTitle={memory.title}
                      />
                    </button>
                  </div>
                ) : (
                  <div
                    className={`w-full rounded-2xl border-2 border-dashed border-[#F497B6] bg-gradient-to-b from-[#FFFDFB] via-[#FFF4F8] to-[#FFE8F0] p-5 flex flex-col items-center justify-center text-center shadow-inner ${
                      isFeatured
                        ? 'min-h-[240px] sm:min-h-[320px]'
                        : 'min-h-[210px] sm:min-h-[230px]'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FFE0EB] text-[#C9184A] flex items-center justify-center mb-2.5 shadow-sm">
                      <Camera className="w-5 h-5" />
                    </div>
                    <p className="font-handwritten text-2xl sm:text-[26px] font-bold text-[#9E1442] leading-snug">
                      {PAGE_5_SAFE_PLACE_CONFIG.placeholderText}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#9E526C]">
                      {memory.number} · {memory.title}
                    </p>
                  </div>
                )}

                {/* Caption Below Photo */}
                <div className="mt-3.5 pt-1 text-center">
                  <p className="font-handwritten text-xl sm:text-2xl font-bold text-[#5C1A33] leading-snug text-balance">
                    {memory.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          4. SPECIAL SECTION – YOU FEEL LIKE HOME 🫂
         ==================================================================== */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="relative max-w-3xl mx-auto rounded-[28px] sm:rounded-[32px] bg-gradient-to-b from-[#FFFDF8] via-[#FFF8FA] to-[#FFF0F5] border-2 border-[#F5B4C9] shadow-[0_20px_50px_rgba(225,29,98,0.12)] p-5 sm:p-9 md:p-10 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 text-[#FF75A0]/55" aria-hidden="true">
          <Flower2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 text-[#D97706]/55" aria-hidden="true">
          <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-[#FDE68A]" />
        </div>

        <div className="relative z-10 pt-2 sm:pt-0 text-center mb-5">
          <h2 className="font-cursive text-[34px] min-[360px]:text-4xl sm:text-5xl text-[#C9184A] leading-tight">
            {PAGE_5_SAFE_PLACE_CONFIG.homeSectionHeading}
          </h2>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 space-y-3 text-center md:text-left">
            {PAGE_5_SAFE_PLACE_CONFIG.homeParagraphs.map((line, idx) => (
              <p
                key={idx}
                className={
                  idx < 2
                    ? 'font-handwritten text-2xl sm:text-[27px] font-bold text-[#9E1442] leading-snug'
                    : 'text-[15px] sm:text-[17px] font-semibold text-[#4A152B] leading-[1.75]'
                }
              >
                {line}
              </p>
            ))}
          </div>

          <motion.div
            animate={shouldReduceMotion ? { y: 0 } : { y: [0, -6, 0] }}
            transition={
              shouldReduceMotion
                ? { duration: 0.2 }
                : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
            }
            className="shrink-0"
          >
            <PandaHoldingHeartSVG className="w-24 h-24 sm:w-32 sm:h-32" />
          </motion.div>
        </div>
      </motion.article>

      {/* ====================================================================
          5. A LITTLE PROMISE FROM MUBEEN 💌
         ==================================================================== */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="relative max-w-3xl mx-auto rounded-[28px] sm:rounded-[32px] letter-paper-texture border-2 border-[#F5B4C9] shadow-[0_20px_50px_rgba(225,29,98,0.12)] p-5 sm:p-9 md:p-11 overflow-hidden"
      >
        <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 text-[#E11D62]/50" aria-hidden="true">
          <Flower2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 text-[#E11D62]/50" aria-hidden="true">
          <Flower2 className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <div className="relative z-10 pt-2 sm:pt-0 text-center mb-5 pb-3 border-b border-[#F4C2D4]/65">
          <div className="inline-flex items-center justify-center gap-2.5 mb-1">
            <Heart className="w-4 h-4 text-[#E11D62] fill-[#FF8FAB]" aria-hidden="true" />
            <CuteBowSVG className="w-12 h-8" />
            <Sparkles className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
          </div>
          <h2 className="font-cursive text-[32px] min-[360px]:text-4xl sm:text-5xl text-[#C9184A] leading-tight text-balance">
            {PAGE_5_SAFE_PLACE_CONFIG.promiseHeading}
          </h2>
        </div>

        <div className="relative z-10 space-y-3.5">
          {PAGE_5_SAFE_PLACE_CONFIG.promiseParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0 ||
                idx === PAGE_5_SAFE_PLACE_CONFIG.promiseParagraphs.length - 1
                  ? 'font-handwritten text-2xl sm:text-[28px] font-bold text-[#9E1442] leading-snug'
                  : 'text-[15px] sm:text-[17px] font-semibold text-[#4A152B] leading-[1.78]'
              }
            >
              {paragraph}
            </p>
          ))}

          <p className="pt-2 font-handwritten text-3xl sm:text-[34px] font-bold text-[#C9184A]">
            {PAGE_5_SAFE_PLACE_CONFIG.promiseSignature}
          </p>
        </div>
      </motion.article>

      {/* ====================================================================
          6. FINAL EMOTIONAL ENDING OF THE BIRTHDAY WEBSITE
         ==================================================================== */}
      <motion.footer
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-[#FFF6F9] via-[#FFEBF2] to-[#FFE0EC] border-2 border-[#FF9EBB] shadow-[0_24px_60px_rgba(225,29,98,0.16)] px-4 py-8 sm:px-10 sm:py-12 text-center overflow-hidden"
      >
        {/* Decorative Corners */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Heart className="absolute top-4 left-4 sm:top-6 sm:left-6 w-4 h-4 sm:w-5 sm:h-5 text-[#E11D62]/50 fill-[#FF8FAB] animate-twinkle" />
          <Sparkles className="absolute top-4 right-4 sm:top-7 sm:right-7 w-4 h-4 sm:w-5 sm:h-5 text-[#D97706]/60 animate-twinkle" />
          <Flower2 className="hidden sm:block absolute bottom-8 left-8 w-6 h-6 text-[#FF4D8D]/50 animate-float-slow" />
          <Star className="hidden sm:block absolute bottom-9 right-8 w-5 h-5 text-[#D97706]/55 fill-[#FDE68A] animate-twinkle" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-center gap-3">
            <TinyPandaSVG className="w-15 h-12" />
            <CuteBowSVG className="w-14 h-10" />
          </div>

          <h2 className="font-handwritten text-[26px] min-[360px]:text-3xl sm:text-4xl font-bold text-[#C9184A] tracking-wide leading-tight text-balance">
            {PAGE_5_SAFE_PLACE_CONFIG.endingHeading}
          </h2>

          <div className="space-y-2 text-[15.5px] sm:text-[17px] font-semibold text-[#5C1A33] leading-relaxed">
            {PAGE_5_SAFE_PLACE_CONFIG.endingSubparagraphs.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          <p className="font-cursive text-4xl sm:text-5xl text-[#C9184A] leading-tight pt-1">
            {PAGE_5_SAFE_PLACE_CONFIG.endingBirthdayLine}
          </p>

          <div className="space-y-2 text-[15.5px] sm:text-[17px] font-semibold text-[#5C1A33] leading-relaxed">
            {PAGE_5_SAFE_PLACE_CONFIG.endingFinalParagraphs.map((line, idx) => (
              <p
                key={idx}
                className={
                  idx === PAGE_5_SAFE_PLACE_CONFIG.endingFinalParagraphs.length - 1
                    ? 'font-handwritten text-3xl font-bold text-[#C9184A] pt-1'
                    : ''
                }
              >
                {line}
              </p>
            ))}
          </div>

          <p className="pt-2 font-handwritten text-2xl sm:text-3xl font-bold text-[#9E1442]">
            {PAGE_5_SAFE_PLACE_CONFIG.endingSignature}
          </p>

          {/* One Large Animated Pink Heart Below the Signature */}
          <div className="pt-2 flex justify-center">
            <motion.div
              animate={
                shouldReduceMotion
                  ? { scale: 1 }
                  : { scale: [1, 1.15, 1, 1.1, 1] }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.2 }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              aria-hidden="true"
            >
              <Heart className="w-12 h-12 sm:w-14 sm:h-14 text-[#E11D62] fill-[#FF4D8D] drop-shadow-[0_6px_16px_rgba(225,29,98,0.32)]" />
            </motion.div>
          </div>
        </div>

        {/* Bottom Navigation Buttons */}
        <div className="relative z-10 mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              soundFx.playTap();
              onBackToPrevious();
            }}
            className="w-full sm:w-auto max-w-full min-h-[50px] px-5 sm:px-7 py-3 rounded-full bg-white border-2 border-[#F497B6] text-[#9E1442] font-bold text-sm sm:text-base shadow-sm hover:bg-[#FFF0F5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB3C6] inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Previous Page</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              soundFx.playSparkle();
              onBackToStart();
            }}
            className="w-full sm:w-auto max-w-full min-h-[50px] px-6 sm:px-8 py-3 rounded-full bg-gradient-to-r from-[#FF4D8D] via-[#E11D62] to-[#D90429] text-white font-bold text-sm sm:text-base shadow-[0_12px_26px_rgba(217,4,41,0.28)] hover:shadow-[0_16px_32px_rgba(217,4,41,0.38)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8FAB] inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Back to Start 🏠</span>
          </motion.button>
        </div>
      </motion.footer>

      {/* ====================================================================
          OPTIONAL FULLSCREEN LIGHTBOX MODAL FOR UPLOADED PHOTOGRAPHS
         ==================================================================== */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#3B0F22]/75 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxItem.number} – ${lightboxItem.title}`}
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[28px] bg-[#FFFDFB] border-2 border-[#FF9EBB] shadow-2xl p-4 sm:p-6 text-center"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo view"
                className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full bg-white border border-[#F497B6] text-[#9E1442] flex items-center justify-center hover:bg-[#FFF0F5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB3C6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="px-10 sm:px-12">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C9184A]">
                  {lightboxItem.number}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#7A1238] mb-3">
                  {lightboxItem.title}
                </h3>
              </div>

              <div className="rounded-2xl overflow-hidden bg-[#FFF5F8] flex items-center justify-center">
                <IllustrationFrame
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                  fallbackTitle={lightboxItem.title}
                />
              </div>

              <p className="mt-3 font-handwritten text-2xl sm:text-3xl font-bold text-[#5C1A33]">
                {lightboxItem.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
