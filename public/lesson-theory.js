// Pure renderer for the structured theory of a lesson. It deliberately does
// not render exercises: the exercise tab owns attempts and answer submission.
//
// Layout ("roteiro da aula"): a header card with the goal and a clickable
// roadmap, then numbered parts in a fixed order, so every lesson reads the
// same way: aquecimento → ideia → palavras-chave → passo a passo → exemplos
// → cuidados → resumo → teste rápido → para ir além.

const asArray = value => Array.isArray(value) ? value : [];
const text = value => typeof value === 'string' ? value : value == null ? '' : String(value);
const filled = value => text(value).trim() !== '';

function escapeHTML(value) {
  // Keep "12 408" together: the thousands separator becomes a no-break space.
  return text(value).replace(/(\d) (?=\d{3}(?!\d))/gu, '$1\u00A0').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[character]));
}

function safeURL(value) {
  const url = text(value).trim();
  return /^https?:\/\//iu.test(url) ? url : null;
}

function findLesson(lessonById, id) {
  if (!lessonById) return null;
  if (typeof lessonById === 'function') return lessonById(id) ?? null;
  if (lessonById instanceof Map) return lessonById.get(id) ?? null;
  if (Array.isArray(lessonById)) return lessonById.find(lesson => lesson?.id === id) ?? null;
  return Object.prototype.hasOwnProperty.call(lessonById, id) ? lessonById[id] ?? null : null;
}

function lessonLink(id, label, lessonById, reason = '') {
  const known = findLesson(lessonById, id);
  const title = label || known?.title || id;
  return `<li><button type="button" class="text-button" data-journey-lesson="${escapeHTML(id)}">${escapeHTML(title)}${reason ? `<span>${escapeHTML(reason)}</span>` : ''}</button></li>`;
}

const KIND_LABEL = {direct: 'direto', interpretation: 'interpretação', context: 'no dia a dia', 'multi-step': 'em etapas', concept: 'conceito'};

function part(key, number, title, hint, body) {
  const id = `lesson-part-${key}`;
  return `<section class="lesson-part lesson-part-${key}" id="${id}" aria-labelledby="${id}-title"><header class="lesson-part-header"><span class="lesson-part-number" aria-hidden="true">${number}</span><div><h4 id="${id}-title">${escapeHTML(title)}</h4>${hint ? `<p>${escapeHTML(hint)}</p>` : ''}</div></header>${body}</section>`;
}

function answerBox(answer, explanation = '') {
  return `<div class="lesson-answer"><p class="lesson-answer-value"><strong>Resposta:</strong> ${escapeHTML(answer || 'Resposta ainda não cadastrada.')}</p>${explanation ? `<p>${escapeHTML(explanation)}</p>` : ''}</div>`;
}

function renderDiagnostic(diagnostic) {
  if (!diagnostic || !filled(diagnostic.question)) return '';
  return `<details class="lesson-example lesson-diagnostic"><summary><span class="lesson-tag">AQUECIMENTO</span>${escapeHTML(diagnostic.question)}<small>Pense um pouco e toque para ver a resposta.</small></summary>${answerBox(diagnostic.answer, diagnostic.explanation)}</details>`;
}

function renderConcepts(concepts) {
  const rows = asArray(concepts).filter(concept => concept && (filled(concept.title) || filled(concept.text)));
  if (!rows.length) return null;
  return `<dl class="lesson-terms">${rows.map(concept => `<div><dt>${escapeHTML(concept.title)}</dt><dd>${escapeHTML(concept.text)}</dd></div>`).join('')}</dl>`;
}

function renderProcedure(steps) {
  const rows = asArray(steps).filter(step => step && (filled(step.step) || filled(step.why)));
  if (!rows.length) return null;
  return `<ol class="lesson-steps">${rows.map(step => `<li><strong>${escapeHTML(step.step)}</strong>${step.why ? `<p><span class="lesson-why">Por quê?</span> ${escapeHTML(step.why)}</p>` : ''}</li>`).join('')}</ol>`;
}

