import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface IllustrationFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Resilient image wrapper honoring the Zero-Broken-Image Policy.
 */
export const IllustrationFrame: React.FC<IllustrationFrameProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Birthday Illustration',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#DCEEFF] via-[#F4FAFF] to-[#B9E5FF] p-4 text-center border border-[#87CEEB] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Heart className="w-8 h-8 text-[#2457C5] fill-[#87CEEB] mb-2" />
        <span className="text-xs font-semibold text-[#16345C]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

/**
 * Cute satin sky blue & royal blue ribbon bow SVG
 */
export const CuteBowSVG: React.FC<{ className?: string }> = ({ className = 'w-14 h-10' }) => (
  <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
    {/* Left ribbon tail */}
    <path
      d="M55 42 C38 52 24 66 18 76 C29 73 39 67 49 52 Z"
      fill="#2457C5"
    />
    {/* Right ribbon tail */}
    <path
      d="M65 42 C82 52 96 66 102 76 C91 73 81 67 71 52 Z"
      fill="#173B8F"
    />
    {/* Left bow loop */}
    <path
      d="M54 38 C32 10 8 18 12 42 C15 58 38 54 54 42 Z"
      fill="#87CEEB"
      stroke="#2457C5"
      strokeWidth="2.5"
    />
    <path
      d="M46 39 C32 25 20 29 22 41 C24 48 36 46 46 41 Z"
      fill="#DCEEFF"
      opacity="0.78"
    />
    {/* Right bow loop */}
    <path
      d="M66 38 C88 10 112 18 108 42 C105 58 82 54 66 42 Z"
      fill="#5AB2FF"
      stroke="#2457C5"
      strokeWidth="2.5"
    />
    <path
      d="M74 39 C88 25 100 29 98 41 C96 48 84 46 74 41 Z"
      fill="#DCEEFF"
      opacity="0.72"
    />
    {/* Center knot */}
    <rect
      x="50"
      y="30"
      width="20"
      height="20"
      rx="9"
      fill="#2457C5"
      stroke="#173B8F"
      strokeWidth="2"
    />
    <circle cx="57" cy="37" r="3" fill="#B9E5FF" opacity="0.85" />
  </svg>
);

/**
 * Tiny peeking panda SVG for semicircles, corners, and letter headers
 */
export const TinyPandaSVG: React.FC<{ className?: string }> = ({ className = 'w-16 h-14' }) => (
  <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
    {/* Ears */}
    <circle cx="28" cy="26" r="14" fill="#1E293B" />
    <circle cx="92" cy="26" r="14" fill="#1E293B" />
    <circle cx="28" cy="26" r="6" fill="#B9E5FF" opacity="0.75" />
    <circle cx="92" cy="26" r="6" fill="#B9E5FF" opacity="0.75" />
    {/* Head */}
    <ellipse cx="60" cy="52" rx="40" ry="33" fill="#FFFDF8" stroke="#1E293B" strokeWidth="3" />
    {/* Eye patches */}
    <ellipse cx="43" cy="48" rx="10" ry="12" transform="rotate(-14 43 48)" fill="#1E293B" />
    <ellipse cx="77" cy="48" rx="10" ry="12" transform="rotate(14 77 48)" fill="#1E293B" />
    {/* Sparkling eyes */}
    <circle cx="44" cy="46" r="3.4" fill="#FFFFFF" />
    <circle cx="76" cy="46" r="3.4" fill="#FFFFFF" />
    <circle cx="46" cy="49" r="1.4" fill="#FFFFFF" />
    <circle cx="78" cy="49" r="1.4" fill="#FFFFFF" />
    {/* Soft sky-blue blush cheeks */}
    <ellipse cx="32" cy="60" rx="7" ry="4.2" fill="#B9E5FF" opacity="0.85" />
    <ellipse cx="88" cy="60" rx="7" ry="4.2" fill="#B9E5FF" opacity="0.85" />
    {/* Cute nose & smile */}
    <ellipse cx="60" cy="57" rx="5.5" ry="3.8" fill="#1E293B" />
    <path
      d="M52 64 C55 68 59 67 60 63 C61 67 65 68 68 64"
      stroke="#1E293B"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Tiny royal blue heart on head */}
    <path
      d="M60 15 C57 11 51 12 51 17 C51 22 60 27 60 27 C60 27 69 22 69 17 C69 12 63 11 60 15 Z"
      fill="#2457C5"
    />
    {/* Paws */}
    <ellipse cx="34" cy="84" rx="10" ry="7" fill="#1E293B" />
    <ellipse cx="86" cy="84" rx="10" ry="7" fill="#1E293B" />
  </svg>
);

/**
 * Animated 21st Birthday Cake SVG with pastel blue icing & glowing flickering flames
 */
