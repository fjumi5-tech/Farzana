import {
  BookOpen,
  Edit3,
  ExternalLink,
  FolderPlus,
  Layers,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { type PortfolioProject } from '../data/portfolioData';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  linkedinUrl: string;
  onUpdateProjects: (next: PortfolioProject[]) => void;
  onUpdateLinkedin: (url: string) => void;
  onResetDefaults: () => void;
  editorOpen: boolean;
  onSetEditorOpen: (open: boolean) => void;
}

function isSafeLink(url: string): boolean {
  if (!url.trim()) return false;
  if (url.startsWith('/src/assets/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ProjectsSection({
  projects,
  linkedinUrl,
  onUpdateProjects,
  onUpdateLinkedin,
  onResetDefaults,
  editorOpen,
  onSetEditorOpen,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftLinkedin, setDraftLinkedin] = useState(linkedinUrl);

  const [draftForm, setDraftForm] = useState<PortfolioProject>({
    id: '',
    title: '',
    category: '',
    summary: '',
    tools: [],
    imageUrl: '',
    externalUrl: '',
    statusNote: 'Editable Initiative Outline',
    isVerified: false,
  });
  const [toolsInput, setToolsInput] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setDraftLinkedin(linkedinUrl);
  }, [linkedinUrl]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        onSetEditorOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSetEditorOpen]);

  const startNewProject = () => {
    setEditingId('__new__');
    setDraftForm({
      id: `project-${Date.now().toString(36)}`,
      title: '',
      category: 'Library Initiative',
      summary: '',
      tools: ['KOHA', 'Digital Library'],
      imageUrl: '',
      externalUrl: '',
      statusNote: 'Editable Initiative Outline',
      isVerified: false,
    });
    setToolsInput('KOHA, Digital Library');
  };

  const startEditProject = (project: PortfolioProject) => {
    setEditingId(project.id);
    setDraftForm({ ...project });
    setToolsInput(project.tools.join(', '));
  };

  const saveDraftProject = () => {
    if (!draftForm.title.trim() || !draftForm.summary.trim()) {
      return;
    }

    const cleanedTools = toolsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const safeImg = isSafeLink(draftForm.imageUrl.trim()) ? draftForm.imageUrl.trim() : '';
    const safeExt = isSafeLink(draftForm.externalUrl.trim()) ? draftForm.externalUrl.trim() : '';

    const normalized: PortfolioProject = {
      ...draftForm,
      title: draftForm.title.trim(),
      category: draftForm.category.trim() || 'Library Initiative',
      summary: draftForm.summary.trim(),
      tools: cleanedTools,
      imageUrl: safeImg,
      externalUrl: safeExt,
      statusNote: draftForm.isVerified
        ? draftForm.statusNote.trim() || 'Verified Project'
        : draftForm.statusNote.trim() || 'Editable Initiative Outline',
    };

    if (editingId === '__new__') {
      onUpdateProjects([normalized, ...projects]);
    } else {
      onUpdateProjects(projects.map((p) => (p.id === normalized.id ? normalized : p)));
    }
    setEditingId(null);
  };

  const deleteProject = (id: string) => {
    onUpdateProjects(projects.filter((p) => p.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  };

  const saveLinkedin = () => {
    const trimmed = draftLinkedin.trim();
    if (!trimmed || isSafeLink(trimmed)) {
      onUpdateLinkedin(trimmed);
    }
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#091528]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-300">
              07. Portfolio Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
              My Professional Work
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Curated showcase spaces for academic library initiatives, digital literacy programs,
              and emerging technology projects. Owners can customize entries and external links at
              any time.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSetEditorOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0B1F3A] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:self-auto dark:border-slate-700 dark:bg-[#0D1B31] dark:text-slate-100 dark:hover:border-amber-400"
          >
            <Edit3 className="h-4 w-4 text-[#1D4ED8] dark:text-amber-300" aria-hidden="true" />
            <span>Manage Projects &amp; Links</span>
          </button>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const hasImage = Boolean(project.imageUrl && !failedImages[project.id]);
            const hasExternalLink = Boolean(project.externalUrl && isSafeLink(project.externalUrl));

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-150 hover:border-[#1D4ED8]/50 dark:border-slate-800 dark:bg-[#0D1B31] dark:hover:border-blue-500/40"
              >
                {/* Visual Cover Area (4:3) */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 bg-[#0B1F3A] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-800"
                >
                  {hasImage ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    /* Architectural Bookplate Visual Fallback for Slots 4–6 & Custom Cards */
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B1F3A] via-[#122B4F] to-[#1A3B6E] p-6 text-white">
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-amber-300/90">
                        <span>ARCHIVE REF · 0{idx + 1}</span>
                        <Layers className="h-4 w-4 text-amber-300" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-blue-200">{project.category}</p>
                        <p className="mt-1 font-serif text-xl font-semibold leading-snug text-white">
                          {project.title}
                        </p>
                      </div>
                      <div className="h-px w-full bg-gradient-to-r from-[#C59B27]/80 to-transparent" />
                    </div>
                  )}
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#1D4ED8] dark:text-amber-300">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.statusNote}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:text-[#1D4ED8] dark:hover:text-blue-300"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {project.tools.length > 0 && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {project.tools.join(' · ')}
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-semibold text-[#0B1F3A] underline-offset-4 hover:text-[#1D4ED8] hover:underline dark:text-slate-100 dark:hover:text-amber-300"
                      >
                        View Details
                      </button>

                      {hasExternalLink ? (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-blue-300"
                        >
                          <span>External Link</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onSetEditorOpen(true);
                            startEditProject(project);
                          }}
                          className="text-xs font-medium text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-white"
                        >
                          Edit Entry
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox / Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#0D1B31]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#1D4ED8] dark:text-amber-300">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.statusNote}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedProject.imageUrl && !failedImages[selectedProject.id] && (
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-serif text-2xl font-semibold text-[#0B1F3A] dark:text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.summary}
              </p>

              {selectedProject.tools.length > 0 && (
                <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Focus Areas &amp; Tools
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#0B1F3A] dark:text-slate-200">
                    {selectedProject.tools.join(' · ')}
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedProject;
                    setSelectedProject(null);
                    onSetEditorOpen(true);
                    startEditProject(target);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Edit3 className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Entry</span>
                </button>

                {selectedProject.externalUrl && isSafeLink(selectedProject.externalUrl) && (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#15345E] dark:bg-[#1D4ED8]"
                  >
                    <span>Open External Resource</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Owner Portfolio & LinkedIn Editor Drawer */}
      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-editor-title"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs"
          onClick={() => onSetEditorOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#071120]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-[#071120]">
              <div>
                <h3
                  id="portfolio-editor-title"
                  className="font-serif text-xl font-semibold text-[#0B1F3A] dark:text-white"
                >
                  Manage Projects &amp; Profile Links
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Changes are saved automatically in this browser
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSetEditorOpen(false)}
                aria-label="Close editor"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-8 p-6">
              {/* LinkedIn URL Configuration */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0D1B31]">
                <label
                  htmlFor="linkedin-url-input"
                  className="block text-sm font-semibold text-[#0B1F3A] dark:text-white"
                >
                  LinkedIn Profile URL
                </label>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Leave blank to keep as an editable placeholder, or paste your public LinkedIn URL.
                </p>
                <div className="mt-3 flex gap-2">
                  <input
                    id="linkedin-url-input"
                    type="url"
                    value={draftLinkedin}
                    onChange={(e) => setDraftLinkedin(e.target.value)}
                    placeholder="https://www.linkedin.com/in/your-profile"
                    className="min-h-[42px] flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={saveLinkedin}
                    className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 text-xs font-semibold text-white hover:bg-[#15345E] dark:bg-[#1D4ED8]"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save URL</span>
                  </button>
                </div>
              </div>

              {/* Add / Edit Project Form */}
              {editingId ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0D1B31]">
                  <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] dark:text-white">
                    {editingId === '__new__' ? 'Add New Work Item' : 'Edit Work Item'}
                  </h4>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={draftForm.title}
                        onChange={(e) => setDraftForm({ ...draftForm, title: e.target.value })}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Category
                        </label>
                        <input
                          type="text"
                          value={draftForm.category}
                          onChange={(e) =>
                            setDraftForm({ ...draftForm, category: e.target.value })
                          }
                          className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Status Label
                        </label>
                        <input
                          type="text"
                          value={draftForm.statusNote}
                          onChange={(e) =>
                            setDraftForm({ ...draftForm, statusNote: e.target.value })
                          }
                          className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={draftForm.summary}
                        onChange={(e) => setDraftForm({ ...draftForm, summary: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Tools / Focus Keywords (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={toolsInput}
                        onChange={(e) => setToolsInput(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                          External Link URL (optional)
                        </label>
                        <input
                          type="url"
                          value={draftForm.externalUrl}
                          onChange={(e) =>
                            setDraftForm({ ...draftForm, externalUrl: e.target.value })
                          }
                          placeholder="https://..."
                          className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Image URL (optional)
                        </label>
                        <input
                          type="text"
                          value={draftForm.imageUrl}
                          onChange={(e) =>
                            setDraftForm({ ...draftForm, imageUrl: e.target.value })
                          }
                          placeholder="https://... or /src/assets/..."
                          className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#071120] dark:text-slate-100"
                        />
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={draftForm.isVerified}
                        onChange={(e) =>
                          setDraftForm({
                            ...draftForm,
                            isVerified: e.target.checked,
                            statusNote: e.target.checked
                              ? 'Completed & Verified Project'
                              : 'Editable Initiative Outline',
                          })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                      />
                      <span>Mark as verified / completed project</span>
                    </label>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="min-h-[40px] rounded-lg border border-slate-300 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={saveDraftProject}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 text-xs font-semibold text-white hover:bg-[#15345E] dark:bg-[#1D4ED8]"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save Work Item</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-serif text-lg font-semibold text-[#0B1F3A] dark:text-white">
                      Portfolio Entries ({projects.length})
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onResetDefaults}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={startNewProject}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 text-xs font-semibold text-white hover:bg-[#15345E] dark:bg-[#1D4ED8]"
                      >
                        <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Project</span>
                      </button>
                    </div>
                  </div>

                  <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {projects.map((proj) => (
                      <li
                        key={proj.id}
                        className="flex items-center justify-between gap-3 p-3.5 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#0B1F3A] dark:text-slate-100">
                            {proj.title}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {proj.category} · {proj.statusNote}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditProject(proj)}
                            aria-label={`Edit ${proj.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProject(proj.id)}
                            aria-label={`Delete ${proj.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-rose-600 hover:bg-rose-50 dark:border-slate-700 dark:text-rose-400 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1B31] dark:text-slate-300">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" aria-hidden="true" />
                <p>
                  Entries marked as <strong>Editable Initiative Outline</strong> are structured
                  placeholders ready for your verified project links, screenshots, and outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
