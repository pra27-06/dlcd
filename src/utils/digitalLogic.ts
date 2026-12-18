// Pure digital logic calculation engine for interactive labs and PYQ verification.

export type NumberBase = 2 | 8 | 10 | 16;

export interface ConversionResult {
  decimal: string;
  binary: string;
  octal: string;
  hex: string;
  gray: string;
  bcd: string;
  excess3: string;
  steps: string[];
}

export function isValidForBase(value: string, base: NumberBase): boolean {
  const cleaned = value.trim().toUpperCase();
  if (!cleaned) return false;
  if (base === 2) return /^[01]+$/.test(cleaned);
  if (base === 8) return /^[0-7]+$/.test(cleaned);
  if (base === 10) return /^[0-9]+$/.test(cleaned);
  return /^[0-9A-F]+$/.test(cleaned);
}

export function binaryToGray(binary: string): string {
  const clean = binary.trim();
  if (!/^[01]+$/.test(clean)) return '';
  let gray = clean[0];
  for (let i = 1; i < clean.length; i++) {
    gray += clean[i - 1] === clean[i] ? '0' : '1';
  }
  return gray;
}

export function decimalToBcd(decimalStr: string): string {
  const clean = decimalStr.trim();
  if (!/^[0-9]+$/.test(clean)) return '';
  return clean
    .split('')
    .map((d) => Number(d).toString(2).padStart(4, '0'))
    .join(' ');
}

export function decimalToExcess3(decimalStr: string): string {
  const clean = decimalStr.trim();
  if (!/^[0-9]+$/.test(clean)) return '';
  return clean
    .split('')
    .map((d) => (Number(d) + 3).toString(2).padStart(4, '0'))
    .join(' ');
}

export function convertNumberSystem(rawValue: string, base: NumberBase): ConversionResult | null {
  const cleaned = rawValue.trim().toUpperCase();
  if (!isValidForBase(cleaned, base)) return null;

  const num = Number.parseInt(cleaned, base);
  if (!Number.isSafeInteger(num) || num < 0) return null;

  const binary = num.toString(2);
  const octal = num.toString(8);
  const hex = num.toString(16).toUpperCase();
  const decimal = num.toString(10);
  const gray = binaryToGray(binary);
  const bcd = decimalToBcd(decimal);
  const excess3 = decimalToExcess3(decimal);

  const steps: string[] = [];
  if (base === 8) {
    steps.push(`Octal ${cleaned} ke har digit ko 3-bit binary likho: ${cleaned.split('').map((d) => `${d}->${Number(d).toString(2).padStart(3, '0')}`).join(', ')}.`);
    steps.push(`Combine karke 4-4 bit right se group banao -> ${hex} (Hex).`);
  } else if (base === 16) {
    steps.push(`Hex ${cleaned} ke har digit ko 4-bit binary likho -> ${binary}.`);
    steps.push(`Right se 3-3 bit group banao -> ${octal} (Octal).`);
  } else if (base === 2) {
    steps.push(`Binary ${cleaned} -> Decimal value = ${decimal}.`);
    steps.push(`Gray code: MSB same rakho (${binary[0]}), baaki har bit = prev XOR curr -> ${gray}.`);
    steps.push(`BCD: decimal ${decimal} ke har digit ko 4-bit likho -> ${bcd}.`);
    steps.push(`Excess-3: har decimal digit mein +3 jodo, phir 4-bit likho -> ${excess3}.`);
  } else {
    steps.push(`Decimal ${decimal} ko 2 se divide karo remainder niche se padho -> (${binary})₂.`);
    steps.push(`Har digit ka 4-bit BCD likho -> ${bcd}.`);
    steps.push(`Har digit mein +3 add karke Excess-3 likho -> ${excess3}.`);
  }

  return { decimal, binary, octal, hex, gray, bcd, excess3, steps };
}

