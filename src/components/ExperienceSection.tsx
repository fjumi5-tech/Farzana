import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#071120]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
            02. Career Timeline
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
            Professional Experience
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Progressive academic library stewardship across circulation services, digital repositories,
            reference instruction, and campus-wide information literacy.
          </p>
        </div>

        <div className="relative mt-12 space-y-8">
          {/* Subtle vertical timeline line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[19px] hidden w-px bg-slate-200 md:block dark:bg-slate-800"
          />

          {EXPERIENCE_LIST.map((exp) => (
            <article key={exp.id} className="relative md:pl-14">
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className={`absolute top-6 left-0 hidden h-10 w-10 items-center justify-center rounded-full border md:flex ${
                  exp.isCurrent
                    ? 'border-[#C59B27] bg-[#0B1F3A] text-amber-300 dark:bg-[#13294B]'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-300'
                }`}
              >
                <Building2 className="h-4 w-4" />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-colors duration-150 hover:border-slate-300 sm:p-8 dark:border-slate-800 dark:bg-[#0D1B31] dark:hover:border-slate-700">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 text-[#1D4ED8] dark:text-amber-300">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="font-mono-tabular">{exp.period}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </span>
                      {exp.isCurrent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0B1F3A] dark:text-blue-300">
                            Current Appointment
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A] dark:text-white">
                      {exp.position}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-200">
                      {exp.institution}
                    </p>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {exp.summary}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Key Responsibilities &amp; Service Domains
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-[#091528] dark:text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-amber-300"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
