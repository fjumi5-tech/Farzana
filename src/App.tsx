import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { CvPreviewModal } from './components/CvPreviewModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TrainingSection } from './components/TrainingSection';
import {
  DEFAULT_PROJECTS,
  PROFILE_CONFIG,
  type PortfolioProject,
} from './data/portfolioData';
import { triggerCvPdfDownload } from './utils/cvPdfGenerator';

const STORAGE_KEYS = {
  theme: 'fj_portfolio_theme',
  projects: 'fj_portfolio_projects_v1',
  linkedin: 'fj_portfolio_linkedin_v1',
};

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'education',
  'skills',
  'training',
  'achievements',
  'projects',
  'contact',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'dark';
    } catch {
      return false;
    }
  });

  const [projects, setProjects] = useState<PortfolioProject[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.projects);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as PortfolioProject[];
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROJECTS;
  });

  const [linkedinUrl, setLinkedinUrl] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.linkedin);
      if (typeof saved === 'string' && saved.trim().length > 0) return saved;
    } catch {
      // ignore storage errors
    }
    return PROFILE_CONFIG.linkedinUrl;
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [projectEditorOpen, setProjectEditorOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // ignore storage errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.linkedin, linkedinUrl);
    } catch {
      // ignore storage errors
    }
  }, [linkedinUrl]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);

      const scrollOffset = window.scrollY + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadCv = () => {
    triggerCvPdfDownload(linkedinUrl);
  };

  const handleResetProjects = () => {
    setProjects(DEFAULT_PROJECTS);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#071120] dark:text-slate-100">
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onDownloadCv={handleDownloadCv}
      />

      <main>
        <HeroSection
          linkedinUrl={linkedinUrl}
          onDownloadCv={handleDownloadCv}
          onPreviewCv={() => setCvModalOpen(true)}
          onOpenLinkedinEditor={() => {
            setProjectEditorOpen(true);
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <TrainingSection />
        <AchievementsSection />
        <ProjectsSection
          projects={projects}
          linkedinUrl={linkedinUrl}
          onUpdateProjects={setProjects}
          onUpdateLinkedin={setLinkedinUrl}
          onResetDefaults={handleResetProjects}
          editorOpen={projectEditorOpen}
          onSetEditorOpen={setProjectEditorOpen}
        />
        <ContactSection
          linkedinUrl={linkedinUrl}
          onOpenLinkedinEditor={() => setProjectEditorOpen(true)}
        />
      </main>

      <Footer showBackToTop={showBackToTop} />

      <CvPreviewModal
        open={cvModalOpen}
        linkedinUrl={linkedinUrl}
        onClose={() => setCvModalOpen(false)}
        onDownloadPdf={handleDownloadCv}
      />
    </div>
  );
}