export function binarySubtract(minuend: string, subtrahend: string): {
  result: string;
  twosComplement: string;
  borrow: boolean;
  steps: string[];
} | null {
  const aClean = minuend.trim();
  const bClean = subtrahend.trim();
  if (!/^[01]+$/.test(aClean) || !/^[01]+$/.test(bClean)) return null;

  const width = Math.max(aClean.length, bClean.length);
  const aPad = aClean.padStart(width, '0');
  const bPad = bClean.padStart(width, '0');

  const aVal = Number.parseInt(aPad, 2);
  const bVal = Number.parseInt(bPad, 2);
  const onesComp = bPad
    .split('')
    .map((ch) => (ch === '0' ? '1' : '0'))
    .join('');
  const twosVal = (Number.parseInt(onesComp, 2) + 1) % (1 << width);
  const twosComplement = twosVal.toString(2).padStart(width, '0');

  const sum = aVal + twosVal;
  const hasCarry = sum >= (1 << width);
  const rawResult = (sum % (1 << width)).toString(2).padStart(width, '0');

  if (hasCarry) {
    return {
      result: rawResult,
      twosComplement,
      borrow: false,
      steps: [
        `Pad both to ${width} bits: A = ${aPad}, B = ${bPad}.`,
        `1's complement of B = ${onesComp}, 2's complement of B = ${twosComplement}.`,
        `Add A + 2's comp(B) = ${sum.toString(2).padStart(width + 1, '0')}.`,
        `End carry 1 aya! Discard carry -> Answer = +${rawResult} (decimal ${aVal - bVal}).`,
      ],
    };
  }

  const magVal = (1 << width) - Number.parseInt(rawResult, 2);
  const magBin = magVal.toString(2).padStart(width, '0');
  return {
    result: `-${magBin}`,
    twosComplement,
    borrow: true,
    steps: [
      `Pad both to ${width} bits: A = ${aPad}, B = ${bPad}.`,
      `2's complement of B = ${twosComplement}.`,
      `Add A + 2's comp(B) = ${rawResult} (no end carry -> negative!).`,
      `Take 2's complement of result -> Answer = -${magBin} (decimal ${aVal - bVal}).`,
    ],
  };
}

// ---------- Quine-McCluskey & K-Map Solver (4 Variables A,B,C,D) ----------

export interface ImplicantTerm {
  pattern: string; // e.g. "0-1-"
  minterms: number[];
  expression: string;
  used: boolean;
}

export interface QmcRound {
  round: number;
  groups: { ones: number; items: ImplicantTerm[] }[];
}

export interface QmcSolution {
  vars: string[];
  minterms: number[];
  dontCares: number[];
  rounds: QmcRound[];
  primeImplicants: ImplicantTerm[];
  essentialPrimeImplicants: ImplicantTerm[];
  selectedImplicants: ImplicantTerm[];
  expression: string;
  posExpression: string;
  piTable: {
    implicant: ImplicantTerm;
    covers: Record<number, boolean>;
    isEssential: boolean;
  }[];
}

export function patternToExpr(pattern: string, vars: string[]): string {
  const parts: string[] = [];
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === '1') parts.push(vars[i]);
    else if (pattern[i] === '0') parts.push(`${vars[i]}'`);
  }
  return parts.length === 0 ? '1' : parts.join('');
}

export function patternToPosClause(pattern: string, vars: string[]): string {
  const parts: string[] = [];
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === '0') parts.push(vars[i]);
    else if (pattern[i] === '1') parts.push(`${vars[i]}'`);
  }
  return parts.length === 0 ? '0' : `(${parts.join('+')})`;
}

function countOnes(pattern: string): number {
  let c = 0;
  for (const ch of pattern) if (ch === '1') c++;
  return c;
}

function canMerge(a: string, b: string): string | null {
  let diff = 0;
  let merged = '';
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) {
      merged += a[i];
    } else if (a[i] !== '-' && b[i] !== '-') {
      diff++;
      merged += '-';
    } else {
      return null;
    }
  }
  return diff === 1 ? merged : null;
}

function dedupeNums(nums: number[], maxVal: number): number[] {
  return Array.from(new Set(nums.filter((n) => n >= 0 && n <= maxVal))).sort((a, b) => a - b);
}

