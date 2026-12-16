# Status da revisão pedagógica

## Estado atual

O caminho de Matemática tem **207 aulas em 25 módulos**. **207** têm conteúdo autoral publicado: objetivo, pergunta de partida, explicação, passos com o porquê, dois exemplos resolvidos, erros comuns, resumo, checagens, conexões e seis exercícios (dois fáceis, dois médios e dois difíceis) com resolução e explicação de cada alternativa errada.

No total são **415 exemplos resolvidos** e **1242 exercícios autorais**. Aulas com problema de validação: **0**. Aulas sem nenhuma questão: **0**.

## Publicação

A publicação é direta: não há trava de aprovação humana. Todo build roda `validateLessonCandidate`, que recusa aula incompleta, alternativas repetidas ou numericamente equivalentes, distratores sem explicação, poucos tipos de exemplo ou de exercício e conexões para aulas inexistentes. Os testes conferem banco de questões, gabaritos e a sequência de pré-requisitos.

## Sequência

A ordem dos módulos e das aulas está em `MODULE_SEQUENCE` e `LESSON_SEQUENCE` (`content/pedagogy-policy.mjs`). Os pré-requisitos são recomendações e nunca apontam para uma aula exibida depois (`tests/learning-sequence.test.mjs`). Os IDs não mudam, então progresso e backups antigos continuam válidos.

## Limites

- As respostas foram conferidas uma a uma durante a escrita, e as numéricas mais delicadas foram recalculadas por código. Ainda assim, vale revisão de um professor antes de uso escolar formal.
- Os vídeos são escolhidos automaticamente pelo título; veja `docs/video-curation-report.md`.
- O inventário por aula está em `docs/content-audit-current.md` e `.json`.
