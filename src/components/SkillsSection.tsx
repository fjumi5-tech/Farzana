import { BookOpen, Compass, Cpu, SearchCheck } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function getCategoryIcon(iconName: SkillCategory['iconName']) {
  switch (iconName) {
    case 'library':
      return BookOpen;
    case 'research':
      return SearchCheck;
    case 'digital':
      return Cpu;
    case 'expertise':
      return Compass;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#071120]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
              04. Core Competencies
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
              Professional Skills &amp; Expertise
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Applied fluency across integrated library systems, scholarly citation infrastructure,
              and academic user education.
            </p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Indicators reflect active professional practice areas
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = getCategoryIcon(category.iconName);
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0D1B31]"
              >
                <div className="flex items-start gap-3.5 border-b border-slate-200/80 pb-5 dark:border-slate-800">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-amber-300 dark:bg-[#13294B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-4">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                          {skill.name}
                        </span>
                        <span className="text-right text-xs text-slate-500 dark:text-slate-400">
                          {skill.focusLevel === 5 ? 'Core Practice' : 'Active Proficiency'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {skill.context}
                      </p>
                      {/* Non-percentage 5-segment progress indicator */}
                      <div
                        aria-hidden="true"
                        className="mt-2 grid grid-cols-5 gap-1.5"
                      >
                        {[1, 2, 3, 4, 5].map((segment) => (
                          <span
                            key={segment}
                            className={`h-1.5 rounded-sm ${
                              segment <= skill.focusLevel
                                ? segment === 5
                                  ? 'bg-[#C59B27]'
                                  : 'bg-[#1D4ED8] dark:bg-blue-500'
                                : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
