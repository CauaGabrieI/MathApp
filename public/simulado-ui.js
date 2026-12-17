// Tela de simulados: lista, prova cronometrada e resultado com correção.
import {poolFor,pickQuestions,startAttempt,activeAttempt,latestCompleted,remainingMs,expire,answer,goTo,finish,score,formatClock,durationLabel} from './simulado-model.js?v=sim1';
let config,catalog=null,catalogPromise=null,view={mode:'list',attemptId:null,confirm:false},timer=null;
const root=()=>document.getElementById('simulado-root');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bankById=()=>new Map((config.bank()??[]).map(q=>[q.id,q]));
const attempts=()=>config.attempts();
const lessonFor=id=>{for(const m of config.roadmap()?.modules??[])for(const l of m.lessons??[])if(l.questionIds?.includes(id))return l.id;return null;};
const findSimulado=id=>catalog?.simulados.find(s=>s.id===id)??null;
const newId=()=>'sim:'+(globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2,12));

export function initSimulados(options){config=options;root()?.addEventListener('click',onClick);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view.mode==='run')renderSimulados();});}
async function loadCatalog(){if(catalog)return catalog;catalogPromise??=fetch('/simulados.json?v=sim1').then(r=>{if(!r.ok)throw new Error('Não foi possível abrir os simulados.');return r.json();}).then(json=>catalog=json).finally(()=>catalogPromise=null);return catalogPromise;}
async function store(list){await config.save(list);}
async function replaceAttempt(next){await store(attempts().map(a=>a.id===next.id?next:a));return next;}
// Tentativas vencidas enquanto o app estava fechado são entregues ao abrir a tela.
async function settleExpired(){const now=Date.now(),list=attempts(),settled=list.map(a=>expire(a,now));if(settled.some((a,i)=>a!==list[i]))await store(settled);}

export async function renderSimulados(){
 const el=root();if(!el)return;stopTimer();
 if(!catalog){el.innerHTML='<div class="lesson-loading" role="status">Abrindo os simulados…</div>';try{await loadCatalog();}catch(error){el.innerHTML=`<div class="learning-empty" role="alert"><h2>${esc(error.message)}</h2><button class="button primary" data-sim-retry>Tentar de novo</button></div>`;return;}}
 if(!config.bank()){el.innerHTML='<div class="lesson-loading" role="status">Abrindo as questões…</div>';return;}
 await settleExpired();
 const current=attempts().find(a=>a.id===view.attemptId);
 if(view.mode==='run'&&current&&!current.completedAt)return renderRun(current);
 if((view.mode==='run'||view.mode==='result')&&current?.completedAt)return renderResult(current);
 view={mode:'list',attemptId:null,confirm:false};renderList();
}

function renderList(){
 const now=Date.now(),byId=bankById();
 const card=s=>{const open=activeAttempt(attempts(),s.id),last=latestCompleted(attempts(),s.id),result=last?score(last,byId):null;
  const status=open?`<p class="simulado-status is-open"><span class="i i-timer" aria-hidden="true"></span> Em andamento · ${formatClock(remainingMs(open,now))} restantes</p>`:result?`<p class="simulado-status"><span class="i i-check" aria-hidden="true"></span> Último resultado: ${result.correct}/${result.total}${result.percent===null?'':` · ${result.percent}%`}</p>`:'';
  const actions=open?`<button class="button secondary" data-sim-resume="${esc(open.id)}">Continuar <span class="i i-arrow-right" aria-hidden="true"></span></button>`:`<button class="button secondary" data-sim-start="${esc(s.id)}">${last?'Refazer':'Começar'} <span class="i i-arrow-right" aria-hidden="true"></span></button>${last?`<button class="text-button" data-sim-result="${esc(last.id)}">Ver correção</button>`:''}`;
  return `<article class="simulado-card"><div class="simulado-card-text"><h3>${esc(s.title)}</h3><p>${esc(s.subtitle)}</p><p class="simulado-meta">${s.count} questões · ${s.minutes} min</p>${status}</div><div class="simulado-card-actions">${actions}</div></article>`;};
 const group=(kind,title,text)=>{const rows=catalog.simulados.filter(s=>s.kind===kind);return rows.length?`<section class="simulado-group" aria-labelledby="simulado-${kind}"><h2 id="simulado-${kind}" class="journey-section-title">${title}</h2><p class="quiet-note">${text}</p><div class="simulado-list">${rows.map(card).join('')}</div></section>`:'';};
 root().innerHTML=`<div class="page-heading"><div><div class="eyebrow">Matemática</div><h1 id="simulado-heading" tabindex="-1">Simulados<span>.</span></h1><p>Provas com tempo marcado e nota no fim, com questões do ENEM e do banco de exercícios das aulas, sorteadas a cada tentativa. Se você sair, o relógio continua correndo; quando o tempo acaba, o simulado é entregue.</p></div></div>${group('level','Por nível','Um simulado para cada nível, com questões de todos os módulos dele.')}${group('final','Finais','Misturam todos os níveis.')}`;
}