export function solveQuineMcCluskey(
  mintermsInput: number[],
  dontCaresInput: number[] = [],
  vars: string[] = ['A', 'B', 'C', 'D']
): QmcSolution {
  const n = vars.length;
  const maxVal = (1 << n) - 1;
  const minterms = dedupeNums(mintermsInput, maxVal);
  const dontCares = dedupeNums(dontCaresInput, maxVal).filter((d) => !minterms.includes(d));
  const allTerms = Array.from(new Set([...minterms, ...dontCares])).sort((a, b) => a - b);

  if (minterms.length === 0) {
    return {
      vars,
      minterms,
      dontCares,
      rounds: [],
      primeImplicants: [],
      essentialPrimeImplicants: [],
      selectedImplicants: [],
      expression: '0',
      posExpression: '0',
      piTable: [],
    };
  }

  let current: ImplicantTerm[] = allTerms.map((m) => ({
    pattern: m.toString(2).padStart(n, '0'),
    minterms: [m],
    expression: patternToExpr(m.toString(2).padStart(n, '0'), vars),
    used: false,
  }));

  const rounds: QmcRound[] = [];
  const primeMap = new Map<string, ImplicantTerm>();
  let roundNum = 1;

  while (current.length > 0) {
    const groupMap = new Map<number, ImplicantTerm[]>();
    for (const item of current) {
      const ones = countOnes(item.pattern);
      if (!groupMap.has(ones)) groupMap.set(ones, []);
      groupMap.get(ones)!.push(item);
    }

    const sortedKeys = Array.from(groupMap.keys()).sort((a, b) => a - b);
    rounds.push({
      round: roundNum,
      groups: sortedKeys.map((k) => ({
        ones: k,
        items: groupMap.get(k)!.map((it) => ({ ...it })),
      })),
    });

    const nextMap = new Map<string, ImplicantTerm>();
    for (let gi = 0; gi < sortedKeys.length - 1; gi++) {
      const k1 = sortedKeys[gi];
      const k2 = sortedKeys[gi + 1];
      if (k2 !== k1 + 1) continue;
      for (const a of groupMap.get(k1)!) {
        for (const b of groupMap.get(k2)!) {
          const merged = canMerge(a.pattern, b.pattern);
          if (merged) {
            a.used = true;
            b.used = true;
            if (!nextMap.has(merged)) {
              const combined = Array.from(new Set([...a.minterms, ...b.minterms])).sort((x, y) => x - y);
              nextMap.set(merged, {
                pattern: merged,
                minterms: combined,
                expression: patternToExpr(merged, vars),
                used: false,
              });
            }
          }
        }
      }
    }

    for (const item of current) {
      if (!item.used && !primeMap.has(item.pattern)) {
        primeMap.set(item.pattern, { ...item });
      }
    }

    current = Array.from(nextMap.values());
    roundNum++;
  }

  // Filter prime implicants to those covering at least one required minterm
  const primeImplicants = Array.from(primeMap.values()).filter((pi) =>
    pi.minterms.some((m) => minterms.includes(m))
  );

  // Build PI coverage table and find Essential Prime Implicants
  const essentialPatterns = new Set<string>();
  const covered = new Set<number>();

  for (const m of minterms) {
    const covering = primeImplicants.filter((pi) => pi.minterms.includes(m));
    if (covering.length === 1) {
      essentialPatterns.add(covering[0].pattern);
    }
  }

  const selected: ImplicantTerm[] = [];
  for (const pi of primeImplicants) {
    if (essentialPatterns.has(pi.pattern)) {
      selected.push(pi);
      for (const m of pi.minterms) {
        if (minterms.includes(m)) covered.add(m);
      }
    }
  }

  // Greedy exact-ish minimum cover for remaining minterms (prefers fewest literals, then most uncovered minterms)
  const remaining = new Set(minterms.filter((m) => !covered.has(m)));
  const candidates = primeImplicants.filter((pi) => !essentialPatterns.has(pi.pattern));

  while (remaining.size > 0) {
    let best: ImplicantTerm | null = null;
    let bestScore = -1;
    let bestLiterals = 99;
    for (const pi of candidates) {
      const hitCount = pi.minterms.filter((m) => remaining.has(m)).length;
      if (hitCount === 0) continue;
      const literals = pi.pattern.split('').filter((c) => c !== '-').length;
      if (hitCount > bestScore || (hitCount === bestScore && literals < bestLiterals)) {
        best = pi;
        bestScore = hitCount;
        bestLiterals = literals;
      }
    }
    if (!best) break;
    selected.push(best);
    for (const m of best.minterms) remaining.delete(m);
  }

  const essentialPrimeImplicants = primeImplicants.filter((pi) => essentialPatterns.has(pi.pattern));
  const expression = selected.map((s) => s.expression).join(' + ') || '0';

  // Compute minimal POS by solving the maxterms (0-cells)
  const maxterms: number[] = [];
  for (let m = 0; m <= maxVal; m++) {
    if (!minterms.includes(m) && !dontCares.includes(m)) maxterms.push(m);
  }
  let posExpression = '1';
  if (maxterms.length > 0 && maxterms.length <= maxVal + 1) {
    if (maxterms.length === maxVal + 1) {
      posExpression = '0';
    } else {
      const posRaw = solvePosOnly(maxterms, dontCares, vars);
      posExpression = posRaw;
    }
  }

  const piTable = primeImplicants.map((pi) => {
    const covers: Record<number, boolean> = {};
    for (const m of minterms) {
      covers[m] = pi.minterms.includes(m);
    }
    return {
      implicant: pi,
      covers,
      isEssential: essentialPatterns.has(pi.pattern),
    };
  });

  return {
    vars,
    minterms,
    dontCares,
    rounds,
    primeImplicants,
    essentialPrimeImplicants,
    selectedImplicants: selected,
    expression,
    posExpression,
    piTable,
  };
}

