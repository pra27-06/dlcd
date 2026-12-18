import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ALL_PYQS, SOURCE_PAPERS } from '../data';
import { PyqQuestion } from '../types';
import { PyqCard } from './PyqCard';

interface PyqVaultViewProps {
  solvedPyqs: string[];
  onTogglePyqSolved: (id: string) => void;
}

export const PyqVaultView: React.FC<PyqVaultViewProps> = ({ solvedPyqs, onTogglePyqSolved }) => {
  const [query, setQuery] = useState('');
  const [paperFilter, setPaperFilter] = useState<'all' | PyqQuestion['paperKey']>('all');
  const [unitFilter, setUnitFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [repeatedOnly, setRepeatedOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PYQS.filter((item) => {
      if (paperFilter !== 'all' && item.paperKey !== paperFilter) return false;
      if (unitFilter !== 'all' && item.unit !== unitFilter) return false;
      if (repeatedOnly && !item.isRepeated) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.paper.toLowerCase().includes(q) ||
        item.answerPoints.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [query, paperFilter, unitFilter, repeatedOnly]);

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-2">
        <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Practice Mode · All 7 Uploaded Papers</p>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          PYQ Vault ({ALL_PYQS.length} Questions)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Pehle khud answer socho, phir "Answer & Marks" click karke step-by-step mark scheme se match karo.
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-5">
          <label htmlFor="pyq-search" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Search keyword (e.g. race around, DMA, Quine, Johnson)
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="pyq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any PYQ..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="pyq-paper" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Paper
          </label>
          <select
            id="pyq-paper"
            value={paperFilter}
            onChange={(e) => setPaperFilter(e.target.value as 'all' | PyqQuestion['paperKey'])}
            className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          >
            <option value="all">All 7 Papers</option>
            {SOURCE_PAPERS.map((p) => (
              <option key={p.key} value={p.key}>{p.title}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="pyq-unit" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Unit
          </label>
          <select
            id="pyq-unit"
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as 1 | 2 | 3 | 4))}
            className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          >
            <option value="all">All Units</option>
            <option value={1}>Unit I</option>
            <option value={2}>Unit II</option>
            <option value={3}>Unit III</option>
            <option value={4}>Unit IV</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="button"
            onClick={() => setRepeatedOnly((v) => !v)}
            aria-pressed={repeatedOnly}
            className={`w-full px-3 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              repeatedOnly
                ? 'bg-amber-600 text-white border-amber-600'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {repeatedOnly ? 'Repeated Only ✓' : 'Repeated Only'}
          </button>
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        Showing {filtered.length} of {ALL_PYQS.length} questions · {solvedPyqs.length} checked off
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        {filtered.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Koi PYQ match nahi hua is filter se.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPaperFilter('all');
                setUnitFilter('all');
                setRepeatedOnly(false);
              }}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div>
            {filtered.map((pyq) => (
              <PyqCard
                key={pyq.id}
                pyq={pyq}
                solved={solvedPyqs.includes(pyq.id)}
                onToggleSolved={onTogglePyqSolved}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