function renderRun(a){
 const s=findSimulado(a.simuladoId),byId=bankById(),total=a.questionIds.length,pos=a.position,qid=a.questionIds[pos],q=byId.get(qid);
 if(!s||!q){root().innerHTML='<div class="learning-empty" role="alert"><h2>Este simulado precisa de uma versão atualizada do conteúdo.</h2><button class="button primary" data-sim-list>Voltar aos simulados</button></div>';return;}
 const answered=Object.keys(a.answers).length,blank=total-answered,left=remainingMs(a,Date.now()),orderKey=config.answerOrderKey(q,a.id),last=pos===total-1;
 const grid=a.questionIds.map((id,i)=>`<button class="simulado-dot${a.answers[id]?' is-answered':''}${i===pos?' is-current':''}" data-sim-go="${i}" aria-label="Questão ${i+1}${a.answers[id]?', respondida':', em branco'}"${i===pos?' aria-current="step"':''}>${i+1}</button>`).join('');
 const confirm=view.confirm?`<div class="simulado-confirm" role="alert"><p>${blank?`Você deixou ${blank} ${blank===1?'questão':'questões'} em branco. Questões em branco contam como erro.`:'Todas as questões foram respondidas.'} Entregar agora?</p><div class="simulado-confirm-actions"><button class="button secondary" data-sim-finish="confirm"><span class="i i-flag-checkered" aria-hidden="true"></span> Entregar</button><button class="text-button" data-sim-cancel>Continuar respondendo</button></div></div>`:'';
 root().innerHTML=`<div class="simulado-run"><div class="simulado-bar"><div><div class="eyebrow">${esc(s.title)}</div><strong class="simulado-question-count">Questão ${pos+1} de ${total}</strong></div><div id="simulado-timer" class="simulado-timer${left<=300000?' is-low':''}" role="timer" aria-label="Tempo restante"><span class="i i-timer" aria-hidden="true"></span><span id="simulado-clock">${formatClock(left)}</span></div></div><div class="exam-progress"><span>${answered} de ${total} respondidas</span><div class="progress-track"><div style="width:${answered/total*100}%"></div></div></div><section class="exercise-card exam-card"><div class="question-body"><div class="problem-context">${config.questionHTML(q)}</div>${config.choicesHTML(q,a.answers[qid]??null,false,'data-sim-answer',orderKey)}</div><div class="exercise-bottom simulado-step"><button class="button secondary" data-sim-go="${pos-1}" ${pos===0?'disabled':''}><span class="i i-arrow-left" aria-hidden="true"></span> Anterior</button>${last?`<button class="button primary" data-sim-finish="ask"><span class="i i-flag-checkered" aria-hidden="true"></span> Entregar simulado</button>`:`<button class="button primary" data-sim-go="${pos+1}">Próxima <span class="i i-arrow-right" aria-hidden="true"></span></button>`}</div></section>${confirm}<nav class="simulado-grid" aria-label="Ir para a questão">${grid}</nav><div class="simulado-footer"><button class="text-button" data-sim-list><span class="i i-arrow-left" aria-hidden="true"></span> Sair (o tempo continua)</button>${last?'':'<button class="text-button" data-sim-finish="ask">Entregar agora</button>'}</div></div>`;
 startTimer(a);
}

