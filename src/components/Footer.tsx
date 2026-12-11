import { ArrowUp } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface FooterProps {
  showBackToTop: boolean;
}

export function Footer({ showBackToTop }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-slate-200 bg-slate-50 py-10 dark:border-slate-800 dark:bg-[#050D1A]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C59B27]/50 bg-[#0B1F3A] font-serif text-sm font-semibold text-white">
              {PROFILE_CONFIG.initials}
            </span>
            <div>
              <p className="font-serif text-base font-semibold text-[#0B1F3A] dark:text-white">
                {PROFILE_CONFIG.name}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Library Professional · Information Science Professional · Dhaka, Bangladesh
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            <a href="#about" className="hover:text-[#0B1F3A] dark:hover:text-white">
              About
            </a>
            <a href="#experience" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Experience
            </a>
            <a href="#skills" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#0B1F3A] dark:hover:text-white">
              Contact
            </a>
          </nav>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {PROFILE_CONFIG.name}
          </p>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed right-5 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B27]/60 bg-[#0B1F3A] text-white shadow-lg transition-all duration-200 hover:bg-[#15345E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:bg-[#1D4ED8] dark:hover:bg-blue-600 ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>
    </>
  );
}
