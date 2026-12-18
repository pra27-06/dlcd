import React from 'react';
import { ExternalLink } from 'lucide-react';
import { ALL_PYQS, SOURCE_PAPERS } from '../data';

export const PapersView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-2">
        <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Reference Material</p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Official Syllabus & Source PYQ Papers
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Is app ka har topic aur har mark scheme seedha tumhare attached USICT / GGSIPU ECC-207 syllabus aur 7 unique PYQ papers se banaya gaya hai (duplicate scans automatically deduplicated!).
        </p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">7 Unique Papers Included</h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
            {SOURCE_PAPERS.map((p) => {
              const count = ALL_PYQS.filter((q) => q.paperKey === p.key).length;
              return (
                <div key={p.key} className="py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{p.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {p.examType} · {p.maxMarks}M · {p.duration} · {count} Qs
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">{p.pattern}</div>
                  </div>
                  <a
                    href={p.filePath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    Open PDF
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Attached Syllabus (Units I–IV)</h2>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
            <img
              src="/assets/aistudio/image_03c922bb.png"
              alt="Official B.Tech ECC-207 Digital Logic and Computer Design syllabus covering Units I to IV"
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
