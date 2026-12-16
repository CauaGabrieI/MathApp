# MathApp — Equação

Aplicativo Android e versão web instalável (PWA), em português, para **aprender no seu ritmo**: aulas organizadas por matéria, videoaulas escolhidas para cada aula, exercícios e cards de revisão. Hoje a matéria publicada é a Matemática, com 25 módulos e 207 aulas, e o app já está preparado para receber outras ([como adicionar uma matéria](docs/adding-a-subject.md)). Questões reais do ENEM (enem.dev e EnemHub) são uma das fontes de prática, não o foco do app. O mapa de aprendizagem é a página inicial. Layout responsivo inspirado no Material Design, com navegação inferior no celular, temas claro/escuro, prática por matéria, sorteio dentro do conteúdo e histórico de cards.

## Caminho completo de Matemática

As **207 aulas** dos 25 módulos têm conteúdo próprio, pensado para estudar só assistindo às aulas e fazendo os exercícios, do básico ao avançado. Cada aula traz para que serve, uma pergunta de partida, explicação simples com conceitos e passos (com o porquê de cada um), dois exemplos resolvidos, erros comuns, resumo, checagens rápidas e conexões com outras aulas. Também traz **seis exercícios**: dois fáceis, dois médios e dois difíceis, com resolução e explicação de cada alternativa errada. São 415 exemplos e 1 242 exercícios autorais. Na aula, eles aparecem primeiro, do fácil ao difícil; as questões antigas e do ENEM vêm depois.

A sequência foi revisada para que nenhuma aula use algo ainda não ensinado: Números → Potências → Razões → Porcentagem → Medidas → Álgebra → Funções → Afim → 2º grau → Quadrática → Progressões → Exponencial e log → Geometria plana → Trigonometria → Espacial → Estatística → Contagem → Probabilidade → Analítica → Financeira → Modelagem → Inferência → Complementares → Problemas integrados. Os IDs não mudaram: progresso e backups antigos continuam valendo. Detalhes em [docs/pedagogy-implementation.md](docs/pedagogy-implementation.md); auditoria por aula em [docs/content-audit-current.md](docs/content-audit-current.md), gerada por `node scripts/pedagogy-status.mjs`.

## Fontes

- **enem.dev é a fonte principal**. A seleção padrão “As duas fontes” inclui também a EnemHub. A API fornece contexto em Markdown, arquivos, alternativas, gabarito, ano e número da questão. Não fornece dificuldade: o app identifica explicitamente sua estimativa, baseada em extensão do texto, recursos visuais e termos do enunciado. Essa estimativa não tem validação pedagógica e não corresponde à classificação oficial do ENEM.
- **EnemHub é a fonte alternativa**. Preserva o HTML do enunciado, as imagens, o UUID nativo, a dificuldade fornecida e o gabarito. A chave é uma variável secreta `ENEMHUB_API_KEY` do servidor. Nunca precisa estar no navegador.
- Acervo inicial importado em 17/10/2026: 581 registros de matemática do enem.dev (2009–2023) e 724 da EnemHub. Registros com alternativas incompletas ou sem o texto de contexto necessário foram excluídos. Não representa todo o acervo disponível de cada serviço.

Documentação: https://docs.enem.dev e https://docs.enemhub.com.br.

## Design system

O [design system do Equação](design/README.md) centraliza cores semânticas claras/escuras, tipografia, espaçamento, formas, movimento e componentes. `design/tokens.json` gera as variáveis CSS e as cores Android. As telas compartilham `public/components.css`; os valores anteriores de cor e tamanho de texto foram substituídos por tokens.

Execute `npm run build` e `npm run dev`, e abra `/design-system.html` para o guia interativo. `npm run design:check` verifica se os recursos gerados estão atualizados. O guia pode ser exportado como HTML independente, com fontes incluídas, conforme a documentação. A versão Android 1.1.0 aplica o sistema e conserva o histórico e a assinatura das versões anteriores.

## Executar localmente

