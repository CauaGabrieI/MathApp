// Material de apoio dos módulos: o texto do pack (o mesmo do PDF e do doc) vira
// uma página de leitura no app, uma por módulo (public/apoio-NN.json).
// Fórmulas LaTeX viram MathML no build, sem biblioteca no app.
import fs from 'node:fs/promises';
import katex from 'katex';
import {marked} from '../public/marked.esm.js';
import {PACK_SPECS} from '../content/pack/index.mjs';
import {moduleMarkdown} from '../content/pack/render.mjs';

const math = (tex, displayMode) => katex.renderToString(tex.trim(), {displayMode, output: 'mathml', throwOnError: false, strict: 'ignore'});

export function apoioHTML(markdown) {
  const saved = [];
  const keep = html => `\u0000${saved.push(html) - 1}\u0000`;
  let text = markdown
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => '\n\n' + keep(`<div class="apoio-formula">${math(tex, true)}</div>`) + '\n\n')
    .replace(/(?<![R\\$\w])\$(?!\s)([^$\n]+?)(?<!\s)\$(?![\d$])/g, (_, tex) => keep(math(tex, false)))
    .replace(/^(#{1,5}) /gm, '#$1 ');
  const html = marked.parse(text, {gfm: true});
  return html.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[i]).replace(/<p>\s*(<div class="apoio-formula">[\s\S]*?<\/div>)\s*<\/p>/g, '$1');
}

export async function buildApoio(learningPath) {
  const titles = new Map(learningPath.modules.map(m => [m.displayOrder, m]));
  const sources = [{number: 1, markdown: await fs.readFile('content/pack/modulo01.md', 'utf8')},
    ...PACK_SPECS.map(spec => ({number: spec.number, markdown: moduleMarkdown(spec, {latex: false, base: 1}).join('\n\n')}))];
  const index = [];
  for (const {number, markdown} of sources) {
    const module = titles.get(number);
    if (!module) throw new Error(`Material de apoio sem módulo na trilha: ${number}`);
    const file = `apoio-${String(number).padStart(2, '0')}.json`;
    await fs.writeFile(`public/${file}`, JSON.stringify({moduleId: module.id, number, title: module.title, html: apoioHTML(markdown)}));
    index.push({moduleId: module.id, file});
  }
  return index;
}
