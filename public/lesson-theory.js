// Pure renderer for the theory of a lesson. It deliberately does not render
// exercises: the exercise tab owns attempts and answer submission.
//
// Layout: a short explanatory summary (goal, idea and key points)
// and one worked example; the rest of the lesson stays collapsed under
// "Quer se aprofundar?".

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


function answerBox(answer, explanation = '') {
  return `<div class="lesson-answer"><p class="lesson-answer-value"><strong>Resposta:</strong> ${escapeHTML(answer || 'Resposta ainda não cadastrada.')}</p>${explanation ? `<p>${escapeHTML(explanation)}</p>` : ''}</div>`;
}

function renderDiagnostic(diagnostic) {
  if (!diagnostic || !filled(diagnostic.question)) return '';
  return `<details class="lesson-example lesson-diagnostic"><summary><span class="lesson-tag">AQUECIMENTO</span>${escapeHTML(diagnostic.question)}<small>Pense um pouco e toque para ver a resposta.</small></summary>${answerBox(diagnostic.answer, diagnostic.explanation)}</details>`;
}


function renderProcedure(steps) {
  const rows = asArray(steps).filter(step => step && (filled(step.step) || filled(step.why)));
  if (!rows.length) return null;
  return `<ol class="lesson-steps">${rows.map(step => `<li><strong>${escapeHTML(step.step)}</strong>${step.why ? `<p><span class="lesson-why">Por quê?</span> ${escapeHTML(step.why)}</p>` : ''}</li>`).join('')}</ol>`;
}

function renderExamples(examples, {offset = 0, label = 'EXEMPLO'} = {}) {
  const rows = asArray(examples).filter(example => example && (filled(example.title) || filled(example.statement)));
  if (!rows.length) return null;
  return rows.map((example, index) => {
    const title = text(example.title).trim() || `Exemplo ${index + 1}`;
    const kind = KIND_LABEL[example.kind];
    const steps = asArray(example.solutionSteps).filter(filled);
    return `<details class="lesson-example"><summary><span class="lesson-tag">${label}${label === 'EXEMPLO' ? ` ${index + offset + 1}` : ''}${kind ? ` · ${escapeHTML(kind.toUpperCase())}` : ''}</span>${escapeHTML(title)}</summary><div class="lesson-example-body">${example.statement ? `<p class="lesson-statement">${escapeHTML(example.statement)}</p>` : ''}${steps.length ? `<ol class="lesson-solution">${steps.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>` : ''}${answerBox(example.answer)}</div></details>`;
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

function renderKeyPoints(concepts) {
  const rows = asArray(concepts).filter(concept => concept && (filled(concept.title) || filled(concept.text)));
  if (!rows.length) return '';
  return `<ul class="lesson-keypoints">${rows.map(concept => `<li><strong>${escapeHTML(concept.title)}</strong> ${escapeHTML(concept.text)}</li>`).join('')}</ul>`;
}

function deepSection(title, body) {
  return body ? `<section class="lesson-deep-part"><h5>${escapeHTML(title)}</h5>${body}</section>` : '';
}

// Theory tab = a short explanatory summary. Everything else stays one tap
// away inside "Quer se aprofundar?", collapsed by default.
export function renderLessonTheory(lesson, {lessonById} = {}) {
  if (!lesson || typeof lesson !== 'object') return '<div class="lesson-empty"><strong>Teoria indisponível.</strong></div>';
  const objective = text(lesson.objective).trim();
  const introduction = text(lesson.introduction).trim();
  const prerequisiteIds = asArray(lesson.prerequisiteIds).filter(filled);
  const examples = asArray(lesson.examples).filter(example => example && (filled(example.title) || filled(example.statement)));
  const summary = renderSummary(lesson.summary);

  const resumo = [
    objective ? `<p class="lesson-objective"><span class="eyebrow">NESTA AULA VOCÊ VAI</span>${escapeHTML(objective)}</p>` : '',
    introduction ? `<p class="lesson-lead">${escapeHTML(introduction)}</p>` : '',
    renderKeyPoints(lesson.concepts),
  ].filter(Boolean).join('');
  const example = examples.length ? renderExamples(examples.slice(0, 1), {label: 'VEJA UM EXEMPLO'}) : '';

  const prerequisites = prerequisiteIds.length ? `<aside class="journey-prerequisites" aria-labelledby="lesson-prerequisites-title"><strong id="lesson-prerequisites-title">Ajuda ter visto antes</strong><ul>${prerequisiteIds.map(id => lessonLink(id, '', lessonById)).join('')}</ul></aside>` : '';
  const deep = [
    deepSection('Para lembrar', summary),
    prerequisites,
    renderDiagnostic(lesson.diagnostic),
    deepSection('Passo a passo', renderProcedure(lesson.procedureSteps)),
    deepSection('Mais exemplos resolvidos', examples.length > 1 ? renderExamples(examples.slice(1), {offset: 1}) : null),
    deepSection('Cuidado com estes erros', renderMistakes(lesson.mistakes)),
    deepSection('Teste rápido', renderChecks(lesson.checks)),
    renderConnections(lesson.connections, lessonById),
    renderEnem(lesson.enemAlignment),
    renderReferences(lesson.references),
  ].filter(Boolean).join('');
  const more = deep ? `<details class="lesson-more"><summary>Quer se aprofundar? Resumo em tópicos, passo a passo, mais exemplos, erros comuns e teste rápido</summary>${deep}</details>` : '';

  const content = resumo ? `<div class="lesson-summary-card">${resumo}</div>${example}${more}` : (example + more);
  const fallback = content || '<p class="lesson-note">Conteúdo de teoria ainda não cadastrado para esta aula.</p>';
  return `<section class="lesson-guide lesson-resumo" aria-labelledby="lesson-theory-title"><h3 id="lesson-theory-title">Resumo da aula</h3>${fallback}${reviewNotice(lesson.reviewStatus)}</section>`;
}

export {escapeHTML};
