import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'training', label: 'Training' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onDownloadCv,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/92 backdrop-blur-md transition-colors duration-200 dark:border-slate-800/80 dark:bg-[#071120]/92">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: FJ Logo & Single-Line Wordmark */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C59B27]/50 bg-[#0B1F3A] font-serif text-sm font-semibold tracking-wider text-white transition-colors group-hover:border-[#C59B27] dark:bg-[#13294B]">
            {PROFILE_CONFIG.initials}
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-[#0B1F3A] dark:text-slate-100">
            {PROFILE_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Primary Text Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'text-[#1D4ED8] dark:text-amber-300'
                    : 'text-slate-600 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 transition-transform duration-150 ${
                    isActive
                      ? 'scale-x-100 bg-[#C59B27]'
                      : 'scale-x-0 bg-[#1D4ED8] group-hover:scale-x-100 dark:bg-amber-300'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle & Primary Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#163560] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:inline-flex dark:bg-[#1D4ED8] dark:hover:bg-blue-600"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-200"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#071120]">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/60 dark:text-amber-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 border-t border-slate-200 pt-3 sm:hidden dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onDownloadCv();
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#1D4ED8]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
