import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import {
  CHOCOLATE_TYPES,
  ChocolateType,
  IMAGES,
} from '../config/birthdayConfig';
import {
  AnimatedCakeSVG,
  BirthdayFairyTreeSVG,
  CelebrationSky,
  CuteBowSVG,
  IllustrationFrame,
  PageFloatingStickers,
  TinyPandaSVG,
} from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface GiftChocolateGameProps {
  onClose: () => void;
  onMarkCompleted: () => void;
}

type GamePhase = 'INTRO' | 'PLAYING' | 'CELEBRATION';

interface ChocoCard {
  uid: string;
  type: ChocolateType;
  isFlipped: boolean;
  isMatched: boolean;
}

function buildShuffledDeck(): ChocoCard[] {
  const doubled = [...CHOCOLATE_TYPES, ...CHOCOLATE_TYPES].map((choco, idx) => ({
    uid: `${choco.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    type: choco,
    isFlipped: false,
    isMatched: false,
  }));

  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export const GiftChocolateGame: React.FC<GiftChocolateGameProps> = ({
  onClose,
  onMarkCompleted,
}) => {
  const [phase, setPhase] = useState<GamePhase>('INTRO');
  const [cards, setCards] = useState<ChocoCard[]>(() => buildShuffledDeck());
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [mismatchIndices, setMismatchIndices] = useState<number[]>([]);
  const [justMatchedIndices, setJustMatchedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string>('');
  const [isVictoryJumping, setIsVictoryJumping] = useState(false);

  const flipTimeoutRef = useRef<number | null>(null);
  const celebrateTimeoutRef = useRef<number | null>(null);
  const hasTriggeredCelebrationRef = useRef(false);
  const onMarkCompletedRef = useRef(onMarkCompleted);
  onMarkCompletedRef.current = onMarkCompleted;

  const matchedPairs = cards.filter((c) => c.isMatched).length / 2;

  const clearTimers = () => {
    if (flipTimeoutRef.current !== null) {
      window.clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
    if (celebrateTimeoutRef.current !== null) {
      window.clearTimeout(celebrateTimeoutRef.current);
      celebrateTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Deterministic 5-pair completion detector: fires celebration exactly once
  useEffect(() => {
    if (phase === 'PLAYING' && matchedPairs === 5 && !hasTriggeredCelebrationRef.current) {
      hasTriggeredCelebrationRef.current = true;
      setIsLocked(true);
      setIsVictoryJumping(true);
      setStatusFeedback('You did it! 🍫💕');
      onMarkCompletedRef.current();

      celebrateTimeoutRef.current = window.setTimeout(() => {
        soundFx.playCelebrationFanfare();
        setIsVictoryJumping(false);
        setPhase('CELEBRATION');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 950);
    }
  }, [phase, matchedPairs]);

  const startGame = () => {
    soundFx.playSparkle();
    clearTimers();
    hasTriggeredCelebrationRef.current = false;
    setCards(buildShuffledDeck());
    setSelectedIndices([]);
    setMismatchIndices([]);
    setJustMatchedIndices([]);
    setMoves(0);
    setIsLocked(false);
    setIsVictoryJumping(false);
    setStatusFeedback('');
    setPhase('PLAYING');
  };

  const handleRestart = () => {
    soundFx.playTap();
    clearTimers();
    hasTriggeredCelebrationRef.current = false;
    setCards(buildShuffledDeck());
    setSelectedIndices([]);
    setMismatchIndices([]);
    setJustMatchedIndices([]);
    setMoves(0);
    setIsLocked(false);
    setIsVictoryJumping(false);
    setStatusFeedback('');
    setPhase('PLAYING');
  };

  const handleCardClick = (index: number) => {
    if (phase !== 'PLAYING' || isLocked || hasTriggeredCelebrationRef.current) return;
    if (selectedIndices.length >= 2) return;

    const clicked = cards[index];
    if (!clicked || clicked.isFlipped || clicked.isMatched) return;

    soundFx.playCardFlip();

    const updatedCards = cards.map((card, i) =>
      i === index ? { ...card, isFlipped: true } : card
    );
    setCards(updatedCards);

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      setIsLocked(true);

      const [firstIdx, secondIdx] = nextSelected;
      const firstCard = updatedCards[firstIdx];
      const secondCard = updatedCards[secondIdx];

      if (firstCard.type.id === secondCard.type.id) {
        // Match found!
        flipTimeoutRef.current = window.setTimeout(() => {
          soundFx.playMatchSuccess();
          setJustMatchedIndices([firstIdx, secondIdx]);
          setStatusFeedback('Sweet match! 🍫💕');
          setCards((prev) =>
            prev.map((card, i) =>
              i === firstIdx || i === secondIdx ? { ...card, isMatched: true } : card
            )
          );
          setSelectedIndices([]);

          // Unlock only if there are still unmatched pairs remaining
          const matchedCountAfter = updatedCards.filter(
            (c, i) => c.isMatched || i === firstIdx || i === secondIdx
          ).length;
          if (matchedCountAfter < 10) {
            setIsLocked(false);
          }

          window.setTimeout(() => {
            setJustMatchedIndices([]);
          }, 700);
        }, 280);
      } else {
        // Mismatch: gentle wobble, then flip both back
        setMismatchIndices([firstIdx, secondIdx]);
        setStatusFeedback('Oops, not a match — try again! 🍫');
        soundFx.playErrorWobble();

        flipTimeoutRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((card, i) =>
              i === firstIdx || i === secondIdx ? { ...card, isFlipped: false } : card
            )
          );
          setMismatchIndices([]);
          setSelectedIndices([]);
          setIsLocked(false);
        }, 780);
      }
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 pt-2 pb-12"
    >
      <PageFloatingStickers page="chocolate" />

      {/* Floating Sky Blue, Pastel Blue, Royal Blue, White & Heart Balloons + Confetti on Win */}
      {phase === 'CELEBRATION' && <CelebrationSky />}

      <AnimatePresence mode="wait">
        {/* ================================================================
            PHASE 1: GAME INTRODUCTION SCREEN
           ================================================================ */}
        {phase === 'INTRO' && (
          <motion.div
            key="choco-intro"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_24px_60px_rgba(36,87,197,0.14)] p-4 sm:p-10 text-center overflow-hidden"
          >
            {/* Top Navigation Bar */}
            <div className="flex items-center justify-between mb-4">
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
                aria-label="Close chocolate challenge"
                className="min-h-[44px] min-w-[44px] rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] flex items-center justify-center hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Decorative Bow & Sparkles */}
            <div className="flex items-center justify-center gap-3 mb-3">
              <Sparkles className="w-5 h-5 text-[#2457C5] animate-twinkle" aria-hidden="true" />
              <CuteBowSVG className="w-16 h-11" />
              <Heart className="w-5 h-5 text-[#173B8F] fill-[#5AB2FF] animate-twinkle" aria-hidden="true" />
            </div>

            {/* Cute Panda Holding Chocolate */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-32 h-32 min-[360px]:w-40 min-[360px]:h-40 sm:w-48 sm:h-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-[0_14px_32px_rgba(36,87,197,0.16)] bg-[#F4FAFF] mb-4 sm:mb-5"
            >
              <IllustrationFrame
                src={IMAGES.pandaHoldingChocolate}
                alt="Cute baby panda wearing a sky blue bow holding a chocolate bar"
                className="w-full h-full object-cover"
                fallbackTitle="Chocolate Panda"
              />
            </motion.div>

            <h1 className="font-cursive text-[34px] min-[360px]:text-4xl sm:text-5xl md:text-6xl text-[#2457C5] leading-tight text-balance">
              Sweet Chocolate Challenge 🍫
            </h1>

            <p className="mt-3 font-handwritten text-2xl sm:text-3xl text-[#173B8F] font-semibold max-w-lg mx-auto leading-snug">
              Match all your favorite chocolates to unlock a special birthday surprise!
            </p>

            {/* Preview strip of the 5 chocolate treats */}
            <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2 sm:gap-4 flex-wrap max-w-md mx-auto">
              {CHOCOLATE_TYPES.map((choco, idx) => (
                <motion.div
                  key={choco.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06 }}
                  className={`w-11 h-11 min-[360px]:w-13 min-[360px]:h-13 sm:w-16 sm:h-16 rounded-2xl ${choco.accentBg} border-2 ${choco.accentBorder} p-1 shadow-sm`}
                  title={choco.title}
                >
                  <IllustrationFrame
                    src={choco.image}
                    alt={choco.title}
                    className="w-full h-full object-contain rounded-xl"
                    fallbackTitle={choco.title}
                  />
                </motion.div>
              ))}
            </div>

            {/* Prominent Let's Play Bubble Button */}
            <div className="mt-8">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={startGame}
                className="min-h-[54px] px-8 sm:px-10 py-3.5 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-base sm:text-lg shadow-[0_12px_28px_rgba(36,87,197,0.32)] hover:shadow-[0_16px_34px_rgba(23,59,143,0.44)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer whitespace-nowrap shrink-0"
              >
                Let&apos;s Play 🍫
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ================================================================
            PHASE 2: 10-CARD CHOCOLATE MATCHING GAME (5 PAIRS)
           ================================================================ */}
        {phase === 'PLAYING' && (
          <motion.div
            key="choco-playing"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_24px_60px_rgba(36,87,197,0.14)] p-3.5 sm:p-7"
          >
            {/* Top Utility Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-4">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  onClose();
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/95 border border-[#87CEEB] text-[#16345C] text-xs sm:text-sm font-bold hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Gifts</span>
              </button>

              <div className="flex items-center gap-2">
                <TinyPandaSVG className="w-10 h-8 hidden sm:block" />
                <button
                  type="button"
                  onClick={handleRestart}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-white border border-[#87CEEB] text-[#16345C] text-xs sm:text-sm font-bold hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Game</span>
                </button>
              </div>
            </div>

            {/* Game Title & Counters */}
            <div className="text-center mb-3.5 sm:mb-4">
              <h1 className="font-cursive text-[32px] min-[360px]:text-4xl sm:text-5xl text-[#2457C5] leading-tight">
                Find Your Sweet Matches! 🍫
              </h1>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base font-bold text-[#16345C] tabular-nums">
                <span>{matchedPairs} / 5 Sweet Pairs Matched</span>
                <span aria-hidden="true" className="text-[#87CEEB]">·</span>
                <span>Moves: {moves}</span>
              </div>

              {/* Progress Bar */}
              <div className="max-w-md mx-auto mt-3">
                <div className="h-3 w-full rounded-full bg-[#DCEEFF] border border-[#C5E3F6] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#87CEEB] via-[#5AB2FF] to-[#2457C5] transition-all duration-300"
                    style={{ width: `${(matchedPairs / 5) * 100}%` }}
                  />
                </div>
              </div>

              {/* Live Feedback Banner ("Sweet match! 🍫💕" / "You did it! 🍫💕") */}
              <div className="min-h-[30px] mt-2.5 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {statusFeedback && (
                    <motion.p
                      key={statusFeedback + matchedPairs + moves}
                      initial={{ opacity: 0, y: 4, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="font-handwritten text-2xl sm:text-[26px] font-bold text-[#2457C5]"
                      role="status"
                    >
                      {statusFeedback}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 10 Chocolate Cards Grid: 2 cols on mobile, 3 on tablet, 5 on desktop */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 max-w-4xl mx-auto">
              {cards.map((card, index) => {
                const revealed = card.isFlipped || card.isMatched;
                const isMismatched = mismatchIndices.includes(index);
                const isJustMatched = justMatchedIndices.includes(index);

                return (
                  <motion.div
                    key={card.uid}
                    initial={{ opacity: 0, y: 18, scale: 0.9 }}
                    animate={{
                      opacity: 1,
                      y: isVictoryJumping ? [0, -14, 0, -10, 0] : isJustMatched ? [0, -10, 0] : 0,
                      x: isMismatched ? [0, -6, 6, -4, 4, 0] : 0,
                      scale: isJustMatched ? [1, 1.07, 1] : 1,
                    }}
                    transition={{
                      opacity: { duration: 0.35, delay: index * 0.04 },
                      y: isVictoryJumping
                        ? { duration: 0.75, delay: index * 0.04 }
                        : { duration: 0.35, delay: index * 0.04 },
                      x: { duration: 0.36 },
                    }}
                    className="relative"
                  >
                    {/* Tiny heart & sparkle burst on matched cards */}
                    <AnimatePresence>
                      {isJustMatched && (
                        <motion.div
                          initial={{ opacity: 1, y: 0, scale: 0.6 }}
                          animate={{ opacity: 0, y: -26, scale: 1.2 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.6 }}
                          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1"
                          aria-hidden="true"
                        >
                          <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB]" />
                          <Sparkles className="w-4 h-4 text-[#D97706]" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="button"
                      whileTap={!revealed && !isLocked ? { scale: 0.93 } : undefined}
                      onClick={() => handleCardClick(index)}
                      disabled={revealed || isLocked}
                      aria-label={
                        revealed
                          ? `${card.type.title} revealed`
                          : `Face-down chocolate wrapper ${index + 1}`
                      }
                      className="card-perspective group relative aspect-[3/3.65] w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] rounded-2xl sm:rounded-3xl cursor-pointer disabled:cursor-default"
                    >
                      <div className={`card-inner-3d ${revealed ? 'is-flipped' : ''}`}>
                        {/* Card Back (Face Down): Cream & Sky-Blue Chocolate Gift Wrapper */}
                        <div className="card-face rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#EAF6FF] to-[#B9E5FF] border-2 border-[#5AB2FF] shadow-[0_8px_20px_rgba(36,87,197,0.14)] p-2 sm:p-2.5 flex flex-col items-center justify-center transition-transform group-hover:scale-[1.03]">
                          {/* Glossy highlight sheen */}
                          <div
                            className="pointer-events-none absolute inset-x-3 top-1.5 h-3 rounded-full bg-white/75 blur-[1px]"
                            aria-hidden="true"
                          />
                          <div className="w-full h-full rounded-xl sm:rounded-2xl border-2 border-dashed border-[#5AB2FF]/75 bg-white/50 flex flex-col items-center justify-center gap-1.5 px-1">
                            <CuteBowSVG className="w-10 h-7 sm:w-11 sm:h-8 drop-shadow-sm" />
                            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#5AB2FF] to-[#173B8F] text-white font-bold text-lg sm:text-xl flex items-center justify-center shadow-sm">
                              ?
                            </span>
                            <span className="font-handwritten text-base sm:text-lg text-[#173B8F] font-bold leading-none">
                              Choco Gift
                            </span>
                          </div>
                        </div>

                        {/* Card Front (Revealed): Glossy Chocolate Wrapper Illustration */}
                        <div
                          className={`card-face card-face-back rounded-2xl sm:rounded-3xl ${card.type.accentBg} border-2 ${
                            card.isMatched
                              ? 'border-[#2457C5] shadow-[0_0_20px_rgba(90,178,255,0.45)]'
                              : card.type.accentBorder
                          } p-2 sm:p-2.5 flex flex-col items-center justify-between shadow-md overflow-hidden`}
                        >
                          {/* Top wrapper color bar accent */}
                          <div
                            className={`w-full h-1.5 rounded-full bg-gradient-to-r ${card.type.wrapperGradient} mb-1 shrink-0`}
                            aria-hidden="true"
                          />
                          <div className="w-full flex-1 rounded-xl bg-[#FFFDF8] flex items-center justify-center p-1 overflow-hidden">
                            <IllustrationFrame
                              src={card.type.image}
                              alt={card.type.title}
                              className="w-full h-full object-contain rounded-lg"
                              fallbackTitle={card.type.title}
                            />
                          </div>
                          <div className="mt-1 text-center w-full">
                            <p
                              className={`text-[11px] sm:text-xs font-bold leading-tight truncate ${card.type.badgeText}`}
                            >
                              {card.type.title}
                            </p>
                            {card.isMatched ? (
                              <p className="text-[10px] font-bold text-[#2457C5] leading-tight">
                                Matched 💕
                              </p>
                            ) : (
                              <p className="text-[10px] font-medium text-[#16345C]/75 leading-tight truncate">
                                {card.type.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ================================================================
            PHASE 3: MAGICAL BIRTHDAY CELEBRATION SCENE (AUTO-TRIGGERED)
           ================================================================ */}
        {phase === 'CELEBRATION' && (
          <motion.div
            key="choco-celebration"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#FFFDF8] via-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_28px_70px_rgba(36,87,197,0.2)] p-4 sm:p-8 lg:p-10 text-center overflow-hidden"
          >
            {/* Celebration Top Ribbon */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-4">
              <span className="text-xs sm:text-sm font-bold text-[#2457C5] tabular-nums">
                5 / 5 Sweet Pairs Matched · Moves: {moves}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#16345C]">
                You did it! 🍫💕
              </span>
            </div>

            {/* Celebration Stage: Fairy-Light Tree + Folded Greeting Card + Bouncing Birthday Doll */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center my-3 sm:my-4">
              {/* Left: Birthday Fairy-Light Tree */}
              <motion.div
                initial={{ opacity: 0, scale: 0.86, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="lg:col-span-3 flex flex-col items-center justify-center order-2 lg:order-1"
              >
                <BirthdayFairyTreeSVG className="w-36 h-40 sm:w-48 sm:h-52 drop-shadow-sm" />
              </motion.div>

              {/* Center: Animated Opening Folded Birthday Greeting Card */}
              <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 24, rotateX: -20, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full max-w-md rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#FFFFFF] via-[#F4FAFF] to-[#EAF6FF] border-2 border-[#87CEEB] shadow-[0_18px_46px_rgba(36,87,197,0.18)] p-5 sm:p-8"
                >
                  {/* Card Top Ribbon & Fold Crease Accent */}
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <Sparkles className="w-5 h-5 text-[#2457C5] animate-twinkle" aria-hidden="true" />
                    <CuteBowSVG className="w-16 h-11" />
                    <Heart className="w-5 h-5 text-[#173B8F] fill-[#5AB2FF] animate-twinkle" aria-hidden="true" />
                  </div>

                  {/* Birthday Cake Illustration inside the card */}
                  <div className="flex justify-center my-1">
                    <AnimatedCakeSVG className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-sm" />
                  </div>

                  {/* Exact Required Greeting Card Message */}
                  <h1 className="font-cursive text-[32px] min-[360px]:text-4xl sm:text-[44px] text-[#2457C5] leading-tight text-balance mt-1">
                    Happiest 21st Birthday, Dear Sony! 🎂💗
                  </h1>

                  <p className="mt-3.5 sm:mt-4 font-handwritten text-2xl sm:text-3xl text-[#16345C] font-semibold leading-snug">
                    Lots of love from your childhood friend, Mubeen.
                  </p>

                  {/* Decorative bottom hearts inside card */}
                  <div className="mt-4 flex items-center justify-center gap-2" aria-hidden="true">
                    <Heart className="w-4 h-4 text-[#5AB2FF] fill-[#87CEEB]" />
                    <TinyPandaSVG className="w-11 h-9" />
                    <Heart className="w-4 h-4 text-[#2457C5] fill-[#5AB2FF]" />
                  </div>
                </motion.div>
              </div>

              {/* Right: Cute Bouncing Birthday Doll */}
              <motion.div
                initial={{ opacity: 0, scale: 0.82, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.25 },
                  scale: { duration: 0.5, delay: 0.25 },
                  y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                }}
                className="lg:col-span-3 flex flex-col items-center justify-center order-3"
              >
                <div className="w-36 h-44 sm:w-44 sm:h-56 rounded-3xl overflow-hidden border-4 border-white shadow-[0_14px_32px_rgba(36,87,197,0.16)] bg-[#F4FAFF]">
                  <IllustrationFrame
                    src={IMAGES.birthdayDoll}
                    alt="Cute pastel sky blue birthday doll holding a heart balloon"
                    className="w-full h-full object-cover"
                    fallbackTitle="Birthday Doll"
                  />
                </div>
              </motion.div>
            </div>

            {/* Required Closing Tagline Below Card */}
            <p className="mt-4 font-handwritten text-2xl sm:text-3xl text-[#173B8F] font-bold">
              Sweetest girl deserves the sweetest surprise! 💕
            </p>

            {/* Bottom Actions: Play Again + Back to Gifts 🎁 */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={handleRestart}
                className="min-h-[48px] px-6 py-3 rounded-full bg-white border-2 border-[#87CEEB] text-[#16345C] font-bold text-sm sm:text-base hover:bg-[#EAF6FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] cursor-pointer whitespace-nowrap shrink-0"
              >
                Play Again 🍫
              </button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  soundFx.playSparkle();
                  onClose();
                }}
                className="min-h-[52px] px-8 py-3.5 rounded-full bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-base sm:text-lg shadow-[0_12px_26px_rgba(36,87,197,0.3)] hover:shadow-[0_16px_34px_rgba(23,59,143,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] cursor-pointer whitespace-nowrap shrink-0"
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
