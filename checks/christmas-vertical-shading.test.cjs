const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const sharedScene = read('skins/seasonal/christmas-global.css');
const framing = read('skins/seasonal/christmas-owner-framing.css');
const home = read('next19.html');
const inner = read('asset-library-live19.html');
const horizontalShade = /radial-gradient\(|linear-gradient\(\s*(?:to (?:left|right)|(?:90|270)deg)/;

test('The Christmas photo and backdrop darken only from top to bottom', () => {
  const grade = sharedScene.match(/\.hearth-room-picture::after\s*\{([^}]+)\}/g)?.at(-1);
  assert.match(grade, /background:\s*linear-gradient\(to bottom,/);
  assert.doesNotMatch(grade, horizontalShade);

  for (const css of [sharedScene, framing, home, inner]) {
    const photoRules = [...css.matchAll(/\.hearth-room-picture\s*\{([^}]+)\}/g)];
    const backdropRules = [...css.matchAll(/\.ambient-smoke-layer::after\s*\{([^}]+)\}/g)];
    for (const [, rule] of [...photoRules, ...backdropRules]) {
      assert.doesNotMatch(rule, horizontalShade);
    }
  }
  for (const page of [home, inner]) {
    assert.doesNotMatch(page, /christmas-dark-background\.css/);
  }
});