function solvePosOnly(maxterms: number[], dontCares: number[], vars: string[]): string {
  const n = vars.length;
  const all = Array.from(new Set([...maxterms, ...dontCares])).sort((a, b) => a - b);
  let current: ImplicantTerm[] = all.map((m) => ({
    pattern: m.toString(2).padStart(n, '0'),
    minterms: [m],
    expression: '',
    used: false,
  }));
  const primes = new Map<string, ImplicantTerm>();
  while (current.length > 0) {
    const groups = new Map<number, ImplicantTerm[]>();
    for (const item of current) {
      const ones = countOnes(item.pattern);
      if (!groups.has(ones)) groups.set(ones, []);
      groups.get(ones)!.push(item);
    }
    const keys = Array.from(groups.keys()).sort((a, b) => a - b);
    const next = new Map<string, ImplicantTerm>();
    for (let i = 0; i < keys.length - 1; i++) {
      if (keys[i + 1] !== keys[i] + 1) continue;
      for (const a of groups.get(keys[i])!) {
        for (const b of groups.get(keys[i + 1])!) {
          const merged = canMerge(a.pattern, b.pattern);
          if (merged) {
            a.used = true;
            b.used = true;
            if (!next.has(merged)) {
              next.set(merged, {
                pattern: merged,
                minterms: Array.from(new Set([...a.minterms, ...b.minterms])).sort((x, y) => x - y),
                expression: '',
                used: false,
              });
            }
          }
        }
      }
    }
    for (const it of current) if (!it.used && !primes.has(it.pattern)) primes.set(it.pattern, it);
    current = Array.from(next.values());
  }
  const usable = Array.from(primes.values()).filter((p) => p.minterms.some((m) => maxterms.includes(m)));
  const essential = new Set<string>();
  const covered = new Set<number>();
  for (const m of maxterms) {
    const cov = usable.filter((p) => p.minterms.includes(m));
    if (cov.length === 1) essential.add(cov[0].pattern);
  }
  const chosen: ImplicantTerm[] = [];
  for (const p of usable) {
    if (essential.has(p.pattern)) {
      chosen.push(p);
      for (const m of p.minterms) if (maxterms.includes(m)) covered.add(m);
    }
  }
  const rem = new Set(maxterms.filter((m) => !covered.has(m)));
  const rest = usable.filter((p) => !essential.has(p.pattern));
  while (rem.size > 0) {
    let best: ImplicantTerm | null = null;
    let bestHits = -1;
    let bestLit = 99;
    for (const p of rest) {
      const hits = p.minterms.filter((m) => rem.has(m)).length;
      if (hits === 0) continue;
      const lit = p.pattern.split('').filter((c) => c !== '-').length;
      if (hits > bestHits || (hits === bestHits && lit < bestLit)) {
        best = p;
        bestHits = hits;
        bestLit = lit;
      }
    }
    if (!best) break;
    chosen.push(best);
    for (const m of best.minterms) rem.delete(m);
  }
  return chosen.map((c) => patternToPosClause(c.pattern, vars)).join('') || '1';
}

// ---------- 8:1 MUX Implementation Table Generator ----------

export interface MuxColumn {
  index: number; // 0..7 for 8:1 MUX
  selectBits: string; // e.g. "000"
  lowMinterm: number; // MSB = 0 -> i
  highMinterm: number; // MSB = 1 -> i + 8
  lowActive: boolean;
  highActive: boolean;
  connection: '0' | '1' | 'A' | "A'";
}

