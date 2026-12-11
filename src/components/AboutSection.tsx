import { BookMarked, Compass, Database, GraduationCap } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';

const PILLAR_ICONS = [BookMarked, GraduationCap, Compass, Database];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Biography Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
              01. About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
              {ABOUT_CONTENT.lead}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.9] first-letter:font-semibold first-letter:text-[#0B1F3A] dark:first-letter:text-amber-300'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Curated Credential Summary Rail */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D1B31]">
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                Professional Snapshot
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Verified academic, institutional, and professional focus areas
              </p>

              <dl className="mt-6 divide-y divide-slate-200/80 dark:divide-slate-800">
                {ABOUT_CONTENT.corePillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <div key={pillar.label} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B1F3A] dark:border-slate-700 dark:bg-[#13294B] dark:text-amber-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {pillar.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                          {pillar.value}
                        </dd>
                        <dd className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {pillar.meta}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
