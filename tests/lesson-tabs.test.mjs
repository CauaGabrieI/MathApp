import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const source = fs.readFileSync('public/journey-ui.js', 'utf8');

function panelDom() {
  const panels = ['theory', 'exercises'].map(name => ({
    dataset: {lessonPanel: name}, id: `lesson-panel-${name}`, hidden: name !== 'theory',
    attributes: {}, scrollTop: 0,
    setAttribute(name, value) { this.attributes[name] = value; },
    focus() { this.focused = true; },
  }));
  const document = {
    querySelectorAll(selector) { return selector === '[data-lesson-panel]' ? panels : []; },
    querySelector(selector) {
      const panel = selector.match(/^#lesson-panel-(theory|exercises)$/);
      return panel ? panels.find(item => item.dataset.lessonPanel === panel[1]) ?? null : null;
    },
  };
  return {document, panels};
}

function helpersFor(document, suspendContentVideo = () => {}) {
  const start = source.indexOf('function setLessonTab');
  const end = source.indexOf('function renderLessonTabs');
  assert.ok(start >= 0 && end > start, 'journey-ui exposes the panel helper');
  return new Function('$', 'document', 'contentVideo', `
    let activeLesson = 'lesson-1', lessonTab = 'theory', lessonTabScroll = {};
    ${source.slice(start, end)}
    return {setLessonTab, state: () => ({lessonTab, lessonTabScroll})};
  `)(selector => document.querySelector(selector), document, {suspendContentVideo});
}

test('a aula não tem abas: explicação com vídeo, botão para exercícios e botão de voltar', () => {
  assert.doesNotMatch(source, /role="tablist"/);
  assert.doesNotMatch(source, /data-lesson-tab=/);
  assert.doesNotMatch(source, /lesson-panel-video/);
  assert.equal((source.match(/data-lesson-panel=/g) ?? []).length, 2);
  assert.match(source, /data-go-theory/);
  assert.match(source, /\[data-go-exercises\]/);
  assert.match(source, /renderLessonTheory\(l\.theory,\{video\}\)/);
});

test('ir para exercícios e voltar troca o painel, pausa o vídeo e preserva rolagem', () => {
  const {document, panels} = panelDom();
  let suspended = 0;
  const helpers = helpersFor(document, () => { suspended += 1; });
  panels[0].scrollTop = 40;
  helpers.setLessonTab('exercises', true);
  assert.equal(suspended, 1);
  assert.equal(panels[0].hidden, true);
  assert.equal(panels[1].hidden, false);
  assert.equal(panels[1].focused, true);
  helpers.setLessonTab('video');
  assert.equal(helpers.state().lessonTab, 'exercises');
  helpers.setLessonTab('theory', true);
  assert.equal(panels[0].hidden, false);
  assert.equal(panels[0].scrollTop, 40);
  assert.equal(suspended, 1);
});

test('voltar para a explicação conserva o exercício em andamento', () => {
  const {document} = panelDom();
  const helpers = helpersFor(document);
  const panel = document.querySelector('#lesson-panel-exercises');
  panel.exercise = {selected: 'B', feedback: 'correta'};
  const exercise = panel.exercise;
  helpers.setLessonTab('exercises');
  helpers.setLessonTab('theory');
  helpers.setLessonTab('exercises');
  assert.strictEqual(panel.exercise, exercise);
});

test('abrir a aula registra o acesso sem rolar até âncoras', () => {
  const openStart = source.indexOf('async function openLesson');
  const openEnd = source.indexOf('async function handleClick', openStart);
  const openBody = source.slice(openStart, openEnd);
  assert.match(openBody, /renderLessonTabs\(/);
  assert.match(openBody, /await config\.touch\(id,l\.contentVersion\)/);
  assert.doesNotMatch(openBody, /scrollIntoView/);
});

test('sair da explicação remove o iframe ativo e mantém a videoaula selecionada', async () => {
  const oldDocument = globalThis.document;
  const oldFetch = globalThis.fetch;
  const poster = {listeners: {}, addEventListener(name, callback) { this.listeners[name] = callback; }};
  const player = {html: '', set innerHTML(value) { this.html = value; }, get innerHTML() { return this.html; }};
  const root = {
    isConnected: true, dataset: {contentId: 'lesson-1'}, html: '',
    set innerHTML(value) { this.html = value; if (!value.includes('<iframe')) player.html = ''; }, get innerHTML() { return this.html; },
    querySelector(selector) {
      if (selector === '.lesson-poster') return poster;
      if (selector === '.lesson-player') return player;
      if (selector === 'iframe') return player.html.includes('<iframe') ? {} : null;
      return null;
    },
    closest() { return null; },
  };
  globalThis.document = {visibilityState: 'visible', querySelector: selector => selector === '#learning-content-video' ? root : null};
  globalThis.fetch = async () => new Response(JSON.stringify({videos: [{id: 'video-1', title: 'Aula teste', channel: 'Canal', thumbnail: 'https://img.test/1.jpg', url: 'https://youtu.be/video-1'}]}), {status: 200});
  try {
    const videos = await import(`../public/videos.js?lesson-tabs=${Date.now()}`);
    await videos.loadContentVideo('lesson-1');
    poster.listeners.click();
    player.html = '<iframe></iframe>';
    assert.ok(root.querySelector('iframe'));
    videos.suspendContentVideo(root);
    assert.equal(root.querySelector('iframe'), null);
    assert.equal(root.dataset.contentId, 'lesson-1');
  } finally {
    globalThis.document = oldDocument;
    globalThis.fetch = oldFetch;
  }
});
