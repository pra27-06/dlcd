import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { PyqQuestion } from '../types';

interface PyqCardProps {
  pyq: PyqQuestion;
  solved: boolean;
  onToggleSolved: (id: string) => void;
  defaultOpen?: boolean;
}

export const PyqCard: React.FC<PyqCardProps> = ({ pyq, solved, onToggleSolved, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <article className="border-b border-slate-200 dark:border-slate-800 last:border-b-0 py-4 first:pt-0">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">{pyq.paper}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{pyq.qNo}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {pyq.marks} {pyq.marks === 1 ? 'Mark' : 'Marks'}
            </span>
            {pyq.isRepeated && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-amber-700 dark:text-amber-400">Repeated PYQ</span>
              </>
            )}
          </div>
          <p className="text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-snug">
            {pyq.question}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleSolved(pyq.id)}
            aria-label={solved ? `Mark ${pyq.paper} ${pyq.qNo} as unsolved` : `Mark ${pyq.paper} ${pyq.qNo} as solved`}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              solved
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {solved ? 'Done' : 'Check'}
          </button>

          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            {open ? 'Hide Answer' : 'Answer & Marks'}
            {open ? <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" /> : <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 pt-4 border-t border-dashed border-slate-200 dark:border-slate-800 space-y-4">
          {/* Markscheme */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Mark Scheme Breakdown (kahan kitne number milenge)
            </h4>
            <ul className="space-y-1 text-sm">
              {pyq.markScheme.map((ms) => (
                <li key={ms.step} className="flex items-baseline justify-between gap-4 text-slate-700 dark:text-slate-300">
                  <span>• {ms.step}</span>
                  <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums shrink-0">
                    {ms.marks}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Model Answer Points */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Exam-Ready Answer Points
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
              {pyq.answerPoints.map((pt) => (
                <li key={pt} className="leading-relaxed">
                  {pt}
                </li>
              ))}
            </ul>
          </div>

          {pyq.finalAnswer && (
            <div className="p-3 rounded-md bg-blue-50/80 dark:bg-blue-950/40 text-sm">
              <span className="font-semibold text-blue-900 dark:text-blue-300 mr-2">Final Answer:</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">{pyq.finalAnswer}</span>
            </div>
          )}

          {pyq.examTip && (
            <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-md">
              <span className="font-semibold">Exam Tip:</span> {pyq.examTip}
            </p>
          )}
        </div>
      )}
    </article>
  );
};
