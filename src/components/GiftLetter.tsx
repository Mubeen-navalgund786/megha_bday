import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, Flower2, Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import { PERSONAL_LETTER_CONFIG } from '../config/birthdayConfig';
import {
  CuteBowSVG,
  PageFloatingStickers,
  PandaHoldingHeartSVG,
  TinyPandaSVG,
} from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface GiftLetterProps {
  onClose: () => void;
  onMarkCompleted: () => void;
}

type LetterPhase = 'ENVELOPE' | 'OPENING' | 'LETTER';
type OpeningStep = 'seal' | 'flap' | 'slide' | 'unfold';

interface LetterBlock {
  id: string;
  kind: 'salutation' | 'paragraph' | 'closing' | 'signature';
  words: string[];
}

export const GiftLetter: React.FC<GiftLetterProps> = ({
  onClose,
  onMarkCompleted,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<LetterPhase>('ENVELOPE');
  const [openingStep, setOpeningStep] = useState<OpeningStep>('seal');
  const [revealedWordCount, setRevealedWordCount] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(false);

  const sequenceTimersRef = useRef<number[]>([]);
  const typingTimerRef = useRef<number | null>(null);
  const typingBottomRef = useRef<HTMLDivElement | null>(null);
  const hasMarkedCompletedRef = useRef(false);
  const onMarkCompletedRef = useRef(onMarkCompleted);
  onMarkCompletedRef.current = onMarkCompleted;

  // Structured letter built solely from the central PERSONAL_LETTER_CONFIG
  const letterBlocks = useMemo<LetterBlock[]>(() => {
    const blocks: LetterBlock[] = [
      {
        id: 'salutation',
        kind: 'salutation',
        words: PERSONAL_LETTER_CONFIG.salutation.trim().split(/\s+/),
      },
    ];

    PERSONAL_LETTER_CONFIG.paragraphs.forEach((paragraph, idx) => {
      const isLastClosing = idx === PERSONAL_LETTER_CONFIG.paragraphs.length - 1;
      blocks.push({
        id: `paragraph-${idx}`,
        kind: isLastClosing ? 'closing' : 'paragraph',
        words: paragraph.trim().split(/\s+/),
      });
    });

    blocks.push({
      id: 'signature',
      kind: 'signature',
      words: PERSONAL_LETTER_CONFIG.signature.trim().split(/\s+/),
    });

    return blocks;
  }, []);

  // Flat list of words with boundary metadata for natural pacing
  const flatWords = useMemo(() => {
    const list: Array<{ word: string; isBlockEnd: boolean }> = [];
    letterBlocks.forEach((block) => {
      block.words.forEach((word, wIdx) => {
        list.push({
          word,
          isBlockEnd: wIdx === block.words.length - 1,
        });
      });
    });
    return list;
  }, [letterBlocks]);

  const totalWords = flatWords.length;

  const clearAllTimers = () => {
    sequenceTimersRef.current.forEach((id) => window.clearTimeout(id));
    sequenceTimersRef.current = [];
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  // Start the sequential envelope-opening choreography
  const beginEnvelopeOpening = () => {
    if (phase === 'OPENING') return;
    soundFx.playSparkle();
    clearAllTimers();

    setRevealedWordCount(0);
    setIsTypingComplete(false);
    setShowCursor(false);
    setOpeningStep('seal');
    setPhase('OPENING');

    const t1 = window.setTimeout(() => {
      setOpeningStep('flap');
      soundFx.playCardFlip();
    }, 420);

    const t2 = window.setTimeout(() => {
      setOpeningStep('slide');
    }, 1020);

    const t3 = window.setTimeout(() => {
      setOpeningStep('unfold');
      soundFx.playSparkle();
    }, 1680);

    const t4 = window.setTimeout(() => {
      setPhase('LETTER');
      setShowCursor(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2220);

    sequenceTimersRef.current = [t1, t2, t3, t4];
  };

  // Word-by-word typing timer loop (strictly 1 active timer at a time)
  useEffect(() => {
    if (phase !== 'LETTER' || isTypingComplete) return;

    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    if (revealedWordCount >= totalWords) {
      // Remove blinking cursor first, then mark letter complete
      typingTimerRef.current = window.setTimeout(() => {
        setShowCursor(false);
        setIsTypingComplete(true);
        soundFx.playMatchSuccess();
        if (!hasMarkedCompletedRef.current) {
          hasMarkedCompletedRef.current = true;
          onMarkCompletedRef.current();
        }
      }, 220);

      return () => {
        if (typingTimerRef.current !== null) {
          window.clearTimeout(typingTimerRef.current);
          typingTimerRef.current = null;
        }
      };
    }

    const prevEntry = revealedWordCount > 0 ? flatWords[revealedWordCount - 1] : null;
    let delay = 78;
    if (revealedWordCount === 0) {
      delay = 240;
    } else if (prevEntry?.isBlockEnd) {
      delay = 240;
    } else if (/[.!?…]$/.test(prevEntry?.word ?? '')) {
      delay = 165;
    }

    typingTimerRef.current = window.setTimeout(() => {
      setRevealedWordCount((prev) => Math.min(prev + 1, totalWords));
    }, delay);

    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    };
  }, [phase, revealedWordCount, isTypingComplete, totalWords, flatWords]);

  // Keep the latest typed words visible on smaller viewports without any inner scrollbox
  useEffect(() => {
    if (phase !== 'LETTER' || isTypingComplete) return;
    const anchor = typingBottomRef.current;
    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    if (rect.bottom > window.innerHeight - 96) {
      anchor.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [phase, revealedWordCount, isTypingComplete]);

  const handleReadAgain = () => {
    soundFx.playTap();
    beginEnvelopeOpening();
  };

  // Determine how many words belong to each block given current revealedWordCount
  const renderedBlocks = useMemo(() => {
    let remaining = revealedWordCount;
    let activeBlockIndex = 0;

    const items = letterBlocks.map((block, bIdx) => {
      const take = Math.max(0, Math.min(block.words.length, remaining));
      remaining -= take;
      if (take > 0) {
        activeBlockIndex = bIdx;
      }
      return {
        ...block,
        visibleWords: block.words.slice(0, take),
      };
    });

    return { items, activeBlockIndex };
  }, [letterBlocks, revealedWordCount]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 pt-2 pb-12"
    >
      <PageFloatingStickers page="letter" />

      {/* Top Utility Navigation */}
      <div className="relative z-10 mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundFx.playTap();
            clearAllTimers();
            onClose();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] text-sm font-bold hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Gifts</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundFx.playTap();
            clearAllTimers();
            onClose();
          }}
          aria-label="Close letter"
          className="min-h-[44px] min-w-[44px] rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] flex items-center justify-center hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* ================================================================
            STAGE 1 & 2: DREAMY SKY BLUE ENVELOPE + OPENING ANIMATION
           ================================================================ */}
        {(phase === 'ENVELOPE' || phase === 'OPENING') && (
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -14 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_24px_60px_rgba(36,87,197,0.14)] px-4 py-7 sm:px-10 sm:py-11 text-center overflow-hidden"
          >
            {/* Subtle Floating Hearts & Tiny Blue Flowers Around Envelope */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <Heart className="absolute top-4 left-4 sm:top-6 sm:left-6 w-4 h-4 sm:w-5 sm:h-5 text-[#5AB2FF]/65 fill-[#B9E5FF] animate-twinkle" />
              <Sparkles className="absolute top-5 right-5 sm:top-8 sm:right-8 w-4 h-4 sm:w-5 sm:h-5 text-[#2457C5]/55 animate-twinkle" />
              <Flower2 className="absolute bottom-6 left-5 sm:bottom-8 sm:left-7 w-5 h-5 sm:w-6 sm:h-6 text-[#5AB2FF]/55 animate-float-slow" />
              <Heart className="absolute bottom-7 right-5 sm:bottom-10 sm:right-8 w-4 h-4 sm:w-5 sm:h-5 text-[#173B8F]/50 fill-[#87CEEB] animate-twinkle" />
            </div>

            {/* Header Decoration */}
            <div className="relative z-10 flex items-center justify-center gap-3 mb-2">
              <TinyPandaSVG className="w-12 h-10 sm:w-14 sm:h-11" />
              <CuteBowSVG className="w-12 h-9 sm:w-14 sm:h-10" />
            </div>

            {/* Top Envelope Label */}
            <h1 className="relative z-10 font-cursive text-[34px] min-[360px]:text-4xl sm:text-5xl text-[#2457C5] leading-tight text-balance">
              {PERSONAL_LETTER_CONFIG.envelopeLabel}
            </h1>

            {/* Interactive Pastel Sky-Blue Envelope */}
            <div className="relative z-10 my-6 sm:my-9 flex justify-center">
              <motion.button
                type="button"
                onClick={beginEnvelopeOpening}
                disabled={phase === 'OPENING'}
                aria-label="Open your birthday letter envelope"
                animate={
                  phase === 'ENVELOPE' && !shouldReduceMotion
                    ? { y: [0, -7, 0], rotate: [-0.8, 0.8, -0.8] }
                    : { y: 0, rotate: 0 }
                }
                transition={
                  phase === 'ENVELOPE' && !shouldReduceMotion
                    ? { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.25 }
                }
                whileHover={phase === 'ENVELOPE' ? { scale: 1.03, y: -4 } : undefined}
                whileTap={phase === 'ENVELOPE' ? { scale: 0.98 } : undefined}
                className="relative w-full max-w-[330px] sm:max-w-[380px] aspect-[16/11] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] rounded-[26px] cursor-pointer disabled:cursor-default select-none"
                style={{ perspective: '1000px' }}
              >
                {/* Sparkles & Floating Blue Hearts bursting out during slide/unfold */}
                <AnimatePresence>
                  {phase === 'OPENING' &&
                    (openingStep === 'slide' || openingStep === 'unfold') && (
                      <div
                        className="pointer-events-none absolute -top-10 inset-x-0 flex justify-center z-40"
                        aria-hidden="true"
                      >
                        {[-72, -32, 0, 34, 74].map((offsetX, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: 0, y: 24, scale: 0.5 }}
                            animate={{
                              opacity: [0, 1, 0],
                              x: offsetX,
                              y: -48 - (idx % 2) * 18,
                              scale: [0.6, 1.15, 0.9],
                            }}
                            transition={{ duration: 0.95, delay: idx * 0.08 }}
                            className="absolute"
                          >
                            {idx % 2 === 0 ? (
                              <Heart className="w-5 h-5 text-[#2457C5] fill-[#87CEEB]" />
                            ) : (
                              <Sparkles className="w-5 h-5 text-[#173B8F]" />
                            )}
                          </motion.div>
                        ))}
                      </div>
                    )}
                </AnimatePresence>

                {/* Envelope Back Interior */}
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-b from-[#B9E5FF] to-[#87CEEB] border-2 border-[#5AB2FF] shadow-[0_20px_44px_rgba(36,87,197,0.2)] overflow-hidden" />

                {/* Sliding & Unfolding Cream Letter Paper Inside Pocket */}
                <motion.div
                  initial={false}
                  animate={
                    phase === 'OPENING' && openingStep === 'unfold'
                      ? { y: -64, scale: 1.05, rotateX: 0, opacity: 1 }
                      : phase === 'OPENING' && openingStep === 'slide'
                        ? { y: -42, scale: 0.97, rotateX: 8, opacity: 1 }
                        : { y: 12, scale: 0.92, rotateX: 0, opacity: 0.95 }
                  }
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-5 top-3 bottom-4 rounded-2xl bg-gradient-to-b from-[#FFFDF8] to-[#F4FAFF] border border-[#C5E3F6] shadow-md z-10 flex flex-col items-center justify-start pt-4 px-4"
                >
                  <div className="w-10 h-1 rounded-full bg-[#87CEEB]/70 mb-2" />
                  <Heart className="w-5 h-5 text-[#2457C5] fill-[#B9E5FF]" />
                  <div className="mt-2.5 w-3/4 h-2 rounded-full bg-[#DCEEFF]" />
                  <div className="mt-2 w-2/3 h-2 rounded-full bg-[#DCEEFF]" />
                </motion.div>

                {/* Envelope Front Lower Pocket Flaps */}
                <svg
                  viewBox="0 0 360 248"
                  className="absolute inset-0 w-full h-full pointer-events-none z-20 rounded-[26px]"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="envPocketGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EAF6FF" />
                      <stop offset="100%" stopColor="#B9E5FF" />
                    </linearGradient>
                  </defs>
                  {/* Left & Right Triangles */}
                  <polygon
                    points="0,0 180,130 0,248"
                    fill="#D6ECFF"
                    stroke="#5AB2FF"
                    strokeWidth="2"
                  />
                  <polygon
                    points="360,0 180,130 360,248"
                    fill="#D6ECFF"
                    stroke="#5AB2FF"
                    strokeWidth="2"
                  />
                  {/* Bottom Fold Triangle */}
                  <polygon
                    points="0,248 180,118 360,248"
                    fill="url(#envPocketGrad)"
                    stroke="#5AB2FF"
                    strokeWidth="2"
                  />
                  {/* Delicate corner flowers */}
                  <circle cx="30" cy="222" r="5" fill="#5AB2FF" opacity="0.65" />
                  <circle cx="330" cy="222" r="5" fill="#2457C5" opacity="0.55" />
                </svg>

                {/* Satin Ribbon Band on Front */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-5 h-2.5 bg-gradient-to-r from-[#87CEEB]/45 via-[#2457C5]/55 to-[#87CEEB]/45 z-20"
                  aria-hidden="true"
                />

                {/* Top Envelope Flap (3D Rotate Open) */}
                <motion.div
                  initial={false}
                  animate={
                    phase === 'OPENING' &&
                    (openingStep === 'flap' ||
                      openingStep === 'slide' ||
                      openingStep === 'unfold')
                      ? { rotateX: 175, zIndex: 5 }
                      : { rotateX: 0, zIndex: 30 }
                  }
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center', backfaceVisibility: 'visible' }}
                  className="absolute inset-x-0 top-0 h-[58%] pointer-events-none"
                >
                  <svg
                    viewBox="0 0 360 144"
                    className="w-full h-full drop-shadow-sm"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="envTopFlap" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F0F8FF" />
                        <stop offset="100%" stopColor="#B9E5FF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2,2 L358,2 L196,128 Q180,140 164,128 Z"
                      fill="url(#envTopFlap)"
                      stroke="#5AB2FF"
                      strokeWidth="2.5"
                    />
                  </svg>
                </motion.div>

                {/* Cute Bow & Royal-Blue Wax Heart Seal (Breaks & Disappears First) */}
                <AnimatePresence>
                  {(phase === 'ENVELOPE' ||
                    (phase === 'OPENING' && openingStep === 'seal')) && (
                    <motion.div
                      initial={{ opacity: 1, scale: 1 }}
                      animate={
                        phase === 'OPENING' && openingStep === 'seal'
                          ? { scale: [1, 1.24, 0.7], opacity: [1, 1, 0], rotate: [0, -8, 10] }
                          : { scale: 1, opacity: 1 }
                      }
                      exit={{ opacity: 0, scale: 0.4 }}
                      transition={{ duration: 0.42 }}
                      className="pointer-events-none absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center"
                    >
                      <CuteBowSVG className="w-11 h-7 sm:w-14 sm:h-9 -mb-2.5 sm:-mb-3 drop-shadow-sm" />
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#5AB2FF] via-[#2457C5] to-[#173B8F] border-3 sm:border-4 border-[#EAF6FF] shadow-[0_8px_20px_rgba(23,59,143,0.35)] flex items-center justify-center">
                        <Heart className="w-5 h-5 sm:w-7 sm:h-7 text-white fill-white" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Teaser Subtitle Below Envelope (Zero Spoilers) */}
            <p className="relative z-10 font-handwritten text-2xl sm:text-3xl text-[#173B8F] font-semibold">
              {PERSONAL_LETTER_CONFIG.envelopePrompt}
            </p>

            {/* Primary Rounded Bubble CTA Button */}
            <div className="relative z-10 mt-6">
              <motion.button
                type="button"
                whileHover={phase === 'ENVELOPE' ? { scale: 1.05, y: -2 } : undefined}
                whileTap={phase === 'ENVELOPE' ? { scale: 0.96 } : undefined}
                onClick={beginEnvelopeOpening}
                disabled={phase === 'OPENING'}
                className="w-full sm:w-auto max-w-full min-h-[52px] px-6 sm:px-9 py-3.5 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-base sm:text-lg shadow-[0_12px_26px_rgba(36,87,197,0.3)] hover:shadow-[0_16px_34px_rgba(23,59,143,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer disabled:opacity-80 sm:whitespace-nowrap shrink-0"
              >
                {phase === 'OPENING'
                  ? 'Opening your letter...'
                  : PERSONAL_LETTER_CONFIG.openButtonLabel}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ================================================================
            STAGE 3: UNFOLDED CREAM LETTER PAPER WITH WORD-BY-WORD TYPING
           ================================================================ */}
        {phase === 'LETTER' && (
          <motion.div
            key="letter-stage"
            initial={{ opacity: 0, y: 26, scaleY: 0.88, scaleX: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="relative z-10"
          >
            {/* Warm Cream / Ivory Complete Single-Page Stationery Paper */}
            <div className="relative rounded-[26px] sm:rounded-[30px] letter-paper-texture border-2 border-[#87CEEB] shadow-[0_24px_60px_rgba(36,87,197,0.14)] p-4 sm:p-8 md:p-9 overflow-hidden">
              {/* Completed Tiny Floating Hearts & Sparkles Around Paper */}
              {isTypingComplete && (
                <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
                  {[
                    { left: '3%', top: '10%' },
                    { left: '94%', top: '14%' },
                    { left: '4%', top: '78%' },
                    { left: '93%', top: '74%' },
                  ].map((pos, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={
                        shouldReduceMotion
                          ? { opacity: 0.75, y: 0 }
                          : { opacity: [0.4, 0.95, 0.4], y: [0, -8, 0] }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.2 }
                          : { duration: 3.2, repeat: Infinity, delay: idx * 0.25 }
                      }
                      className="absolute"
                      style={{ left: pos.left, top: pos.top }}
                    >
                      {idx % 2 === 0 ? (
                        <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#2457C5] fill-[#87CEEB]" />
                      ) : (
                        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#173B8F]" />
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Delicate Blue Corner Decorations */}
              <div className="pointer-events-none absolute top-3 left-3 sm:top-3.5 sm:left-3.5 text-[#2457C5]/55" aria-hidden="true">
                <Flower2 className="w-5 h-5 sm:w-7 sm:h-7" />
              </div>
              <div className="pointer-events-none absolute top-3 right-3 sm:top-3.5 sm:right-3.5 text-[#2457C5]/55" aria-hidden="true">
                <Flower2 className="w-5 h-5 sm:w-7 sm:h-7" />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-3.5 sm:left-3.5 text-[#5AB2FF]/60" aria-hidden="true">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-[#B9E5FF]" />
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-3.5 sm:right-3.5 text-[#5AB2FF]/60" aria-hidden="true">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-[#B9E5FF]" />
              </div>

              {/* Letter Stationery Header */}
              <div className="flex flex-col items-center text-center mb-4 pb-3 px-4 sm:px-0 border-b border-[#C5E3F6]/80">
                <div className="flex items-center gap-2.5 mb-1">
                  <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB]" aria-hidden="true" />
                  <CuteBowSVG className="w-12 h-8" />
                  <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB]" aria-hidden="true" />
                </div>
                <p className="font-cursive text-[30px] min-[360px]:text-3xl sm:text-4xl text-[#2457C5] leading-tight">
                  A Birthday Letter For Sony 💌
                </p>
              </div>

              {/* Complete Single-Page Letter Body (No Inner Scroll Container) */}
              <div className="px-1 sm:px-4 py-1 space-y-3 sm:space-y-3.5 break-words">
                {renderedBlocks.items.map((block, bIdx) => {
                  const hasWords = block.visibleWords.length > 0;
                  const isActiveCursorBlock =
                    showCursor &&
                    !isTypingComplete &&
                    (revealedWordCount === 0
                      ? bIdx === 0
                      : bIdx === renderedBlocks.activeBlockIndex);

                  if (!hasWords && !isActiveCursorBlock) {
                    return null;
                  }

                  const text = block.visibleWords.join(' ');

                  if (block.kind === 'salutation') {
                    return (
                      <p
                        key={block.id}
                        className="font-handwritten text-3xl sm:text-[34px] font-bold text-[#2457C5] leading-snug"
                      >
                        {text}
                        {isActiveCursorBlock && (
                          <span
                            className="inline-block w-[2.5px] h-[0.95em] bg-[#2457C5] align-middle ml-1.5 rounded-full animate-letter-cursor"
                            aria-hidden="true"
                          />
                        )}
                      </p>
                    );
                  }

                  if (block.kind === 'closing') {
                    return (
                      <p
                        key={block.id}
                        className="font-handwritten text-2xl sm:text-[28px] font-bold text-[#173B8F] leading-snug pt-1"
                      >
                        {text}
                        {isActiveCursorBlock && (
                          <span
                            className="inline-block w-[2.5px] h-[0.95em] bg-[#2457C5] align-middle ml-1.5 rounded-full animate-letter-cursor"
                            aria-hidden="true"
                          />
                        )}
                      </p>
                    );
                  }

                  if (block.kind === 'signature') {
                    return (
                      <div key={block.id} className="pt-1 flex flex-wrap items-center gap-2">
                        <p className="font-handwritten text-3xl sm:text-[34px] font-bold text-[#2457C5] leading-snug">
                          {text}
                          {isActiveCursorBlock && (
                            <span
                              className="inline-block w-[2.5px] h-[0.95em] bg-[#2457C5] align-middle ml-1.5 rounded-full animate-letter-cursor"
                              aria-hidden="true"
                            />
                          )}
                        </p>

                        {/* Final Animated Blue Heart & Heart-Burst When Finished */}
                        {isTypingComplete && (
                          <div className="relative inline-flex items-center gap-1.5 ml-1">
                            <motion.span
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                              transition={{ duration: 0.45 }}
                              className="inline-flex items-center"
                            >
                              <Heart className="w-6 h-6 text-[#2457C5] fill-[#5AB2FF]" />
                            </motion.span>
                            <motion.span
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: [0, 1.2, 1], opacity: 1 }}
                              transition={{ duration: 0.45, delay: 0.12 }}
                              aria-hidden="true"
                            >
                              <Sparkles className="w-5 h-5 text-[#173B8F]" />
                            </motion.span>

                            {/* Subtle Heart-Burst Particles */}
                            {[-18, 0, 18].map((offsetX, pIdx) => (
                              <motion.span
                                key={pIdx}
                                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                                animate={{
                                  opacity: 0,
                                  x: offsetX,
                                  y: -26 - (pIdx % 2) * 10,
                                  scale: 1.1,
                                }}
                                transition={{ duration: 0.9, delay: 0.08 }}
                                className="pointer-events-none absolute left-2 top-0"
                                aria-hidden="true"
                              >
                                <Heart className="w-3.5 h-3.5 text-[#2457C5] fill-[#87CEEB]" />
                              </motion.span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <p
                      key={block.id}
                      className="text-[15.5px] sm:text-[17px] font-semibold text-[#16345C] leading-[1.72] tracking-[0.01em]"
                    >
                      {text}
                      {isActiveCursorBlock && (
                        <span
                          className="inline-block w-[2.5px] h-[1.05em] bg-[#2457C5] align-middle ml-1.5 rounded-full animate-letter-cursor"
                          aria-hidden="true"
                        />
                      )}
                    </p>
                  );
                })}
                <div ref={typingBottomRef} className="h-px w-full" aria-hidden="true" />
              </div>

              {/* Completed Decorative Footer Inside Stationery (Never Covers Any Text) */}
              <AnimatePresence>
                {isTypingComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className="mt-5 pt-5 border-t border-[#C5E3F6]/80 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left"
                  >
                    <motion.div
                      animate={shouldReduceMotion ? { y: 0 } : { y: [0, -5, 0] }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.2 }
                          : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="shrink-0"
                    >
                      <PandaHoldingHeartSVG className="w-24 h-24 sm:w-28 sm:h-28" />
                    </motion.div>

                    <div className="space-y-1.5">
                      <p className="font-handwritten text-2xl sm:text-3xl font-bold text-[#173B8F] leading-snug">
                        {PERSONAL_LETTER_CONFIG.closingQuote}
                      </p>
                      <div className="flex items-center justify-center sm:justify-start gap-2 text-[#2457C5]" aria-hidden="true">
                        <Heart className="w-4 h-4 fill-[#87CEEB]" />
                        <Sparkles className="w-4 h-4" />
                        <Heart className="w-4 h-4 fill-[#5AB2FF]" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons Below Paper (Zero Overlap With Letter Text) */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
              {isTypingComplete && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleReadAgain}
                  className="min-h-[50px] px-6 sm:px-7 py-3 rounded-full bg-white border-2 border-[#87CEEB] text-[#16345C] font-bold text-sm sm:text-base shadow-sm hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Read Again 💗</span>
                </motion.button>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  soundFx.playTap();
                  clearAllTimers();
                  onClose();
                }}
                className="min-h-[50px] px-7 sm:px-8 py-3 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-sm sm:text-base shadow-[0_12px_26px_rgba(36,87,197,0.3)] hover:shadow-[0_16px_34px_rgba(23,59,143,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer whitespace-nowrap shrink-0"
              >
                Back to Gifts 🎁
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
