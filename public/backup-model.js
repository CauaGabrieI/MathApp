import {CARD_RATINGS,CARD_SCHEMA_VERSION,normalizeCard} from './flashcard-model.js?v=math27';
import {validateAttempts,mergeAttempts,normalizeAttempts} from './simulado-model.js?v=sim1';
// Backups contain IDs, attempts and study state. Question content comes from the app bank.
export const BACKUP_APP='br.com.equacao.app';
export const BACKUP_LIMIT=8*1024*1024;
// Lesson/module IDs of any registered subject (`math.m01.t01`, `fis.m02.t03`…) and the archived roadmap.
const topic=id=>typeof id==='string'&&/^([a-z][a-z0-9]{1,15}\.m\d{2}\.t\d{2}|roadmap\.m\d{2}\.l\d{2})$/.test(id)&&!/^roadmap\.m\d{2}\.t/.test(id);
const moduleId=id=>typeof id==='string'&&/^[a-z][a-z0-9]{1,15}\.m\d{2}$/.test(id);
const stamp=n=>Number.isSafeInteger(n)&&n>0&&n<=Date.now()+86400000;
const normalizeExamKind=kind=>kind===undefined?'legacy':kind;
function invalid(){throw new Error('Backup inválido ou incompatível. Nenhum dado local foi alterado.');}
// Cards de módulo do pack: math.m01.c01.
const moduleCard=id=>typeof id==='string'&&/^[a-z][a-z0-9]{1,15}\.m\d{2}\.c\d{2}$/.test(id);
function questionId(id){return typeof id==='string'&&(/^(enemdev:\d{4}:\d{1,3}|enemhub:[a-zA-Z0-9-]{1,100}|equacao:[a-z][a-z0-9]{1,15}\.m\d{2}\.(?:l|t)\d{2}:[1-4]|equacao:[a-z][a-z0-9]{1,15}\.m\d{2}\.t\d{2}:v\d{1,3}:\d{2})$/.test(id));}
const snapshotInputKeys=new Set(['id','source','level','levelOrigin','year','index','title','topic','statement','format','introduction','files','alternatives','answer','question','dedupeKey','explanation','learning','nativeId','contentSource']);
const snapshotOutputKeys=new Set(['id','nativeId','source','level','levelOrigin','year','title','topic','statement','format','introduction','files','alternatives','answer','question','dedupeKey','explanation','learning']);
const validLevels=new Set(['EASY','MEDIUM','HARD']),validSources=new Set(['equacao','enemhub','enemdev']);
const boundedText=(value,max)=>typeof value==='string'&&value.length<=max;
export function normalizeQuestionSnapshot(value,expectedId=null){
 if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Snapshot de questão inválido.');
 const unknown=Object.keys(value).some(key=>!snapshotInputKeys.has(key));if(unknown)throw new Error('Snapshot de questão inválido.');
 if(!questionId(value.id)||expectedId!==null&&value.id!==expectedId||!validSources.has(value.source)||!validLevels.has(value.level)||!boundedText(value.title??'',300)||!boundedText(value.topic??'',300)||!boundedText(value.statement??'',200000)||!boundedText(value.format??'',40)||!boundedText(value.introduction??'',20000)||!boundedText(value.question??'',200000)||!boundedText(value.dedupeKey??'',5000))throw new Error('Snapshot de questão inválido.');
 if(value.nativeId!==undefined&&!boundedText(value.nativeId,300)||value.levelOrigin!==undefined&&value.levelOrigin!==null&&!boundedText(value.levelOrigin,80)||value.year!==undefined&&value.year!==null&&!Number.isSafeInteger(value.year)||!Array.isArray(value.files)||value.files.length>20||!value.files.every(file=>boundedText(file,4000)))throw new Error('Snapshot de questão inválido.');
 if(!Array.isArray(value.alternatives)||value.alternatives.length<2||value.alternatives.length>5||new Set(value.alternatives.map(a=>a?.letter)).size!==value.alternatives.length||!value.alternatives.every(a=>a&&/^[A-E]$/.test(a.letter)&&boundedText(a.text??'',20000)&&(a.file===null||a.file===undefined||boundedText(a.file,4000)))||!/^[A-E]$/.test(value.answer)||!value.alternatives.some(a=>a.letter===value.answer))throw new Error('Snapshot de questão inválido.');
 if(value.dedupeKey!==undefined&&value.dedupeKey!==null&&!boundedText(value.dedupeKey,5000)||value.explanation!==undefined&&value.explanation!==null&&!boundedText(value.explanation,50000)||value.learning!==undefined&&value.learning!==null&&(!value.learning||typeof value.learning!=='object'||Array.isArray(value.learning)||!moduleId(value.learning.moduleId)||value.learning.lessonId!==undefined&&value.learning.lessonId!==null&&!topic(value.learning.lessonId)))throw new Error('Snapshot de questão inválido.');
 const output={id:value.id,...(value.nativeId!==undefined?{nativeId:value.nativeId}:{}),source:value.source,level:value.level,levelOrigin:value.levelOrigin??null,year:value.year??null,title:value.title??'',topic:value.topic??'',statement:value.statement,format:value.format??'markdown',introduction:value.introduction??'',files:[...value.files],alternatives:value.alternatives.map(a=>({letter:a.letter,text:String(a.text??''),file:a.file??null})),answer:value.answer,question:value.question??value.statement,dedupeKey:value.dedupeKey??null,...(value.explanation!==undefined?{explanation:boundedText(value.explanation,50000)?value.explanation:null}:{}),...(value.learning!==undefined?{learning:value.learning===null?null:{moduleId:value.learning.moduleId,lessonId:value.learning.lessonId??null}}:{})};
 if(Object.keys(output).some(key=>!snapshotOutputKeys.has(key)))throw new Error('Snapshot de questão inválido.');
 return output;
}
export function normalizeSnapshots(input,plan){
 if(input===undefined||input===null)return null;
 const rows=input instanceof Map?[...input.values()]:Array.isArray(input)?input:Object.values(input);
 if(!rows.length||rows.length!==plan.length)return null;
 const byId=new Map();for(const row of rows){const snapshot=normalizeQuestionSnapshot(row);if(byId.has(snapshot.id))return null;byId.set(snapshot.id,snapshot);}
 if(plan.some(id=>!byId.has(id)))return null;
 return plan.map(id=>byId.get(id));
}
export function validateBackup(value,ownerId){
 if(!value||value.app!==BACKUP_APP||![1,2].includes(value.schemaVersion)||!Number.isSafeInteger(value.ownerId)||value.ownerId<=0||ownerId!==undefined&&value.ownerId!==ownerId)invalid();
 if(new TextEncoder().encode(JSON.stringify(value)).length>BACKUP_LIMIT||!Array.isArray(value.records)||value.records.length>10000||!Array.isArray(value.learningEntries)||value.learningEntries.length>2000)invalid();
 const ids=new Set(),entries=new Set();
 const records=value.records.map(r=>{
  if(!r||typeof r.id!=='string'||r.id.length>200||ids.has(r.id)||!stamp(r.seenAt)||r.completedAt!==null&&(!stamp(r.completedAt)||r.completedAt<r.seenAt))invalid();ids.add(r.id);
  let legacyQuestion,questionSnapshot;
  if(r.legacyQuestion){const q=r.legacyQuestion;if(!r.id.startsWith('math-question:')||typeof q.question!=='string'||q.question.length>500||!Number.isFinite(q.answer)||!['EASY','MEDIUM','HARD'].includes(q.level)||!Array.isArray(r.choices)||r.choices.length>10||!r.choices.every(Number.isFinite)||!r.choices.includes(q.answer))invalid();legacyQuestion={id:r.id,question:q.question,answer:q.answer,level:q.level,wrong_answers:r.choices.filter(n=>n!==q.answer)};}
  else if(!questionId(r.id))invalid();
  if(r.questionSnapshot!==undefined){try{questionSnapshot=normalizeQuestionSnapshot(r.questionSnapshot,r.id);}catch{if(r.questionSnapshot?.id!==r.id)throw new Error('Atualize o app para restaurar este registro histórico.');invalid();}}
  const choices=legacyQuestion?r.choices:questionSnapshot?.alternatives?.map(a=>a.letter)??['A','B','C','D','E'];if(r.completedAt?!choices.includes(r.selectedAnswer):r.selectedAnswer!==null)invalid();
  let learningContext=null;if(r.learningContext){const c=r.learningContext;if(!moduleId(c.moduleId)||c.topicId!==null&&!topic(c.topicId))invalid();learningContext={moduleId:c.moduleId,topicId:c.topicId};}
  return {id:r.id,seenAt:r.seenAt,completedAt:r.completedAt,selectedAnswer:r.selectedAnswer,learningContext,...(questionSnapshot?{questionSnapshot}:{}),...(legacyQuestion?{legacyQuestion,choices:[...choices]}:{})};
 });
 const learningEntries=value.learningEntries.map(e=>{const version=e?.contentVersionSeen,validVersion=version===undefined||Number.isSafeInteger(version)&&version>0||typeof version==='string'&&/^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/.test(version);if(!e||!topic(e.id)||entries.has(e.id)||typeof e.studied!=='boolean'||!stamp(e.startedAt)||!stamp(e.updatedAt)||e.studiedAt!==null&&!stamp(e.studiedAt)||!validVersion)invalid();entries.add(e.id);return{id:e.id,studied:e.studied,startedAt:e.startedAt,studiedAt:e.studiedAt,updatedAt:e.updatedAt,...(e.contentVersionSeen===undefined?{}:{contentVersionSeen:e.contentVersionSeen})};});
 if(value.lastTopicId!==null&&!topic(value.lastTopicId))invalid();
 const exams=value.schemaVersion===1?[]:value.exams??[],cards=value.schemaVersion===1?[]:value.cards??[];
 if(!Array.isArray(exams)||exams.length>2000||!Array.isArray(cards)||cards.length>1000)invalid();
 const examIds=new Set(),cardIds=new Set();
 const cleanExams=exams.map(e=>{
  if(!e||!/^exam:[a-zA-Z0-9-]{10,80}$/.test(e.id)||examIds.has(e.id)||!moduleId(e.moduleId)||e.kind!==undefined&&!['diagnostic','final','legacy'].includes(e.kind)||!stamp(e.startedAt)||!stamp(e.updatedAt)||e.updatedAt<e.startedAt||e.completedAt!==null&&(!stamp(e.completedAt)||e.completedAt<e.startedAt)||!Array.isArray(e.questionIds)||e.questionIds.length<1||e.questionIds.length>30||new Set(e.questionIds).size!==e.questionIds.length||!e.questionIds.every(id=>questionId(id)&&(!e.moduleId.startsWith('roadmap.')||id.startsWith('equacao:'+e.moduleId+'.l')))||!e.answers||typeof e.answers!=='object'||Array.isArray(e.answers)||!Object.entries(e.answers).every(([id,a])=>e.questionIds.includes(id)&&/^[A-E]$/.test(a))||e.completedAt&&e.questionIds.some(id=>!e.answers[id]))invalid();
  let questionSnapshots;
  if(e.questionSnapshots!==undefined){
   if(!Array.isArray(e.questionSnapshots)||e.questionSnapshots.length!==e.questionIds.length)invalid();
   try{questionSnapshots=e.questionSnapshots.map((snapshot,index)=>normalizeQuestionSnapshot(snapshot,e.questionIds[index]));}catch{invalid();}
  }
  examIds.add(e.id);
  return {id:e.id,moduleId:e.moduleId,...(e.kind===undefined?{}:{kind:e.kind}),questionIds:[...e.questionIds],answers:Object.fromEntries(Object.entries(e.answers).sort()),startedAt:e.startedAt,updatedAt:e.updatedAt,completedAt:e.completedAt,...(questionSnapshots?{questionSnapshots}: {})};
 });
 const cleanCards=cards.map(c=>{if(!c||!(topic(c.id)||moduleCard(c.id))||cardIds.has(c.id)||!stamp(c.reviewedAt)||typeof c.remembered!=='boolean'||c.rating!==undefined&&!CARD_RATINGS.includes(c.rating)||c.dueAt!==undefined&&(!Number.isSafeInteger(c.dueAt)||c.dueAt<=0)||c.interval!==undefined&&(!Number.isSafeInteger(c.interval)||c.interval<0)||c.repetitions!==undefined&&(!Number.isSafeInteger(c.repetitions)||c.repetitions<0)||c.lapses!==undefined&&(!Number.isSafeInteger(c.lapses)||c.lapses<0)||c.ease!==undefined&&(!Number.isFinite(c.ease)||c.ease<1.3||c.ease>3.5)||c.updatedAt!==undefined&&!stamp(c.updatedAt)||c.cardSchemaVersion!==undefined&&!([1,CARD_SCHEMA_VERSION].includes(c.cardSchemaVersion)))invalid();cardIds.add(c.id);const card=normalizeCard(c);return{id:card.id,reviewedAt:card.reviewedAt,remembered:card.remembered,rating:card.rating,dueAt:card.dueAt,interval:card.interval,ease:card.ease,repetitions:card.repetitions,lapses:card.lapses,updatedAt:card.updatedAt,cardSchemaVersion:CARD_SCHEMA_VERSION};});
 let simulados;try{simulados=validateAttempts(value.schemaVersion===1?undefined:value.simulados);}catch{invalid();}
 return {app:BACKUP_APP,schemaVersion:2,ownerId:value.ownerId,...(simulados.length?{simulados}:{}),records:records.sort((a,b)=>a.id.localeCompare(b.id)),learningEntries:learningEntries.sort((a,b)=>a.id.localeCompare(b.id)),lastTopicId:value.lastTopicId,exams:cleanExams.sort((a,b)=>a.id.localeCompare(b.id)),cards:cleanCards.sort((a,b)=>a.id.localeCompare(b.id))};
}
function recordForBackup(r){let questionSnapshot=null;if(r.question?.source){try{questionSnapshot=normalizeQuestionSnapshot(r.question,r.id);}catch{questionSnapshot=null;}}return {id:r.id,seenAt:r.seenAt,completedAt:r.completedAt??null,selectedAnswer:r.selectedAnswer??null,learningContext:r.learningContext??null,...(questionSnapshot?{questionSnapshot}:{}),...(!r.question?.source?{legacyQuestion:r.question,choices:r.choices}:{})};}
export function makeBackup(state,ownerId){return validateBackup({app:BACKUP_APP,schemaVersion:2,ownerId,records:state.records.map(recordForBackup),learningEntries:state.learningEntries,lastTopicId:state.learningLastTopicId??null,exams:state.exams??[],cards:state.cards??[],simulados:normalizeAttempts(state.simulados)},ownerId);}
function newestById(a,b,time,completedFirst=false){const result=new Map(a.map(x=>[x.id,x]));for(const x of b){const old=result.get(x.id);if(!old||completedFirst&&x.completedAt&&!old.completedAt||!(completedFirst&&old.completedAt&&!x.completedAt)&&(x[time]>old[time]||x[time]===old[time]&&JSON.stringify(x)>JSON.stringify(old)))result.set(x.id,x);}return [...result.values()];}
function mergeCards(left,right){return newestById(left,right,'updatedAt');}
function mergeExams(left,right){const result=new Map(left.map(e=>[e.id,e]));for(const e of right){const old=result.get(e.id);if(!old){result.set(e.id,e);continue;}if(normalizeExamKind(old.kind)!==normalizeExamKind(e.kind)||old.moduleId!==e.moduleId||old.startedAt!==e.startedAt||JSON.stringify(old.questionIds)!==JSON.stringify(e.questionIds)||old.questionSnapshots&&e.questionSnapshots&&JSON.stringify(old.questionSnapshots)!==JSON.stringify(e.questionSnapshots))invalid();const questionSnapshots=old.questionSnapshots??e.questionSnapshots;if(old.completedAt||e.completedAt){const candidates=[old,e].filter(x=>x.completedAt).sort((a,b)=>a.completedAt-b.completedAt||JSON.stringify(a).localeCompare(JSON.stringify(b)));result.set(e.id,{...candidates[0],...(questionSnapshots?{questionSnapshots}:{})});}else{const latest=old.updatedAt>e.updatedAt?old:old.updatedAt<e.updatedAt?e:JSON.stringify(old)>JSON.stringify(e)?old:e;const earlier=latest===old?e:old;result.set(e.id,{...latest,answers:{...earlier.answers,...latest.answers},updatedAt:Math.max(old.updatedAt,e.updatedAt),...(questionSnapshots?{questionSnapshots}:{})});}}return [...result.values()];}
export function mergeBackups(left,right){
 const a=validateBackup(left),b=validateBackup(right,a.ownerId),records=new Map(a.records.map(r=>[r.id,r]));
 for(const r of b.records){const old=records.get(r.id);if(!old){records.set(r.id,r);continue;}const order=x=>x.completedAt??Number.MAX_SAFE_INTEGER;const best=order(old)<order(r)?old:order(r)<order(old)?r:JSON.stringify(old)<JSON.stringify(r)?old:r;const questionSnapshot=best.questionSnapshot??old.questionSnapshot??r.questionSnapshot;records.set(r.id,{...best,seenAt:Math.min(old.seenAt,r.seenAt),...(questionSnapshot?{questionSnapshot}:{})});}
 const learningEntries=newestById(a.learningEntries,b.learningEntries,'updatedAt');
 const last=[...learningEntries].sort((x,y)=>y.updatedAt-x.updatedAt||x.id.localeCompare(y.id))[0]?.id??a.lastTopicId??b.lastTopicId;
 return validateBackup({...a,records:[...records.values()],learningEntries,lastTopicId:last,exams:mergeExams(a.exams,b.exams),cards:mergeCards(a.cards,b.cards),simulados:mergeAttempts(a.simulados??[],b.simulados??[])});
}
export function hydrateRecords(backup,bank,examCatalog=null){const byId=new Map(bank.map(q=>[q.id,q])),examSnapshots=new Map(),ambiguousExamSnapshots=new Set();for(const snapshot of (backup.exams??[]).flatMap(exam=>exam.questionSnapshots??[])){const previous=examSnapshots.get(snapshot.id);if(previous&&JSON.stringify(previous)!==JSON.stringify(snapshot)){ambiguousExamSnapshots.add(snapshot.id);examSnapshots.delete(snapshot.id);}else if(!ambiguousExamSnapshots.has(snapshot.id))examSnapshots.set(snapshot.id,snapshot);}for(const e of backup.exams??[]){const ownIds=new Set((e.questionSnapshots??[]).map(snapshot=>snapshot.id));if(e.questionIds.some(id=>!byId.has(id)&&!ownIds.has(id)))throw new Error('Atualize o app para restaurar as provas deste backup.');const kind=normalizeExamKind(e.kind);if(examCatalog&&kind!=='legacy'){const allowed=examCatalog instanceof Map?examCatalog.get(e.moduleId):examCatalog[e.moduleId];const ids=allowed instanceof Set?allowed:new Set(allowed??[]);if(!allowed||!ids.size||e.questionIds.some(id=>!ids.has(id)))throw new Error('A prova não pertence ao módulo atual.');}}return backup.records.map(r=>{const q=r.questionSnapshot??(!ambiguousExamSnapshots.has(r.id)?examSnapshots.get(r.id):null)??byId.get(r.id)??r.legacyQuestion;if(!q)throw new Error('O backup contém questões de outra versão. Atualize o app antes de restaurar.');return{id:r.id,question:q,seenAt:r.seenAt,completedAt:r.completedAt,selectedAnswer:r.selectedAnswer,choices:q.alternatives?q.alternatives.map(a=>a.letter):r.choices,selectionMode:'content',learningContext:r.learningContext};});}