export const AnimatedCakeSVG: React.FC<{ className?: string }> = ({ className = 'w-44 h-44' }) => (
  <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
    {/* Cake stand */}
    <ellipse cx="100" cy="176" rx="70" ry="11" fill="#DCEEFF" stroke="#87CEEB" strokeWidth="2.5" />
    <rect x="90" y="160" width="20" height="16" rx="4" fill="#B9E5FF" />
    <ellipse cx="100" cy="160" rx="64" ry="9" fill="#FFFDF8" stroke="#87CEEB" strokeWidth="2.5" />

    {/* Bottom tier */}
    <rect x="42" y="114" width="116" height="46" rx="14" fill="#B9E5FF" stroke="#2457C5" strokeWidth="2.5" />
    {/* Frosting scallops bottom tier */}
    <path
      d="M42 124 Q54 136 66 124 Q78 136 90 124 Q102 136 114 124 Q126 136 138 124 Q150 136 158 124 L158 116 Q158 112 152 112 L48 112 Q42 112 42 116 Z"
      fill="#F4FAFF"
    />
    {/* Blue decorative pearls */}
    <circle cx="62" cy="143" r="4" fill="#2457C5" />
    <circle cx="88" cy="146" r="4" fill="#5AB2FF" />
    <circle cx="114" cy="146" r="4" fill="#2457C5" />
    <circle cx="138" cy="143" r="4" fill="#5AB2FF" />

    {/* Top tier */}
    <rect x="60" y="76" width="80" height="38" rx="12" fill="#87CEEB" stroke="#2457C5" strokeWidth="2.5" />
    <path
      d="M60 85 Q70 95 80 85 Q90 95 100 85 Q110 95 120 85 Q130 95 140 85 L140 78 Q140 74 134 74 L66 74 Q60 74 60 78 Z"
      fill="#FFFDF8"
    />
    {/* Tiny heart on top tier */}
    <path
      d="M100 98 C97 94 91 95 91 100 C91 104 100 109 100 109 C100 109 109 104 109 100 C109 95 103 94 100 98 Z"
      fill="#FFFDF8"
    />

    {/* "2" and "1" candles */}
    <rect x="81" y="45" width="10" height="29" rx="4" fill="#FFD166" stroke="#D97706" strokeWidth="2" />
    <rect x="109" y="45" width="10" height="29" rx="4" fill="#2457C5" stroke="#173B8F" strokeWidth="2" />
    {/* Candle stripes */}
    <line x1="81" y1="55" x2="91" y2="59" stroke="#FFFDF8" strokeWidth="2.2" />
    <line x1="109" y1="55" x2="119" y2="59" stroke="#FFFDF8" strokeWidth="2.2" />

    {/* Flickering Flames */}
    <g className="animate-candle">
      <path d="M86 24 C81 31 81 40 86 42 C91 40 91 31 86 24 Z" fill="#FF9F1C" />
      <path d="M86 30 C84 34 84 39 86 40 C88 39 88 34 86 30 Z" fill="#FFF3B0" />
    </g>
    <g className="animate-candle" style={{ animationDelay: '0.35s' }}>
      <path d="M114 24 C109 31 109 40 114 42 C119 40 119 31 114 24 Z" fill="#FF9F1C" />
      <path d="M114 30 C112 34 112 39 114 40 C116 39 116 34 114 30 Z" fill="#FFF3B0" />
    </g>
  </svg>
);

/**
 * Distinct gift box SVG for Page 3 (3 blue-themed styles)
 */
