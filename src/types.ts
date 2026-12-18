export type Priority = 'MUST DO' | 'HIGH' | 'QUICK READ';

export type DiagramKind =
  | 'mux-8to1'
  | 'decoder-3to8'
  | 'half-adder-nand'
  | 'full-subtractor'
  | 'comparator-1bit'
  | 'comparator-2bit'
  | 'odd-parity'
  | 'jk-master-slave'
  | 'mod5-counter'
  | 'siso-register'
  | 'ring-counter'
  | 'johnson-counter'
  | 'seq-detector-1100'
  | 'pla-pal'
  | 'instruction-cycle'
  | 'microprogrammed-cu'
  | 'common-bus'
  | 'dma-block'
  | 'iop-system'
  | 'interrupt-cycle'
  | 'cache-mapping'
  | 'memory-hierarchy'
  | 'cam-cell';

export interface NoteSection {
  heading: string;
  level: 'Basic' | 'Exam Core' | 'Advance';
  points: string[];
  formula?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface PyqMarkStep {
  step: string;
  marks: string;
}

export interface PyqQuestion {
  id: string;
  paper: string;
  paperKey:
    | 'dec-2025'
    | 'dec-2024'
    | 'jan-2024'
    | 'jan-2023'
    | 'oct-2026-mid'
    | 'sept-2025-mid'
    | 'jan-2023-mid';
  qNo: string;
  marks: number;
  unit: 1 | 2 | 3 | 4;
  topicId: string;
  question: string;
  markScheme: PyqMarkStep[];
  answerPoints: string[];
  finalAnswer?: string;
  examTip?: string;
  isRepeated?: boolean;
}

export interface StudyTopic {
  id: string;
  unit: 1 | 2 | 3 | 4;
  order: number;
  title: string;
  hinglishSubtitle: string;
  priority: Priority;
  avgMarks: string;
  timeMinutes: number;
  askedCount: number;
  ekLineYaadRakh: string;
  notes: NoteSection[];
  tables?: ComparisonTable[];
  diagrams?: DiagramKind[];
  labLink?: 'converter' | 'kmap' | 'mux' | 'register' | 'cache';
  mistakeAlert: string;
}

export interface UnitInfo {
  unit: 1 | 2 | 3 | 4;
  shortTitle: string;
  fullTitle: string;
  targetHours: string;
  examWeight: string;
  strategyLine: string;
}

export interface SourcePaper {
  key: PyqQuestion['paperKey'];
  title: string;
  examType: 'End Term' | 'Mid Term';
  maxMarks: number;
  duration: string;
  pattern: string;
  fileName: string;
  filePath: string;
}

export type AppView = 'overview' | 'study' | 'labs' | 'pyqs' | 'papers';
export type LabTab = 'converter' | 'kmap' | 'mux' | 'register' | 'cache';
