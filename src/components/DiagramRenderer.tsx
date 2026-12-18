import React from 'react';
import { DiagramKind } from '../types';

interface DiagramRendererProps {
  kind: DiagramKind;
}

const DIAGRAM_META: Record<DiagramKind, { title: string; caption: string }> = {
  'mux-8to1': {
    title: '8:1 Multiplexer Block Diagram (4-Variable Function)',
    caption: 'Select lines S2=B, S1=C, S0=D chunte hain; I0..I7 pe sirf 0, 1, A ya A\' lagate hain.',
  },
  'decoder-3to8': {
    title: '3:8 Decoder Block Diagram',
    caption: '3 inputs (A,B,C) + Enable E → 8 minterm outputs D0..D7. OR gate lagao = koi bhi function ready!',
  },
  'half-adder-nand': {
    title: 'Half Adder using 5 NAND Gates Only',
    caption: 'Dec 2024 Q1(b) — exact minimum 5 NAND gates. Last NAND inverter ki tarah Carry C nikalta hai.',
  },
  'full-subtractor': {
    title: 'Full Subtractor Block & Logic',
    caption: '2 Half Subtractors + 1 OR gate: D = A⊕B⊕Bin, Bout = A\'B + (A⊕B)\'Bin.',
  },
  'comparator-1bit': {
    title: '1-Bit Magnitude Comparator',
    caption: 'Dec 2025 Q1(iii) — G = AB\', E = (A⊕B)\' (XNOR), L = A\'B.',
  },
  'comparator-2bit': {
    title: '2-Bit Magnitude Comparator Overview',
    caption: 'x_i = (A_i ⊕ B_i)\' equality bits use karke MSB se LSB tak compare karo.',
  },
  'odd-parity': {
    title: '3-Bit Odd Parity Generator (Minimum Gates)',
    caption: 'Dec 2025 Q2(ii) — sirf 1 XOR + 1 XNOR gate! P = (A ⊕ B ⊕ C)\'.',
  },
  'jk-master-slave': {
    title: 'Master-Slave JK Flip-Flop (Eliminates Race Around)',
    caption: '6/7 papers! CLK=1 pe Master ON (Slave OFF). CLK=0 pe Master OFF (Slave ON).',
  },
  'mod5-counter': {
    title: 'Mod-5 Synchronous Counter (JK Flip-Flops)',
    caption: 'Common CLK sabko ek saath! 000→001→010→011→100→000 (skips 5,6,7).',
  },
  'siso-register': {
    title: '4-Bit SISO Shift Register (Right Shift)',
    caption: 'Har rising clock edge pe Din → Q3 → Q2 → Q1 → Q0 → Serial Out.',
  },
  'ring-counter': {
    title: '4-Bit Ring Counter (Q0 → D3 Feedback)',
    caption: 'Total 4 valid states (1000 → 0100 → 0010 → 0001). ORI se preset karo.',
  },
  'johnson-counter': {
    title: '4-Bit Johnson / Twisted Ring Counter (Q0\' → D3)',
    caption: 'Inverted feedback se double states (2N = 8): 0000→1000→1100→1110→1111→0111→0011→0001.',
  },
  'seq-detector-1100': {
    title: 'Mealy State Diagram: 1100 Non-Overlapping Detector',
    caption: 'Dec 2024 Q5(a) — S3 pe input 0 milte hi Z=1 output aur seedha S0 reset!',
  },
  'pla-pal': {
    title: 'PLA vs PAL Structural Block Diagram',
    caption: 'PLA: Programmable AND + Programmable OR. PAL: Programmable AND + Fixed OR.',
  },
  'instruction-cycle': {
    title: 'Instruction Cycle Flowchart (ICC 2-Bit States)',
    caption: 'ICC: 00 Fetch → 01 Indirect (if I=1) → 10 Execute → 11 Interrupt (if enabled).',
  },
  'microprogrammed-cu': {
    title: 'Microprogrammed Control Unit Organization',
    caption: '4/4 End Terms! Sequencer → CAR → Control Memory (ROM) → CDR → Control Word (+ feedback).',
  },
  'common-bus': {
    title: 'Basic Computer Common Bus System',
    caption: 'S2 S1 S0 select lines choose karti hain ki kaunsa register shared bus pe data dalega.',
  },
  'dma-block': {
    title: 'DMA Controller & System Bus Handshake',
    caption: 'BR (Bus Request) / BG (Bus Grant) se DMA seedha RAM ↔ I/O Device data transfer karta hai.',
  },
  'iop-system': {
    title: 'Input-Output Processor (IOP) Configuration',
    caption: 'CPU & Main Memory System Bus pe; IOP beech mein bridge ban ke I/O Bus manage karta hai.',
  },
  'interrupt-cycle': {
    title: 'Interrupt Cycle Flowchart',
    caption: 'R=1 hone pe return PC M[0] mein save karo, IEN=0, R=0 aur PC←1 (ISR jump!).',
  },
  'cache-mapping': {
    title: 'Cache Address Split Comparison',
    caption: 'Direct: [Tag|Line|Word] | Set-Assoc: [Tag|Set|Word] | Full: [Tag|Word].',
  },
  'memory-hierarchy': {
    title: 'Memory Hierarchy Pyramid',
    caption: 'Upar: Fast, Small, Expensive (Registers/Cache). Neeche: Slow, Huge, Cheap (SSD/HDD).',
  },
  'cam-cell': {
    title: 'Associative Memory (CAM) Architecture',
    caption: 'Address se nahi, CONTENT se search! Argument (A), Key Mask (K), Match Reg (M).',
  },
};

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({ kind }) => {
  const meta = DIAGRAM_META[kind];

  return (
    <figure className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{meta.title}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">Exam diagram</span>
      </div>
      <div className="p-4 blueprint-grid overflow-x-auto flex justify-center">
        <svg
          viewBox="0 0 640 240"
          className="w-full max-w-[640px] h-auto text-slate-800 dark:text-slate-200"
          role="img"
          aria-label={meta.title}
        >
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
          </defs>
          {renderSvgContent(kind)}
        </svg>
      </div>
      <figcaption className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        {meta.caption}
      </figcaption>
    </figure>
  );
};

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        className={
          accent
            ? 'fill-blue-50 stroke-blue-700 dark:fill-blue-950/60 dark:stroke-blue-400'
            : 'fill-white stroke-slate-700 dark:fill-slate-800 dark:stroke-slate-300'
        }
        strokeWidth="1.6"
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 5}
        textAnchor="middle"
        className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold font-sans"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 13}
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Line({ x1, y1, x2, y2, arrow = false, dashed = false }: { x1: number; y1: number; x2: number; y2: number; arrow?: boolean; dashed?: boolean }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeDasharray={dashed ? '5 4' : undefined}
      markerEnd={arrow ? 'url(#arr)' : undefined}
    />
  );
}