export const GiftBoxSVG: React.FC<{
  variant: 1 | 2 | 3;
  className?: string;
}> = ({ variant, className = 'w-32 h-32' }) => {
  const palettes = {
    1: {
      box: '#B9E5FF',
      lid: '#87CEEB',
      ribbon: '#2457C5',
      bowLight: '#5AB2FF',
      stroke: '#173B8F',
      pattern: '#EAF6FF',
    },
    2: {
      box: '#87CEEB',
      lid: '#5AB2FF',
      ribbon: '#FFD166',
      bowLight: '#FFE699',
      stroke: '#173B8F',
      pattern: '#DCEEFF',
    },
    3: {
      box: '#F4FAFF',
      lid: '#DCEEFF',
      ribbon: '#2457C5',
      bowLight: '#87CEEB',
      stroke: '#173B8F',
      pattern: '#87CEEB',
    },
  };
  const p = palettes[variant];

  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="70" cy="126" rx="46" ry="8" fill="#B9E5FF" opacity="0.55" />

      {/* Gift box base */}
      <rect x="26" y="58" width="88" height="64" rx="12" fill={p.box} stroke={p.stroke} strokeWidth="2.8" />

      {/* Decorative motif per variant */}
      {variant === 1 && (
        <>
          <circle cx="44" cy="78" r="4" fill={p.pattern} />
          <circle cx="96" cy="78" r="4" fill={p.pattern} />
          <circle cx="44" cy="102" r="4" fill={p.pattern} />
          <circle cx="96" cy="102" r="4" fill={p.pattern} />
        </>
      )}
      {variant === 2 && (
        <>
          <line x1="42" y1="60" x2="42" y2="120" stroke={p.pattern} strokeWidth="4" opacity="0.7" />
          <line x1="98" y1="60" x2="98" y2="120" stroke={p.pattern} strokeWidth="4" opacity="0.7" />
        </>
      )}
      {variant === 3 && (
        <>
          <path
            d="M44 82 C42 79 38 80 38 83 C38 86 44 90 44 90 C44 90 50 86 50 83 C50 80 46 79 44 82 Z"
            fill={p.pattern}
          />
          <path
            d="M96 98 C94 95 90 96 90 99 C90 102 96 106 96 106 C96 106 102 102 102 99 C102 96 98 95 96 98 Z"
            fill={p.pattern}
          />
        </>
      )}

      {/* Vertical ribbon */}
      <rect x="62" y="58" width="16" height="64" fill={p.ribbon} />

      {/* Gift box lid */}
      <rect x="20" y="42" width="100" height="22" rx="9" fill={p.lid} stroke={p.stroke} strokeWidth="2.8" />
      <rect x="61" y="42" width="18" height="22" fill={p.ribbon} />

      {/* Big satin bow on lid */}
      <path
        d="M68 41 C50 18 32 24 36 39 C40 46 56 44 68 42 Z"
        fill={p.bowLight}
        stroke={p.stroke}
        strokeWidth="2.4"
      />
      <path
        d="M72 41 C90 18 108 24 104 39 C100 46 84 44 72 42 Z"
        fill={p.ribbon}
        stroke={p.stroke}
        strokeWidth="2.4"
      />
      <circle cx="70" cy="40" r="8" fill={p.ribbon} stroke={p.stroke} strokeWidth="2.4" />
    </svg>
  );
};

/**
 * Ambient floating blue hearts and tiny stars (compositor-only, zero clutter)
 */
export const FloatingAmbience: React.FC = () => {
  const items = [
    { left: '6%', top: '16%', delay: '0s', type: 'heart' as const },
    { left: '91%', top: '14%', delay: '0.8s', type: 'star' as const },
    { left: '12%', top: '72%', delay: '1.4s', type: 'star' as const },
    { left: '88%', top: '68%', delay: '0.4s', type: 'heart' as const },
    { left: '5%', top: '44%', delay: '1.9s', type: 'heart' as const },
    { left: '94%', top: '42%', delay: '1.1s', type: 'star' as const },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="absolute animate-twinkle hidden sm:block"
          style={{ left: item.left, top: item.top, animationDelay: item.delay }}
        >
          {item.type === 'heart' ? (
            <Heart className="w-5 h-5 text-[#5AB2FF]/45 fill-[#B9E5FF]/55" />
          ) : (
            <Sparkles className="w-5 h-5 text-[#2457C5]/35" />
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * Mini custom blue birthday sticker SVGs (guarantees crisp sky/royal blue rendering across all devices)
 */
const MiniBalloonStickerSVG: React.FC<{ color?: string; className?: string }> = ({
  color = '#87CEEB',
  className = 'w-7 h-10',
}) => (
  <svg viewBox="0 0 36 52" fill="none" className={className} aria-hidden="true">
    <ellipse cx="18" cy="17" rx="13" ry="15" fill={color} stroke="#2457C5" strokeWidth="1.4" />
    <ellipse cx="13" cy="12" rx="3" ry="5" fill="#FFFFFF" opacity="0.55" transform="rotate(-18 13 12)" />
    <polygon points="18,32 15,36 21,36" fill={color} />
    <path d="M18 36 Q15 43 20 47 Q22 50 17 52" stroke="#2457C5" strokeWidth="1.3" fill="none" />
  </svg>
);

const MiniButterflyStickerSVG: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M19 17 C12 4 2 7 4 17 C5 23 13 24 19 20 Z"
      fill="#87CEEB"
      stroke="#2457C5"
      strokeWidth="1.4"
    />
    <path
      d="M21 17 C28 4 38 7 36 17 C35 23 27 24 21 20 Z"
      fill="#5AB2FF"
      stroke="#2457C5"
      strokeWidth="1.4"
    />
    <path
      d="M19 20 C12 22 8 30 14 32 C18 33 19 27 19 21 Z"
      fill="#B9E5FF"
      stroke="#2457C5"
      strokeWidth="1.3"
    />
    <path
      d="M21 20 C28 22 32 30 26 32 C22 33 21 27 21 21 Z"
      fill="#B9E5FF"
      stroke="#2457C5"
      strokeWidth="1.3"
    />
    <rect x="18.8" y="12" width="2.4" height="16" rx="1.2" fill="#173B8F" />
  </svg>
);

const MiniCakeStickerSVG: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect x="7" y="21" width="26" height="13" rx="4" fill="#B9E5FF" stroke="#2457C5" strokeWidth="1.4" />
    <path d="M7 24 Q13 28 20 24 Q27 28 33 24 L33 21 L7 21 Z" fill="#FFFFFF" />
    <rect x="18" y="12" width="4" height="9" rx="1.5" fill="#2457C5" />
    <path d="M20 5 C17.5 8 17.5 11.5 20 12.2 C22.5 11.5 22.5 8 20 5 Z" fill="#FF9F1C" />
  </svg>
);

const MiniGiftStickerSVG: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <rect x="8" y="17" width="24" height="17" rx="3.5" fill="#B9E5FF" stroke="#2457C5" strokeWidth="1.4" />
    <rect x="6" y="13" width="28" height="6" rx="2.5" fill="#87CEEB" stroke="#2457C5" strokeWidth="1.4" />
    <rect x="18" y="13" width="4" height="21" fill="#2457C5" />
    <path d="M20 13 C15 7 11 10 14 13 Z" fill="#5AB2FF" stroke="#2457C5" strokeWidth="1.2" />
    <path d="M20 13 C25 7 29 10 26 13 Z" fill="#2457C5" stroke="#173B8F" strokeWidth="1.2" />
  </svg>
);

const MiniBlueFlowerSVG: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <circle cx="18" cy="10" r="5" fill="#B9E5FF" stroke="#2457C5" strokeWidth="1.2" />
    <circle cx="26" cy="16" r="5" fill="#87CEEB" stroke="#2457C5" strokeWidth="1.2" />
    <circle cx="23" cy="25" r="5" fill="#B9E5FF" stroke="#2457C5" strokeWidth="1.2" />
    <circle cx="13" cy="25" r="5" fill="#87CEEB" stroke="#2457C5" strokeWidth="1.2" />
    <circle cx="10" cy="16" r="5" fill="#B9E5FF" stroke="#2457C5" strokeWidth="1.2" />
    <circle cx="18" cy="18" r="4" fill="#FFD166" />
  </svg>
);

