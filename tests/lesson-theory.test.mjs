import test from 'node:test';
import assert from 'node:assert/strict';
import {renderLessonTheory} from '../public/lesson-theory.js';

const lesson = {
  id: 'math.m01.t01',
  reviewStatus: 'published',
  objective: 'Ler números naturais e reconhecer o valor posicional.',
  introduction: 'A base dez agrupa dez unidades em uma dezena: 6 030 tem 6 milhares.',
  concepts: [{title: 'Valor posicional', text: 'A casa define o valor do algarismo.'}],
  procedureSteps: [{step: 'Separe as ordens.', why: 'Cada casa vale dez vezes a anterior.'}],
  examples: [{title: 'Exemplo direto', statement: 'Qual o valor do 6 em 6 030?', solutionSteps: ['6 × 1 000 = 6 000.'], answer: '6 000'}],
  mistakes: [{misconception: 'Confundir algarismo e valor.', correction: 'O algarismo 6 pode valer 6 000.'}],
  summary: ['A posição determina o valor.'],
  checks: [{question: 'Como decompor 205?', answer: '200 + 5.'}],
};

test('a aba Teoria mostra só a explicação e o botão para os exercícios', () => {
  const html = renderLessonTheory(lesson);
  assert.match(html, /class="lesson-guide lesson-explicacao"/);
  assert.match(html, /<p class="lesson-lead">A base dez agrupa/);
  assert.match(html, /data-go-exercises>Ir para os exercícios da aula/);
  assert.match(html, /6 030/u); // milhar não quebra linha
  for (const hidden of ['Valor posicional', 'Separe as ordens', 'Exemplo direto', 'Confundir algarismo', 'A posição determina', 'Como decompor', 'Ler números naturais', '<details']) {
    assert.ok(!html.includes(hidden), hidden);
  }
  assert.doesNotMatch(html, /RASCUNHO|data-lesson-answer|data-lesson-submit|<input|<form/);
});

test('escapa o texto da explicação', () => {
  const html = renderLessonTheory({...lesson, introduction: '<script>alert(1)</script> & "x"'});
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt; &amp; &quot;x&quot;/);
  assert.doesNotMatch(html, /<script>/);
});

test('degrada de forma segura quando a aula é nula, sem teoria ou rascunho', () => {
  assert.match(renderLessonTheory(null), /Teoria indisponível/);
  const empty = renderLessonTheory({id: 'math.m01.t99', reviewStatus: 'draft'});
  assert.match(empty, /Conteúdo de teoria ainda não cadastrado/);
  assert.doesNotMatch(empty, /data-go-exercises/);
  assert.match(empty, /RASCUNHO/);
});

test('o vídeo entra entre a explicação e o botão dos exercícios', () => {
  const html = renderLessonTheory({introduction: 'Explicação.', reviewStatus: 'published'}, {video: '<section id="learning-content-video"></section>'});
  const lead = html.indexOf('lesson-lead'), video = html.indexOf('learning-content-video'), button = html.indexOf('data-go-exercises');
  assert.ok(lead < video && video < button);
});
