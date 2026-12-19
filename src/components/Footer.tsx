import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-[#E5E7EB]">
          <div className="space-y-2 text-left">
            <Link
              to="/"
              className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#A16207] hover:text-[#854D0E] inline-flex items-center min-h-[44px] transition-colors"
            >
              Himmat
            </Link>
            <p className="text-[14px] leading-[1.5] text-[#6B7280] max-w-[28ch]">
              Student crowdfunding for university projects across Pakistan.
            </p>
          </div>

          <div className="space-y-2 text-left">
            <h2 className="text-[14px] font-medium text-[#111827]">Platform</h2>
            <ul className="space-y-1 list-none p-0 m-0">
              <li>
                <Link
                  to="/explore"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Explore projects
                </Link>
              </li>
              <li>
                <Link
                  to="/start"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Start a campaign
                </Link>
              </li>
              <li>
                <Link
                  to="/donate"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-left">
            <h2 className="text-[14px] font-medium text-[#111827]">Account</h2>
            <ul className="space-y-1 list-none p-0 m-0">
              <li>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/saved"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Saved projects
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-left">
            <h2 className="text-[14px] font-medium text-[#111827]">Information</h2>
            <ul className="space-y-1 list-none p-0 m-0">
              <li>
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="inline-flex items-center min-h-[44px] text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
                >
                  Sign up
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[14px] text-[#6B7280]">
          <p>© {new Date().getFullYear()} Himmat</p>
          <p>Demo platform · Data stays in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
