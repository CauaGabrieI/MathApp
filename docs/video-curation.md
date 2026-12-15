# Conferência das videoaulas

A lista de canais permitidos está em `public/video-topics.js`. O currículo atual usa os IDs de `public/learning-path.json`; o roadmap antigo de 98 aulas não representa as 199 aulas atuais.

`public/lesson-topics.js` define consultas e conceitos por aula. Vídeos podem explicar uma parte do conteúdo. Palavras ambíguas precisam do contexto correto: zero de função não é zero fatorial, por exemplo. O título, a disponibilidade e a autoria são conferidos no oEmbed do YouTube antes da sugestão. Isso não equivale a assistir integralmente ao vídeo.

Para gerar material de revisão, sem sobrescrever o catálogo publicado:

```sh
node scripts/audit-lesson-videos.mjs --output-dir /tmp/equacao-videos --search-missing --min-videos 2
```

Uma segunda passagem pode procurar no resultado geral do YouTube; só candidatos dos mesmos canais autorizados são admitidos:

```sh
node scripts/audit-lesson-videos.mjs --output-dir /tmp/equacao-videos --search-missing --min-videos 1 --global-search
```

O diretório de saída contém cache retomável, relatório por aula e `catalog-candidate.json`. Revise as associações antes de promover o catálogo para `video-catalog-roadmap.json`. Atualize `content/lesson-video-coverage.json` com os IDs confirmados. Preserve todos os IDs antigos de aulas e vídeos. Falhas de rede e ausência de correspondência confirmada não provam inexistência de uma videoaula.

Após promoção, compile o site e prepare os assets Android. `tests/video-catalog-coverage.test.mjs` confere a entrega de todas as aulas auditadas pelos dois runtimes usando os metadados públicos registrados, sem acessar contas pessoais. A disponibilidade continua sendo verificada ao usar o aplicativo.

## Curadoria por aula

Depois da conferência no YouTube, `content/video-curation.mjs` escolhe, **offline e pelo título**, o que cada aula mostra:

- **Comece por este** (principal): a melhor explicação regular da aula. Nunca é uma lista de exercícios, um vídeo com hashtags ou uma revisão de vários assuntos, se houver alternativa. Nunca é um vídeo de vestibular militar, olimpíada ou desafio.
- **Complementar**: até 3 vídeos. Prioriza canais diferentes do principal.
- **Aprofundamento**: até 2 vídeos de nível de prova militar, olimpíada ou desafio.

Shorts saem da lista. Quando um vídeo combina mais com outra aula do mesmo módulo, ele passa para essa aula e fica como reserva na original. Por exemplo, "Decomposição em fatores primos" vai de *Sistema decimal* para *Números primos e fatoração*. As correções que um padrão automático não pega ficam em `LESSON_REJECT`, cada uma com o motivo. O catálogo não perde nenhum ID: a curadoria só decide o que aparece e em que ordem.

Para regenerar a cobertura (`content/lesson-video-coverage.json`) e o relatório revisável (`docs/video-curation-report.md`):

```sh
npm run videos:curate   # grava
npm run videos:check    # falha se estiverem desatualizados (também roda nos testes)
```

O build web e o `android:prepare` aplicam a mesma curadoria aos seeds. Com isso, o site e o APK mostram a mesma seleção. Uma aula curada só faz busca ao vivo no YouTube quando nenhum dos vídeos escolhidos está disponível.
