import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Delete, Heart, Lock, Sparkles, Unlock } from 'lucide-react';
import { BIRTHDAY_PERSON, IMAGES, SECRET_BIRTHDAY_CODE } from '../config/birthdayConfig';
import {
  CuteBowSVG,
  IllustrationFrame,
  PageFloatingStickers,
  TinyPandaSVG,
} from './CuteArtwork';
import { soundFx } from '../utils/soundFx';

interface PageEntryCodeProps {
  onUnlock: () => void;
  onBack?: () => void;
}

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

export const PageEntryCode: React.FC<PageEntryCodeProps> = ({ onUnlock }) => {
  const [enteredCode, setEnteredCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const PANDA_SYMBOL = '🐼';
  const codeTokens = Array.from(enteredCode);
  const maxLength = Math.max(6, Array.from(SECRET_BIRTHDAY_CODE).length);

  const appendToken = (token: string) => {
    if (isUnlocked) return;
    if (codeTokens.length >= maxLength) return;
    soundFx.playTap();
    setErrorMessage('');
    setEnteredCode((prev) => prev + token);
  };

  const removeLastDigit = () => {
    if (isUnlocked || codeTokens.length === 0) return;
    soundFx.playTap();
    setErrorMessage('');
    setEnteredCode((prev) => Array.from(prev).slice(0, -1).join(''));
  };

  const validateCode = () => {
    if (isUnlocked) return;
    if (enteredCode.trim() === SECRET_BIRTHDAY_CODE) {
      soundFx.playUnlockFanfare();
      setErrorMessage('');
      setIsUnlocked(true);
      window.setTimeout(() => {
        onUnlock();
      }, 1050);
    } else {
      soundFx.playErrorWobble();
      setErrorMessage('Oops! Try again, birthday girl 💙');
      setShakeKey((k) => k + 1);
    }
  };

  // Support physical keyboard input as well
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isUnlocked) return;
      if (/^[0-9]$/.test(e.key)) {
        appendToken(e.key);
      } else if (e.key === 'Backspace') {
        removeLastDigit();
      } else if (e.key === 'Enter') {
        validateCode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-12"
    >
      <PageFloatingStickers page="code" />

      {/* Top Birthday Greeting Banner */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-6 sm:mb-8">
        <div className="inline-flex items-center justify-center gap-3 mb-2">
          <Sparkles className="w-5 h-5 text-[#2457C5]" aria-hidden="true" />
          <CuteBowSVG className="w-12 h-8" />
          <Sparkles className="w-5 h-5 text-[#2457C5]" aria-hidden="true" />
        </div>

        <h1 className="font-cursive text-[40px] min-[360px]:text-5xl sm:text-6xl md:text-7xl text-[#2457C5] leading-tight text-balance drop-shadow-[0_2px_10px_rgba(135,206,235,0.4)]">
          Happiest {BIRTHDAY_PERSON.ageLabel} Birthday
        </h1>

        <p className="mt-2 font-handwritten text-2xl sm:text-3xl md:text-4xl text-[#173B8F] font-semibold">
          To my dear special one, Ms. {BIRTHDAY_PERSON.nickname} ({BIRTHDAY_PERSON.fullName}) 💗
        </p>
      </div>

      {/* Main Split Card: Cute Greeting + Secret Code Keypad */}
      <div className="relative z-10 mx-auto max-w-4xl rounded-[28px] sm:rounded-[32px] bg-gradient-to-b from-[#FFFFFF] via-[#F4FAFF] to-[#EAF6FF] backdrop-blur-md border-2 border-[#C5E3F6] shadow-[0_20px_55px_rgba(36,87,197,0.12)] p-4 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left Decorative Column (Photo + Prompt) */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-32 h-32 min-[360px]:w-36 min-[360px]:h-36 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-[#DCEEFF] shadow-[0_12px_28px_rgba(36,87,197,0.16)] bg-[#F4FAFF]"
            >
              <IllustrationFrame
                src={IMAGES.birthdayGirlEntry}
                alt="Birthday girl Sony smiling in front of a glowing Happy Birthday backdrop with balloons and cake"
                className="w-full h-full object-cover object-[50%_34%]"
                fallbackTitle="Birthday Girl"
              />
            </motion.div>

            <div className="mt-5 space-y-2">
              <div className="inline-flex items-center gap-2 text-[#2457C5] font-bold text-sm">
                {isUnlocked ? (
                  <Unlock className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
                <span>Secret Surprise Vault</span>
              </div>
              <p className="text-base sm:text-lg font-semibold text-[#16345C] leading-snug max-w-xs mx-auto">
                Enter the secret birthday code to unlock your gifts
              </p>
              <p className="font-handwritten text-xl sm:text-2xl text-[#2457C5] inline-flex flex-wrap items-center justify-center gap-1.5">
                <span>Hint: What&apos;s common between both of our birthdays + our cute 🐼!</span>
                <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB] inline shrink-0" aria-hidden="true" />
              </p>
            </div>
          </div>

          {/* Right Column: Display + Keypad (Left) + Continue Bubble (Right) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Code Display Area */}
            <motion.div
              key={shakeKey}
              animate={shakeKey > 0 ? { x: [0, -9, 9, -6, 6, 0] } : {}}
              transition={{ duration: 0.42 }}
              className="w-full max-w-md mb-5"
            >
              <div
                aria-label="Entered secret code"
                className={`min-h-[58px] sm:min-h-[64px] w-full rounded-2xl px-2.5 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 border-2 transition-colors ${
                  isUnlocked
                    ? 'bg-[#EAF6FF] border-[#2457C5]'
                    : errorMessage
                      ? 'bg-[#F4FAFF] border-[#173B8F]'
                      : 'bg-[#F4FAFF] border-[#C5E3F6]'
                }`}
              >
                {codeTokens.length === 0 ? (
                  <span className="text-sm sm:text-base font-medium text-[#4A709B]">
                    Tap numbers &amp; panda below...
                  </span>
                ) : (
                  codeTokens.map((token, index) => (
                    <motion.span
                      key={`${index}-${token}`}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 sm:w-11 sm:h-11 rounded-full font-bold text-base sm:text-xl flex items-center justify-center shadow-sm tabular-nums ${
                        token === PANDA_SYMBOL
                          ? 'bg-[#DCEEFF] border-2 border-[#87CEEB]'
                          : 'bg-gradient-to-br from-[#5AB2FF] to-[#2457C5] text-white'
                      }`}
                    >
                      {token === PANDA_SYMBOL ? (
                        <TinyPandaSVG className="w-5 h-4 sm:w-7 sm:h-6" />
                      ) : (
                        token
                      )}
                    </motion.span>
                  ))
                )}
              </div>

              {/* Error or Unlock Status Feedback */}
              <div className="min-h-[28px] mt-2 text-center">
                <AnimatePresence mode="wait">
                  {errorMessage && (
                    <motion.p
                      key="err"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-sm sm:text-base font-semibold text-[#173B8F]"
                      role="alert"
                    >
                      {errorMessage}
                    </motion.p>
                  )}
                  {isUnlocked && (
                    <motion.p
                      key="ok"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-base font-bold text-[#2457C5] flex items-center justify-center gap-1.5"
                      role="status"
                    >
                      <Heart className="w-4 h-4 fill-[#87CEEB] text-[#2457C5]" />
                      <span>Unlocked! Opening your surprises...</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Keypad Layout: Numbers 0-9 + × on Left, Continue Bubble on Right */}
            <div className="w-full max-w-md flex flex-col sm:flex-row items-center sm:items-stretch justify-center gap-4 sm:gap-5">
              {/* Left Side: 0-9 Bubbly Number Pad & × Removal Button */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {KEYPAD_ROWS.flat().map((num) => (
                  <motion.button
                    key={num}
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => appendToken(num)}
                    className="w-[58px] h-[58px] min-[360px]:w-16 min-[360px]:h-16 sm:w-[66px] sm:h-[66px] rounded-full bg-gradient-to-br from-[#68BEFF] via-[#2457C5] to-[#173B8F] text-white font-bold text-xl shadow-[0_6px_16px_rgba(36,87,197,0.26)] hover:shadow-[0_8px_20px_rgba(23,59,143,0.36)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] flex items-center justify-center cursor-pointer tabular-nums"
                  >
                    {num}
                  </motion.button>
                ))}

                {/* Bottom row: Interactive Cute Panda button, 0, and × Remove button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => appendToken(PANDA_SYMBOL)}
                  aria-label="Enter panda symbol"
                  className="w-[58px] h-[58px] min-[360px]:w-16 min-[360px]:h-16 sm:w-[66px] sm:h-[66px] rounded-full bg-gradient-to-br from-[#F4FAFF] to-[#DCEEFF] border-2 border-[#87CEEB] shadow-[0_6px_16px_rgba(36,87,197,0.16)] hover:from-[#EAF6FF] hover:to-[#B9E5FF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] flex items-center justify-center cursor-pointer"
                >
                  <TinyPandaSVG className="w-9 h-7 sm:w-10 sm:h-8" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => appendToken('0')}
                  className="w-[58px] h-[58px] min-[360px]:w-16 min-[360px]:h-16 sm:w-[66px] sm:h-[66px] rounded-full bg-gradient-to-br from-[#68BEFF] via-[#2457C5] to-[#173B8F] text-white font-bold text-xl shadow-[0_6px_16px_rgba(36,87,197,0.26)] hover:shadow-[0_8px_20px_rgba(23,59,143,0.36)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] flex items-center justify-center cursor-pointer tabular-nums"
                >
                  0
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={removeLastDigit}
                  aria-label="Remove last digit"
                  className="w-[58px] h-[58px] min-[360px]:w-16 min-[360px]:h-16 sm:w-[66px] sm:h-[66px] rounded-full bg-gradient-to-br from-[#DCEEFF] to-[#B9E5FF] border-2 border-[#87CEEB] text-[#16345C] font-bold text-2xl shadow-sm hover:from-[#C5E3F6] hover:to-[#87CEEB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B9E5FF] flex items-center justify-center cursor-pointer"
                >
                  <span aria-hidden="true">×</span>
                  <Delete className="sr-only" />
                </motion.button>
              </div>

              {/* Right Side: Rounded Bubble Continue Button */}
              <div className="flex flex-col items-center justify-center w-full sm:w-auto">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={validateCode}
                  className="w-full sm:w-32 sm:h-full min-h-[56px] sm:min-h-[180px] rounded-full sm:rounded-[36px] bg-gradient-to-b from-[#5AB2FF] via-[#2457C5] to-[#173B8F] text-white font-bold text-base sm:text-lg px-6 py-4 shadow-[0_12px_26px_rgba(23,59,143,0.28)] hover:shadow-[0_16px_32px_rgba(23,59,143,0.42)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#87CEEB] flex sm:flex-col items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
