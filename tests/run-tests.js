'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const files = [
  'js/core/common.js',
  'js/core/validation.js',
  'js/core/metrics.js',
  'js/algorithms/fcfs.js',
  'js/algorithms/sjf.js',
  'js/algorithms/srtf.js',
  'js/algorithms/priority.js',
  'js/algorithms/preemptivePriority.js',
  'js/algorithms/roundRobin.js',
  'js/algorithms/hrrn.js',
  'js/algorithms/ljf.js',
  'js/algorithms/lrtf.js',
  'js/core/algorithmList.js'
];

const sandbox = {};
vm.createContext(sandbox);
let code = '';
files.forEach(function (f) { code += fs.readFileSync(path.join(__dirname, '..', f), 'utf8') + '\n'; });
code += 'this.api = { simulate: simulate, findAlgorithm: findAlgorithm, validateInput: validateInput, checkProcessCount: checkProcessCount };';
vm.runInContext(code, sandbox);
const api = sandbox.api;

let passed = 0;
let failed = 0;

function check(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    passed++;
  } else {
    failed++;
    console.log('FAIL  ' + name + '\n   expected ' + e + '\n   got      ' + a);
  }
}

function make(list) {
  return list.map(function (x, i) {
    return { id: i + 1, arrival: x[0], burst: x[1], priority: x[2] === undefined ? null : x[2] };
  });
}

function ganttText(result) {
  return result.gantt.map(function (b) { return b.label + ' ' + b.start + '-' + b.end; }).join(', ');
}

function testCase(name, algo, procs, quantum, expectGantt, expectCT, expectAvgTat, expectAvgWt) {
  const r = api.simulate(api.findAlgorithm(algo), make(procs), procs.length, quantum);
  check(name + ' gantt', ganttText(r), expectGantt);
  check(name + ' completion', r.rows.map(function (x) { return x.completion; }), expectCT);
  if (expectAvgTat) check(name + ' avg TAT', r.avgTAT, expectAvgTat);
  if (expectAvgWt) check(name + ' avg WT', r.avgWT, expectAvgWt);
  return r;
}

const sample = [[0, 5, 2], [1, 3, 1], [2, 1, 3]];
testCase('Sample FCFS', 'fcfs', sample, null, 'P1 0-5, P2 5-8, P3 8-9', [5, 8, 9], '6.33', '3.33');
testCase('Sample SJF', 'sjf', sample, null, 'P1 0-5, P3 5-6, P2 6-9', [5, 9, 6], '5.67', '2.67');
testCase('Sample Priority', 'priority', sample, null, 'P1 0-5, P2 5-8, P3 8-9', [5, 8, 9], '6.33', '3.33');
testCase('Sample SRTF', 'srtf', sample, null, 'P1 0-1, P2 1-2, P3 2-3, P2 3-5, P1 5-9', [9, 5, 3], '4.67', '1.67');

testCase('Idle FCFS', 'fcfs', [[2, 3], [10, 2], [11, 1]], null,
  'Idle 0-2, P1 2-5, Idle 5-10, P2 10-12, P3 12-13', [5, 12, 13], '2.33', '0.33');

testCase('Ties SJF', 'sjf', [[0, 4], [0, 2], [0, 2], [0, 1]], null,
  'P4 0-1, P2 1-3, P3 3-5, P1 5-9', [9, 3, 5, 1], '4.50', '2.25');

testCase('SRTF running keeps CPU on tie', 'srtf', [[0, 4], [1, 3]], null,
  'P1 0-4, P2 4-7', [4, 7], '5.00', '1.50');

testCase('SRTF waiting tie', 'srtf', [[0, 5], [1, 2], [1, 2]], null,
  'P1 0-1, P2 1-3, P3 3-5, P1 5-9', [9, 3, 5]);

testCase('Priority ties', 'priority', [[0, 3, 2], [1, 2, 1], [1, 4, 1], [2, 1, 1]], null,
  'P1 0-3, P2 3-5, P3 5-9, P4 9-10', [3, 5, 9, 10], '5.75', '3.25');

testCase('Single process', 'fcfs', [[3, 4, 1]], null, 'Idle 0-3, P1 3-7', [7], '4.00', '0.00');
testCase('Single process SRTF', 'srtf', [[3, 4, 1]], null, 'Idle 0-3, P1 3-7', [7], '4.00', '0.00');

const ten = [[0, 3], [0, 2], [1, 1], [3, 2], [3, 4], [8, 1], [20, 2], [21, 1], [21, 3], [22, 2]];
testCase('10 processes FCFS', 'fcfs', ten, null,
  'P1 0-3, P2 3-5, P3 5-6, P4 6-8, P5 8-12, P6 12-13, Idle 13-20, P7 20-22, P8 22-23, P9 23-26, P10 26-28',
  [3, 5, 6, 8, 12, 13, 22, 23, 26, 28], '4.70', '2.60');

testCase('Preemptive Priority', 'ppriority', [[0, 4, 3], [1, 2, 2], [2, 1, 2], [3, 2, 1]], null,
  'P1 0-1, P2 1-3, P4 3-5, P3 5-6, P1 6-9', [9, 3, 6, 5]);

const rr = testCase('Round Robin q=2', 'rr', [[0, 5], [2, 3], [4, 1]], 2,
  'P1 0-2, P2 2-4, P1 4-6, P3 6-7, P2 7-8, P1 8-9', [9, 8, 7], '6.00', '3.00');
