import { useEffect, useState } from 'react';

const SPLASH_HOLD_MS = 5000;
const SPLASH_FADE_MS = 800;

export function SplashScreen() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, SPLASH_HOLD_MS);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, SPLASH_HOLD_MS + SPLASH_FADE_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const isFading = phase === 'fading';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Himmat"
      className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-white transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isFading ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 splash-wordmark">
        <span className="font-display text-[44px] leading-none font-semibold tracking-[-0.02em] text-[#A16207]">
          Himmat
        </span>

        <div
          aria-hidden="true"
          className="w-28 h-[3px] rounded-full bg-[#E5E7EB] overflow-hidden"
        >
          <div className="h-full w-full origin-left bg-[#0B6B4F] splash-progress" />
        </div>
      </div>
    </div>
  );
}