function renderResult(a){
 const s=findSimulado(a.simuladoId),byId=bankById(),r=score(a,byId);
 const items=a.questionIds.map((id,i)=>{const q=byId.get(id),mine=a.answers[id];if(!q)return `<details class="exam-correction"><summary>Questão ${i+1} · conteúdo indisponível nesta versão</summary></details>`;const ok=mine===q.answer,orderKey=config.answerOrderKey(q,a.id),lesson=lessonFor(id)??q.learning?.lessonId;
  return `<details class="exam-correction" ${ok?'':'open'}><summary><span>${ok?'<span class="i i-check" aria-hidden="true"></span>':'<span class="i i-arrow-counter-clockwise" aria-hidden="true"></span>'} Questão ${i+1} · ${esc(q.title)}</span><span>${ok?'Acertei':mine?'Para revisar':'Em branco'}</span></summary><div class="problem-context">${config.questionHTML(q)}</div>${config.choicesHTML(q,mine??null,true,'data-sim-reviewed',orderKey)}<p>Sua resposta: <strong>${mine?esc(config.answerDescription(q,mine,orderKey)):'em branco'}</strong> · Gabarito: <strong>${esc(config.answerDescription(q,q.answer,orderKey))}</strong></p><p class="simulado-explanation">${esc(q.explanation||'Gabarito oficial da prova. Resolução comentada não disponível para esta questão.')}</p>${lesson?`<button class="text-button" data-review-lesson="${esc(lesson)}">Rever esta aula <span class="i i-arrow-right" aria-hidden="true"></span></button>`:''}</details>`;}).join('');
 root().innerHTML=`<div class="page-heading"><div><div class="eyebrow">${esc(s?.title??'Simulado')} · ${a.timedOut?'tempo esgotado':'entregue'}</div><h1 id="simulado-heading" tabindex="-1">${r.percent===null?'Resultado indisponível':`${r.percent}% de acerto`}<span>.</span></h1><p>${esc(s?.subtitle??'')}</p></div></div><section class="exam-result simulado-result"><strong>${r.correct}<small> / ${r.total}</small></strong><div><h2>${r.correct} ${r.correct===1?'acerto':'acertos'}${r.blank?` · ${r.blank} em branco`:''}</h2><p>Tempo usado: ${durationLabel(r.usedMs)}${s?` de ${s.minutes} min`:''}. Abra as questões erradas e reveja as aulas indicadas.</p></div></section><div class="dialog-actions">${s?`<button class="button primary" data-sim-start="${esc(s.id)}">Refazer simulado <span class="i i-arrow-right" aria-hidden="true"></span></button>`:''}<button class="button secondary" data-sim-list>Voltar aos simulados</button></div><h2 class="journey-section-title simulado-review-title">Questões e explicações</h2><div class="exam-corrections">${items}</div>`;
 root().querySelector('#simulado-heading')?.focus({preventScroll:true});
}

function stopTimer(){clearInterval(timer);timer=null;}
function startTimer(a){stopTimer();timer=setInterval(async()=>{const clock=document.getElementById('simulado-clock');if(!clock||document.getElementById('page-simulado')?.hidden){stopTimer();return;}const left=remainingMs(a,Date.now());clock.textContent=formatClock(left);document.getElementById('simulado-timer')?.classList.toggle('is-low',left<=300000);if(left<=0){stopTimer();const done=expire(attempts().find(x=>x.id===a.id)??a,Date.now());await replaceAttempt(done);view={mode:'result',attemptId:done.id,confirm:false};config.toast('Tempo esgotado. O simulado foi entregue.');renderResult(done);window.scrollTo({top:0,behavior:'instant'});}},1000);}

async function onClick(event){
 const b=event.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(!Object.keys(d).some(k=>k.startsWith('sim')))return;const now=Date.now();
 const current=()=>attempts().find(a=>a.id===view.attemptId);
 try{
  if(d.simRetry!==undefined){renderSimulados();return;}
  if(d.simList!==undefined){view={mode:'list',attemptId:null,confirm:false};renderSimulados();window.scrollTo({top:0,behavior:'instant'});return;}
  if(d.simStart){const s=findSimulado(d.simStart);if(!s)return;const open=activeAttempt(attempts(),s.id);let a=open;if(!a){const used=new Set(attempts().filter(x=>x.simuladoId===s.id).flatMap(x=>x.questionIds)),ids=pickQuestions(s,poolFor(s,config.roadmap(),bankById()),used);if(!ids.length){config.toast('Ainda não há questões para este simulado.');return;}a=startAttempt(s,now,newId(),ids);}if(!open)await store([...attempts(),a]);view={mode:'run',attemptId:a.id,confirm:false};renderSimulados();window.scrollTo({top:0,behavior:'instant'});return;}
  if(d.simResume){view={mode:'run',attemptId:d.simResume,confirm:false};renderSimulados();window.scrollTo({top:0,behavior:'instant'});return;}
  if(d.simResult){view={mode:'result',attemptId:d.simResult,confirm:false};renderSimulados();window.scrollTo({top:0,behavior:'instant'});return;}
  const a=current();if(!a)return;
  if(a.completedAt||now>=a.deadline){renderSimulados();return;}
  if(d.simAnswer){const next=await replaceAttempt(answer(a,a.questionIds[a.position],d.simAnswer,now));renderRun(next);return;}
  if(d.simGo!==undefined){const next=await replaceAttempt(goTo(a,Number(d.simGo),now));view.confirm=false;renderRun(next);root().querySelector('.simulado-run')?.scrollIntoView({block:'start'});return;}
  if(d.simCancel!==undefined){view.confirm=false;renderRun(a);return;}
  if(d.simFinish==='ask'){view.confirm=true;renderRun(a);root().querySelector('.simulado-confirm')?.scrollIntoView({block:'center'});return;}
  if(d.simFinish==='confirm'){stopTimer();const done=await replaceAttempt(finish(a,now));view={mode:'result',attemptId:done.id,confirm:false};renderResult(done);window.scrollTo({top:0,behavior:'instant'});return;}
 }catch(error){config.toast(error?.message??'Não foi possível salvar o simulado.');}
}
