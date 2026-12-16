import {renderLessonTheory} from './lesson-theory.js?v=pedagogy7';
import {journeyProgress,nextLesson,validateRoadmap,lessonState,examComparison,orderedLessons} from './journey-model.js?v=math27';
import * as contentVideo from './videos.js?v=math46';
import {subjectRoute,subjectForModule} from './journey-navigation.js?v=math27';
import {ICONS} from './icons.js?v=math27';
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]??ICONS.bookOpen}</svg>`;
const labels={not_started:'Não iniciada',in_progress:'Em andamento',completed:'Concluída'};
let config,roadmap,activeModule=null,activeLesson=null,loading,view=null,subjectId=null,dialogInvoker=null,returnFocusSubjectId=null,focusJourneyHeading=false,lessonTab='theory',lessonTabScroll={};
export function initJourney(callbacks){
 config=callbacks;const root=$('#learning-root');root.addEventListener('click',handleClick);root.addEventListener('toggle',rememberExpansion,true);
 $('#learning-dialog').addEventListener('click',handleClick);$('#learning-dialog').addEventListener('close',()=>{contentVideo.suspendContentVideo?.($('#learning-content-video'));$('#learning-content-video')?.replaceChildren();$('#lesson-exercise-root')?.replaceChildren();$('#learning-dialog').classList.remove('lesson-view');activeModule=null;activeLesson=null;lessonTab='theory';lessonTabScroll={};const target=dialogInvoker;dialogInvoker=null;const restored=target?.isConnected?target:target?.id?document.getElementById(target.id):null;restored?.focus({preventScroll:true});});
}
export async function loadJourney(nextSubject=undefined){
 if(nextSubject!==undefined){const previousSubject=subjectId;subjectId=nextSubject;if(view)view.query=subjectId?String(view.queries?.[subjectId]??''):'';if(previousSubject!==subjectId){focusJourneyHeading=true;if(!subjectId)returnFocusSubjectId=previousSubject;}}
 if(roadmap){refreshJourney();return;}if(loading)return loading;
 $('#learning-root').innerHTML='<div class="lesson-loading" role="status">Preparando seu caminho de aprendizagem…</div>';
 loading=(async()=>{try{roadmap=await config.loadRoadmap();validateRoadmap(roadmap);roadmap={...roadmap,modules:roadmap.modules.map(m=>({...m,lessons:orderedLessons(m)}))};render();}catch{roadmap=null;$('#learning-root').innerHTML='<div class="learning-empty"><h2>Não foi possível abrir suas aulas.</h2><button class="button secondary" data-journey="retry">Tentar novamente</button></div>';}finally{loading=null;}})();return loading;
}
function progress(){const s=config.state();return journeyProgress(roadmap,s.learningEntries,s.exams);}
function moduleById(id){return roadmap.modules.find(m=>m.id===id)||roadmap.archiveModules?.find(m=>m.id===id);}
function moduleProgress(m){
 const current=progress().modules.find(row=>row.id===m.id);
 if(current)return current;
 if(!m.archived||!roadmap.archiveModules?.length)return null;
 return journeyProgress({schemaVersion:1,modules:roadmap.archiveModules},config.state().learningEntries,config.state().exams).modules.find(row=>row.id===m.id)||null;
}
function lessonById(id){for(const m of [...roadmap.modules,...(roadmap.archiveModules||[])]){const lesson=m.lessons.find(l=>l.id===id);if(lesson)return {module:m,lesson};}return null;}
function stateFor(id){return lessonState(config.state().learningEntries.find(e=>e.id===id));}
function stages(){return roadmap.stages||[{id:'stage.course',title:'Seu caminho',description:'Siga a ordem sugerida e explore livremente.',order:1,moduleIds:roadmap.modules.map(m=>m.id)}];}
function currentNext(){return nextLesson(roadmap,config.state().learningEntries,config.state().learningLastTopicId);}
function readView(){
 if(view)return view;const saved=config.state().learningFilters?.pathView;
 if(saved){
  const validStages=new Set(stages().map(stage=>stage.id)),validModules=new Set(roadmap.modules.map(module=>module.id));
  // Older releases persisted one expansion per curriculum level. Preserve
  // that intent by carrying any expanded legacy stage to Matemática.
  const savedStages=Array.isArray(saved.stages)?saved.stages:[];
  const legacyStageExpanded=savedStages.some(id=>id==='stage.fundamentals'||id==='stage.development'||id==='stage.advanced');
  const legacyQuery=typeof saved.query==='string'?saved.query:'';
  const savedQueries={...(saved.queries&&typeof saved.queries==='object'?saved.queries:{})};
  if(legacyQuery&&!savedQueries['stage.math'])savedQueries['stage.math']=legacyQuery;
  const migratedQuery=typeof savedQueries['stage.math']==='string'?savedQueries['stage.math']:(Object.keys(savedQueries).length===1?String(Object.values(savedQueries)[0]??''):legacyQuery);
  view={stages:savedStages.filter(id=>validStages.has(id)).concat(legacyStageExpanded&&validStages.has('stage.math')?['stage.math']:[]).filter((id,index,array)=>array.indexOf(id)===index),modules:(Array.isArray(saved.modules)?saved.modules:[]).filter(id=>validModules.has(id)),queries:savedQueries,query:migratedQuery};
 }
 else{const next=currentNext(),stage=stages().find(s=>s.moduleIds.includes(next?.moduleId));view={stages:stage?[stage.id]:[],modules:next?[next.moduleId]:[],queries:{},query:''};}return view;
}
function persistView(){const queries={...(view.queries||{})};if(subjectId)queries[subjectId]=view.query;view.queries=queries;const filters={...(config.state().learningFilters||{}),pathView:{stages:[...view.stages],modules:[...view.modules],queries,query:subjectId?undefined:view.query}};Promise.resolve(config.saveView?.(filters)).catch(()=>config.toast('Não foi possível salvar a organização do caminho.'));}
function rememberExpansion(event){
 const detail=event.target;if(!$('#learning-root').contains(detail)||view?.query?.trim())return;
 const kind=detail.dataset.pathStage?'stages':detail.dataset.pathModule?'modules':null;if(!kind)return;
 const id=detail.dataset.pathStage||detail.dataset.pathModule,has=view[kind].includes(id);if(has===detail.open)return;
 view[kind]=detail.open?[...view[kind],id]:view[kind].filter(x=>x!==id);persistView();
}
function bar(completed,total,label,inline=false){const tag=inline?'span':'div';return `<${tag} class="progress-track" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${completed}" aria-valuemin="0" aria-valuemax="${total}"><${tag} style="width:${total?Math.round(completed/total*100):0}%"></${tag}></${tag}>`;}
function subjectModules(subject){const byId=new Map(roadmap.modules.map(module=>[module.id,module]));return subject.moduleIds.map(id=>byId.get(id)).filter(Boolean);}
function renderSubjects(){
 const root=$('#learning-root'),focused=root.contains(document.activeElement)?document.activeElement.id:null,scroll=window.scrollY;
 const p=progress();
 root.innerHTML=`<div class="page-heading journey-heading"><div><h1 id="journey-heading" tabindex="-1">Aulas</h1></div></div><div class="journey-path-heading"><div><h2>Matérias</h2></div></div><div class="journey-subject-grid">${[...stages()].sort((a,b)=>a.order-b.order).map(stage=>{const modules=subjectModules(stage),completed=modules.reduce((sum,module)=>sum+(p.modules.find(row=>row.id===module.id)?.completed??0),0),total=modules.reduce((sum,module)=>sum+module.lessons.length,0);return `<button type="button" class="journey-subject-card" id="journey-subject-${esc(stage.id)}" data-journey-subject="${esc(stage.id)}"><span class="journey-subject-icon" aria-hidden="true">${icon('bookOpen')}</span><strong>${esc(stage.title)}</strong><span class="journey-subject-description">${esc(stage.description)}</span><span class="journey-subject-progress">${modules.length} módulos · ${completed}/${total} aulas · ${total?Math.round(completed/total*100):0}%</span>${bar(completed,total,`Progresso de ${stage.title}`,true)}<span class="journey-subject-open">Abrir matéria →</span></button>`;}).join('')}</div>`;
 if(returnFocusSubjectId){const target=document.getElementById('journey-subject-'+returnFocusSubjectId);returnFocusSubjectId=null;focusJourneyHeading=false;target?.focus({preventScroll:true});}
 else if(focusJourneyHeading){focusJourneyHeading=false;root.querySelector('.journey-heading h1')?.focus?.({preventScroll:true});}
 else if(focused){document.getElementById(focused)?.focus({preventScroll:true});}
 window.scrollTo({top:scroll,behavior:'instant'});
}
function render(){
 const onlySubject=stages().length===1;
 if(!subjectId&&onlySubject)subjectId=stages()[0].id;
 if(!subjectId){renderSubjects();return;}
 const root=$('#learning-root'),focused=root.contains(document.activeElement)?document.activeElement.id:null,selection=focused==='journey-search'?[document.activeElement.selectionStart,document.activeElement.selectionEnd]:null,scroll=window.scrollY;
 readView();view.query=String(view.queries?.[subjectId]??'');
 const subject=stages().find(stage=>stage.id===subjectId);
 if(!subject){subjectId=null;renderSubjects();return;}
 const subjectRows=progress().modules.filter(row=>subject.moduleIds.includes(row.id)),subjectCompleted=subjectRows.reduce((sum,row)=>sum+row.completed,0),subjectTotal=subjectRows.reduce((sum,row)=>sum+row.total,0),subjectModuleCount=subjectRows.length;
 root.innerHTML=`<div class="page-heading journey-heading"><div><h1 id="journey-heading" tabindex="-1">${esc(subject.title)}</h1></div>${onlySubject?'':'<button class="button secondary" data-journey="subjects">Voltar às matérias</button>'}</div><div class="journey-path-heading"><div><h2>Módulos</h2></div></div><label class="search-box journey-search"><span aria-hidden="true">⌕</span><input id="journey-search" type="search" aria-label="Buscar módulo ou aula" placeholder="Buscar um módulo ou uma aula…" value="${esc(view.query)}"></label><div class="journey-subject-overview"><strong>${subjectModuleCount} módulos · ${subjectCompleted}/${subjectTotal} aulas · ${subjectTotal?Math.round(subjectCompleted/subjectTotal*100):0}%</strong>${bar(subjectCompleted,subjectTotal,`Progresso de ${subject.title}`)}</div><div id="journey-path" class="journey-path"></div><p class="journey-note">Ao concluir todas as aulas de um módulo, seus assuntos entram na prática e nos cards. A prova é uma revisão opcional, sem nota mínima.</p>`;
 $('#journey-search').addEventListener('input',event=>{view.query=event.target.value;renderPath(subject);persistView();});renderPath(subject);
 if(focusJourneyHeading){focusJourneyHeading=false;root.querySelector('.journey-heading h1')?.focus({preventScroll:true});}
 else if(focused){const field=document.getElementById(focused);field?.focus({preventScroll:true});if(selection)field?.setSelectionRange?.(...selection);}
 window.scrollTo({top:scroll,behavior:'instant'});
}
const normalize=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function lessonRow(l){const state=stateFor(l.id);return `<button id="journey-lesson-${l.id}" class="journey-lesson lesson-state-${state}" data-journey-lesson="${l.id}" aria-label="Aula ${l.displayOrder??l.order}: ${esc(l.title)}, ${labels[state]}"><span class="journey-lesson-number">${String(l.displayOrder??l.order).padStart(2,'0')}</span><span><strong>${esc(l.title)}</strong><small><i class="lesson-status-dot" aria-hidden="true"></i>${labels[state]}</small></span><span class="journey-lesson-arrow" aria-hidden="true">${state==='completed'?'✓':'→'}</span></button>`;}
function renderPath(subject=null){
 const p=progress(),needle=normalize(view.query??'');let count=0;
 const visibleStages=subject?[subject]:stages();
 const html=visibleStages.map(stage=>{
  const all=stage.moduleIds.map(id=>p.modules.find(m=>m.id===id)).filter(Boolean),matches=all.filter(m=>!needle||normalize(stage.title+' '+m.title+' '+m.lessons.map(l=>l.title).join(' ')).includes(needle));
  if(!matches.length)return '';count++;
  const resumeId=currentNext()?.moduleId,nextModuleId=(all.find(m=>m.id===resumeId&&!m.learned)||all.find(m=>!m.learned))?.id;
  const moduleMarkup=matches.map(m=>{const state=m.learned?'completed':m.started?'in-progress':'not-started',isNext=m.id===nextModuleId;return `<details class="journey-path-module module-state-${state}${m.learned?' is-learned':''}${isNext?' is-next':''}" data-path-module="${m.id}" data-module-state="${state}" ${needle||view.modules.includes(m.id)?'open':''}><summary id="summary-${m.id}" class="journey-path-module-summary"><span class="journey-module-node">${String(m.displayOrder??m.order).padStart(2,'0')}</span><span class="journey-path-module-title"><strong>${esc(m.title)}</strong><span><span>${m.total} aulas</span><span class="journey-level">${esc(m.level||'Conteúdo de apoio')}</span><span>${m.learned?'Aprendido':m.started?'Em andamento':'Não iniciado'}</span>${isNext?'<span class="journey-next-label">Próximo estudo</span>':''}</span></span><span class="journey-module-progress"><strong>${m.completed}/${m.total}</strong><small>aulas concluídas</small>${bar(m.completed,m.total,`Progresso de ${m.title}`)}</span><span class="journey-chevron" aria-hidden="true">⌄</span></summary><div class="journey-path-module-body"><div class="journey-module-description"><p>${esc(m.description)}</p><button class="text-button" data-journey-module="${m.id}">Conhecer o módulo →</button></div>${prerequisites(m)}<div class="journey-lesson-list" aria-label="Aulas de ${esc(m.title)}">${m.lessons.map(lessonRow).join('')}</div><div class="journey-module-footer"><span>Aulas em ordem de estudo · acesso livre</span><button class="text-button" data-journey-module="${m.id}">${m.learned?'Revisar e acessar a prova':'Ver resumo e prova do módulo'} →</button></div></div></details>`;}).join('');
  return `<div class="journey-stage-body${needle?' is-filtered':''}">${moduleMarkup}</div>`;
 }).join('');
 $('#journey-path').innerHTML=count?html:'<div class="learning-empty" role="status">Nenhum módulo ou aula encontrado. Tente outro termo.</div>';
}
function prerequisites(m){const learned=new Set(progress().learnedIds),pending=(m.prerequisiteIds||[]).map(moduleById).filter(x=>x&&!learned.has(x.id));if(!pending.length)return '';return `<aside class="journey-prerequisites"><strong>Uma base que pode ajudar</strong><p>Recomendamos revisar ${pending.map(x=>esc(x.title)).join(', ')}. Você pode continuar estudando livremente.</p><div>${pending.map(x=>`<button class="text-button" data-journey-module="${x.id}">${esc(x.title)} ↗</button>`).join('')}</div></aside>`;}
function dialog(body){$('#learning-content-video')?.replaceChildren();$('#lesson-exercise-root')?.replaceChildren();$('#learning-dialog-content').innerHTML=body;if(!$('#learning-dialog').open)$('#learning-dialog').showModal();$('#learning-dialog').scrollTop=0;$('#learning-dialog-content h2')?.focus({preventScroll:true});}
function setLessonTab(next,focus=false){if(!['theory','exercises'].includes(next)||!activeLesson)return;const currentPanel=$('#lesson-panel-'+lessonTab);if(currentPanel)lessonTabScroll[lessonTab]=currentPanel.scrollTop;if(lessonTab==='theory'&&next!=='theory')contentVideo.suspendContentVideo?.($('#learning-content-video'));lessonTab=next;document.querySelectorAll('[data-lesson-panel]').forEach(panel=>{const active=panel.dataset.lessonPanel===lessonTab;panel.hidden=!active;panel.setAttribute('aria-hidden',String(!active));});const panel=$('#lesson-panel-'+lessonTab);if(panel)panel.scrollTop=lessonTabScroll[lessonTab]??0;if(focus)panel?.focus({preventScroll:true});}
function renderLessonTabs(m,l,id,state,done,previous,next){
 $('#learning-dialog').classList.add('lesson-view');dialog(`<div class="lesson-tab-shell"><div class="learning-detail-heading"><button class="text-button journey-back" data-journey-module="${m.id}">← ${esc(m.title)}</button></div><div class="journey-lesson-heading"><span class="eyebrow">AULA ${String(l.displayOrder??l.order).padStart(2,'0')} DE ${m.lessons.length} · MÓDULO ${String(m.displayOrder??m.order).padStart(2,'0')} · ${esc(m.level||'Conteúdo de apoio')}</span><span id="journey-active-status" class="journey-active-status lesson-state-${state}">${labels[state]}</span></div><h2 tabindex="-1">${esc(l.title)}</h2><div class="lesson-tab-panels"><section id="lesson-panel-theory" class="lesson-tab-panel" data-lesson-panel="theory" role="region" aria-label="Explicação da aula" tabindex="-1" aria-hidden="false"><section id="lesson-theory">${l.theory?'':'<h3 class="journey-section-title">Entenda a ideia</h3>'}${prerequisites(m)}${resourceContent(l,id)}</section></section><section id="lesson-panel-exercises" class="lesson-tab-panel" data-lesson-panel="exercises" role="region" aria-label="Exercícios da aula" tabindex="-1" hidden aria-hidden="true"><button type="button" class="text-button lesson-back-theory" data-go-theory>← Voltar para a explicação</button><section id="lesson-exercises" class="journey-lesson-exercises"><div class="journey-exercise-heading"><span class="eyebrow">COLOQUE EM PRÁTICA</span><h3 class="journey-section-title">Exercícios desta aula</h3><p>Pratique o assunto e acompanhe a correção antes de continuar.</p></div><div id="lesson-exercise-root"></div></section><div class="journey-complete"><p>${done?'Aula concluída. Você pode revisar os materiais e exercícios quando quiser.':'Terminou seu estudo? Registre a conclusão para atualizar o progresso do módulo e da etapa.'}</p><button class="button primary" data-journey-complete="${id}">${done?(next?'Continuar para a próxima aula →':'Voltar ao módulo →'):'Concluir aula'+(next?' e continuar →':' →')}</button>${done?`<button class="text-button" data-journey-uncomplete="${id}">Marcar esta aula para estudar novamente</button>`:''}</div><nav class="journey-lesson-navigation" aria-label="Navegação entre aulas">${previous?`<button class="text-button" data-journey-lesson="${previous.id}">← Aula anterior<span>${esc(previous.title)}</span></button>`:'<span></span>'}${next?`<button class="text-button" data-journey-lesson="${next.id}">Próxima aula →<span>${esc(next.title)}</span></button>`:'<button class="text-button" data-journey-module="'+m.id+'">Ver todas as aulas →</button>'}</nav></section></div></div>`);
 contentVideo.loadContentVideo(id);const root=$('#lesson-exercise-root');if(config.exercise)Promise.resolve(config.exercise(l,root)).catch(()=>{if(activeLesson===id&&root.isConnected)root.innerHTML='<div class="lesson-empty">Não foi possível abrir os exercícios. Reabra a aula para tentar novamente.</div>';});else root.innerHTML='<div class="lesson-empty">Nenhum exercício cadastrado para esta aula ainda.</div>';
}
function waitDialogClose(dialog){if(!dialog?.open)return Promise.resolve();return new Promise(resolve=>{dialog.addEventListener('close',resolve,{once:true});dialog.close();});}
async function ensureModuleSubject(id){
 const subject=subjectForModule(roadmap,id);if(!subject)return null;
 const changed=location.hash!=='#'+subjectRoute(subject.id),dialog=$('#learning-dialog');
 const closing=waitDialogClose(dialog);
 if(changed)config.navigate?.(subjectRoute(subject.id));
 await closing;
 if(subjectId!==subject.id)await loadJourney(subject.id);
 return subject;
}
export async function openJourneyModule(id){
 await loadJourney();const m=moduleById(id);if(!m)return;await ensureModuleSubject(id);if(!$('#learning-dialog').open)dialogInvoker=document.activeElement;$('#learning-dialog').classList.remove('lesson-view');activeModule=id;activeLesson=null;
 const p=moduleProgress(m)||{completed:m.lessons.filter(l=>stateFor(l.id)==='completed').length,total:m.lessons.length,learned:false},state=config.state(),exams=state.exams.filter(e=>e.moduleId===id),archived=Boolean(m.archived),legacyPending=exams.find(e=>!e.completedAt&&(!e.kind||e.kind==='legacy')),diagnosticPending=exams.find(e=>!e.completedAt&&e.kind==='diagnostic'),finalPending=exams.find(e=>!e.completedAt&&e.kind==='final'),doneDiagnostics=exams.filter(e=>e.completedAt&&e.kind==='diagnostic').sort((a,b)=>b.completedAt-a.completedAt),doneFinal=exams.filter(e=>e.completedAt&&e.kind==='final').sort((a,b)=>b.completedAt-a.completedAt)[0]??null,doneLegacy=exams.filter(e=>e.completedAt&&(!e.kind||e.kind==='legacy')).sort((a,b)=>b.completedAt-a.completedAt)[0]??null,doneDiagnostic=doneDiagnostics[0]??null;
 const comparison=examComparison(id,exams,state.bank??config.bank??[]),comparisonHtml=comparison.baselineResult?`<div class="exam-comparison" role="group" aria-label="Comparação entre avaliações"><strong>Antes e depois</strong><div><span>Diagnóstico <b>${comparison.baselineResult.correct}/${comparison.baselineResult.total} (${comparison.baselineResult.percent}%)</b></span><span>Final <b>${comparison.finalResult?`${comparison.finalResult.correct}/${comparison.finalResult.total} (${comparison.finalResult.percent}%)`:'Aguardando avaliação'}</b></span></div>${comparison.finalResult?`<small>${comparison.percentDelta>0?'+':''}${comparison.percentDelta} pontos percentuais · ${comparison.sharedQuestionCount} questões em comum</small>`:''}</div>`:'';
 const archiveNote=archived?'<p class="lesson-note">Acervo anterior, não conta para o progresso novo.</p>':'';const diagnosticButton=archived?'':`<button class="button secondary" data-journey-exam="${id}" data-journey-exam-kind="diagnostic" ${diagnosticPending||!p.learned?'':'disabled'}>${diagnosticPending?'Continuar diagnóstico':doneDiagnostic?'Novo diagnóstico':'Fazer diagnóstico'} →</button>`;const finalButton=archived?'':`<button class="button ${finalPending||p.learned?'primary':'secondary'}" data-journey-exam="${id}" data-journey-exam-kind="final" ${finalPending||p.learned?'':'disabled'}>${finalPending?'Continuar avaliação':doneFinal?'Nova avaliação final':'Avaliação final'} →</button>`;const legacyButton=legacyPending?`<button class="button secondary" data-journey-exam="${id}" data-journey-exam-kind="legacy">Continuar prova anterior →</button>`:'';const resultExam=doneFinal||doneLegacy||doneDiagnostic,resultButton=resultExam?`<button class="text-button" data-journey-result="${resultExam.id}">Ver ${resultExam.kind==='diagnostic'?'resultado do diagnóstico':'último resultado'} →</button>`:'';
 dialog(`<div class="learning-detail-heading"><button class="text-button journey-back" data-journey="close">← Voltar</button></div><div class="learning-detail-heading"><span class="eyebrow">MÓDULO ${String(m.displayOrder??m.order).padStart(2,'0')} · ${esc(m.level||'ACERVO ANTERIOR')}</span></div><h2 tabindex="-1">${esc(m.title)}</h2><p class="learning-detail-copy">${esc(m.description)}</p>${archiveNote}<div class="journey-module-intro"><strong>Uma aula de cada vez</strong><p>Leia a teoria, acompanhe os materiais disponíveis e pratique o assunto. Registre a conclusão de cada aula para atualizar seu caminho.</p><small>${p.completed} de ${p.total} aulas concluídas</small>${bar(p.completed,p.total,`Progresso de ${m.title}`)}${comparisonHtml}</div>${prerequisites(m)}<h3 class="journey-section-title">Todas as aulas</h3><div class="journey-lesson-list">${m.lessons.map(lessonRow).join('')}</div><section class="journey-exam-callout"><span class="eyebrow">AVALIE SEU APRENDIZADO</span><h3>Testar conhecimentos</h3><p>${archived?(legacyPending?'Retome a prova anterior deste acervo.':'Este acervo anterior não libera novas provas.'):'Faça um diagnóstico antes de começar e uma avaliação final depois das aulas.'}</p><div class="dialog-actions">${diagnosticButton}${finalButton}${legacyButton}</div>${resultButton}</section>${p.learned&&!archived?'<div class="dialog-actions"><button class="button secondary" data-journey="practice">Praticar tudo que aprendi →</button><button class="button secondary" data-journey="cards">Revisar meus cards →</button></div>':''}`);
}
function resourceContent(l,id){
 const video=`<section class="learning-content-video lesson-video-inline" id="learning-content-video" data-content-id="${esc(id)}" data-search-title="${esc(l.title)}" aria-label="Videoaula de ${esc(l.title)}"></section>`;
 if(l.theory)return renderLessonTheory(l.theory,{video});
 const resources=l.resources||[l],available=resources.filter(r=>r.explanation||r.rule||r.example);
 const guide=l.guide,guideHtml=guide?`<section class="lesson-guide"><h3>Resumo da aula</h3><p>${esc(guide.summary)}</p>${guide.steps?.length?`<h3>Como pensar</h3><ol>${guide.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>`:''}${guide.example?`<section class="lesson-example"><span class="eyebrow">EXEMPLO RESOLVIDO</span><p>${esc(guide.example.question)}</p>${guide.example.steps?.length?`<ol>${guide.example.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>`:''}<strong>${esc(guide.example.answer)}</strong></section>`:''}${guide.pitfall?`<div class="lesson-rule"><span>ERRO COMUM / ATENÇÃO</span><p>${esc(guide.pitfall)}</p></div>`:''}</section>`:'';
 const resourcesHtml=available.length?`<details class="lesson-support"><summary>Aprofunde com estes apoios</summary>${available.map(r=>`<section class="journey-resource">${normalize(r.title)!==normalize(l.title)?`<p class="journey-resource-caption">Material de apoio relacionado: <strong>${esc(r.title)}</strong></p>`:''}${r.explanation?`<p class="learning-detail-copy">${esc(r.explanation)}</p>`:''}${r.rule?`<div class="lesson-rule"><span>GUARDE ESTA IDEIA</span><p>${esc(r.rule)}</p></div>`:''}${r.example?`<section class="lesson-example"><span class="eyebrow">EXEMPLO RESOLVIDO${normalize(r.title)!==normalize(l.title)?' · MATERIAL DE APOIO':''}</span><p>${esc(r.example.question)}</p><strong>${esc(r.example.answer)}</strong><p>${esc(r.example.explanation)}</p></section>`:'<p class="lesson-note">Ainda não há um exemplo resolvido cadastrado neste material.</p>'}</section>`).join('')}</details>`:'';
 if(!guideHtml&&!available.length)return '<div class="lesson-empty"><strong>Conteúdo de teoria ainda não cadastrado para esta aula.</strong><p>Você pode acompanhar os recursos disponíveis abaixo. O conteúdo segue acessível no seu caminho.</p></div>'+video;
 const pending=(l.prerequisiteIds??[]).map(id=>lessonById(id)?.lesson).filter(x=>x&&stateFor(x.id)!=='completed');
 const bases=pending.length?`<aside class="journey-prerequisites"><strong>Antes desta aula</strong><p>Estas bases são recomendações, sem bloqueio de acesso.</p>${pending.map(x=>`<button class="text-button" data-journey-lesson="${esc(x.id)}">${esc(x.title)} ↗</button>`).join('')}</aside>`:'';
 return bases+guideHtml+video+resourcesHtml;
}
async function openLesson(id){
 const found=lessonById(id);if(!found)return;const {module:m,lesson:l}=found;
 await ensureModuleSubject(m.id);if(!$('#learning-dialog').open)dialogInvoker=document.activeElement;
 activeModule=m.id;activeLesson=id;lessonTab='theory';lessonTabScroll={};const state=stateFor(id),done=state==='completed',position=m.lessons.findIndex(x=>x.id===id),previous=m.lessons[position-1],next=m.lessons[position+1];
 renderLessonTabs(m,l,id,state,done,previous,next);await config.touch(id,l.contentVersion);if(activeLesson===id){const current=stateFor(id),badge=$('#journey-active-status');if(badge){badge.className='journey-active-status lesson-state-'+current;badge.textContent=labels[current];}}refreshJourney();
}
async function handleClick(event){
 if(event.target.closest?.('[data-go-theory]')){event.preventDefault();setLessonTab('theory',true);return;}if(event.target.closest?.('[data-go-exercises]')){event.preventDefault();setLessonTab('exercises',true);const intro=$('#lesson-panel-exercises .lesson-exercise-intro [data-lesson-next]');if(intro&&!intro.disabled)intro.click();return;}
 
 const button=event.target.closest('button');if(!button)return;
 try{
 if(button.dataset.journeySubject){if(config.navigate)config.navigate(subjectRoute(button.dataset.journeySubject));else await loadJourney(button.dataset.journeySubject);return;}
 if(button.dataset.journey==='subjects'){const returnId=subjectId;if(config.navigate)config.navigate('mapa');else await loadJourney(null);const target=document.getElementById('journey-subject-'+returnId);target?.focus({preventScroll:true});return;}
 if(button.dataset.journeyModule){await openJourneyModule(button.dataset.journeyModule);return;}
 if(button.dataset.journeyLesson){await openLesson(button.dataset.journeyLesson);return;}
 if(button.dataset.journeyComplete){const id=button.dataset.journeyComplete,m=moduleById(activeModule),position=m.lessons.findIndex(l=>l.id===id),wasLearned=progress().learnedIds.includes(m.id);button.disabled=true;await config.study(id,true,m.lessons.find(l=>l.id===id)?.contentVersion);const learned=progress().learnedIds.includes(m.id);if(learned&&!wasLearned)config.toast('Módulo aprendido! Seus assuntos já estão na prática e nos cards.');if(position<m.lessons.length-1)await openLesson(m.lessons[position+1].id);else await openJourneyModule(m.id);refreshJourney();return;}
 if(button.dataset.journeyUncomplete){const id=button.dataset.journeyUncomplete;button.disabled=true;await config.study(id,false,lessonById(id)?.lesson.contentVersion);await openLesson(id);return;}
 if(button.dataset.journeyExam){$('#learning-dialog').close();await config.exam(button.dataset.journeyExam,button.dataset.journeyExamKind||'final');return;}
 if(button.dataset.journeyResult){$('#learning-dialog').close();await config.result(button.dataset.journeyResult);return;}
 switch(button.dataset.journey){case'close':$('#learning-dialog').close();break;case'retry':await loadJourney();break;case'practice':$('#learning-dialog').close();config.navigate('praticar');break;case'cards':$('#learning-dialog').close();config.navigate('historico');break;}
 }catch(error){if(button.isConnected)button.disabled=false;config.toast(error.message??'Não foi possível salvar seu progresso.');}
}
export function refreshJourney(){if(roadmap)render();}
export async function openJourneyLesson(id){await loadJourney();await openLesson(id);}
