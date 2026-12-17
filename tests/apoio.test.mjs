import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {apoioHTML} from '../scripts/build-apoio.mjs';
import {parseAppRoute} from '../public/journey-navigation.js';

const path = JSON.parse(fs.readFileSync('public/learning-path.json', 'utf8'));
const index = JSON.parse(fs.readFileSync('public/apoio.json', 'utf8'));

test('cada um dos 35 módulos tem material de apoio com as 12 seções do pack', () => {
  assert.equal(index.length, 35);
  for (const module of path.modules.filter(m => m.packLevel)) {
    const n = String(module.displayOrder).padStart(2, '0');
    const page = JSON.parse(fs.readFileSync(`public/apoio-${n}.json`, 'utf8'));
    assert.equal(page.moduleId, module.id);
    const sections = page.html.match(/<h2>/g) ?? [];
    assert.equal(sections.length, 12, `módulo ${n}`);
    const text = page.html.replace(/<math[\s\S]*?<\/math>/g, '');
    assert.ok(!/\$\$|\\frac|\\sqrt|katex-error/.test(text), `LaTeX cru no módulo ${n}`);
  }
});

test('fórmulas viram MathML e reais não viram fórmula', () => {
  const html = apoioHTML('Custa R$ 5 e R$ 7.\n\n$$\\frac{a}{b}$$\n\nEm $a + b$ temos.');
  assert.match(html, /R\$ 5 e R\$ 7/);
  assert.match(html, /<div class="apoio-formula"><span class="katex"><math/);
  assert.equal((html.match(/<math/g) ?? []).length, 2);
});

test('rota do material de apoio', () => {
  assert.deepEqual(parseAppRoute('apoio/07', null), {page: 'apoio', subjectId: null, apoio: '07', route: 'apoio/07', invalid: false});
  assert.equal(parseAppRoute('apoio/x', null).invalid, true);
});
