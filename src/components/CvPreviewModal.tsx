import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  INTERESTS_LIST,
  LANGUAGES_LIST,
  LEADERSHIP_LIST,
  PROFILE_CONFIG,
  SCHOLARSHIPS_LIST,
  SKILL_CATEGORIES,
  TRAINING_LIST,
} from '../data/portfolioData';

interface CvPreviewModalProps {
  open: boolean;
  linkedinUrl: string;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function CvPreviewModal({
  open,
  linkedinUrl,
  onClose,
  onDownloadPdf,
}: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl print:max-h-none print:border-0 print:shadow-none dark:border-slate-800 dark:bg-[#0D1B31]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 print:hidden dark:border-slate-800">
          <div>
            <h3
              id="cv-preview-title"
              className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white"
            >
              Curriculum Vitae — {PROFILE_CONFIG.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Formatted academic summary ready for PDF download
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 text-xs font-semibold text-white hover:bg-[#15345E] dark:bg-[#1D4ED8]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 text-sm text-slate-700 sm:p-10 dark:text-slate-200">
          {/* Header */}
          <div className="border-b border-slate-300 pb-5 dark:border-slate-700">
            <h4 className="font-serif text-3xl font-semibold text-[#0B1F3A] dark:text-white">
              {PROFILE_CONFIG.name}
            </h4>
            <p className="mt-1 font-medium text-[#1D4ED8] dark:text-amber-300">
              {PROFILE_CONFIG.titleLine}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              Email: {PROFILE_CONFIG.email} · Mobile: {PROFILE_CONFIG.mobile} · Location:{' '}
              {PROFILE_CONFIG.location}
              {linkedinUrl.trim() ? ` · LinkedIn: ${linkedinUrl.trim()}` : ''}
            </p>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                Professional Summary
              </h5>
              <p className="mt-2 leading-relaxed">{PROFILE_CONFIG.intro}</p>
            </div>

            <div>
              <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                Experience
              </h5>
              <div className="mt-2 space-y-4">
                {EXPERIENCE_LIST.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#0B1F3A] dark:text-white">
                      <span>
                        {exp.position} — {exp.institution}
                      </span>
                      <span className="font-mono-tabular text-xs">{exp.period}</span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                      {exp.responsibilities.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                Education
              </h5>
              <ul className="mt-2 space-y-2 text-xs">
                {EDUCATION_LIST.map((edu) => (
                  <li key={edu.id}>
                    <strong>{edu.degree}</strong> ({edu.subject}) — {edu.institution}, {edu.year} ·{' '}
                    {edu.result}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                Skills
              </h5>
              <ul className="mt-2 space-y-1.5 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <strong>{cat.title}:</strong> {cat.skills.map((s) => s.name).join(', ')}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                Training &amp; Certifications
              </h5>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                {TRAINING_LIST.map((tr) => (
                  <li key={tr.id}>
                    {tr.title} ({tr.year})
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                  Leadership &amp; Membership
                </h5>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                  {LEADERSHIP_LIST.map((lead) => (
                    <li key={lead.id}>
                      {lead.role}, {lead.organization}
                      {lead.highlight ? ` (${lead.highlight})` : ''}
                      {lead.period ? ` (${lead.period})` : ''}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-300">
                  Scholarships, Languages &amp; Interests
                </h5>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                  {SCHOLARSHIPS_LIST.map((sch) => (
                    <li key={sch.id}>
                      {sch.title}
                      {sch.year ? ` (${sch.year})` : ''}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs">
                  <strong>Languages:</strong>{' '}
                  {LANGUAGES_LIST.map((l) => `${l.name} (${l.proficiency})`).join(' · ')}
                </p>
                <p className="mt-1 text-xs">
                  <strong>Interests:</strong> {INTERESTS_LIST.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
