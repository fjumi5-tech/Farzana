import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface HeroSectionProps {
  linkedinUrl: string;
  onDownloadCv: () => void;
  onPreviewCv: () => void;
  onOpenLinkedinEditor: () => void;
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function HeroSection({
  linkedinUrl,
  onDownloadCv,
  onPreviewCv,
  onOpenLinkedinEditor,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const validLinkedin = linkedinUrl.trim() && isSafeHttpUrl(linkedinUrl.trim());

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#071120]"
    >
      {/* Subtle Architectural Academic Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(29,78,216,0.06),transparent_42%),radial-gradient(circle_at_12%_82%,rgba(197,155,39,0.06),transparent_40%)] dark:bg-[radial-gradient(circle_at_82%_18%,rgba(37,99,235,0.14),transparent_42%),radial-gradient(circle_at_12%_82%,rgba(197,155,39,0.09),transparent_40%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Two-column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 text-[#0B1F3A] dark:text-amber-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE_CONFIG.location}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span>University of Liberal Arts Bangladesh (ULAB)</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-white">
              {PROFILE_CONFIG.name}
            </h1>

            <p className="mt-4 text-base font-semibold tracking-normal text-[#1D4ED8] sm:text-lg dark:text-blue-300">
              {PROFILE_CONFIG.titleLine}
            </p>

            <div
              aria-hidden="true"
              className="mt-5 h-px w-20 bg-gradient-to-r from-[#C59B27] to-transparent"
            />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
              {PROFILE_CONFIG.intro}
            </p>

            {/* Primary & Secondary Action Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCv}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#15345E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:bg-[#1D4ED8] dark:hover:bg-blue-600"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:border-[#0B1F3A] hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {validLinkedin ? (
                <a
                  href={linkedinUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-700 hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLinkedinEditor}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-[#C59B27] hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-300"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn (Add URL)</span>
                </button>
              )}

              <button
                type="button"
                onClick={onPreviewCv}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:text-slate-300 dark:hover:text-blue-300"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View CV Summary</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="flex flex-col lg:col-span-5">
            <figure className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0D1B31]">
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-white p-4 sm:p-6 dark:bg-slate-950/40">
                {!imageFailed ? (
                  <img
                    src={PROFILE_CONFIG.portraitImage}
                    alt="Portrait of Farzana Jumi, Library Professional and Digital Library Specialist"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full max-h-[420px] w-full rounded-xl object-contain object-center"
                  />
                ) : (
                  <div className="flex h-full min-h-[360px] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1F3A] via-[#132F57] to-[#1D4ED8] p-8 text-center text-white">
                    <BookOpen className="h-12 w-12 text-amber-300" aria-hidden="true" />
                    <p className="mt-4 font-serif text-2xl font-semibold">{PROFILE_CONFIG.name}</p>
                    <p className="mt-1 text-sm text-blue-100">
                      Library Professional &amp; Digital Library Specialist
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="flex items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1B31] dark:text-slate-300">
                <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                  Junior Assistant Librarian, ULAB
                </span>
                <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                  Since Oct 2011
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Verifiable Credentials Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          <div className="bg-slate-50/90 p-5 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Academic Library Tenure
            </p>
            <p className="mt-1.5 font-mono-tabular text-xl font-semibold text-[#0B1F3A] dark:text-white">
              Oct 2011 – Present
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              University of Liberal Arts Bangladesh
            </p>
          </div>

          <div className="bg-slate-50/90 p-5 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Academic Foundation
            </p>
            <p className="mt-1.5 font-mono-tabular text-xl font-semibold text-[#0B1F3A] dark:text-white">
              MA &amp; BA (Hons)
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              University of Dhaka · ISLM
            </p>
          </div>

          <div className="bg-slate-50/90 p-5 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Continuous Training
            </p>
            <p className="mt-1.5 font-mono-tabular text-xl font-semibold text-[#0B1F3A] dark:text-white">
              13 Workshops &amp; Courses
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Elsevier, Research4Life, KOHA &amp; MARC21
            </p>
          </div>

          <div className="bg-slate-50/90 p-5 dark:bg-[#0B172A]">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Professional Registry
            </p>
            <p className="mt-1.5 font-mono-tabular text-xl font-semibold text-[#0B1F3A] dark:text-white">
              LAB LM2607
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Life Member, Library Association of Bangladesh
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
