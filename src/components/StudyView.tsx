import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Moon, Sun } from 'lucide-react';
import { UNITS, getPyqsByTopic, getTopicsByUnit } from '../data';
import { LabTab } from '../types';
import { DiagramRenderer } from './DiagramRenderer';
import { PyqCard } from './PyqCard';

interface StudyViewProps {
  selectedUnit: 1 | 2 | 3 | 4;
  selectedTopicId: string;
  completedTopics: string[];
  solvedPyqs: string[];
  darkMode: boolean;
  onToggleDark: () => void;
  onSelectUnit: (unit: 1 | 2 | 3 | 4) => void;
  onSelectTopic: (topicId: string) => void;
  onToggleTopicDone: (topicId: string) => void;
  onTogglePyqSolved: (pyqId: string) => void;
  onOpenLab: (tab: LabTab) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  selectedUnit,
  selectedTopicId,
  completedTopics,
  solvedPyqs,
  darkMode,
  onToggleDark,
  onSelectUnit,
  onSelectTopic,
  onToggleTopicDone,
  onTogglePyqSolved,
  onOpenLab,
}) => {
  const [mustDoOnly, setMustDoOnly] = useState(false);

  const unitTopics = useMemo(() => {
    const all = getTopicsByUnit(selectedUnit);
    return mustDoOnly ? all.filter((t) => t.priority === 'MUST DO') : all;
  }, [selectedUnit, mustDoOnly]);

  const allUnitTopics = useMemo(() => getTopicsByUnit(selectedUnit), [selectedUnit]);
  const activeTopic =
    unitTopics.find((t) => t.id === selectedTopicId) ??
    unitTopics[0] ??
    allUnitTopics[0];
  const currentIdx = allUnitTopics.findIndex((t) => t.id === activeTopic.id);
  const prevTopic = currentIdx > 0 ? allUnitTopics[currentIdx - 1] : null;
  const nextTopic = currentIdx >= 0 && currentIdx < allUnitTopics.length - 1 ? allUnitTopics[currentIdx + 1] : null;

  const topicPyqs = useMemo(() => getPyqsByTopic(activeTopic.id), [activeTopic.id]);
  const isDone = completedTopics.includes(activeTopic.id);
  const unitInfo = UNITS.find((u) => u.unit === selectedUnit)!;

  return (
    <div className="space-y-6">
      {/* Toolbar: Unit Selector + Filter + Theme */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto max-w-full" role="tablist" aria-label="Select unit">
          {UNITS.map((u) => (
            <button
              key={u.unit}
              type="button"
              role="tab"
              aria-selected={selectedUnit === u.unit}
              onClick={() => onSelectUnit(u.unit)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedUnit === u.unit
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {u.shortTitle}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMustDoOnly((v) => !v)}
            aria-pressed={mustDoOnly}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              mustDoOnly
                ? 'bg-amber-600 text-white border-amber-600'
                : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            {mustDoOnly ? 'Showing Must-Do Only' : 'Filter: Must-Do Only'}
          </button>
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 shrink-0"
          >
            {darkMode ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Main Split: Topic Sidebar + Reading Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 xl:col-span-3 space-y-3" aria-label="Unit topics">
          <div className="space-y-1 px-1">
            <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              {unitInfo.shortTitle} · {unitInfo.examWeight}
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">{unitInfo.fullTitle}</div>
          </div>

          <nav className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
            {unitTopics.map((topic) => {
              const selected = topic.id === activeTopic.id;
              const done = completedTopics.includes(topic.id);
              const count = getPyqsByTopic(topic.id).length;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className={`w-full text-left py-3 px-2.5 transition-colors flex items-start justify-between gap-2 ${
                    selected
                      ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100'
                      : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-sm font-semibold leading-snug">
                      {topic.order}. {topic.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {topic.priority} · {topic.avgMarks} · {count} PYQs
                    </div>
                  </div>
                  {done && (
                    <span className="shrink-0 text-emerald-700 dark:text-emerald-400 mt-0.5" aria-label="Completed">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Topic Reading Content */}
        <article className="lg:col-span-8 xl:col-span-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 space-y-8">
          {/* Header */}
          <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Unit {activeTopic.unit} ·{' '}
                <span className={activeTopic.priority === 'MUST DO' ? 'text-amber-700 dark:text-amber-400 font-semibold' : ''}>
                  {activeTopic.priority}
                </span>{' '}
                · {activeTopic.avgMarks} · ~{activeTopic.timeMinutes} min · Asked {activeTopic.askedCount}× in PYQs
              </div>
              <button
                type="button"
                onClick={() => onToggleTopicDone(activeTopic.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isDone
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {isDone ? 'Topic Mastered' : 'Mark Topic Done'}
              </button>
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                {activeTopic.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
                {activeTopic.hinglishSubtitle}
              </p>
            </div>

            {/* One-line hook */}
            <div className="p-4 rounded-md bg-blue-50/70 dark:bg-blue-950/40 text-sm text-slate-900 dark:text-slate-100">
              <span className="font-semibold text-blue-800 dark:text-blue-300 mr-2">Ek Line Mein Yaad Rakh:</span>
              {activeTopic.ekLineYaadRakh}
            </div>

            {activeTopic.labLink && (
              <div>
                <button
                  type="button"
                  onClick={() => onOpenLab(activeTopic.labLink!)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline underline-offset-4"
                >
                  Open matching interactive lab to practice live
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </header>

          {/* Hinglish Bullet Notes */}
          <section className="space-y-6">
            {activeTopic.notes.map((sec) => (
              <div key={sec.heading} className="space-y-3">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{sec.heading}</h2>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{sec.level}</span>
                </div>
                <ul className="space-y-2 list-disc pl-5 text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed max-w-[74ch]">
                  {sec.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {sec.formula && (
                  <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-800 font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 overflow-x-auto">
                    {sec.formula}
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Comparison Tables */}
          {activeTopic.tables && activeTopic.tables.length > 0 && (
            <section className="space-y-5">
              {activeTopic.tables.map((tbl) => (
                <div key={tbl.title} className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{tbl.title}</h3>
                  <div className="overflow-x-auto border-t border-b border-slate-200 dark:border-slate-800">
                    <table className="w-full text-sm text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                          {tbl.headers.map((h) => (
                            <th key={h} className="py-2.5 px-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((r, ri) => (
                          <tr key={ri} className="border-b border-slate-100 dark:border-slate-800 last:border-b-0">
                            {r.map((cell, ci) => (
                              <td key={ci} className={`py-2.5 px-3 ${ci === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Mistake Alert */}
          <div className="p-4 rounded-md bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-900 dark:text-amber-200">
            <span className="font-semibold mr-2">Exam mein ye galti mat karna:</span>
            {activeTopic.mistakeAlert}
          </div>

          {/* Inline Diagrams */}
          {activeTopic.diagrams && activeTopic.diagrams.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Diagrams to Draw in Exam</h2>
              <div className="space-y-4">
                {activeTopic.diagrams.map((dk) => (
                  <DiagramRenderer key={dk} kind={dk} />
                ))}
              </div>
            </section>
          )}

          {/* Topic PYQs */}
          <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Is Topic ke Saare PYQs ({topicPyqs.length})
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Click "Answer & Marks" for step-by-step mark scheme
              </span>
            </div>

            <div>
              {topicPyqs.map((pyq, idx) => (
                <PyqCard
                  key={pyq.id}
                  pyq={pyq}
                  solved={solvedPyqs.includes(pyq.id)}
                  onToggleSolved={onTogglePyqSolved}
                  defaultOpen={idx === 0}
                />
              ))}
            </div>
          </section>

          {/* Previous / Next Topic Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div>
              {prevTopic && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectTopic(prevTopic.id);
                    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  ← {prevTopic.order}. {prevTopic.title}
                </button>
              )}
            </div>
            <div>
              {nextTopic ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectTopic(nextTopic.id);
                    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800"
                >
                  Next: {nextTopic.order}. {nextTopic.title} →
                </button>
              ) : selectedUnit < 4 ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectUnit((selectedUnit + 1) as 1 | 2 | 3 | 4);
                    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800"
                >
                  Start Unit {selectedUnit + 1} →
                </button>
              ) : null}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