function Label({ x, y, text, anchor = 'middle', mono = true }: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end'; mono?: boolean }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className={`fill-slate-700 dark:fill-slate-300 text-[11px] ${mono ? 'font-mono' : 'font-sans font-medium'}`}
    >
      {text}
    </text>
  );
}

function renderSvgContent(kind: DiagramKind) {
  switch (kind) {
    case 'mux-8to1':
      return (
        <g>
          <Box x={240} y={24} w={150} h={168} label="8:1 MUX" sub="Data Selector" accent />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const yy = 42 + i * 19;
            return (
              <g key={i}>
                <Line x1={150} y1={yy} x2={240} y2={yy} arrow />
                <Label x={140} y={yy + 4} text={`I${i} (0/1/A/A')`} anchor="end" />
              </g>
            );
          })}
          <Line x1={390} y1={108} x2={495} y2={108} arrow />
          <Label x={505} y={112} text="F(A,B,C,D)" anchor="start" />
          {[280, 315, 350].map((xx, idx) => (
            <g key={xx}>
              <Line x1={xx} y1={222} x2={xx} y2={192} arrow />
              <Label x={xx} y={235} text={['S2=B', 'S1=C', 'S0=D'][idx]} />
            </g>
          ))}
        </g>
      );

    case 'decoder-3to8':
      return (
        <g>
          <Box x={230} y={26} w={150} h={172} label="3:8 Decoder" sub="Active High" accent />
          {['A (MSB)', 'B', 'C (LSB)'].map((t, i) => (
            <g key={t}>
              <Line x1={130} y1={65 + i * 38} x2={230} y2={65 + i * 38} arrow />
              <Label x={120} y={69 + i * 38} text={t} anchor="end" />
            </g>
          ))}
          <Line x1={305} y1={225} x2={305} y2={198} arrow />
          <Label x={305} y={238} text="Enable (E=1)" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const yy = 42 + i * 20;
            return (
              <g key={i}>
                <Line x1={380} y1={yy} x2={470} y2={yy} arrow />
                <Label x={478} y={yy + 4} text={`D${i} (m${i})`} anchor="start" />
              </g>
            );
          })}
        </g>
      );

    case 'half-adder-nand':
      return (
        <g>
          <Label x={42} y={78} text="A" anchor="end" />
          <Label x={42} y={168} text="B" anchor="end" />
          <Line x1={50} y1={74} x2={215} y2={74} />
          <Line x1={50} y1={164} x2={215} y2={164} />
          <Box x={110} y={96} w={84} h={46} label="NAND 1" sub="(AB)'" accent />
          <Line x1={85} y1={74} x2={85} y2={110} />
          <Line x1={85} y1={110} x2={110} y2={110} arrow />
          <Line x1={85} y1={164} x2={85} y2={128} />
          <Line x1={85} y1={128} x2={110} y2={128} arrow />

          <Box x={225} y={58} w={84} h={42} label="NAND 2" sub="(A·G1)'" />
          <Box x={225} y={138} w={84} h={42} label="NAND 3" sub="(B·G1)'" />
          <Line x1={194} y1={119} x2={210} y2={119} />
          <Line x1={210} y1={88} x2={210} y2={150} />
          <Line x1={210} y1={88} x2={225} y2={88} arrow />
          <Line x1={210} y1={150} x2={225} y2={150} arrow />

          <Box x={355} y={88} w={92} h={52} label="NAND 4" sub="Sum = A⊕B" accent />
          <Line x1={309} y1={79} x2={355} y2={104} arrow />
          <Line x1={309} y1={159} x2={355} y2={124} arrow />
          <Line x1={447} y1={114} x2={520} y2={114} arrow />
          <Label x={530} y={118} text="SUM (S)" anchor="start" />

          <Box x={355} y={178} w={92} h={42} label="NAND 5" sub="C = (G1)'" />
          <Line x1={152} y1={142} x2={152} y2={199} />
          <Line x1={152} y1={199} x2={355} y2={199} arrow />
          <Line x1={447} y1={199} x2={520} y2={199} arrow />
          <Label x={530} y={203} text="CARRY (C)" anchor="start" />
        </g>
      );

    case 'full-subtractor':
      return (
        <g>
          <Box x={135} y={55} w={130} h={82} label="Half Sub 1" sub="A - B" accent />
          <Line x1={55} y1={78} x2={135} y2={78} arrow />
          <Label x={48} y={82} text="A" anchor="end" />
          <Line x1={55} y1={114} x2={135} y2={114} arrow />
          <Label x={48} y={118} text="B" anchor="end" />

          <Box x={320} y={55} w={130} h={82} label="Half Sub 2" sub="d1 - Bin" accent />
          <Line x1={265} y1={78} x2={320} y2={78} arrow />
          <Label x={292} y={70} text="d1" />
          <Line x1={55} y1={172} x2={292} y2={172} />
          <Line x1={292} y1={172} x2={292} y2={114} />
          <Line x1={292} y1={114} x2={320} y2={114} arrow />
          <Label x={48} y={176} text="Bin" anchor="end" />

          <Line x1={450} y1={78} x2={530} y2={78} arrow />
          <Label x={538} y={82} text="D = A⊕B⊕Bin" anchor="start" />

          <Box x={475} y={152} w={78} h={46} label="OR" sub="b1 + b2" />
          <Line x1={265} y1={118} x2={265} y2={190} />
          <Line x1={265} y1={190} x2={475} y2={190} arrow />
          <Label x={370} y={206} text="b1 = A'B" />
          <Line x1={450} y1={118} x2={450} y2={164} />
          <Line x1={450} y1={164} x2={475} y2={164} arrow />
          <Line x1={553} y1={175} x2={590} y2={175} arrow />
          <Label x={595} y={179} text="Bout" anchor="start" />
        </g>
      );

    case 'comparator-1bit':
    case 'comparator-2bit':
      return (
        <g>
          <Label x={75} y={70} text="A" anchor="end" />
          <Label x={75} y={160} text="B" anchor="end" />
          <Line x1={82} y1={66} x2={220} y2={66} />
          <Line x1={82} y1={156} x2={220} y2={156} />
          <Box x={220} y={36} w={170} h={46} label="AND + NOT(B)" sub="G = A·B'" accent />
          <Box x={220} y={96} w={170} h={46} label="XNOR Gate" sub="E = (A⊕B)'" />
          <Box x={220} y={156} w={170} h={46} label="AND + NOT(A)" sub="L = A'·B" accent />
          <Line x1={390} y1={59} x2={480} y2={59} arrow />
          <Line x1={390} y1={119} x2={480} y2={119} arrow />
          <Line x1={390} y1={179} x2={480} y2={179} arrow />
          <Label x={490} y={63} text="A > B (G)" anchor="start" />
          <Label x={490} y={123} text="A = B (E)" anchor="start" />
          <Label x={490} y={183} text="A < B (L)" anchor="start" />
        </g>
      );

    case 'odd-parity':
      return (
        <g>
          <Label x={90} y={82} text="A" anchor="end" />
          <Label x={90} y={120} text="B" anchor="end" />
          <Label x={90} y={168} text="C" anchor="end" />
          <Line x1={98} y1={78} x2={185} y2={78} arrow />
          <Line x1={98} y1={116} x2={185} y2={116} arrow />
          <Box x={185} y={62} w={120} h={68} label="XOR Gate" sub="A ⊕ B" accent />
          <Line x1={305} y1={96} x2={365} y2={96} arrow />
          <Line x1={98} y1={164} x2={335} y2={164} />
          <Line x1={335} y1={164} x2={335} y2={132} />
          <Line x1={335} y1={132} x2={365} y2={132} arrow />
          <Box x={365} y={80} w={135} h={68} label="XNOR Gate" sub="(A⊕B⊕C)'" accent />
          <Line x1={500} y1={114} x2={555} y2={114} arrow />
          <Label x={562} y={118} text="P (Odd)" anchor="start" />
        </g>
      );

    case 'jk-master-slave':
      return (
        <g>
          <Box x={150} y={55} w={145} h={105} label="MASTER JK" sub="Active when CLK=1" accent />
          <Box x={360} y={55} w={145} h={105} label="SLAVE JK" sub="Active when CLK=0" />
          <Line x1={80} y1={82} x2={150} y2={82} arrow />
          <Line x1={80} y1={132} x2={150} y2={132} arrow />
          <Label x={72} y={86} text="J" anchor="end" />
          <Label x={72} y={136} text="K" anchor="end" />

          <Line x1={295} y1={82} x2={360} y2={82} arrow />
          <Line x1={295} y1={132} x2={360} y2={132} arrow />
          <Label x={327} y={74} text="Qm" />
          <Label x={327} y={124} text="Qm'" />

          <Line x1={505} y1={82} x2={570} y2={82} arrow />
          <Line x1={505} y1={132} x2={570} y2={132} arrow />
          <Label x={578} y={86} text="Q" anchor="start" />
          <Label x={578} y={136} text="Q'" anchor="start" />

          {/* Feedback lines */}
          <path d="M 545 82 L 545 28 L 118 28 L 118 132 L 150 132" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
          <Label x={330} y={21} text="Feedback Q → K, Q' → J (blocked while CLK=1)" />

          {/* Clock + Inverter */}
          <Line x1={80} y1={196} x2={432} y2={196} />
          <Label x={72} y={200} text="CLK" anchor="end" />
          <Line x1={222} y1={196} x2={222} y2={160} arrow />
          <Box x={305} y={182} w={52} h={28} label="NOT" />
          <Line x1={432} y1={196} x2={432} y2={160} arrow />
          <Label x={432} y={214} text="CLK' (inverted)" />
        </g>
      );

    case 'mod5-counter':
      return (
        <g>
          <Box x={60} y={55} w={118} h={90} label="FF-A (MSB)" sub="JA=QBQC, KA=1" accent />
          <Box x={255} y={55} w={118} h={90} label="FF-B" sub="JB=KB=QC" />
          <Box x={450} y={55} w={118} h={90} label="FF-C (LSB)" sub="JC=QA', KC=1" accent />
          <Line x1={178} y1={85} x2={220} y2={85} arrow />
          <Label x={200} y={76} text="QA" />
          <Line x1={373} y1={85} x2={415} y2={85} arrow />
          <Label x={395} y={76} text="QB" />
          <Line x1={568} y1={85} x2={610} y2={85} arrow />
          <Label x={614} y={89} text="QC" anchor="start" />
          <Line x1={30} y1={188} x2={510} y2={188} />
          <Label x={26} y={192} text="CLK" anchor="end" />
          <Line x1={119} y1={188} x2={119} y2={145} arrow />
          <Line x1={314} y1={188} x2={314} y2={145} arrow />
          <Line x1={509} y1={188} x2={509} y2={145} arrow />
          <Label x={315} y={218} text="Sequence: 000 → 001 → 010 → 011 → 100 → 000 (Common Synchronous Clock)" />
        </g>
      );

    case 'siso-register':
    case 'ring-counter':
    case 'johnson-counter': {
      const isRing = kind === 'ring-counter';
      const isJohn = kind === 'johnson-counter';
      return (
        <g>
          {['FF3', 'FF2', 'FF1', 'FF0'].map((name, i) => {
            const x = 100 + i * 125;
            return (
              <g key={name}>
                <Box x={x} y={72} w={92} h={72} label={name} sub={`D${3 - i} -> Q${3 - i}`} accent={i === 0 || i === 3} />
                {i < 3 && <Line x1={x + 92} y1={100} x2={x + 125} y2={100} arrow />}
                <Line x1={x + 46} y1={185} x2={x + 46} y2={144} arrow />
              </g>
            );
          })}
          <Line x1={40} y1={185} x2={521} y2={185} />
          <Label x={34} y={189} text="CLK" anchor="end" />
          {!isRing && !isJohn && (
            <>
              <Line x1={32} y1={100} x2={100} y2={100} arrow />
              <Label x={26} y={92} text="Serial In" anchor="start" />
              <Line x1={567} y1={100} x2={618} y2={100} arrow />
              <Label x={600} y={88} text="Out" />
            </>
          )}
          {(isRing || isJohn) && (
            <>
              <path
                d={`M 567 ${isJohn ? '128' : '96'} L 605 ${isJohn ? '128' : '96'} L 605 32 L 62 32 L 62 100 L 100 100`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                markerEnd="url(#arr)"
              />
              <Label
                x={330}
                y={24}
                text={isJohn ? "Twisted Feedback: Q0' → D3 (8 valid states!)" : 'Normal Feedback: Q0 → D3 (4 valid states!)'}
              />
            </>
          )}
          <Label
            x={320}
            y={218}
            text={
              isJohn
                ? '0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000'
                : isRing
                ? '1000 → 0100 → 0010 → 0001 → 1000 (preset FF3=1)'
                : 'Shifts 1 bit right on every clock edge'
            }
          />
        </g>
      );
    }

    case 'seq-detector-1100':
      return (
        <g>
          {[
            { x: 100, label: 'S0', sub: '00' },
            { x: 250, label: 'S1', sub: '01 (1)' },
            { x: 400, label: 'S2', sub: '10 (11)' },
            { x: 550, label: 'S3', sub: '11 (110)' },
          ].map((s, idx) => (
            <g key={s.label}>
              <circle
                cx={s.x}
                cy={115}
                r="34"
                className={idx === 3 ? 'fill-blue-50 stroke-blue-700 dark:fill-blue-950/60 dark:stroke-blue-400' : 'fill-white stroke-slate-700 dark:fill-slate-800 dark:stroke-slate-300'}
                strokeWidth="1.8"
              />
              <text x={s.x} y={112} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-bold">
                {s.label}
              </text>
              <text x={s.x} y={128} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono">
                {s.sub}
              </text>
            </g>
          ))}
          <Line x1={134} y1={115} x2={216} y2={115} arrow />
          <Label x={175} y={107} text="1/0" />
          <Line x1={284} y1={115} x2={366} y2={115} arrow />
          <Label x={325} y={107} text="1/0" />
          <Line x1={434} y1={115} x2={516} y2={115} arrow />
          <Label x={475} y={107} text="0/0" />
          <path d="M 550 149 C 550 212, 100 212, 100 149" fill="none" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr)" />
          <Label x={325} y={208} text="0 / Z=1 (1100 Detected! Non-overlapping reset to S0)" />
          <path d="M 538 82 C 470 36, 330 36, 262 82" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#arr)" />
          <Label x={400} y={40} text="1/0 (starts new 1)" />
        </g>
      );

    case 'pla-pal':
      return (
        <g>
          <Label x={155} y={28} text="PLA (Both Programmable)" mono={false} />
          <Box x={30} y={45} w={74} h={135} label="Prog AND" sub="Fuse x" accent />
          <Box x={135} y={45} w={74} h={135} label="Prog OR" sub="Fuse x" accent />
          <Line x1={104} y1={85} x2={135} y2={85} arrow />
          <Line x1={104} y1={140} x2={135} y2={140} arrow />
          <Line x1={209} y1={112} x2={252} y2={112} arrow />
          <Label x={256} y={116} text="Y" anchor="start" />

          <Line x1={315} y1={25} x2={315} y2={205} dashed />

          <Label x={480} y={28} text="PAL (Fixed OR — Faster & Cheaper)" mono={false} />
          <Box x={355} y={45} w={74} h={135} label="Prog AND" sub="Fuse x" accent />
          <Box x={460} y={45} w={74} h={135} label="FIXED OR" sub="Hardwired" />
          <Line x1={429} y1={85} x2={460} y2={85} arrow />
          <Line x1={429} y1={140} x2={460} y2={140} arrow />
          <Line x1={534} y1={112} x2={578} y2={112} arrow />
          <Label x={582} y={116} text="Y" anchor="start" />
          <Label x={320} y={222} text="PLA shares product terms across OR gates | PAL has fixed dedicated OR inputs" />
        </g>
      );

    case 'instruction-cycle':
      return (
        <g>
          <Box x={50} y={70} w={118} h={68} label="Fetch Cycle" sub="ICC = 00" accent />
          <Box x={208} y={15} w={118} h={60} label="Indirect Cycle" sub="ICC = 01 (I=1)" />
          <Box x={365} y={70} w={118} h={68} label="Execute Cycle" sub="ICC = 10" accent />
          <Box x={208} y={155} w={128} h={60} label="Interrupt Cycle" sub="ICC = 11 (IEN=1)" />

          <Line x1={168} y1={86} x2={208} y2={52} arrow />
          <Label x={175} y={56} text="I=1" />
          <Line x1={168} y1={108} x2={365} y2={108} arrow />
          <Label x={268} y={102} text="I=0 (Direct)" />
          <Line x1={326} y1={52} x2={365} y2={86} arrow />
          <Line x1={424} y1={138} x2={336} y2={182} arrow />
          <Label x={422} y={175} text="Int Pending?" />
          <Line x1={208} y1={182} x2={110} y2={138} arrow />
          <Label x={118} y={182} text="Next Fetch" />
          <Line x1={424} y1={138} x2={424} y2={225} />
          <Line x1={424} y1={225} x2={85} y2={225} />
          <Line x1={85} y1={225} x2={85} y2={138} arrow />
          <Label x={260} y={237} text="No Interrupt → Back to Fetch (ICC=00)" />
        </g>
      );

    case 'microprogrammed-cu':
      return (
        <g>
          <Box x={30} y={78} w={110} h={64} label="Sequencer" sub="Next Addr Gen" accent />
          <Box x={172} y={78} w={84} h={64} label="CAR" sub="Addr Reg" />
          <Box x={290} y={70} w={132} h={80} label="Control Mem" sub="ROM (Words)" accent />
          <Box x={455} y={78} w={84} h={64} label="CDR" sub="Data Reg" />
          <Line x1={140} y1={110} x2={172} y2={110} arrow />
          <Line x1={256} y1={110} x2={290} y2={110} arrow />
          <Line x1={422} y1={110} x2={455} y2={110} arrow />
          <Line x1={539} y1={110} x2={610} y2={110} arrow />
          <Label x={580} y={96} text="Control" />
          <Label x={580} y={128} text="Signals" />
          <Line x1={85} y1={28} x2={85} y2={78} arrow />
          <Label x={85} y={20} text="External Input / Opcode" />
          <path d="M 497 142 L 497 195 L 85 195 L 85 142" fill="none" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr)" />
          <Label x={290} y={214} text="Next-Address Feedback Field" />
        </g>
      );

    case 'common-bus':
      return (
        <g>
          <rect x={45} y={175} width={550} height={22} rx="4" className="fill-blue-50 stroke-blue-700 dark:fill-blue-950/60 dark:stroke-blue-400" strokeWidth="1.6" />
          <text x={320} y={190} textAnchor="middle" className="fill-blue-800 dark:fill-blue-200 text-[11px] font-semibold font-mono">
            16-Bit Common Bus (Selected by S2, S1, S0)
          </text>
          {['AR', 'PC', 'DR', 'AC', 'IR', 'TR', 'Memory'].map((r, i) => {
            const x = 48 + i * 79;
            return (
              <g key={r}>
                <Box x={x} y={62} w={68} h={58} label={r} sub={`${i + 1}`} accent={r === 'AC' || r === 'Memory'} />
                <Line x1={x + 34} y1={120} x2={x + 34} y2={175} arrow />
                <Line x1={x + 34} y1={62} x2={x + 34} y2={35} />
              </g>
            );
          })}
          <Line x1={82} y1={35} x2={556} y2={35} />
          <Label x={320} y={25} text="Shared Bus Output Feeds Back to All Register Inputs (Load / LD control)" />
        </g>
      );

    case 'dma-block':
      return (
        <g>
          <Box x={45} y={40} w={130} h={66} label="CPU" sub="Releases Bus (Z)" />
          <Box x={245} y={40} w={145} h={66} label="DMA Controller" sub="Addr | Count | Ctrl" accent />
          <Box x={460} y={40} w={130} h={66} label="Main Memory" sub="RAM" />
          <Box x={245} y={158} w={145} h={50} label="I/O Peripheral" sub="Disk / SSD" />

          <Line x1={175} y1={60} x2={245} y2={60} arrow />
          <Label x={210} y={53} text="BR" />
          <Line x1={245} y1={85} x2={175} y2={85} arrow />
          <Label x={210} y={100} text="BG" />

          <Line x1={390} y1={73} x2={460} y2={73} arrow />
          <Label x={425} y={63} text="Direct" />
          <Line x1={317} y1={158} x2={317} y2={106} arrow />
          <Label x={356} y={136} text="DMA Req/Ack" />
          <path d="M 525 106 L 525 184 L 390 184" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#arr)" />
          <Label x={485} y={202} text="Direct Data Path (CPU Bypassed!)" />
        </g>
      );

    case 'iop-system':
      return (
        <g>
          <Box x={110} y={24} w={130} h={56} label="Main CPU" sub="Compute Only" />
          <Box x={390} y={24} w={140} h={56} label="Main Memory" sub="RAM + I/O Prog" />
          <Line x1={65} y1={105} x2={575} y2={105} />
          <Label x={580} y={109} text="System Bus" anchor="start" />
          <Line x1={175} y1={80} x2={175} y2={105} arrow />
          <Line x1={460} y1={80} x2={460} y2={105} arrow />
          <Box x={255} y={120} w={130} h={50} label="IOP" sub="I/O Processor" accent />
          <Line x1={320} y1={105} x2={320} y2={120} arrow />
          <Line x1={65} y1={186} x2={575} y2={186} />
          <Label x={580} y={190} text="I/O Bus" anchor="start" />
          <Line x1={320} y1={170} x2={320} y2={186} arrow />
          <Box x={95} y={198} w={110} h={32} label="Printer" />
          <Box x={265} y={198} w={110} h={32} label="Disk" />
          <Box x={435} y={198} w={110} h={32} label="Keyboard" />
        </g>
      );

    case 'interrupt-cycle':
      return (
        <g>
          <Box x={40} y={84} w={122} h={64} label="Check IEN=1?" sub="FGI=1 or FGO=1" accent />
          <Box x={210} y={84} w={112} h={64} label="Set R ← 1" sub="Interrupt Cycle" />
          <Box x={365} y={40} w={128} h={56} label="M[0] ← PC" sub="Save Return Addr" accent />
          <Box x={365} y={134} w={128} h={56} label="PC ← 1 (ISR)" sub="IEN←0, R←0" />
          <Line x1={162} y1={116} x2={210} y2={116} arrow />
          <Label x={186} y={108} text="Yes" />
          <Line x1={322} y1={104} x2={365} y2={72} arrow />
          <Line x1={429} y1={96} x2={429} y2={134} arrow />
          <Line x1={493} y1={162} x2={590} y2={162} arrow />
          <Label x={592} y={166} text="Run ISR" anchor="start" />
        </g>
      );

    case 'cache-mapping':
      return (
        <g>
          <Label x={45} y={56} text="Direct Mapped:" anchor="start" mono={false} />
          <Box x={190} y={32} w={190} h={36} label="Tag (18)" accent />
          <Box x={380} y={32} w={125} h={36} label="Line (9)" />
          <Box x={505} y={32} w={85} h={36} label="Word (3)" />

          <Label x={45} y={120} text="2-Way Set-Assoc:" anchor="start" mono={false} />
          <Box x={190} y={96} w={208} h={36} label="Tag (19)" accent />
          <Box x={398} y={96} w={107} h={36} label="Set (8)" />
          <Box x={505} y={96} w={85} h={36} label="Word (3)" />

          <Label x={45} y={184} text="Fully Associative:" anchor="start" mono={false} />
          <Box x={190} y={160} w={315} h={36} label="Tag (27) — Parallel CAM Search" accent />
          <Box x={505} y={160} w={85} h={36} label="Word (3)" />
          <Label x={390} y={222} text="Example: 30-bit (1G words), 512 cache lines, 8 words/block (Jan 2023 Q9b)" />
        </g>
      );

    case 'memory-hierarchy':
      return (
        <g>
          {[
            { y: 20, w: 140, label: 'CPU Registers', sub: 'Fastest · Smallest · $$', accent: true },
            { y: 68, w: 230, label: 'Cache Memory (SRAM)', sub: 'L1 / L2 / L3' },
            { y: 116, w: 340, label: 'Main Memory (DRAM)', sub: 'Internal Primary RAM', accent: true },
            { y: 164, w: 460, label: 'Secondary Storage (SSD / HDD)', sub: 'External · Slowest · Huge · Cheap' },
          ].map((lvl) => (
            <Box key={lvl.label} x={320 - lvl.w / 2} y={lvl.y} w={lvl.w} h={42} label={lvl.label} sub={lvl.sub} accent={lvl.accent} />
          ))}
        </g>
      );

    case 'cam-cell':
      return (
        <g>
          <Box x={195} y={18} w={215} h={40} label="Argument Register (A)" sub="Search Data" accent />
          <Box x={195} y={70} w={215} h={40} label="Key Register (K)" sub="Bit Mask (1=compare)" />
          <Box x={195} y={128} w={215} h={74} label="Associative Array" sub="Parallel XNOR Match" accent />
          <Box x={455} y={128} w={110} h={74} label="Match Reg" sub="M1..Mn" />
          <Line x1={302} y1={58} x2={302} y2={70} arrow />
          <Line x1={302} y1={110} x2={302} y2={128} arrow />
          <Line x1={410} y1={165} x2={455} y2={165} arrow />
          <Label x={300} y={224} text="Match equation: x_j = A_j·F_j + A_j'·F_j'  (searches ALL words simultaneously!)" />
        </g>
      );
  }
}
