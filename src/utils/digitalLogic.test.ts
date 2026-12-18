import test from 'node:test';
import assert from 'node:assert/strict';
import {
  binaryToGray,
  binarySubtract,
  buildMux8Table,
  calculateCacheBits,
  convertNumberSystem,
  simulateRegister,
  solveQuineMcCluskey,
} from './digitalLogic';

test('Sept 2025 Q1(a): [3643]8 converts to [7A3]16 and 5678 decimal to Excess-3', () => {
  const oct = convertNumberSystem('3643', 8);
  assert.ok(oct);
  assert.equal(oct.hex, '7A3');
  assert.equal(oct.binary, '11110100011');

  const dec = convertNumberSystem('5678', 10);
  assert.ok(dec);
  assert.equal(dec.excess3, '1000 1001 1010 1011');
});

test('Dec 2024 Q1(a): (1111000100)2 converts to Gray, BCD, and XS-3', () => {
  const bin = convertNumberSystem('1111000100', 2);
  assert.ok(bin);
  assert.equal(bin.decimal, '964');
  assert.equal(binaryToGray('1111000100'), '1000100110');
  assert.equal(bin.gray, '1000100110');
  assert.equal(bin.bcd, '1001 0110 0100');
  assert.equal(bin.excess3, '1100 1001 0111');
});

test('Sept 2025 Q1(f): (1111)2 - (1010)2 = 0101', () => {
  const sub = binarySubtract('1111', '1010');
  assert.ok(sub);
  assert.equal(sub.borrow, false);
  assert.equal(sub.result, '0101');
});

test('Jan 2023 Q3(b): QMC solves Σm(2,6,8,9,10,11,14,15) to YZ\' + WX\' + WY', () => {
  const res = solveQuineMcCluskey([2, 6, 8, 9, 10, 11, 14, 15], [], ['W', 'X', 'Y', 'Z']);
  const terms = new Set(res.selectedImplicants.map((t) => t.expression));
  assert.equal(terms.size, 3);
  assert.ok(terms.has("YZ'"));
  assert.ok(terms.has("WX'"));
  assert.ok(terms.has('WY'));
});

test('Dec 2025 Q3(ii): QMC covers every required minterm and ignores don\'t cares when unnecessary', () => {
  const minterms = [1, 2, 5, 7, 9, 12, 13, 15];
  const dontCares = [0, 3, 8];
  const res = solveQuineMcCluskey(minterms, dontCares, ['A', 'B', 'C', 'D']);

  for (const m of minterms) {
    assert.ok(
      res.selectedImplicants.some((pi) => pi.minterms.includes(m)),
      `Missing minterm ${m}`
    );
  }
  assert.ok(res.selectedImplicants.length <= 4);
});

test('Dec 2024 Q2(a): QMC covers all minterms Σm(1,2,4,5,7,8,10,11,12,14)', () => {
  const minterms = [1, 2, 4, 5, 7, 8, 10, 11, 12, 14];
  const res = solveQuineMcCluskey(minterms, [], ['A', 'B', 'C', 'D']);
  for (const m of minterms) {
    assert.ok(res.selectedImplicants.some((pi) => pi.minterms.includes(m)));
  }
});

test('Sept 2025 Q3(a): 8:1 MUX table for Σm(1,2,5,6,7,8,10,12,13,15)', () => {
  const cols = buildMux8Table([1, 2, 5, 6, 7, 8, 10, 12, 13, 15]);
  assert.equal(cols.length, 8);
  assert.equal(cols[0].connection, 'A'); // 0 absent, 8 present
  assert.equal(cols[1].connection, "A'"); // 1 present, 9 absent
  assert.equal(cols[2].connection, '1'); // 2 & 10 present
  assert.equal(cols[3].connection, '0'); // 3 & 11 absent
  assert.equal(cols[4].connection, 'A'); // 4 absent, 12 present
  assert.equal(cols[5].connection, '1'); // 5 & 13 present
  assert.equal(cols[6].connection, "A'"); // 6 present, 14 absent
  assert.equal(cols[7].connection, '1'); // 7 & 15 present
});

test('Dec 2024 Q4(b): SISO 4-bit initial 1101 with input 1010 shifts right accurately', () => {
  const steps = simulateRegister('siso', '1101', '1010');
  assert.equal(steps.length, 5);
  assert.equal(steps[0].state, '1101');
  assert.equal(steps[1].state, '1110');
  assert.equal(steps[2].state, '0111');
  assert.equal(steps[3].state, '1011');
  assert.equal(steps[4].state, '0101');
});

test('Oct 2026 Q1(e) & Dec 2025 Q1(v): Ring has 4 unique states, Johnson has 8 unique states', () => {
  const ring = simulateRegister('ring', '1000', '0000');
  assert.equal(new Set(ring.slice(0, 4).map((s) => s.state)).size, 4);
  assert.equal(ring[4].state, '1000');

  const johnson = simulateRegister('johnson', '0000', '0000');
  assert.equal(new Set(johnson.slice(0, 8).map((s) => s.state)).size, 8);
  assert.equal(johnson[8].state, '0000');
});

test('Jan 2023 Q9(b): Cache bit split for 1G memory (30-bit), 512 lines, 8 words/block', () => {
  const direct = calculateCacheBits(30, 9, 3, 'direct');
  assert.equal(direct.tagBits, 18);
  assert.equal(direct.indexOrSetBits, 9);
  assert.equal(direct.wordBits, 3);

  const twoWay = calculateCacheBits(30, 9, 3, '2-way');
  assert.equal(twoWay.tagBits, 19);
  assert.equal(twoWay.indexOrSetBits, 8);
  assert.equal(twoWay.numSets, 256);

  const fourWay = calculateCacheBits(30, 9, 3, '4-way');
  assert.equal(fourWay.tagBits, 20);
  assert.equal(fourWay.indexOrSetBits, 7);
  assert.equal(fourWay.numSets, 128);

  const full = calculateCacheBits(30, 9, 3, 'full');
  assert.equal(full.tagBits, 27);
  assert.equal(full.indexOrSetBits, 0);
});
