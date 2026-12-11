import { Award, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { TRAINING_LIST, type TrainingItem } from '../data/portfolioData';

type FilterCategory = 'All' | TrainingItem['category'];

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Reference & Research',
  'Library Systems',
  'Digital & Knowledge',
];

export function TrainingSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'elsevier-mendeley': true,
    'r4l-master-trainer': true,
  });

  const filteredItems =
    selectedCategory === 'All'
      ? TRAINING_LIST
      : TRAINING_LIST.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="training"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
              05. Continuing Education
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
              Training, Workshops &amp; Certifications
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              A documented record of specialized professional development from 2011 to 2022 across
              citation tools, ILS platforms, and research ethics.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter training records by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0D1B31]"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white dark:bg-[#1D4ED8]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredItems.map((item) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1B31] dark:hover:border-slate-700"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#1D4ED8] dark:border-slate-700 dark:bg-[#13294B] dark:text-amber-300">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono-tabular font-semibold text-[#0B1F3A] dark:text-amber-300">
                          {item.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                      <h3 className="mt-1 text-base font-semibold leading-snug text-[#0B1F3A] dark:text-slate-100">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <span className="mt-1 shrink-0 text-slate-400 dark:text-slate-500">
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-100 px-5 pt-3 pb-5 pl-[4.25rem] text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                    {item.detail}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
