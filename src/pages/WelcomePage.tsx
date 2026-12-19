import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_WORKSHOP_IMAGE } from '../data/seedProjects';
import { useHimmat } from '../context/HimmatContext';

export function WelcomePage() {
  const { enterAsGuest } = useHimmat();
  const navigate = useNavigate();

  function handleContinueAsGuest() {
    enterAsGuest();
    navigate('/home');
  }

  return (
    <div className="min-h-full flex flex-col justify-between bg-white text-left">
      <div className="space-y-6">
        <div className="relative w-full aspect-[4/3] bg-[#F7F8FA] overflow-hidden">
          <img
            src={HERO_WORKSHOP_IMAGE.src}
            alt={HERO_WORKSHOP_IMAGE.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
          />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="font-display text-[22px] leading-none font-semibold tracking-[-0.01em] text-white">
              Himmat
            </p>
          </div>
        </div>

        <div className="px-4 space-y-2">
          <h1 className="font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.01em] text-[#111827]">
            Back student projects
          </h1>
        </div>
      </div>

      <div className="px-4 pt-6 pb-safe pb-8 space-y-2 flex flex-col items-center">
        <Link to="/login" state={{ from: '/home' }} className="btn-primary w-full">
          <span>Log in</span>
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>

        <Link
          to="/signup"
          state={{ from: '/home' }}
          className="inline-flex items-center justify-center min-h-[44px] px-4 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 transition-colors"
        >
          Create account
        </Link>

        <button
          type="button"
          onClick={handleContinueAsGuest}
          className="inline-flex items-center justify-center min-h-[44px] px-4 text-[14px] font-medium text-[#6B7280] hover:text-[#111827] cursor-pointer transition-colors"
        >
          Continue as guest
        </button>
      </div>
    </div>
  );
}