function renderExamples(examples) {
  const rows = asArray(examples).filter(example => example && (filled(example.title) || filled(example.statement)));
  if (!rows.length) return null;
  return rows.map((example, index) => {
    const title = text(example.title).trim() || `Exemplo ${index + 1}`;
    const kind = KIND_LABEL[example.kind];
    const steps = asArray(example.solutionSteps).filter(filled);
    return `<details class="lesson-example"${index === 0 ? ' open' : ''}><summary><span class="lesson-tag">EXEMPLO ${index + 1}${kind ? ` · ${escapeHTML(kind.toUpperCase())}` : ''}</span>${escapeHTML(title)}</summary><div class="lesson-example-body">${example.statement ? `<p class="lesson-statement">${escapeHTML(example.statement)}</p>` : ''}${steps.length ? `<ol class="lesson-solution">${steps.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>` : ''}${answerBox(example.answer)}</div></details>`;
  }).join('');
}

function renderMistakes(mistakes) {
  const rows = asArray(mistakes).filter(mistake => mistake && (filled(mistake.misconception) || filled(mistake.correction)));
  if (!rows.length) return null;
  return `<div class="lesson-mistakes">${rows.map(mistake => `<div class="lesson-mistake"><p class="lesson-wrong"><span aria-hidden="true">✗</span><span><b>Erro comum:</b> ${escapeHTML(mistake.misconception || 'Atenção a este ponto.')}</span></p><p class="lesson-right"><span aria-hidden="true">✓</span><span><b>Como acertar:</b> ${escapeHTML(mistake.correction || 'Revise este ponto antes de continuar.')}</span></p></div>`).join('')}</div>`;
}

function renderSummary(summary) {
  const rows = asArray(summary).filter(filled);
  if (!rows.length) return null;
  return `<ul class="lesson-summary">${rows.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
}

function renderChecks(checks) {
  const rows = asArray(checks).filter(check => check && filled(check.question));
  if (!rows.length) return null;
  return rows.map((check, index) => `<details class="lesson-example lesson-check"><summary><span class="lesson-tag">PERGUNTA ${index + 1}</span>${escapeHTML(check.question)}</summary>${answerBox(check.answer, check.explanation)}</details>`).join('');
}

function renderConnections(connections, lessonById) {
  const rows = asArray(connections).filter(connection => connection && filled(connection.lessonId));
  if (!rows.length) return '';
  return `<section aria-labelledby="lesson-connections-title"><h5 id="lesson-connections-title">Aulas ligadas a esta</h5><ul>${rows.map(connection => lessonLink(connection.lessonId, connection.title, lessonById, connection.reason)).join('')}</ul></section>`;
}

function renderEnem(alignment) {
  const rows = asArray(alignment);
  if (!rows.length) return '';
  return `<section aria-label="Onde este conteúdo aparece em provas"><h5>Onde aparece em provas (ENEM)</h5><p>Correspondência pedagógica proposta pelo app; não é uma classificação oficial do Inep.</p><ul>${rows.map(a => `<li><strong>${escapeHTML(a.skill)}:</strong> ${escapeHTML(a.reason)}</li>`).join('')}</ul></section>`;
}

function renderReferences(references) {
  const rows = asArray(references).filter(reference => reference && (filled(reference.title) || filled(reference.url)));
  if (!rows.length) return '';
  return `<section aria-labelledby="lesson-references-title"><h5 id="lesson-references-title">Referências</h5><ul>${rows.map(reference => {
    const title = escapeHTML(reference.title || reference.url);
    const url = safeURL(reference.url);
    return `<li>${url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${title}</a>` : title}${reference.note ? ` <span>${escapeHTML(reference.note)}</span>` : ''}</li>`;
  }).join('')}</ul></section>`;
}

function reviewNotice(status) {
  // Only unpublished drafts (editorial preview) carry a notice.
  if (status === 'approved' || status === 'published') return '';
  return `<aside class="lesson-rule lesson-review-status" role="note"><span>RASCUNHO</span><p>Este conteúdo ainda é um rascunho e não aparece para os estudantes.</p></aside>`;
}

export function renderLessonTheory(lesson, {lessonById} = {}) {
  if (!lesson || typeof lesson !== 'object') return '<div class="lesson-empty"><strong>Teoria indisponível.</strong></div>';
  const objective = text(lesson.objective).trim();
  const introduction = text(lesson.introduction).trim();
  const prerequisiteIds = asArray(lesson.prerequisiteIds).filter(filled);

  const candidates = [
    ['ideia', 'A ideia em palavras simples', 'Comece por aqui: o que é e para que serve.', introduction ? `<p class="lesson-lead">${escapeHTML(introduction)}</p>` : null],
    ['termos', 'Palavras-chave', 'Os nomes que vão aparecer na aula e o que cada um quer dizer.', renderConcepts(lesson.concepts)],
    ['passos', 'Passo a passo', 'Uma receita para resolver qualquer exercício deste tipo.', renderProcedure(lesson.procedureSteps)],
    ['exemplos', 'Exemplos resolvidos', 'Leia com calma. Tente prever o próximo passo antes de ler.', renderExamples(lesson.examples)],
    ['cuidados', 'Cuidado com estes erros', 'Os tropeços mais comuns, e como evitar cada um.', renderMistakes(lesson.mistakes)],
    ['resumo', 'Para lembrar', 'O essencial da aula em poucas linhas.', renderSummary(lesson.summary)],
    ['teste', 'Teste rápido', 'Responda de cabeça e toque para conferir. Depois, vá para os exercícios.', renderChecks(lesson.checks)],
  ].filter(([, , , body]) => body);
  const parts = candidates.map(([key, title, hint, body], index) => part(key, index + 1, title, hint, body));
  const roadmap = candidates.length > 1 ? `<nav class="lesson-roadmap" aria-label="Roteiro da aula"><span class="eyebrow">ROTEIRO DA AULA</span><ol>${candidates.map(([key, title], index) => `<li><button type="button" data-theory-jump="lesson-part-${key}"><b>${index + 1}</b>${escapeHTML(title)}</button></li>`).join('')}</ol></nav>` : '';

  const prerequisites = prerequisiteIds.length ? `<aside class="journey-prerequisites" aria-labelledby="lesson-prerequisites-title"><strong id="lesson-prerequisites-title">Ajuda ter visto antes</strong><p>Não é obrigatório: se sentir dificuldade, dê uma olhada nestas aulas.</p><ul>${prerequisiteIds.map(id => lessonLink(id, '', lessonById)).join('')}</ul></aside>` : '';
  const header = objective || roadmap ? `<div class="lesson-intro-card">${objective ? `<p class="lesson-objective"><span class="eyebrow">NESTA AULA VOCÊ VAI</span>${escapeHTML(objective)}</p>` : ''}${roadmap}</div>` : '';
  const extras = [renderConnections(lesson.connections, lessonById), renderEnem(lesson.enemAlignment), renderReferences(lesson.references)].filter(Boolean).join('');
  const more = extras ? `<details class="lesson-more"><summary>Para ir além: aulas ligadas, provas e referências</summary>${extras}</details>` : '';

  const content = [header, prerequisites, renderDiagnostic(lesson.diagnostic), ...parts, more].filter(Boolean).join('');
  const fallback = content || '<p class="lesson-note">Conteúdo de teoria ainda não cadastrado para esta aula.</p>';
  return `<section class="lesson-guide lesson-roteiro" aria-labelledby="lesson-theory-title"><h3 id="lesson-theory-title">Entenda a ideia</h3>${fallback}${reviewNotice(lesson.reviewStatus)}</section>`;
}

export {escapeHTML};