export type StickerPageType =
  | 'welcome'
  | 'code'
  | 'gifts'
  | 'memories'
  | 'chocolate'
  | 'letter'
  | 'celebration'
  | 'safe-place';

interface StickerPlacement {
  kind: 'balloon-sky' | 'balloon-royal' | 'gift' | 'cake' | 'star' | 'sparkle' | 'heart' | 'butterfly' | 'flower' | 'bow' | 'panda';
  top: string;
  left?: string;
  right?: string;
  delay: string;
  motion: 'drift' | 'bounce' | 'twinkle';
  mobileSafe?: boolean;
}

const PAGE_STICKER_MAP: Record<StickerPageType, StickerPlacement[]> = {
  welcome: [
    { kind: 'balloon-sky', top: '6%', left: '3%', delay: '0s', motion: 'drift', mobileSafe: true },
    { kind: 'gift', top: '8%', right: '3%', delay: '0.6s', motion: 'bounce', mobileSafe: true },
    { kind: 'star', top: '34%', left: '3%', delay: '1.1s', motion: 'twinkle' },
    { kind: 'balloon-royal', top: '36%', right: '3%', delay: '0.9s', motion: 'drift' },
    { kind: 'heart', top: '68%', left: '5%', delay: '0.4s', motion: 'bounce' },
    { kind: 'sparkle', top: '72%', right: '5%', delay: '1.5s', motion: 'twinkle', mobileSafe: true },
  ],
  code: [
    { kind: 'star', top: '5%', left: '3%', delay: '0.2s', motion: 'twinkle', mobileSafe: true },
    { kind: 'sparkle', top: '6%', right: '3%', delay: '0.8s', motion: 'twinkle', mobileSafe: true },
    { kind: 'heart', top: '42%', left: '2.5%', delay: '0.5s', motion: 'drift' },
    { kind: 'star', top: '46%', right: '2.5%', delay: '1.3s', motion: 'bounce' },
    { kind: 'panda', top: '78%', right: '4%', delay: '1.0s', motion: 'bounce' },
  ],
  gifts: [
    { kind: 'gift', top: '4%', left: '3%', delay: '0.1s', motion: 'bounce', mobileSafe: true },
    { kind: 'star', top: '5%', right: '3%', delay: '0.7s', motion: 'twinkle', mobileSafe: true },
    { kind: 'balloon-sky', top: '40%', left: '2%', delay: '1.1s', motion: 'drift' },
    { kind: 'bow', top: '42%', right: '2%', delay: '0.5s', motion: 'bounce' },
    { kind: 'heart', top: '76%', left: '3.5%', delay: '1.4s', motion: 'twinkle' },
    { kind: 'gift', top: '78%', right: '3.5%', delay: '0.9s', motion: 'drift' },
  ],
  memories: [
    { kind: 'heart', top: '5%', left: '3%', delay: '0s', motion: 'bounce', mobileSafe: true },
    { kind: 'flower', top: '6%', right: '3%', delay: '0.6s', motion: 'drift', mobileSafe: true },
    { kind: 'butterfly', top: '34%', left: '2.5%', delay: '1.0s', motion: 'drift' },
    { kind: 'star', top: '38%', right: '2.5%', delay: '0.4s', motion: 'twinkle' },
    { kind: 'sparkle', top: '72%', left: '4%', delay: '1.4s', motion: 'twinkle' },
    { kind: 'heart', top: '74%', right: '4%', delay: '0.8s', motion: 'bounce' },
  ],
  chocolate: [
    { kind: 'gift', top: '5%', left: '3%', delay: '0.2s', motion: 'bounce', mobileSafe: true },
    { kind: 'star', top: '6%', right: '3%', delay: '0.7s', motion: 'twinkle', mobileSafe: true },
    { kind: 'balloon-sky', top: '40%', left: '2.5%', delay: '0.5s', motion: 'drift' },
    { kind: 'heart', top: '44%', right: '2.5%', delay: '1.2s', motion: 'bounce' },
    { kind: 'sparkle', top: '76%', left: '4%', delay: '1.0s', motion: 'twinkle' },
  ],
  letter: [
    { kind: 'heart', top: '5%', left: '3%', delay: '0.1s', motion: 'drift', mobileSafe: true },
    { kind: 'flower', top: '6%', right: '3%', delay: '0.7s', motion: 'bounce', mobileSafe: true },
    { kind: 'bow', top: '38%', left: '2.5%', delay: '0.4s', motion: 'drift' },
    { kind: 'sparkle', top: '40%', right: '2.5%', delay: '1.2s', motion: 'twinkle' },
    { kind: 'butterfly', top: '74%', left: '3.5%', delay: '0.9s', motion: 'drift' },
    { kind: 'star', top: '76%', right: '3.5%', delay: '1.5s', motion: 'twinkle' },
  ],
  celebration: [
    { kind: 'balloon-sky', top: '5%', left: '2.5%', delay: '0s', motion: 'drift', mobileSafe: true },
    { kind: 'cake', top: '6%', right: '2.5%', delay: '0.5s', motion: 'bounce', mobileSafe: true },
    { kind: 'star', top: '32%', left: '2%', delay: '0.9s', motion: 'twinkle' },
    { kind: 'balloon-royal', top: '34%', right: '2%', delay: '0.4s', motion: 'drift' },
    { kind: 'cake', top: '66%', left: '3%', delay: '1.2s', motion: 'bounce' },
    { kind: 'sparkle', top: '68%', right: '3%', delay: '0.7s', motion: 'twinkle', mobileSafe: true },
  ],
  'safe-place': [
    { kind: 'butterfly', top: '4%', left: '2.5%', delay: '0.1s', motion: 'drift', mobileSafe: true },
    { kind: 'heart', top: '5%', right: '2.5%', delay: '0.6s', motion: 'bounce', mobileSafe: true },
    { kind: 'star', top: '30%', left: '2%', delay: '1.1s', motion: 'twinkle' },
    { kind: 'butterfly', top: '34%', right: '2%', delay: '0.4s', motion: 'drift' },
    { kind: 'flower', top: '62%', left: '2.5%', delay: '0.8s', motion: 'bounce' },
    { kind: 'heart', top: '66%', right: '2.5%', delay: '1.4s', motion: 'twinkle', mobileSafe: true },
  ],
};

