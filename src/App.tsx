import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ArrowLeft, Heart, Music, VolumeX } from 'lucide-react';
import { BIRTHDAY_PERSON } from './config/birthdayConfig';
import { FloatingAmbience } from './components/CuteArtwork';
import { PageWelcome } from './components/PageWelcome';
import { PageEntryCode } from './components/PageEntryCode';
import { GiftId, PageGifts } from './components/PageGifts';
import { GiftMemoriesView } from './components/GiftViews';
import { GiftChocolateGame } from './components/GiftChocolateGame';
import { GiftLetter } from './components/GiftLetter';
import { PageBirthdayCelebration } from './components/PageBirthdayCelebration';
import { PageSafePlace } from './components/PageSafePlace';
import { soundFx } from './utils/soundFx';

type ActivePage =
  | 'welcome'
  | 'code'
  | 'gifts'
  | 'gift-detail'
  | 'birthday-celebration'
  | 'next-surprise';

export default function App() {
  const [currentPage, setCurrentPage] = useState<ActivePage>('welcome');
  const [activeGift, setActiveGift] = useState<GiftId | null>(null);
  const [openedGifts, setOpenedGifts] = useState<Record<GiftId, boolean>>({
    wish: false,
    chocolate: false,
    letter: false,
  });
  const [musicOn, setMusicOn] = useState(true);

  // Brief gentle celebratory entrance shimmer when first opening the website
  const [showEntranceBanner, setShowEntranceBanner] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowEntranceBanner(false);
    }, 2600);

    soundFx.startMusic();

    const handleFirstGesture = () => {
      soundFx.resumeOnUserGesture();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      soundFx.stopMusic();
    };
  }, []);

  const handleToggleMusic = () => {
    const nextState = soundFx.toggleBackgroundMusic();
    setMusicOn(nextState);
  };

  const handleOpenGift = (gift: GiftId) => {
    // Gift 1 completes on Back to Gifts, Gift 2 on matching all 5 pairs, Gift 3 when the letter finishes typing
    setActiveGift(gift);
    setCurrentPage('gift-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseGift = (markWishCompleted = false) => {
    if (markWishCompleted && activeGift === 'wish') {
      setOpenedGifts((prev) => ({ ...prev, wish: true }));
    }
    setActiveGift(null);
    setCurrentPage('gifts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackStep = () => {
    soundFx.playTap();
    if (currentPage === 'next-surprise') {
      setCurrentPage('birthday-celebration');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentPage === 'birthday-celebration') {
      setCurrentPage('gifts');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentPage === 'gift-detail') {
      handleCloseGift();
    } else if (currentPage === 'gifts') {
      setCurrentPage('code');
    } else if (currentPage === 'code') {
      setCurrentPage('welcome');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="birthday-canvas min-h-screen w-full flex flex-col justify-between relative overflow-x-hidden">
        <FloatingAmbience />

        {/* Compact Top Bar (strictly within 15% mobile height cap) */}
        <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-[#F4FAFF]/85 border-b border-[#C5E3F6]">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              {currentPage !== 'welcome' && (
                <button
                  type="button"
                  onClick={handleBackStep}
                  aria-label="Go back"
                  className="min-h-[44px] min-w-[44px] -ml-1.5 rounded-full flex items-center justify-center text-[#16345C] hover:bg-[#DCEEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87CEEB] cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <span className="font-cursive text-[22px] sm:text-3xl text-[#2457C5] truncate">
                Sony&apos;s {BIRTHDAY_PERSON.ageLabel} Birthday
              </span>
            </div>

          <button
            type="button"
            onClick={handleToggleMusic}
            aria-pressed={musicOn}
            aria-label={musicOn ? 'Pause birthday music' : 'Play soft birthday music'}
            className={`min-h-[44px] px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87CEEB] cursor-pointer whitespace-nowrap shrink-0 ${
              musicOn
                ? 'bg-gradient-to-r from-[#5AB2FF] via-[#2457C5] to-[#173B8F] border-transparent text-white shadow-sm'
                : 'bg-white/95 border-[#87CEEB] text-[#16345C] hover:bg-[#EAF6FF]'
            }`}
          >
            {musicOn ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{musicOn ? 'Music On' : 'Music Off'}</span>
          </button>
        </div>
      </header>

      {/* Subtle Celebratory Entrance Ribbon (auto-fades, never blocks interaction) */}
      <AnimatePresence>
        {showEntranceBanner && currentPage === 'welcome' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none relative z-20 text-center pt-3 px-4"
          >
            <p className="font-handwritten text-xl sm:text-2xl text-[#2457C5] font-semibold">
              ✨ Happy 21st Birthday Surprise Loading... ✨
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main 4-Page Content Area */}
      <main className="relative z-10 flex-1 flex flex-col justify-center py-4 sm:py-6">
        <AnimatePresence mode="wait">
          {currentPage === 'welcome' && (
            <PageWelcome
              key="page-welcome"
              onAccept={() => {
                setCurrentPage('code');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentPage === 'code' && (
            <PageEntryCode
              key="page-code"
              onUnlock={() => {
                setCurrentPage('gifts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentPage === 'gifts' && (
            <PageGifts
              key="page-gifts"
              openedGifts={openedGifts}
              onSelectGift={handleOpenGift}
              onContinueToCelebration={() => {
                setCurrentPage('birthday-celebration');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentPage === 'gift-detail' && activeGift === 'wish' && (
            <GiftMemoriesView
              key="gift-memories"
              onClose={() => handleCloseGift(false)}
              onCompleteAndBack={() => handleCloseGift(true)}
            />
          )}

          {currentPage === 'gift-detail' && activeGift === 'chocolate' && (
            <GiftChocolateGame
              key="gift-chocolate"
              onClose={() => handleCloseGift(false)}
              onMarkCompleted={() =>
                setOpenedGifts((prev) => ({ ...prev, chocolate: true }))
              }
            />
          )}

          {currentPage === 'gift-detail' && activeGift === 'letter' && (
            <GiftLetter
              key="gift-letter"
              onClose={() => handleCloseGift(false)}
              onMarkCompleted={() =>
                setOpenedGifts((prev) => ({ ...prev, letter: true }))
              }
            />
          )}

          {currentPage === 'birthday-celebration' && (
            <PageBirthdayCelebration
              key="page-birthday-celebration"
              onBackToGifts={() => {
                setCurrentPage('gifts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onContinueToNextSurprise={() => {
                setCurrentPage('next-surprise');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentPage === 'next-surprise' && (
            <PageSafePlace
              key="page-safe-place"
              onBackToPrevious={() => {
                setCurrentPage('birthday-celebration');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onBackToStart={() => {
                setCurrentPage('welcome');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </AnimatePresence>
      </main>

        {/* Clean Personal Footer */}
        <footer className="relative z-10 py-5 px-4 text-center border-t border-[#C5E3F6]/80 bg-[#F4FAFF]/75">
          <p className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#16345C]">
            <span>Made with love by {BIRTHDAY_PERSON.senderName}</span>
            <Heart className="w-4 h-4 text-[#2457C5] fill-[#87CEEB]" aria-hidden="true" />
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
