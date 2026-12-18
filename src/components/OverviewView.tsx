import React from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { ALL_PYQS, ALL_TOPICS, ONE_DAY_SCHEDULE, REPEAT_HOTLIST, UNITS, getTopicsByUnit } from '../data';
import { AppView, LabTab } from '../types';

interface OverviewViewProps {
  completedTopics: string[];
  solvedPyqs: string[];
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenUnit: (unit: 1 | 2 | 3 | 4, topicId?: string) => void;
  onNavigate: (view: AppView) => void;
  onOpenLab: (tab: LabTab) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  completedTopics,
  solvedPyqs,
  darkMode,
  onToggleDark,
  onOpenUnit,
  onNavigate,
  onOpenLab,
}) => {
  const totalTopics = ALL_TOPICS.length;
  const totalPyqs = ALL_PYQS.length;
  const progressPct = Math.round((completedTopics.length / totalTopics) * 100);

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
        <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                ECC-207 · B.Tech 3rd Sem · 7 PYQ Papers Analyzed · Zero Fluff
              </p>
              <button
                type="button"
                onClick={onToggleDark}
                aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" aria-hidden="true" /> : <Moon className="w-3.5 h-3.5" aria-hidden="true" />}
                {darkMode ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] [text-wrap:balance]">
              Poora DLCD 1 din mein finish karo, Hinglish points ke saath.
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Basic se advance tak seedhi bhasha mein samjhaya hai — koi boring textbook paragraph nahi.
              Har topic ke neeche usi ke exact PYQ questions, mark scheme breakdown, aur exam-ready diagrams ready hain.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenUnit(1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              Start Unit I Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenLab('kmap')}
              className="px-4 py-2.5 text-sm font-semibold rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Open K-Map & QMC Lab
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pyqs')}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Browse all {totalPyqs} PYQs
            </button>
          </div>
        </div>

        {/* Clean Progress Sheet */}
        <aside className="lg:col-span-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Your 1-Day Progress</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-4xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                {progressPct}%
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">complete</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 mt-4 overflow-hidden">
              <div
                className="h-full bg-blue-700 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Topics Done</div>
              <div className="text-xl font-mono font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {completedTopics.length} / {totalTopics}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">PYQs Checked</div>
              <div className="text-xl font-mono font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {solvedPyqs.length} / {totalPyqs}
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Progress auto-saves in your browser so reload karne pe kuch nahi udta.
          </p>
        </aside>
      </section>

      {/* 4 Units Full-Width Row */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">All 4 Units (PYQ Weightage Order)</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">Target total: 10–12 hours</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {UNITS.map((u) => {
            const topics = getTopicsByUnit(u.unit);
            const doneCount = topics.filter((t) => completedTopics.includes(t.id)).length;
            const pyqCount = ALL_PYQS.filter((q) => q.unit === u.unit).length;
            return (
              <button
                key={u.unit}
                type="button"
                onClick={() => onOpenUnit(u.unit)}
                className="text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-600 dark:hover:border-blue-500 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {u.shortTitle} · {u.examWeight} · {u.targetHours}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {u.fullTitle}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {u.strategyLine}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-medium">
                  <span className="text-slate-600 dark:text-slate-400 tabular-nums">
                    {doneCount}/{topics.length} topics · {pyqCount} PYQs
                  </span>
                  <span className="text-blue-700 dark:text-blue-400 font-semibold">Open →</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Column: Hotlist + 1-Day Schedule */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Most Repeated Questions (Guaranteed Marks)
          </h2>
          <div className="overflow-x-auto border-t border-slate-200 dark:border-slate-800">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-medium">Topic</th>
                  <th className="py-2.5 pr-4 font-medium">Unit</th>
                  <th className="py-2.5 pr-4 font-medium">Frequency</th>
                  <th className="py-2.5 font-medium text-right">Marks</th>
                </tr>
              </thead>
              <tbody>
                {REPEAT_HOTLIST.map((item) => (
                  <tr key={item.topic} className="border-b border-slate-100 dark:border-slate-800/80">
                    <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                      <button
                        type="button"
                        onClick={() => onOpenUnit(item.unit)}
                        className="text-left hover:text-blue-700 dark:hover:text-blue-400 hover:underline underline-offset-2"
                      >
                        {item.topic}
                      </button>
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">Unit {item.unit}</td>
                    <td className="py-3 pr-4 text-amber-800 dark:text-amber-400 font-medium whitespace-nowrap tabular-nums">{item.count}</td>
                    <td className="py-3 text-right font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap tabular-nums">{item.avg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            1-Day Battle Plan (No Burnout)
          </h2>
          <ol className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
            {ONE_DAY_SCHEDULE.map((row) => (
              <li key={row.slot} className="py-3.5 space-y-1">
                <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">{row.slot}</div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{row.focus}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">{row.goal}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
};
