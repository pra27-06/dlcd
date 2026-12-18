import React, { useMemo, useState } from 'react';
import { LabTab } from '../types';
import {
  NumberBase,
  RegisterMode,
  binarySubtract,
  buildMux8Table,
  calculateCacheBits,
  convertNumberSystem,
  simulateRegister,
  solveQuineMcCluskey,
} from '../utils/digitalLogic';

interface LabsViewProps {
  activeTab: LabTab;
  onTabChange: (tab: LabTab) => void;
}

const LAB_TABS: { id: LabTab; label: string }[] = [
  { id: 'kmap', label: 'K-Map & QMC' },
  { id: 'mux', label: '8:1 MUX' },
  { id: 'converter', label: 'Codes & Sub' },
  { id: 'register', label: 'Registers' },
  { id: 'cache', label: 'Cache Bits' },
];

export const LabsView: React.FC<LabsViewProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Hands-on Exam Practice</p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
            Interactive DLCD Labs
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            PYQ presets click karo aur khud step-by-step verify karo — ek baar aankh se dekh liya toh exam mein kabhi galti nahi hogi.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto max-w-full" role="tablist" aria-label="Interactive DLCD labs">
          {LAB_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              onClick={() => onTabChange(t.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === t.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'converter' && <ConverterLab />}
      {activeTab === 'kmap' && <KmapQmcLab />}
      {activeTab === 'mux' && <MuxLab />}
      {activeTab === 'register' && <RegisterLab />}
      {activeTab === 'cache' && <CacheLab />}
    </div>
  );
};

