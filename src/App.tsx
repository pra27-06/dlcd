import { useEffect, useState } from 'react';
import { getTopicsByUnit } from './data';
import { AppView, LabTab } from './types';
import { OverviewView } from './components/OverviewView';
import { StudyView } from './components/StudyView';
import { LabsView } from './components/LabsView';
import { PyqVaultView } from './components/PyqVaultView';
import { PapersView } from './components/PapersView';

const STORAGE_TOPICS_KEY = 'dlcd_completed_topics_v1';
const STORAGE_PYQS_KEY = 'dlcd_solved_pyqs_v1';
const STORAGE_THEME_KEY = 'dlcd_dark_mode_v1';

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('overview');
  const [selectedUnit, setSelectedUnit] = useState<1 | 2 | 3 | 4>(1);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(getTopicsByUnit(1)[0].id);
  const [labTab, setLabTab] = useState<LabTab>('kmap');

  const [completedTopics, setCompletedTopics] = useState<string[]>(() => loadStringArray(STORAGE_TOPICS_KEY));
  const [solvedPyqs, setSolvedPyqs] = useState<string[]>(() => loadStringArray(STORAGE_PYQS_KEY));
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? '1' : '0');
    } catch {
      // ignore storage quota failures
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TOPICS_KEY, JSON.stringify(completedTopics));
    } catch {
      // ignore
    }
  }, [completedTopics]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PYQS_KEY, JSON.stringify(solvedPyqs));
    } catch {
      // ignore
    }
  }, [solvedPyqs]);

  const handleOpenUnit = (unit: 1 | 2 | 3 | 4, topicId?: string) => {
    setSelectedUnit(unit);
    setSelectedTopicId(topicId ?? getTopicsByUnit(unit)[0].id);
    setView('study');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectUnit = (unit: 1 | 2 | 3 | 4) => {
    setSelectedUnit(unit);
    setSelectedTopicId(getTopicsByUnit(unit)[0].id);
  };

  const handleToggleTopicDone = (topicId: string) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleTogglePyqSolved = (pyqId: string) => {
    setSolvedPyqs((prev) =>
      prev.includes(pyqId) ? prev.filter((id) => id !== pyqId) : [...prev, pyqId]
    );
  };

  const handleOpenLab = (tab: LabTab) => {
    setLabTab(tab);
    setView('labs');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navItems: { id: AppView; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'study', label: 'Study' },
    { id: 'labs', label: 'Labs' },
    { id: 'pyqs', label: 'PYQ Vault' },
    { id: 'papers', label: 'Papers' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-slate-900 dark:bg-[#0B1120] dark:text-slate-100">
      {/* Strict 3-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => navigate('overview')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            DLCD Crashpad
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  view === item.id
                    ? 'border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-400'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => handleOpenUnit(selectedUnit, selectedTopicId)}
            className="px-4 py-2 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            Resume Study
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8 pb-20 md:pb-12">
        {view === 'overview' && (
          <OverviewView
            completedTopics={completedTopics}
            solvedPyqs={solvedPyqs}
            darkMode={darkMode}
            onToggleDark={() => setDarkMode((v) => !v)}
            onOpenUnit={handleOpenUnit}
            onNavigate={navigate}
            onOpenLab={handleOpenLab}
          />
        )}

        {view === 'study' && (
          <StudyView
            selectedUnit={selectedUnit}
            selectedTopicId={selectedTopicId}
            completedTopics={completedTopics}
            solvedPyqs={solvedPyqs}
            darkMode={darkMode}
            onToggleDark={() => setDarkMode((v) => !v)}
            onSelectUnit={handleSelectUnit}
            onSelectTopic={setSelectedTopicId}
            onToggleTopicDone={handleToggleTopicDone}
            onTogglePyqSolved={handleTogglePyqSolved}
            onOpenLab={handleOpenLab}
          />
        )}

        {view === 'labs' && <LabsView activeTab={labTab} onTabChange={setLabTab} />}

        {view === 'pyqs' && (
          <PyqVaultView solvedPyqs={solvedPyqs} onTogglePyqSolved={handleTogglePyqSolved} />
        )}

        {view === 'papers' && <PapersView />}
      </main>

      {/* Mobile Bottom Nav (compact <= 15% combined with header) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 flex items-center justify-around h-12 px-1"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => navigate(item.id)}
            className={`px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 rounded ${
              view === item.id
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