check('Round Robin response times', rr.rows.map(function (x) { return x.response; }), [0, 0, 2]);

testCase('HRRN', 'hrrn', [[0, 3], [2, 6], [4, 4], [6, 5], [8, 2]], null,
  'P1 0-3, P2 3-9, P3 9-13, P5 13-15, P4 15-20', [3, 9, 13, 20, 15]);

testCase('Sample LJF', 'ljf', sample, null, 'P1 0-5, P2 5-8, P3 8-9', [5, 8, 9]);
testCase('Sample LRTF', 'lrtf', sample, null, 'P1 0-3, P2 3-5, P1 5-7, P2 7-8, P3 8-9', [7, 8, 9]);

function errFields(rows, needPriority, needQuantum, q) {
  return api.validateInput(rows, rows.length, needPriority, needQuantum, q).errors.map(function (e) { return e.field; });
}
check('valid input passes', api.validateInput([{ arrival: '0', burst: '5', priority: '' }], 1, 0, 0, '').ok, 1);
check('empty arrival', errFields([{ arrival: '', burst: '5', priority: '' }], 0, 0), ['arrival']);
check('non-numeric burst', errFields([{ arrival: '0', burst: 'abc', priority: '' }], 0, 0), ['burst']);
check('negative arrival', errFields([{ arrival: '-1', burst: '3', priority: '' }], 0, 0), ['arrival']);
check('zero burst', errFields([{ arrival: '0', burst: '0', priority: '' }], 0, 0), ['burst']);
check('decimal burst', errFields([{ arrival: '0', burst: '2.5', priority: '' }], 0, 0), ['burst']);
check('priority required for Priority', errFields([{ arrival: '0', burst: '2', priority: '' }], 1, 0), ['priority']);
check('priority 0 rejected', errFields([{ arrival: '0', burst: '2', priority: '0' }], 1, 0), ['priority']);
check('quantum 0 rejected', errFields([{ arrival: '0', burst: '2', priority: '' }], 0, 1, '0'), ['quantum']);
check('quantum empty rejected', errFields([{ arrival: '0', burst: '2', priority: '' }], 0, 1, ''), ['quantum']);
check('count 0 rejected', api.checkProcessCount('0').ok, 0);
check('count 11 rejected', api.checkProcessCount('11').ok, 0);
check('count 10 ok', api.checkProcessCount('10').value, 10);
check('count "five" rejected', api.checkProcessCount('five').ok, 0);

function refPreemptive(procs, key) {
  const p = procs.map(function (x) { return { id: x.id, a: x.arrival, rem: x.burst, pr: x.priority, ct: null }; });
  let t = 0, run = null;
  while (p.some(function (x) { return x.ct === null; })) {
    const ready = p.filter(function (x) { return x.ct === null && x.a <= t; });
    if (!ready.length) { t++; run = null; continue; }
    ready.sort(function (x, y) { return key(x) - key(y) || x.a - y.a || x.id - y.id; });
    let c = ready[0];
    if (run && run.ct === null && key(run) <= key(c)) c = run;
    c.rem--; t++;
    if (c.rem === 0) { c.ct = t; run = null; } else run = c;
  }
  return p.map(function (x) { return x.ct; });
}
function refRR(procs, q) {
  const p = procs.map(function (x) { return { id: x.id, a: x.arrival, rem: x.burst, ct: null, inQ: false }; });
  const queue = []; let t = 0;
  function admit() {
    p.filter(function (x) { return !x.inQ && x.a <= t; })
      .sort(function (x, y) { return x.a - y.a || x.id - y.id; })
      .forEach(function (x) { x.inQ = true; queue.push(x); });
  }
  admit();
  while (p.some(function (x) { return x.ct === null; })) {
    if (!queue.length) { t++; admit(); continue; }
    const c = queue.shift();
    const s = Math.min(q, c.rem);
    t += s; c.rem -= s; admit();
    if (c.rem > 0) queue.push(c); else c.ct = t;
  }
  return p.map(function (x) { return x.ct; });
}

let seed = 12345;
function rand(n) { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; }
let mismatches = 0;
for (let trial = 0; trial < 2000; trial++) {
  const n = 1 + rand(10);
  const procs = [];
  for (let i = 0; i < n; i++) procs.push({ id: i + 1, arrival: rand(15), burst: 1 + rand(8), priority: 1 + rand(4) });
  const q = 1 + rand(4);
  const ct = function (algo) { return api.simulate(api.findAlgorithm(algo), procs, procs.length, q).rows.map(function (r) { return r.completion; }); };
  const pairs = [
    ['srtf', refPreemptive(procs, function (x) { return x.rem; })],
    ['ppriority', refPreemptive(procs, function (x) { return x.pr; })],
    ['lrtf', refPreemptive(procs, function (x) { return -x.rem; })],
    ['rr', refRR(procs, q)]
  ];
  pairs.forEach(function (pair) {
    if (JSON.stringify(ct(pair[0])) !== JSON.stringify(pair[1])) {
      mismatches++;
      if (mismatches <= 3) console.log('Random mismatch', pair[0], 'q=' + q, JSON.stringify(procs), ct(pair[0]), pair[1]);
    }
  });
}
check('2000 random cases vs reference (SRTF, Preemptive Priority, RR)', mismatches, 0);

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed === 0 ? 0 : 1);
