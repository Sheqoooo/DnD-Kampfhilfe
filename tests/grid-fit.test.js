import test from 'node:test';
import assert from 'node:assert/strict';
import { fitSpan, fromProfiles } from '../dist/grid-fit.js';
import { imageBackground } from '../dist/map-image.js';

const image = { name: 'Raster', src: 'data:image/jpeg;base64,/9j/AA==', w: 800, h: 560 };

test('Versetztes Raster: rückwärts und senkrecht messen, leichte Abweichung ignorieren', () => {
  const a = { x: 212, y: 218 },
    expected = { cell: 40, x: 12, y: 18 };
  assert.deepEqual(fitSpan(a, { x: 12, y: 217 }, 5), expected);
  assert.deepEqual(fitSpan(a, { x: 213, y: 418 }, 5), expected);
  assert.deepEqual(fitSpan({ x: 0, y: 0 }, { x: 162, y: 0 }, 4), { cell: 40.5, x: 0, y: 0 });
  for (const n of [0, -1, 1.5, NaN]) assert.throws(() => fitSpan(a, { x: 12, y: 218 }, n));
  assert.throws(() => fitSpan(a, a, 1), /nah/);
  assert.throws(() => fitSpan(a, { x: 12, y: 18 }, 5), /Linie/);
});

test('Automatik erkennt regelmäßige Linien auf beiden Achsen, nicht leere oder rechteckige Muster', () => {
  function stripes(size, start, step) {
    const values = new Float64Array(size).fill(210);
    for (let i = start; i < size; i += step) values[i - 1] = values[i] = 10;
    return values;
  }
  const x = stripes(800, 12, 40),
    y = stripes(560, 18, 40);
  assert.deepEqual(fromProfiles(x, y), { x: 12, y: 18, cell: 40 });
  assert.equal(fromProfiles(x, new Float64Array(560)), undefined);
  assert.equal(fromProfiles(x, stripes(560, 18, 50)), undefined);
});

test('Gemessene Kreuzungen landen nach dem Speichern auf dem festen 50er-Raster', () => {
  const a = { x: 212, y: 218 },
    b = { x: 412, y: 218 },
    fit = fitSpan(a, b, 5);
  const map = JSON.parse(
    JSON.stringify(
      imageBackground(image, image.w / fit.cell, false, { x: fit.x / fit.cell, y: fit.y / fit.cell }),
    ),
  );
  assert.equal(map.x, -15);
  assert.equal(map.y, -22.5);
  for (const p of [a, b]) {
    assert.equal((map.x + (p.x * map.w) / image.w) % 50, 0);
    assert.equal((map.y + (p.y * map.h) / image.h) % 50, 0);
  }
  assert.throws(() => imageBackground(image, 20, true, { x: NaN, y: 0 }));
});
