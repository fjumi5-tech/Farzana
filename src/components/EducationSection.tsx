import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
            03. Academic Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
            Education
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Formal scholarship in Information Science and Library Management from the University of
            Dhaka, grounded in strong secondary academic performance.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#1D4ED8]/50 sm:p-7 dark:border-slate-800 dark:bg-[#0D1B31] dark:hover:border-blue-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-[#1D4ED8] dark:text-amber-300">
                    {edu.level}
                  </span>
                  <span className="font-mono-tabular font-semibold text-[#0B1F3A] dark:text-slate-200">
                    Class of {edu.year}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0B1F3A] dark:border-slate-700 dark:bg-[#13294B] dark:text-amber-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                      {edu.subject}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {edu.institution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-sm dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <Award className="h-4 w-4 text-[#C59B27]" aria-hidden="true" />
                  <span>Academic Result</span>
                </span>
                <span className="font-mono-tabular font-semibold text-[#0B1F3A] dark:text-white">
                  {edu.result}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