export function buildMux8Table(minterms: number[], msbVar = 'A'): MuxColumn[] {
  const set = new Set(minterms.filter((m) => m >= 0 && m <= 15));
  const cols: MuxColumn[] = [];
  for (let i = 0; i < 8; i++) {
    const lowActive = set.has(i);
    const highActive = set.has(i + 8);
    let connection: '0' | '1' | 'A' | "A'" = '0';
    if (lowActive && highActive) connection = '1';
    else if (!lowActive && highActive) connection = msbVar === 'A' ? 'A' : 'A';
    else if (lowActive && !highActive) connection = "A'";
    cols.push({
      index: i,
      selectBits: i.toString(2).padStart(3, '0'),
      lowMinterm: i,
      highMinterm: i + 8,
      lowActive,
      highActive,
      connection,
    });
  }
  return cols;
}

// ---------- Shift Register / Ring / Johnson Simulator ----------

export type RegisterMode = 'siso' | 'ring' | 'johnson';

export interface RegisterStep {
  clock: number;
  dataIn: string;
  state: string; // 4 bits Q3 Q2 Q1 Q0
  output: string;
}

export function simulateRegister(
  mode: RegisterMode,
  initialState: string,
  serialInputSeq: string
): RegisterStep[] {
  const init = /^[01]{4}$/.test(initialState) ? initialState : mode === 'siso' ? '1101' : mode === 'ring' ? '1000' : '0000';
  const seq = /^[01]+$/.test(serialInputSeq) ? serialInputSeq : '1010';
  const steps: RegisterStep[] = [{ clock: 0, dataIn: '-', state: init, output: init[3] }];

  let curr = init;
  const totalCycles = mode === 'siso' ? seq.length : mode === 'ring' ? 4 : 8;

  for (let c = 1; c <= totalCycles; c++) {
    let nextIn = '0';
    if (mode === 'siso') {
      // Shift right: Din enters MSB (Q3), Q0 shifts out
      nextIn = seq[c - 1];
      curr = nextIn + curr.slice(0, 3);
    } else if (mode === 'ring') {
      // Feed Q0 back into Q3
      nextIn = curr[3];
      curr = nextIn + curr.slice(0, 3);
    } else {
      // Johnson (Twisted Ring): feed Q0' back into Q3
      nextIn = curr[3] === '0' ? '1' : '0';
      curr = nextIn + curr.slice(0, 3);
    }
    steps.push({
      clock: c,
      dataIn: nextIn,
      state: curr,
      output: curr[3],
    });
  }
  return steps;
}

// ---------- Cache Address Bit-Split Calculator ----------

export interface CacheCalcResult {
  totalAddressBits: number;
  wordBits: number;
  indexOrSetBits: number;
  tagBits: number;
  numSets: number;
  label: string;
  formulaNote: string;
}

export function calculateCacheBits(
  memoryPow2: number, // e.g., 30 for 1G words
  cacheLinesPow2: number, // e.g., 9 for 512 lines
  wordsPerBlockPow2: number, // e.g., 3 for 8 words/block
  associativity: 'direct' | '2-way' | '4-way' | '8-way' | 'full'
): CacheCalcResult {
  const totalAddressBits = Math.max(4, Math.floor(memoryPow2));
  const wordBits = Math.max(0, Math.floor(wordsPerBlockPow2));
  const kPow =
    associativity === 'direct'
      ? 0
      : associativity === '2-way'
      ? 1
      : associativity === '4-way'
      ? 2
      : associativity === '8-way'
      ? 3
      : cacheLinesPow2;

  const indexOrSetBits =
    associativity === 'full' ? 0 : Math.max(0, cacheLinesPow2 - kPow);
  const tagBits = Math.max(0, totalAddressBits - indexOrSetBits - wordBits);
  const numSets = associativity === 'full' ? 1 : 1 << indexOrSetBits;

  const label =
    associativity === 'direct'
      ? 'Direct Mapped'
      : associativity === 'full'
      ? 'Fully Associative'
      : `${associativity} Set-Associative`;

  const formulaNote =
    associativity === 'full'
      ? `Tag = ${totalAddressBits} - ${wordBits} = ${tagBits} bits (koi set/index bits nahi!)`
      : `Sets = 2^${cacheLinesPow2} / 2^${kPow} = ${numSets} (2^${indexOrSetBits}) -> Tag = ${totalAddressBits} - ${indexOrSetBits} - ${wordBits} = ${tagBits} bits`;

  return {
    totalAddressBits,
    wordBits,
    indexOrSetBits,
    tagBits,
    numSets,
    label,
    formulaNote,
  };
}