// ---------------- 1. Number System & Binary Subtraction Lab ----------------
const ConverterLab: React.FC = () => {
  const [value, setValue] = useState('1111000100');
  const [base, setBase] = useState<NumberBase>(2);
  const [subA, setSubA] = useState('1111');
  const [subB, setSubB] = useState('1010');

  const conv = useMemo(() => convertNumberSystem(value, base), [value, base]);
  const sub = useMemo(() => binarySubtract(subA, subB), [subA, subB]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Code Converter (Gray, BCD, XS-3)</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Dec 2024 Q1(a)', v: '1111000100', b: 2 as NumberBase },
              { label: 'Sept 2025 [3643]₈', v: '3643', b: 8 as NumberBase },
              { label: 'Sept 2025 (5678)₁₀', v: '5678', b: 10 as NumberBase },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setBase(p.b);
                  setValue(p.v);
                }}
                className="px-2.5 py-1 text-xs font-medium rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="conv-input" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Input number
            </label>
            <input
              id="conv-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              placeholder="e.g. 1111000100"
            />
          </div>
          <div>
            <label htmlFor="conv-base" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Input base
            </label>
            <select
              id="conv-base"
              value={base}
              onChange={(e) => setBase(Number(e.target.value) as NumberBase)}
              className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            >
              <option value={2}>Binary (Base 2)</option>
              <option value={8}>Octal (Base 8)</option>
              <option value={10}>Decimal (Base 10)</option>
              <option value={16}>Hex (Base 16)</option>
            </select>
          </div>
        </div>

        {!conv ? (
          <p className="text-sm text-amber-700 dark:text-amber-400">
            Valid digits enter karo selected base ({base}) ke hisaab se.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              {[
                { label: 'Decimal (Base 10)', val: conv.decimal },
                { label: 'Binary (Base 2)', val: conv.binary },
                { label: 'Octal (Base 8)', val: conv.octal },
                { label: 'Hexadecimal (Base 16)', val: conv.hex },
                { label: 'Gray Code', val: conv.gray },
                { label: 'BCD (8421)', val: conv.bcd },
                { label: 'Excess-3 (XS-3)', val: conv.excess3 },
              ].map((row) => (
                <div key={row.label} className="p-3 rounded-md bg-slate-50 dark:bg-slate-800/70">
                  <div className="text-xs text-slate-500 dark:text-slate-400">{row.label}</div>
                  <div className="text-sm font-mono font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums break-all">
                    {row.val}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Step-by-step Hinglish trick</div>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                {conv.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>

      <div className="lg:col-span-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">2’s Comp Subtraction</h2>
          <button
            type="button"
            onClick={() => {
              setSubA('1111');
              setSubB('1010');
            }}
            className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            Load Sept 2025 Q1(f)
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="sub-a" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">A (Minuend)</label>
            <input
              id="sub-a"
              value={subA}
              onChange={(e) => setSubA(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
          <div>
            <label htmlFor="sub-b" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">B (Subtrahend)</label>
            <input
              id="sub-b"
              value={subB}
              onChange={(e) => setSubB(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
        </div>

        {!sub ? (
          <p className="text-sm text-amber-700 dark:text-amber-400">Sirf 0 aur 1 enter karo.</p>
        ) : (
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="p-3 rounded-md bg-blue-50 dark:bg-blue-950/40 flex items-center justify-between">
              <span className="text-xs font-medium text-blue-800 dark:text-blue-300">Answer (A − B)</span>
              <span className="text-base font-mono font-bold text-blue-900 dark:text-blue-200 tabular-nums">{sub.result}</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {sub.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------- 2. K-Map & Quine-McCluskey Step Solver ----------------
const KMAP_ROWS = [
  { label: '00', cells: [0, 1, 3, 2] },
  { label: '01', cells: [4, 5, 7, 6] },
  { label: '11', cells: [12, 13, 15, 14] },
  { label: '10', cells: [8, 9, 11, 10] },
];

const KMAP_PRESETS = [
  { name: 'Dec 2025 Q3(ii)', m: [1, 2, 5, 7, 9, 12, 13, 15], d: [0, 3, 8], vars: ['A', 'B', 'C', 'D'] },
  { name: 'Jan 2023 Q3(b)', m: [2, 6, 8, 9, 10, 11, 14, 15], d: [], vars: ['W', 'X', 'Y', 'Z'] },
  { name: 'Dec 2024 Q2(a)', m: [1, 2, 4, 5, 7, 8, 10, 11, 12, 14], d: [], vars: ['A', 'B', 'C', 'D'] },
  { name: 'Oct 2026 Q2(a)', m: [0, 2, 5, 7, 8, 10, 13, 15], d: [], vars: ['A', 'B', 'C', 'D'] },
  { name: 'Jan 2024 Q2(b)', m: [0, 1, 2, 5, 8, 9, 10], d: [], vars: ['A', 'B', 'C', 'D'] },
  { name: 'Dec 2024 Q2(b)', m: [1, 3, 4, 5, 9, 10, 11], d: [6, 8], vars: ['A', 'B', 'C', 'D'] },
];

const KmapQmcLab: React.FC = () => {
  const [minterms, setMinterms] = useState<number[]>([1, 2, 5, 7, 9, 12, 13, 15]);
  const [dontCares, setDontCares] = useState<number[]>([0, 3, 8]);
  const [vars, setVars] = useState<string[]>(['A', 'B', 'C', 'D']);
  const [activePreset, setActivePreset] = useState('Dec 2025 Q3(ii)');

  const solution = useMemo(() => solveQuineMcCluskey(minterms, dontCares, vars), [minterms, dontCares, vars]);

  const cycleCell = (cell: number) => {
    setActivePreset('Custom');
    if (minterms.includes(cell)) {
      setMinterms((prev) => prev.filter((x) => x !== cell));
      setDontCares((prev) => [...prev, cell].sort((a, b) => a - b));
    } else if (dontCares.includes(cell)) {
      setDontCares((prev) => prev.filter((x) => x !== cell));
    } else {
      setMinterms((prev) => [...prev, cell].sort((a, b) => a - b));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">PYQ presets:</span>
        {KMAP_PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setMinterms(p.m);
              setDontCares(p.d);
              setVars(p.vars);
              setActivePreset(p.name);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              activePreset === p.name
                ? 'bg-blue-700 text-white border-blue-700'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive 4x4 K-Map */}
        <div className="lg:col-span-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">4-Variable K-Map</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">Click cell: 0 → 1 → X</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-center font-mono">
              <thead>
                <tr>
                  <th className="p-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {vars[0]}{vars[1]} \ {vars[2]}{vars[3]}
                  </th>
                  {['00', '01', '11', '10'].map((c) => (
                    <th key={c} className="p-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {KMAP_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="p-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">{row.label}</th>
                    {row.cells.map((cell) => {
                      const isOne = minterms.includes(cell);
                      const isDc = dontCares.includes(cell);
                      return (
                        <td key={cell} className="p-1">
                          <button
                            type="button"
                            onClick={() => cycleCell(cell)}
                            aria-label={`Cell ${cell} value ${isOne ? '1' : isDc ? 'X' : '0'}`}
                            className={`w-full aspect-square min-h-[48px] rounded-md border flex flex-col items-center justify-center transition-colors ${
                              isOne
                                ? 'bg-blue-700 text-white border-blue-700'
                                : isDc
                                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                                : 'bg-slate-50 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="text-base font-bold leading-none">{isOne ? '1' : isDc ? 'X' : '0'}</span>
                            <span className="text-[10px] opacity-75 mt-1 tabular-nums">m{cell}</span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Minimal SOP</div>
              <div className="text-lg font-mono font-bold text-blue-700 dark:text-blue-400 mt-0.5 break-words" data-testid="qmc-sop-output">
                F = {solution.expression}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Minimal POS</div>
              <div className="text-sm font-mono font-semibold text-slate-800 dark:text-slate-200 mt-0.5 break-words">
                F = {solution.posExpression}
              </div>
            </div>
          </div>
        </div>

        {/* Live Quine-McCluskey PI Table */}
        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Quine-McCluskey Prime Implicant Chart</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {solution.primeImplicants.length} PIs · {solution.essentialPrimeImplicants.length} Essential
            </span>
          </div>

          {solution.minterms.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">K-Map pe kam se kam ek cell click karke 1 set karo.</p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">Prime Implicant</th>
                      <th className="text-left py-2 pr-3 font-semibold text-slate-500 dark:text-slate-400">Pattern</th>
                      {solution.minterms.map((m) => (
                        <th key={m} className="py-2 px-1.5 text-center font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                          {m}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {solution.piTable.map((row) => (
                      <tr
                        key={row.implicant.pattern}
                        className={`border-b border-slate-100 dark:border-slate-800 ${
                          row.isEssential ? 'bg-emerald-50/70 dark:bg-emerald-950/30' : ''
                        }`}
                      >
                        <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                          {row.implicant.expression}{' '}
                          {row.isEssential && (
                            <span className="text-[11px] font-sans font-semibold text-emerald-700 dark:text-emerald-400">
                              (EPI)
                            </span>
                          )}
                        </td>
                        <td className="py-2 pr-3 text-slate-500 dark:text-slate-400">{row.implicant.pattern}</td>
                        {solution.minterms.map((m) => (
                          <td key={m} className="py-2 px-1.5 text-center font-bold text-slate-800 dark:text-slate-200">
                            {row.covers[m] ? '×' : ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Grouping Rounds Summary</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {solution.rounds.map((r) => (
                    <div key={r.round} className="p-3 rounded-md bg-slate-50 dark:bg-slate-800/70 space-y-1.5">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">
                        Column {r.round} ({r.round === 1 ? 'Single' : r.round === 2 ? 'Pairs' : r.round === 3 ? 'Quads' : 'Octets'})
                      </div>
                      <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 space-y-0.5 max-h-40 overflow-y-auto">
                        {r.groups.map((g) => (
                          <div key={g.ones}>
                            <span className="text-slate-400">G{g.ones}:</span>{' '}
                            {g.items.map((it) => it.pattern).join(', ')}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------- 3. 8:1 MUX Implementation Table Lab ----------------
const MUX_PRESETS = [
  { name: 'Sept 2025 Q3(a)', raw: '1,2,5,6,7,8,10,12,13,15' },
  { name: 'Oct 2026 Q4(a)', raw: '1,3,4,6,9,11,12,14' },
  { name: 'Dec 2025 Q2(i) Y1', raw: '0,2,3,8,12,14' },
  { name: 'Dec 2025 Q2(i) Y2', raw: '1,2,3,7,9,10,15' },
];

const MuxLab: React.FC = () => {
  const [rawInput, setRawInput] = useState('1,2,5,6,7,8,10,12,13,15');

  const parsedMinterms = useMemo(
    () =>
      rawInput
        .split(/[,\s]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n >= 0 && n <= 15),
    [rawInput]
  );

  const cols = useMemo(() => buildMux8Table(parsedMinterms, 'A'), [parsedMinterms]);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="w-full sm:w-80">
            <label htmlFor="mux-minterms" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              4-Variable minterms Σm(0–15), comma separated
            </label>
            <input
              id="mux-minterms"
              type="text"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {MUX_PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setRawInput(p.raw)}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center font-mono text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-2 pr-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">Row / Pin</th>
                {cols.map((c) => (
                  <th key={c.index} className="py-2 px-3 font-semibold text-slate-800 dark:text-slate-200">
                    I{c.index}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className="py-2.5 pr-4 text-left font-semibold text-slate-600 dark:text-slate-300">A' (0)</td>
                {cols.map((c) => (
                  <td key={c.index} className="py-2.5 px-3">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs tabular-nums ${
                        c.lowActive
                          ? 'border-2 border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-300 font-bold'
                          : 'text-slate-400'
                      }`}
                    >
                      {c.lowMinterm}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <td className="py-2.5 pr-4 text-left font-semibold text-slate-600 dark:text-slate-300">A (1)</td>
                {cols.map((c) => (
                  <td key={c.index} className="py-2.5 px-3">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs tabular-nums ${
                        c.highActive
                          ? 'border-2 border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-300 font-bold'
                          : 'text-slate-400'
                      }`}
                    >
                      {c.highMinterm}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="bg-blue-50/70 dark:bg-blue-950/30">
                <td className="py-3 pr-4 text-left font-semibold text-blue-800 dark:text-blue-300 text-xs font-sans">
                  Connect to MUX
                </td>
                {cols.map((c) => (
                  <td key={c.index} className="py-3 px-3 font-bold text-blue-800 dark:text-blue-200">
                    {c.connection}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400">
          Select lines: <span className="font-mono font-semibold text-slate-900 dark:text-white">S2 = B, S1 = C, S0 = D</span>.
          Rule: Dono circled = <span className="font-mono">1</span> · Koi nahi = <span className="font-mono">0</span> · Sirf upar = <span className="font-mono">A'</span> · Sirf neeche = <span className="font-mono">A</span>.
        </p>
      </div>
    </div>
  );
};

// ---------------- 4. Shift Register, Ring & Johnson Simulator ----------------
const RegisterLab: React.FC = () => {
  const [mode, setMode] = useState<RegisterMode>('siso');
  const [initialState, setInitialState] = useState('1101');
  const [inputSeq, setInputSeq] = useState('1010');
  const [currentClock, setCurrentClock] = useState(0);

  const steps = useMemo(() => simulateRegister(mode, initialState, inputSeq), [mode, initialState, inputSeq]);
  const safeClock = Math.min(currentClock, steps.length - 1);
  const current = steps[safeClock];

  const switchMode = (m: RegisterMode) => {
    setMode(m);
    setCurrentClock(0);
    if (m === 'siso') {
      setInitialState('1101');
      setInputSeq('1010');
    } else if (m === 'ring') {
      setInitialState('1000');
    } else {
      setInitialState('0000');
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {[
            { id: 'siso' as const, label: 'SISO (Dec 2024 Q4b)' },
            { id: 'ring' as const, label: '4-bit Ring' },
            { id: 'johnson' as const, label: '4-bit Johnson' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => switchMode(m.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                mode === m.id ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentClock(0)}
            className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setCurrentClock((c) => Math.min(c + 1, steps.length - 1))}
            disabled={safeClock >= steps.length - 1}
            className="px-4 py-1.5 text-xs font-semibold rounded-md bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            Clock Pulse +1
          </button>
        </div>
      </div>

      {mode === 'siso' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
          <div>
            <label htmlFor="reg-init" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Initial State (4 bits)
            </label>
            <input
              id="reg-init"
              maxLength={4}
              value={initialState}
              onChange={(e) => {
                setInitialState(e.target.value.replace(/[^01]/g, '').slice(0, 4));
                setCurrentClock(0);
              }}
              className="w-full px-3 py-2 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
          <div>
            <label htmlFor="reg-seq" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Input Stream (left → right)
            </label>
            <input
              id="reg-seq"
              value={inputSeq}
              onChange={(e) => {
                setInputSeq(e.target.value.replace(/[^01]/g, '').slice(0, 8));
                setCurrentClock(0);
              }}
              className="w-full px-3 py-2 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>
        </div>
      )}

      {/* Visual Flip-Flop Stage */}
      <div className="grid grid-cols-4 gap-3 max-w-xl mx-auto py-4">
        {['Q3', 'Q2', 'Q1', 'Q0'].map((label, idx) => {
          const bit = current.state[idx];
          return (
            <div
              key={label}
              className={`rounded-lg border p-4 text-center transition-colors ${
                bit === '1'
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="text-xs opacity-75 font-mono">{label}</div>
              <div className="text-3xl font-mono font-bold mt-1 tabular-nums">{bit}</div>
            </div>
          );
        })}
      </div>

      <div className="text-center text-sm text-slate-600 dark:text-slate-300">
        Clock <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">{current.clock}</span> · State:{' '}
        <span className="font-mono font-bold text-blue-700 dark:text-blue-400 tabular-nums" data-testid="reg-state">{current.state}</span> · Serial Output (Q0):{' '}
        <span className="font-mono font-bold tabular-nums">{current.output}</span>
      </div>

      <div className="overflow-x-auto border-t border-slate-200 dark:border-slate-800 pt-4">
        <table className="w-full text-sm font-mono text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
              <th className="py-2 pr-4">Clock</th>
              <th className="py-2 pr-4">Data In (→ Q3)</th>
              <th className="py-2 pr-4">Q3 Q2 Q1 Q0</th>
              <th className="py-2">Output (Q0)</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((s) => (
              <tr
                key={s.clock}
                className={`border-b border-slate-100 dark:border-slate-800 ${
                  s.clock === safeClock ? 'bg-blue-50 dark:bg-blue-950/40 font-bold text-blue-900 dark:text-blue-200' : ''
                }`}
              >
                <td className="py-2 pr-4 tabular-nums">{s.clock === 0 ? 'Initial' : `CLK ${s.clock}`}</td>
                <td className="py-2 pr-4">{s.dataIn}</td>
                <td className="py-2 pr-4 tracking-widest tabular-nums">{s.state}</td>
                <td className="py-2 tabular-nums">{s.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ---------------- 5. Cache Mapping Bit-Split Calculator ----------------
const CacheLab: React.FC = () => {
  const [memPow, setMemPow] = useState(30); // 1G words
  const [linePow, setLinePow] = useState(9); // 512 lines
  const [wordPow, setWordPow] = useState(3); // 8 words/block
  const [assoc, setAssoc] = useState<'direct' | '2-way' | '4-way' | '8-way' | 'full'>('2-way');

  const res = useMemo(() => calculateCacheBits(memPow, linePow, wordPow, assoc), [memPow, linePow, wordPow, assoc]);

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Cache Mapping Bit-Split Calculator</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Preloaded with End Term Jan 2023 Q9(b): 1G memory (2³⁰), 512 cache lines (2⁹), 8 words/block (2³).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMemPow(30);
            setLinePow(9);
            setWordPow(3);
            setAssoc('2-way');
          }}
          className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          Reset Jan 2023 Q9(b)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="cache-mem" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Main Memory Size: 2^{memPow} words ({memPow}-bit address)
          </label>
          <input id="cache-mem" type="range" min={12} max={36} value={memPow} onChange={(e) => setMemPow(Number(e.target.value))} className="w-full accent-blue-700" />
        </div>
        <div>
          <label htmlFor="cache-lines" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Cache Lines: {1 << linePow} (2^{linePow})
          </label>
          <input id="cache-lines" type="range" min={4} max={14} value={linePow} onChange={(e) => setLinePow(Number(e.target.value))} className="w-full accent-blue-700" />
        </div>
        <div>
          <label htmlFor="cache-words" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Words per Block: {1 << wordPow} (2^{wordPow})
          </label>
          <input id="cache-words" type="range" min={1} max={6} value={wordPow} onChange={(e) => setWordPow(Number(e.target.value))} className="w-full accent-blue-700" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['direct', '2-way', '4-way', '8-way', 'full'] as const).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAssoc(a)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border whitespace-nowrap shrink-0 ${
              assoc === a ? 'bg-blue-700 text-white border-blue-700' : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {a === 'direct' ? 'Direct Mapped' : a === 'full' ? 'Fully Associative' : `${a} Set-Assoc`}
          </button>
        ))}
      </div>

      {/* Live Address Bar */}
      <div className="flex w-full rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 font-mono text-center">
        <div
          style={{ flex: Math.max(res.tagBits, 3) }}
          className="bg-blue-700 text-white p-4 flex flex-col justify-center"
        >
          <span className="text-xs opacity-80">TAG</span>
          <span className="text-xl font-bold tabular-nums">{res.tagBits} bits</span>
        </div>
        {res.indexOrSetBits > 0 && (
          <div
            style={{ flex: Math.max(res.indexOrSetBits, 2) }}
            className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white p-4 border-l border-slate-300 dark:border-slate-700 flex flex-col justify-center"
          >
            <span className="text-xs text-slate-500 dark:text-slate-400">{assoc === 'direct' ? 'LINE' : 'SET'}</span>
            <span className="text-xl font-bold tabular-nums">{res.indexOrSetBits} bits</span>
          </div>
        )}
        <div
          style={{ flex: Math.max(res.wordBits, 2) }}
          className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 p-4 border-l border-slate-300 dark:border-slate-700 flex flex-col justify-center"
        >
          <span className="text-xs opacity-80">WORD</span>
          <span className="text-xl font-bold tabular-nums">{res.wordBits} bits</span>
        </div>
      </div>

      <p className="text-sm text-slate-700 dark:text-slate-300 font-mono bg-slate-50 dark:bg-slate-800/70 p-3 rounded-md">
        {res.label}: {res.formulaNote}
      </p>
    </div>
  );
};
