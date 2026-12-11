import {
  Award,
  BookOpen,
  Camera,
  Globe,
  Languages,
  Medal,
  Plane,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  INTERESTS_LIST,
  LANGUAGES_LIST,
  LEADERSHIP_LIST,
  SCHOLARSHIPS_LIST,
} from '../data/portfolioData';

const INTEREST_ICONS = [BookOpen, BookOpen, Camera, Plane, Sparkles, Award];

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#071120]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Leadership & Extracurricular Activities */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
            06. Service &amp; Distinctions
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
            Leadership, Achievements &amp; Profile
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Long-standing civic leadership, national library association membership, academic
            scholarships, and multilingual communication.
          </p>
        </div>

        <div className="mt-10">
          <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
            Leadership &amp; Extracurricular Activities
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_LIST.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#0D1B31]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] dark:text-amber-300">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.role}
                    </span>
                    {(item.period || item.highlight) && (
                      <span className="font-mono-tabular text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {item.highlight ?? item.period}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2.5 text-base font-semibold leading-snug text-[#0B1F3A] dark:text-white">
                    {item.organization}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Scholarships, Languages & Interests Triad */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Scholarships & Achievements */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 lg:col-span-5 dark:border-slate-800 dark:bg-[#0D1B31]">
            <div className="flex items-center gap-2.5">
              <Medal className="h-5 w-5 text-[#C59B27]" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                Scholarships &amp; Achievements
              </h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800">
              {SCHOLARSHIPS_LIST.map((sch) => (
                <li key={sch.id} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                      {sch.title}
                    </p>
                    {sch.year && (
                      <span className="font-mono-tabular shrink-0 text-xs font-medium text-[#1D4ED8] dark:text-amber-300">
                        {sch.year}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {sch.category}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 lg:col-span-4 dark:border-slate-800 dark:bg-[#0D1B31]">
            <div className="flex items-center gap-2.5">
              <Languages className="h-5 w-5 text-[#1D4ED8] dark:text-amber-300" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                Languages
              </h3>
            </div>

            <ul className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800">
              {LANGUAGES_LIST.map((lang) => (
                <li key={lang.name} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                      {lang.name}
                    </span>
                    <span className="text-xs font-medium text-[#1D4ED8] dark:text-blue-300">
                      {lang.tier}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {lang.proficiency}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Personal & Professional Interests */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 lg:col-span-3 dark:border-slate-800 dark:bg-[#0D1B31]">
            <div className="flex items-center gap-2.5">
              <Globe className="h-5 w-5 text-[#0B1F3A] dark:text-amber-300" aria-hidden="true" />
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                Interests
              </h3>
            </div>

            <ul className="mt-5 space-y-2.5">
              {INTERESTS_LIST.map((interest, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                return (
                  <li
                    key={interest}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#091528] dark:text-slate-200"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#C59B27]" aria-hidden="true" />
                    <span>{interest}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