/**
 * Page-specific small floating sky-blue birthday stickers.
 * Always pointer-events-none and tucked in outer margins/corners so content & taps are never obstructed.
 */
export const PageFloatingStickers: React.FC<{ page: StickerPageType }> = ({ page }) => {
  const placements = PAGE_STICKER_MAP[page];

  const renderIcon = (kind: StickerPlacement['kind']) => {
    switch (kind) {
      case 'balloon-sky':
        return <MiniBalloonStickerSVG color="#87CEEB" className="w-6 h-9 sm:w-7 sm:h-10 drop-shadow-sm" />;
      case 'balloon-royal':
        return <MiniBalloonStickerSVG color="#5AB2FF" className="w-6 h-9 sm:w-7 sm:h-10 drop-shadow-sm" />;
      case 'gift':
        return <MiniGiftStickerSVG className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" />;
      case 'cake':
        return <MiniCakeStickerSVG className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" />;
      case 'butterfly':
        return <MiniButterflyStickerSVG className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" />;
      case 'flower':
        return <MiniBlueFlowerSVG className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-sm" />;
      case 'bow':
        return <CuteBowSVG className="w-8 h-6 drop-shadow-sm" />;
      case 'panda':
        return <TinyPandaSVG className="w-8 h-7 drop-shadow-sm" />;
      case 'heart':
        return <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#2457C5] fill-[#87CEEB] drop-shadow-sm" />;
      case 'star':
        return <span className="text-base sm:text-xl leading-none select-none drop-shadow-sm">⭐</span>;
      case 'sparkle':
      default:
        return <span className="text-base sm:text-xl leading-none select-none drop-shadow-sm">✨</span>;
    }
  };

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-16 bottom-6 z-[5] overflow-hidden"
      aria-hidden="true"
    >
      {placements.map((item, idx) => {
        const animClass =
          item.motion === 'drift'
            ? 'animate-sticker-drift'
            : item.motion === 'bounce'
              ? 'animate-sticker-bounce'
              : 'animate-twinkle';

        return (
          <div
            key={`${page}-sticker-${idx}`}
            className={`absolute ${item.mobileSafe ? 'opacity-70 sm:opacity-85' : 'hidden md:block opacity-85'} ${animClass}`}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              animationDelay: item.delay,
            }}
          >
            {renderIcon(item.kind)}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Birthday Fairy-Light Tree decorated with sky-blue, royal-blue & white balloons, ribbons, and glowing fairy lights
 */
export const BirthdayFairyTreeSVG: React.FC<{ className?: string }> = ({
  className = 'w-56 h-64',
}) => (
  <svg viewBox="0 0 220 250" fill="none" className={className} aria-hidden="true">
    {/* Soft ground shadow */}
    <ellipse cx="110" cy="236" rx="58" ry="10" fill="#B9E5FF" opacity="0.55" />

    {/* Decorative ribboned pot / base */}
    <path d="M84 198 L136 198 L128 234 L92 234 Z" fill="#B9E5FF" stroke="#173B8F" strokeWidth="2.5" />
    <rect x="80" y="192" width="60" height="10" rx="5" fill="#87CEEB" stroke="#173B8F" strokeWidth="2.5" />
    <path d="M96 214 Q110 222 124 214" stroke="#2457C5" strokeWidth="3" strokeLinecap="round" />

    {/* Tree trunk */}
    <rect x="101" y="152" width="18" height="42" rx="4" fill="#8B5A3C" stroke="#5C3A24" strokeWidth="2" />

    {/* Layered festive pastel-sage tree canopy */}
    <path
      d="M110 34 L172 112 Q176 118 168 118 L52 118 Q44 118 48 112 Z"
      fill="#B7E4C7"
      stroke="#52B788"
      strokeWidth="2.5"
    />
    <path
      d="M110 68 L184 148 Q188 155 178 155 L42 155 Q32 155 36 148 Z"
      fill="#95D5B2"
      stroke="#40916C"
      strokeWidth="2.5"
    />
    <path
      d="M110 102 L192 180 Q196 188 186 188 L34 188 Q24 188 28 180 Z"
      fill="#74C69D"
      stroke="#2D6A4F"
      strokeWidth="2.5"
    />

    {/* Top star */}
    <path
      d="M110 12 L115 24 L128 24 L118 32 L121 44 L110 37 L99 44 L102 32 L92 24 L105 24 Z"
      fill="#FFD166"
      stroke="#D97706"
      strokeWidth="2"
    />

    {/* Twinkling fairy-light garlands */}
    <path d="M74 88 Q110 104 146 88" stroke="#FFF3B0" strokeWidth="2" strokeDasharray="3 3" />
    <path d="M56 130 Q110 150 164 130" stroke="#FFF3B0" strokeWidth="2" strokeDasharray="3 3" />
    <path d="M44 170 Q110 190 176 170" stroke="#FFF3B0" strokeWidth="2" strokeDasharray="3 3" />

    {/* Glowing fairy-light bulbs */}
    {[
      [82, 94], [110, 99], [138, 94],
      [68, 136], [96, 143], [124, 143], [152, 136],
      [56, 176], [88, 183], [132, 183], [164, 176],
    ].map(([cx, cy], idx) => (
      <g key={idx} className="animate-twinkle" style={{ animationDelay: `${idx * 0.22}s` }}>
        <circle cx={cx} cy={cy} r="6.5" fill="#FFE66D" opacity="0.35" />
        <circle cx={cx} cy={cy} r="3.4" fill={idx % 2 === 0 ? '#FFF3B0' : '#87CEEB'} />
      </g>
    ))}

    {/* Mini Sky-Blue, Royal-Blue & White Balloons hanging on the tree */}
    <ellipse cx="66" cy="108" rx="9" ry="11" fill="#5AB2FF" stroke="#173B8F" strokeWidth="1.5" />
    <ellipse cx="154" cy="112" rx="9" ry="11" fill="#B9E5FF" stroke="#2457C5" strokeWidth="1.5" />
    <ellipse cx="48" cy="158" rx="10" ry="12" fill="#2457C5" stroke="#16345C" strokeWidth="1.5" />
    <ellipse cx="174" cy="156" rx="10" ry="12" fill="#EAF6FF" stroke="#2457C5" strokeWidth="1.5" />
    {/* Heart balloon ornament */}
    <path
      d="M110 124 C106 118 98 119 98 126 C98 133 110 140 110 140 C110 140 122 133 122 126 C122 119 114 118 110 124 Z"
      fill="#2457C5"
      stroke="#FFFDF8"
      strokeWidth="1.5"
    />

    {/* Cute Blue Ribbons */}
    <path d="M104 74 Q110 79 116 74 L118 82 L110 78 L102 82 Z" fill="#5AB2FF" />
    <path d="M84 156 Q90 161 96 156 L98 164 L90 160 L82 164 Z" fill="#2457C5" />
    <path d="M126 156 Q132 161 138 156 L140 164 L132 160 L124 164 Z" fill="#87CEEB" />
  </svg>
);

/**
 * Celebration Balloons (Sky Blue, Pastel Blue, Royal Blue, White & Heart-Shaped) & Confetti overlay
 */
export const CelebrationSky: React.FC = () => {
  const balloons = [
    { left: '5%', color: '#5AB2FF', delay: '0s', duration: '6.4s', size: 46, heart: false },
    { left: '14%', color: '#2457C5', delay: '0.4s', duration: '7.0s', size: 48, heart: true },
    { left: '24%', color: '#FFFFFF', delay: '0.8s', duration: '6.8s', size: 44, heart: false },
    { left: '36%', color: '#B9E5FF', delay: '0.2s', duration: '7.3s', size: 50, heart: false },
    { left: '49%', color: '#173B8F', delay: '0.6s', duration: '6.6s', size: 46, heart: true },
    { left: '63%', color: '#DCEEFF', delay: '0.1s', duration: '7.1s', size: 48, heart: false },
    { left: '76%', color: '#87CEEB', delay: '0.9s', duration: '6.5s', size: 46, heart: true },
    { left: '86%', color: '#FFFDF8', delay: '0.3s', duration: '7.2s', size: 42, heart: false },
    { left: '93%', color: '#2457C5', delay: '0.7s', duration: '6.9s', size: 44, heart: false },
  ];

  const confetti = [
    { left: '8%', color: '#5AB2FF', delay: '0.1s', duration: '4.2s' },
    { left: '16%', color: '#FFD166', delay: '0.6s', duration: '4.8s' },
    { left: '26%', color: '#2457C5', delay: '0.3s', duration: '4.5s' },
    { left: '38%', color: '#87CEEB', delay: '0.9s', duration: '5.1s' },
    { left: '50%', color: '#FFD166', delay: '0.2s', duration: '4.4s' },
    { left: '62%', color: '#173B8F', delay: '0.7s', duration: '4.9s' },
    { left: '74%', color: '#5AB2FF', delay: '0.4s', duration: '4.3s' },
    { left: '84%', color: '#B9E5FF', delay: '0.8s', duration: '4.7s' },
    { left: '94%', color: '#2457C5', delay: '0.5s', duration: '5.0s' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-40" aria-hidden="true">
      {confetti.map((piece, i) => (
        <span
          key={`conf-${i}`}
          className="absolute top-0 w-2.5 h-4 rounded-sm animate-confetti"
          style={{
            left: piece.left,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
          }}
        />
      ))}

      {balloons.map((b, i) => (
        <div
          key={`bal-${i}`}
          className="absolute bottom-0 animate-balloon"
          style={{
            left: b.left,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        >
          {b.heart ? (
            <svg width={b.size} height={b.size * 1.65} viewBox="0 0 64 104" fill="none">
              <path
                d="M32 22 C24 8 6 12 6 28 C6 45 32 60 32 60 C32 60 58 45 58 28 C58 12 40 8 32 22 Z"
                fill={b.color}
                stroke="#173B8F"
                strokeWidth="1.5"
              />
              <ellipse cx="19" cy="24" rx="4" ry="7" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 19 24)" />
              <path d="M32 60 Q28 74 34 84 Q37 92 31 102" stroke="#2457C5" strokeWidth="1.6" fill="none" />
            </svg>
          ) : (
            <svg width={b.size} height={b.size * 1.6} viewBox="0 0 60 96" fill="none">
              <ellipse cx="30" cy="30" rx="24" ry="29" fill={b.color} stroke="#5AB2FF" strokeWidth="1.4" />
              <ellipse cx="21" cy="20" rx="5" ry="9" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 21 20)" />
              <polygon points="30,58 25,64 35,64" fill={b.color} />
              <path d="M30 64 Q26 76 32 84 Q35 90 29 96" stroke="#2457C5" strokeWidth="1.6" fill="none" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * Cute animated panda holding a sky-blue heart for the completed birthday letter & Page 4/5
 */
export const PandaHoldingHeartSVG: React.FC<{ className?: string }> = ({
  className = 'w-28 h-28',
}) => (
  <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
    {/* Soft ground shadow */}
    <ellipse cx="80" cy="146" rx="44" ry="8" fill="#B9E5FF" opacity="0.55" />

    {/* Ears */}
    <circle cx="44" cy="36" r="16" fill="#1E293B" />
    <circle cx="116" cy="36" r="16" fill="#1E293B" />
    <circle cx="44" cy="36" r="7" fill="#B9E5FF" opacity="0.8" />
    <circle cx="116" cy="36" r="7" fill="#B9E5FF" opacity="0.8" />

    {/* Cute Chubby Body */}
    <ellipse cx="80" cy="116" rx="38" ry="30" fill="#FFFDF8" stroke="#1E293B" strokeWidth="3" />
    {/* Dark shoulder collar */}
    <path
      d="M46 104 Q80 120 114 104 Q112 94 80 94 Q48 94 46 104 Z"
      fill="#1E293B"
    />

    {/* Feet */}
    <ellipse cx="56" cy="140" rx="14" ry="9" fill="#1E293B" />
    <ellipse cx="104" cy="140" rx="14" ry="9" fill="#1E293B" />
    <ellipse cx="56" cy="140" rx="6" ry="4" fill="#B9E5FF" opacity="0.8" />
    <ellipse cx="104" cy="140" rx="6" ry="4" fill="#B9E5FF" opacity="0.8" />

    {/* Head */}
    <ellipse cx="80" cy="64" rx="44" ry="36" fill="#FFFDF8" stroke="#1E293B" strokeWidth="3" />

    {/* Tiny sky-blue bow on ear */}
    <path d="M104 22 C96 16 92 24 100 28 Z" fill="#5AB2FF" stroke="#2457C5" strokeWidth="1.5" />
    <path d="M110 22 C118 16 122 24 114 28 Z" fill="#87CEEB" stroke="#2457C5" strokeWidth="1.5" />
    <circle cx="107" cy="24" r="3.5" fill="#2457C5" />

    {/* Eye patches */}
    <ellipse cx="62" cy="60" rx="11" ry="13" transform="rotate(-14 62 60)" fill="#1E293B" />
    <ellipse cx="98" cy="60" rx="11" ry="13" transform="rotate(14 98 60)" fill="#1E293B" />

    {/* Happy sparkling eyes */}
    <circle cx="63" cy="58" r="3.8" fill="#FFFFFF" />
    <circle cx="97" cy="58" r="3.8" fill="#FFFFFF" />
    <circle cx="65" cy="61" r="1.5" fill="#FFFFFF" />
    <circle cx="99" cy="61" r="1.5" fill="#FFFFFF" />

    {/* Soft sky-blue blush cheeks */}
    <ellipse cx="48" cy="72" rx="7.5" ry="4.5" fill="#C5E3F6" opacity="0.9" />
    <ellipse cx="112" cy="72" rx="7.5" ry="4.5" fill="#C5E3F6" opacity="0.9" />

    {/* Nose & sweet smile */}
    <ellipse cx="80" cy="68" rx="5.8" ry="4" fill="#1E293B" />
    <path
      d="M72 75 C75 79 79 78 80 74 C81 78 85 79 88 75"
      stroke="#1E293B"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* Big Sky-Blue Heart held between paws */}
    <path
      d="M80 102 C72 91 55 95 55 109 C55 123 80 135 80 135 C80 135 105 123 105 109 C105 95 88 91 80 102 Z"
      fill="#5AB2FF"
      stroke="#2457C5"
      strokeWidth="2.5"
    />
    <ellipse cx="67" cy="105" rx="4" ry="7" fill="#FFFFFF" opacity="0.45" transform="rotate(-24 67 105)" />

    {/* Paws hugging the heart */}
    <ellipse cx="53" cy="114" rx="11" ry="8" transform="rotate(20 53 114)" fill="#1E293B" />
    <ellipse cx="107" cy="114" rx="11" ry="8" transform="rotate(-20 107 114)" fill="#1E293B" />
  </svg>
);

