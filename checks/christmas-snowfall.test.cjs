const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const snowfall = read('skins/seasonal/christmas-snowfall.js');

function measureSnowfall({ compact = false, allowMotion = true } = {}) {
  const snow = { clientWidth: compact ? 412 : 1517, clientHeight: 860, dataset: {}, replaceChildren() {} };
  const drawnY = [];
  const ctx = {
    setTransform() {},
    clearRect() { drawnY.length = 0; },
    beginPath() {},
    arc(x, y) { drawnY.push(y); },
    fill() {},
    fillRect(x, y, size) { drawnY.push(y + size / 2); }
  };
  let nextFrame;
  vm.runInNewContext(snowfall, {
    document: {
      querySelector: () => snow,
      createElement: () => ({ getContext: () => ctx }),
      addEventListener() {}
    },
    devicePixelRatio: 1,
    Math: Object.create(Math, { random: { value: () => .5 } }),
    performance: { now: () => 0 },
    matchMedia: query => ({ matches: query.includes('motion') ? allowMotion : compact, addEventListener() {} }),
    ResizeObserver: class { constructor(resize) { this.resize = resize; } observe() { this.resize(); } },
    requestAnimationFrame: fn => { nextFrame = fn; return 1; },
    cancelAnimationFrame: () => { nextFrame = undefined; }
  });
  if (!allowMotion) return { rendered: Boolean(nextFrame) };
  nextFrame(0);
  const first = [...drawnY];
  nextFrame(40);
  return { count: first.length, nearFall: drawnY[0] - first[0], farFall: drawnY[1] - first[1] };
}

test('Christmas snowfall keeps the approved fivefold density and half-speed fall', () => {
  for (const [compact, count] of [[false, 1300], [true, 900]]) {
    const snowfall = measureSnowfall({ compact });
    assert.equal(snowfall.count, count);
    assert.ok(Math.abs(snowfall.nearFall - .76) < 1e-6);
    assert.ok(Math.abs(snowfall.farFall - .48) < 1e-6);
  }
});

test('Snowfall stays on its own outdoor layer so smoke and background fades cannot dim it', () => {
  const home = read('next19.html');
  const inner = read('asset-library-live19.html');
  assert.match(home, /<div class="ambient-smoke-layer"><\/div><\/div>\s*<div class="hearth-snow"/);
  assert.match(home, /body\[data-view="overview"\] \.layout > \.hearth-snow/);
  assert.match(home, /christmas-snowfall\.js\?v=/);
  assert.doesNotMatch(inner, /christmas-snowfall\.js\?v=|class="hearth-snow"/);
  assert.equal(measureSnowfall({ allowMotion: false }).rendered, false);
});
