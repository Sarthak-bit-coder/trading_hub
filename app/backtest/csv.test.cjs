const test = require('node:test');
const assert = require('node:assert/strict');
const { parseCSV } = require('./engine.js');

const rows = ['2024-01-02,100,102,99,101,5000', '2024-01-03,101,103,100,102,6000', '2024-01-04,102,104,101,103,7000'];
const header = 'date,open,high,low,close,volume';

test('comma, semicolon and tab files all parse to the same bars', () => {
  const comma = parseCSV([header, ...rows].join('\n'));
  const semi = parseCSV([header, ...rows].join('\n').replaceAll(',', ';'));
  const tab = parseCSV([header, ...rows].join('\n').replaceAll(',', '\t'));
  assert.equal(comma.length, 3);
  assert.deepEqual(semi.map(b => [b.time, b.o, b.h, b.l, b.c, b.v]), comma.map(b => [b.time, b.o, b.h, b.l, b.c, b.v]));
  assert.deepEqual(tab.map(b => b.c), [101, 102, 103]);
  assert.deepEqual([comma.meta.delimiter, semi.meta.delimiter, tab.meta.delimiter], [',', ';', '\t']);
});

test('a leading byte-order mark does not break the header', () => {
  const bars = parseCSV('﻿' + [header, ...rows].join('\r\n'));
  assert.equal(bars.length, 3);
});

test('a row with the wrong number of columns names the row and the header count', () => {
  const bad = [header, rows[0], '2024-01-03,101,103,100,102', rows[2]].join('\n');
  assert.throws(() => parseCSV(bad), /Data row 3 has 5 columns but the header has 6/);
});

test('a trailing delimiter on every row is tolerated', () => {
  const bars = parseCSV([header + ',', ...rows.map(r => r + ',')].join('\n'));
  assert.equal(bars.length, 3);
});

test('Adj Close is ignored by default and reported, and used only when asked', () => {
  const csv = ['Date,Open,High,Low,Close,Adj Close,Volume', '2024-01-02,100,102,99,100,50,5000', '2024-01-03,101,103,100,102,51,6000'].join('\n');
  const raw = parseCSV(csv);
  assert.equal(raw[0].c, 100);
  assert.equal(raw.meta.hasAdjClose, true);
  assert.equal(raw.meta.usedAdjClose, false);
  const adj = parseCSV(csv, { useAdjClose: true });
  assert.equal(adj[0].c, 50);
  assert.equal(adj[0].o, 50); // 100 scaled by 50/100
  assert.equal(adj[0].h, 51); // 102 scaled by 50/100
  assert.equal(adj[0].l, 49.5);
  assert.ok(adj.every(b => b.l <= Math.min(b.o, b.c) && b.h >= Math.max(b.o, b.c)), 'candles stay valid after scaling');
  assert.equal(adj.meta.usedAdjClose, true);
});

test('a file without Adj Close reports so, and a bad Adj Close value is rejected when used', () => {
  assert.equal(parseCSV([header, ...rows].join('\n')).meta.hasAdjClose, false);
  const csv = ['date,open,high,low,close,adj_close', '2024-01-02,100,102,99,100,0', '2024-01-03,101,103,100,102,51'].join('\n');
  assert.throws(() => parseCSV(csv, { useAdjClose: true }), /Invalid Adj Close on data row 2/);
  assert.equal(parseCSV(csv).length, 2); // ignored unless asked for
});