Requer Node.js 22 ou mais recente; o projeto não tem dependências de build.

```sh
npm run build
npm run dev
```

Abra http://localhost:4173. Para consultar a EnemHub ao vivo no servidor local, injete `ENEMHUB_API_KEY` no ambiente do processo usando seu gerenciador de segredos. Sem ela, o acervo importado continua funcionando. O servidor local recebe a variável de ambiente e nunca a envia ao cliente.

## Instalar no Android

O projeto Android está em [`android/`](android/README.md), com instruções para gerar o APK. Requer Android 8.0 ou superior. O aplicativo inclui a interface e o acervo localmente, com histórico próprio, exportação pelo seletor de arquivos e integração nativa de rede. Imagens ainda não carregadas e videoaulas precisam de internet. Consulte o README Android para os requisitos de compilação e as limitações de validação.

Baixe o APK em [GitHub Releases](https://github.com/CauaGabrieI/MathApp/releases/latest). A partir da versão 1.1.1, o app verifica novas releases ao abrir e oferece Atualizar agora ou Agora não. Há consulta manual em Preferências. O app baixa e confere a atualização no armazenamento privado e abre o instalador do Android, sem navegador nem arquivo para o usuário abrir. O Android pede a autorização desta fonte na primeira vez e confirma a instalação. As próximas versões precisam ser publicadas com APK assinado e manifesto, conforme o [guia Android](android/README.md#atualizações-pelo-github).

Também é possível instalar a versão web publicada pelo menu do Chrome → Instalar aplicativo / Adicionar à tela inicial. Na PWA, textos, alternativas e histórico ficam disponíveis offline após o primeiro carregamento completo. As últimas 100 imagens visualizadas são guardadas em cache. As imagens ainda não visitadas precisam de conexão. Um aviso aparece quando uma imagem não carrega.

## Identificação e histórico

A aplicação salva o registro **antes de exibir** cada questão. Usa IndexedDB e uma transação única de leitura e escrita, serializada entre abas, para consultar questões vistas, selecionar uma inédita e reservar sua chave:

- `enemhub:<UUID original>`
- `enemdev:<ano>:<número original>`

Enunciados idênticos normalizados também recebem uma chave de conteúdo compartilhada entre fontes. Isso bloqueia duplicatas textuais exatas; não identifica reescritas do mesmo problema. Questões não respondidas ficam registradas internamente para não voltar no sorteio, mas não aparecem nos cards. Apenas depois de conferir uma resposta o usuário ganha um card, com a alternativa marcada e seu resultado. A questão em andamento pode ser retomada ao reabrir o app. O esgotamento de um filtro é comunicado e não reinicia o histórico. Respostas antigas da primeira prévia continuam legíveis.

O histórico é local a este navegador/dispositivo. Não há sincronização entre aparelhos. A exportação JSON contém os cards concluídos e os IDs já vistos para guardar uma cópia; limpar os dados do navegador remove os registros.

## API do app

- `GET /api` — acervo normalizado, com filtros `source=enemdev|enemhub|all`, `level=EASY|MEDIUM|HARD` e `limit`.
- `GET /api/question?id=...` — atualiza uma questão pelo identificador da fonte, com cache e fallback para a cópia importada. Chama o provedor pelo servidor; os clientes nunca recebem a chave.
- `GET /api/random` — sorteio, por padrão na fonte principal; aceita filtros e parâmetros `exclude` repetidos. O navegador usa a seleção transacional local para garantir exclusão do histórico e funcionamento offline.
- `GET /api/image?url=...` — proxy de imagens restrito aos domínios das fontes; permite cache offline e rejeita outros destinos/protocolos.

As chamadas individuais ao enem.dev são enfileiradas com intervalo de 1,1 segundo por instância. Os registros importados permitem continuar estudando durante indisponibilidade ou limites de API. O cache individual de questões dura 24 horas por instância. Em uma implantação com muitos usuários, um limitador central deve coordenar as chamadas entre instâncias.

## Formatação e verificação

Markdown: Marked 15.0.12. Sanitização HTML: DOMPurify 3.2.7. Bibliotecas servidas localmente; atributos de estilo e execução são removidos, mantendo parágrafos, listas, tabelas, imagens, sobrescritos e subscritos. As alternativas seguem a ordem original A–E. Há ampliação das imagens e rolagem de tabelas.

```sh
npm ci # instala somente a dependência de teste fake-indexeddb
npm test
```

Os testes verificam IDs, filtros, exclusões, alternativas e gabaritos, dificuldade por fonte, integridade do histórico, proteção do proxy, ausência de credenciais públicas e recursos necessários para instalação. Os níveis estimados continuam sendo uma limitação pedagógica explícita.

## Licenças e créditos

Os dados do enem.dev provêm de https://github.com/yunger7/enem-api, sob GPL-2.0; uma cópia está em ENEM-API-LICENSE. Os enunciados originais são do ENEM/INEP. A EnemHub fornece seu acervo segundo os termos do serviço. Marked e DOMPurify mantêm seus avisos de licença nos arquivos distribuídos. Este repositório não contém chaves de acesso.

## Videoaulas e sugestões

**Curadoria por aula (1.6.0).** Cada aula mostra uma seleção curta, em ordem: **Comece por este** (1 vídeo principal), até 3 **complementares** e até 2 de **aprofundamento** (provas militares, olimpíadas, desafios). Shorts saem da lista. Os vídeos que tratam de outra aula do mesmo módulo passam para ela: por exemplo, "fatores primos" deixa de aparecer em *Sistema decimal* e vai para *Números primos e fatoração*. A seleção é feita offline, pelo título, em `content/video-curation.mjs`; o relatório revisável fica em [docs/video-curation-report.md](docs/video-curation-report.md). Detalhes em [docs/video-curation.md](docs/video-curation.md). Uma aula curada só faz busca ao vivo no YouTube quando nenhum dos vídeos escolhidos está disponível.


A aba Videoaulas permite filtrar 14 temas de matemática e os sete canais autorizados pelo usuário: Pedro Assaad, Universo Narrado, Método Questiona, Paulo Jubilut, Dicasdemat Sandro Curió, Gis com Giz e Universo Narrado Militares.

Sem respostas concluídas, o app sugere matemática básica/introdução. Depois, usa o tema reconhecido no enunciado ou na classificação da fonte. Se não conseguir reconhecer o tema, não insere uma sugestão junto à questão. A aba permite escolher outro tema manualmente.

`GET /api/videos?topic=basics&channel=all` pesquisa nas páginas públicas de busca dos canais, valida o ID do canal nos resultados e confirma cada vídeo no oEmbed oficial do YouTube. O catálogo curado de apoio também passa pela verificação ao vivo. Vídeos removidos, privados, de outro canal, não verificáveis ou sem relação confirmada com o tema são omitidos. A disponibilidade pode mudar depois da verificação; o cache de resultados dura até 10 minutos e a verificação de metadados até 15 minutos. Erros e ausência de resultados não geram recomendações substitutas. A indisponibilidade offline oculta novas sugestões.

A busca pública do YouTube não é um contrato estável e pode ser bloqueada ou mudar de formato. Nesses casos, o catálogo de apoio continua sendo verificado; se a verificação também falhar, a lista fica vazia. Não há garantia de encontrar todas as aulas existentes nos canais. O app abre o vídeo original no YouTube; não baixa nem hospeda os vídeos e não requer uma chave adicional do YouTube.


## Mapa de aprendizagem

A rota inicial `#mapa` integra o currículo de Matemática ao mesmo aplicativo JavaScript nativo, sem framework novo, iframe ou biblioteca de grafos. São 25 módulos e 207 subtópicos, preservados do Markdown fornecido. Os oito ramos usam HTML/CSS e conexões SVG decorativas em uma seção expansível; a versão mobile reorganiza os nós em cards legíveis. O visual compartilha as cores, fontes e superfícies do aplicativo nos temas claro e escuro. O progresso e a continuidade aparecem antes da lista de matérias. Há pesquisa sem acentos e por palavras, filtros combinados, acordeões, detalhes, conhecimentos recomendados, relações entre módulos, continuidade e prática por conteúdo.

### Dados e manutenção

- `public/curriculum.json`: disciplina, oito áreas, módulos, subtópicos, níveis de conteúdo, sequência e pré-requisitos recomendados. IDs como `math.m09.t01` não dependem do nome exibido.
- `scripts/import-curriculum.mjs`: importador do Markdown e validação de quantidade, referências e ciclos. Para importar, execute `node scripts/import-curriculum.mjs /caminho/ENEM_mapa_mental_completo.md`. O currículo anterior é usado para preservar IDs. Mudanças ambíguas de nome e posição exigem revisão do diff antes de publicar.
- `question-classifier.js`: regras explícitas de termos matemáticos aplicadas à classificação e ao enunciado durante a build.
- `public/curriculum-index.json`: índice de IDs de questões por conteúdo. Não duplica enunciados, alternativas ou gabaritos e pode ser carregado sem carregar o banco inteiro.
- `public/learning-model.js`: filtros, estatísticas, continuidade e validação do grafo.
- `public/learning-map.js`: apresentação e eventos da tela; delega a persistência e a prática ao aplicativo existente.

A ordem do Markdown foi preservada como sequência recomendada, mas não foi convertida em uma corrente obrigatória. Geometria não depende de progressões apenas por aparecer depois; estatística não depende de toda a geometria. Os avisos de bases recomendadas permitem navegar para elas e continuar livremente.

### Exercícios e limitações pedagógicas

O botão de prática envia os IDs de questões associadas ao mecanismo transacional existente. Mantém filtro de fonte, prevenção de repetições, alternativas e correção. A prática é escolhida por matéria e subtópico, sem filtro adicional de dificuldade: a etapa vem do currículo. Metadados de dificuldade das fontes continuam preservados nos registros antigos. O nível curricular Básico/Intermediário/Avançado é independente da dificuldade Fácil/Médio/Difícil da questão. O retorno ao mapa preserva os filtros e o progresso.

Hoje todas as 207 aulas têm ao menos seis exercícios autorais (veja *Caminho completo de Matemática*). Historicamente, a associação automática com o acervo alcançava 102 dos 199 subtópicos. Todos os 25 módulos têm ao menos uma associação. As regras são automáticas e podem omitir questões ou produzir associações imprecisas: não constituem curadoria pedagógica. Não se pressupõe que o acervo cubra integralmente o currículo. Há casos vazios mesmo quando o módulo mais amplo contém questões.

Cada aula tem teoria própria, mas não há um modelo validado de domínio. Marcar um tópico como estudado altera somente o checklist; abrir um tópico registra onde o aluno parou; respostas concluídas alimentam as contagens e a taxa de acerto. Nenhuma dessas ações gera domínio automaticamente.

### Persistência e migração

IndexedDB `equacao-history`, versão 2: as stores antigas `records` e `meta` são preservadas, e a store `learning` registra `id`, `studied`, `startedAt`, `studiedAt` e `updatedAt`. A store `meta` guarda o último tópico, os filtros do mapa e o contexto de prática. A exportação JSON inclui o estudo manual, último tópico e filtros, além das respostas concluídas e IDs vistos. O login opcional com GitHub salva e restaura o progresso no repositório privado do próprio usuário, com mesclagem entre aparelhos. A prática continua disponível offline e sem conta; consulte GITHUB-BACKUP.md.

Limpar o histórico de exercícios não apaga o checklist de estudo. Limpar os dados do site pelo navegador apaga ambos. O cache é versionado separadamente dos dados IndexedDB; atualizar o aplicativo não reinicia o progresso. A navegação tenta obter a versão atual e recorre à cópia local quando offline. O banco de questões é carregado apenas ao entrar na prática, não para abrir o mapa.

### Validação

`npm test` cobre fidelidade ao Markdown, pré-requisitos e ciclos, IDs estáveis, filtros combinados, contagens e separação entre estudo/desempenho, associação de questões, migração IndexedDB v1→v2, reserva concorrente, persistência após reabrir e conservação do estudo ao limpar exercícios. Os testes de API, formatação, histórico e videoaulas continuam na mesma suíte. `fake-indexeddb` é apenas uma dependência de desenvolvimento; não vai para o app ou Worker.

A validação manual no navegador incluiu desktop e celular de 390 e 320 pixels: ramos, busca, acordeões, detalhes, marcação de estudo, recarregamento, prática de coeficientes angular/linear, correção e retorno ao mapa, tópico sem questões, preferências no mobile, cards vazios sem respostas e videoaulas introdutórias. A confirmação ao vivo do YouTube depende de rede; indisponibilidade não gera vídeos inventados.


## Fluxo de aprendizagem como início do app

O mapa é a página inicial também ao instalar a PWA. A primeira opção no menu é Meu aprendizado (Aprender no celular). Matérias e subtópicos têm botões de prática, inclusive tópicos sem questões: estes abrem a prática com o nome escolhido e um estado vazio honesto. Abrir Praticar diretamente restaura o conteúdo selecionado; sem seleção anterior, usa o último tópico válido ou a primeira matéria. O sorteio nunca remove o filtro de conteúdo.

`public/learning-flow.js` centraliza seleção, restauração e validação da prática. Ao restaurar contextos antigos, descarta a escolha de dificuldade e reconstrói os IDs permitidos a partir do índice curricular. O histórico e as marcações de estudo são preservados. O progresso passa a exibir matérias em vez de uma separação por dificuldade.

O painel de tópico inclui a videoaula confirmada, com miniatura, título, canal e reprodução integrada ao clicar. `GET /api/videos?content=math.m01.t01` aceita somente IDs curriculares existentes. `public/lesson-topics.js` define a consulta e a correspondência do assunto; o servidor verifica também o canal e o oEmbed oficial. Um vídeo genérico de equações não substitui uma aula de sistema decimal. Se nenhum vídeo puder ser confirmado, o painel informa isso sem inserir outro assunto. A aba de videoaulas continua disponível.

A reprodução usa youtube-nocookie.com e só carrega o player após o clique. Fechar o painel remove o player para interromper a reprodução. O link Abrir no YouTube permanece disponível caso o canal ou navegador restrinja o player integrado. As sugestões ao lado da prática também acompanham o conteúdo selecionado, mesmo antes de responder.

Testes adicionais em `tests/learning-flow.test.mjs`: restauração sem dificuldade antiga; validação de matéria/subtópico; tópico vazio sem fallback para outras matérias; vídeo compatível com o subtópico; curadoria de apoio sem contornar essa correspondência. `tests/api.test.mjs` também rejeita IDs curriculares desconhecidos na consulta de aulas.

## Conta e backup no GitHub

A versão Android 1.2.0 e o site incluem conexão opcional ao GitHub, backup privado na conta do usuário e restauração com mesclagem. Veja [GITHUB-BACKUP.md](GITHUB-BACKUP.md) para configuração, privacidade, permissões e verificação.

## Aprender → aulas → prova → prática e cards · 1.3.0

O novo fluxo segue o roadmap do usuário, com 11 módulos, 98 aulas e 392 exercícios autorais, além do acervo ENEM preservado. Prática e perguntas rápidas dos cards usam todos os módulos com aulas concluídas, sem exigir nota mínima na prova. Veja [LEARNING-FLOW.md](LEARNING-FLOW.md) para conteúdo, vídeos, dados, migração e validação.

## Learning Path · 1.5.1

A versão atual importa do Markdown 25 módulos e 207 aulas em uma única matéria chamada Matemática. Os níveis Básico, Intermediário e Avançado permanecem como metadados dos módulos. Módulos expandem de forma independente; cada aula persiste os estados não iniciada, em andamento e concluída. Exercícios inline reutilizam renderização, correção e IndexedDB, com IDs únicos. Prática global e cards só são liberados quando todas as aulas do módulo terminam; a prova é opcional.

O caminho reaproveita recursos relacionados em 154 aulas e informa honestamente as 45 sem teoria cadastrada. O roadmap legado de 98 aulas e 392 exercícios continua preservado em arquivo, histórico e backups. O schema 2 já existia na versão 1.3 e agora inclui os novos IDs `math.*`. O usuário preferiu testar o GitHub real no celular; o aparelho físico e o upload real entre dispositivos ainda não foram testados. Consulte [LEARNING-PATH.md](LEARNING-PATH.md) para migração, limitações e checklist de release.

## Release 1.5.0 · diagnóstico, prova final e matérias

O fluxo agora começa com um diagnóstico antes de concluir as aulas e oferece uma avaliação final depois delas. A avaliação compara o primeiro diagnóstico com o resultado posterior para mostrar a evolução, sem bloquear prática, cards ou continuidade.

As aulas são organizadas por **Aprender → Matérias**. O hero foi removido, as rails ficam dentro da etapa correspondente e a prática deixou de mostrar banner, dica e fonte. Selects e ícones foram padronizados.

As provas autorais não repetem questões usadas anteriormente enquanto houver questões inéditas. Quando o conjunto se esgota, o app informa a situação sem fingir variedade. O login, backup privado do GitHub e atualização pelo GitHub são preservados.

As videoaulas usam o contexto da questão autoral e do ENEM. Canal e oEmbed oficial do YouTube são validados; a heurística pode errar e, sem confirmação, o resultado fica vazio.

Para esta entrega, os 15 arquivos de testes Node passaram. `assembleRelease`, testes unitários Android, lint e `android:release-files` concluíram com a assinatura e o `versionCode 8` verificados. A validação no navegador confirmou o ciclo diagnóstico → aulas → avaliação final, a comparação após recarregar, as três rails em suas próprias etapas e ausência de overflow. Não havia aparelho ou emulador disponível, e o backup real não foi testado por escolha do usuário. O APK usa `versionCode 8` e `versionName 1.5.0`.

## Versão 1.6.0 · para além do ENEM

- **Vídeos mais certos para cada aula:** curadoria com papéis, descrita em *Videoaulas e sugestões*.
- **App geral:** títulos, manifesto, tela Sobre e textos deixaram de apresentar o app como "de ENEM". As questões do ENEM continuam como fonte de prática, com a origem na etiqueta de cada questão.
- **Pronto para outras matérias:** registro em `content/subjects/index.mjs`, construtor genérico a partir de Markdown (`content/subject-path.mjs`), IDs `<matéria>.mNN.tNN` aceitos no progresso, nos backups e nas provas, canais de vídeo por matéria e grupo próprio na biblioteca de vídeos. Passo a passo em [docs/adding-a-subject.md](docs/adding-a-subject.md). Nenhuma matéria nova foi publicada ainda.
- **Android:** `versionCode 19` / `1.6.0`. Com a tela de borda a borda, a área do teclado agora é reservada, e o teclado deixa de cobrir campos de busca e de resposta. O cache offline da PWA foi renovado (`equacao-subjects1`), para que quem já instalou receba os arquivos novos.

## Atualização 1.5.1

Aprender reúne os 25 módulos e as 207 aulas na matéria **Matemática**, preservando a sequência, as dificuldades e o progresso. Provas, exercícios de aula e prática usam Fisher–Yates para embaralhar as alternativas. As letras visuais seguem A–E; a identidade original é mantida para corrigir e salvar a resposta. A ordem é estável durante cada tentativa e após reabrir o app.

Consulte [SECURITY.md](SECURITY.md) e execute `npm run privacy:check` antes de enviar mudanças. Credenciais, assinaturas privadas, exportações, pacotes e estado local de hospedagem não pertencem ao repositório público.
