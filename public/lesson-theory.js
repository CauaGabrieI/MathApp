// Pure renderer for a lesson: the explanation, the lesson video slot and a
// button that opens the lesson's exercises. It deliberately does not render
// exercises: the exercise tab owns attempts and answer submission.

const text = value => typeof value === 'string' ? value : value == null ? '' : String(value);

function escapeHTML(value) {
  // Keep "12 408" together: the thousands separator becomes a no-break space.
  return text(value).replace(/(\d) (?=\d{3}(?!\d))/gu, '$1 ').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[character]));
}

function reviewNotice(status) {
  // Only unpublished drafts (editorial preview) carry a notice.
  if (status === 'approved' || status === 'published') return '';
  return `<aside class="lesson-rule lesson-review-status" role="note"><span>RASCUNHO</span><p>Este conteúdo ainda é um rascunho e não aparece para os estudantes.</p></aside>`;
}

export function renderLessonTheory(lesson, {video = ''} = {}) {
  if (!lesson || typeof lesson !== 'object') return '<div class="lesson-empty"><strong>Teoria indisponível.</strong></div>';
  const explanation = text(lesson.introduction).trim();
  const body = explanation
    ? `<p class="lesson-lead">${escapeHTML(explanation)}</p>${video}<button type="button" class="button primary lesson-go-exercises" data-go-exercises>Ir para os exercícios da aula <span class="i i-arrow-right" aria-hidden="true"></span></button>`
    : `<p class="lesson-note">Conteúdo de teoria ainda não cadastrado para esta aula.</p>${video}`;
  return `<section class="lesson-guide lesson-explicacao" aria-labelledby="lesson-theory-title"><h3 id="lesson-theory-title" class="sr-only">Explicação</h3>${body}${reviewNotice(lesson.reviewStatus)}</section>`;
}

export {escapeHTML};
