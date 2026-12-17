// Simulados cronometrados: tentativas guardadas na meta 'learning.simulados'.
// As questões vêm do ENEM (API) e do banco de exercícios das aulas, sorteadas por tentativa.
// O tempo corre por prazo (deadline): se o aluno sai do app, o relógio continua,
// como numa prova de verdade; ao voltar depois do prazo, a tentativa é entregue.
export const SIMULADO_META_KEY='learning.simulados';
export const MAX_ATTEMPTS=120;
const SIM_ID=/^simulado\.[a-z0-9-]{1,40}$/,ATTEMPT_ID=/^sim:[a-zA-Z0-9-]{10,80}$/,QUESTION_ID=/^(enemdev:\d{4}:\d{1,3}|enemhub:[a-zA-Z0-9-]{1,100}|equacao:[a-z][a-z0-9]{1,15}\.m\d{2}\.(?:l|t)\d{2}:[1-4]|equacao:[a-z][a-z0-9]{1,15}\.m\d{2}\.t\d{2}:v\d{1,3}:\d{2})$/,LETTER=/^[A-E]$/;
const stamp=v=>Number.isSafeInteger(v)&&v>0;

export function normalizeAttempt(a){
 if(!a||!ATTEMPT_ID.test(a.id)||!SIM_ID.test(a.simuladoId)||!Array.isArray(a.questionIds)||!a.questionIds.length||a.questionIds.length>40||a.questionIds.some(id=>!QUESTION_ID.test(id))||new Set(a.questionIds).size!==a.questionIds.length)throw new Error('Tentativa de simulado inválida.');
 if(!stamp(a.startedAt)||!stamp(a.deadline)||a.deadline<=a.startedAt||a.deadline-a.startedAt>4*3600000||!stamp(a.updatedAt??a.startedAt)||a.completedAt!==null&&(!stamp(a.completedAt)||a.completedAt<a.startedAt))throw new Error('Tentativa de simulado inválida.');
 const answers=a.answers&&typeof a.answers==='object'?a.answers:{};
 const clean={};for(const [id,letter] of Object.entries(answers)){if(!a.questionIds.includes(id)||!LETTER.test(letter))throw new Error('Tentativa de simulado inválida.');clean[id]=letter;}
 const position=Number.isSafeInteger(a.position)&&a.position>=0&&a.position<a.questionIds.length?a.position:0;
 return {id:a.id,simuladoId:a.simuladoId,questionIds:[...a.questionIds],answers:Object.fromEntries(Object.entries(clean).sort()),position,startedAt:a.startedAt,deadline:a.deadline,updatedAt:a.updatedAt??a.startedAt,completedAt:a.completedAt,timedOut:a.timedOut===true};
}
// Lista guardada: descarta o que não valida (nunca derruba o app) e limita o tamanho.
export function normalizeAttempts(value){const seen=new Set(),out=[];for(const row of Array.isArray(value)?value:[]){try{const a=normalizeAttempt(row);if(!seen.has(a.id)){seen.add(a.id);out.push(a);}}catch{}}return out.sort((x,y)=>x.startedAt-y.startedAt).slice(-MAX_ATTEMPTS);}
// Backup: mesma regra, mas um item inválido invalida o arquivo, como nas provas.
export function validateAttempts(value){if(value===undefined)return [];if(!Array.isArray(value)||value.length>MAX_ATTEMPTS)throw new Error('invalid');const ids=new Set();return value.map(row=>{const a=normalizeAttempt(row);if(ids.has(a.id))throw new Error('invalid');ids.add(a.id);return a;}).sort((x,y)=>x.id.localeCompare(y.id));}
// Junta duas listas: a entregue vence a em andamento; entre iguais, a mais recente.
export function mergeAttempts(left,right){const map=new Map();for(const a of [...left,...right]){const old=map.get(a.id);if(!old||rank(a)>rank(old))map.set(a.id,a);}return [...map.values()].sort((x,y)=>x.startedAt-y.startedAt).slice(-MAX_ATTEMPTS).sort((x,y)=>x.id.localeCompare(y.id));}
const rank=a=>(a.completedAt?2e15:0)+a.updatedAt;

export function startAttempt(simulado,now,id,questionIds){return normalizeAttempt({id,simuladoId:simulado.id,questionIds,answers:{},position:0,startedAt:now,deadline:now+simulado.minutes*60000,updatedAt:now,completedAt:null});}
export const activeAttempt=(attempts,simuladoId)=>attempts.filter(a=>a.simuladoId===simuladoId&&!a.completedAt).sort((x,y)=>y.startedAt-x.startedAt)[0]??null;
export const latestCompleted=(attempts,simuladoId)=>attempts.filter(a=>a.simuladoId===simuladoId&&a.completedAt).sort((x,y)=>y.completedAt-x.completedAt)[0]??null;
export const remainingMs=(a,now)=>a.completedAt?0:Math.max(0,a.deadline-now);
export function expire(a,now){return !a.completedAt&&now>=a.deadline?{...a,completedAt:a.deadline,updatedAt:a.deadline,timedOut:true}:a;}
export function answer(a,questionId,letter,now){if(a.completedAt||now>=a.deadline||!a.questionIds.includes(questionId)||!LETTER.test(letter))return a;return {...a,answers:{...a.answers,[questionId]:letter},updatedAt:now};}
export function goTo(a,position,now){if(a.completedAt)return a;return {...a,position:Math.max(0,Math.min(a.questionIds.length-1,position)),updatedAt:now};}
export function finish(a,now){if(a.completedAt)return a;const end=Math.min(now,a.deadline);return {...a,completedAt:end,updatedAt:end,timedOut:now>=a.deadline};}
export function score(a,bankById){
 let correct=0,available=0;for(const id of a.questionIds){const q=bankById.get(id);if(!q)continue;available++;if(a.answers[id]===q.answer)correct++;}
 const total=a.questionIds.length,answered=Object.keys(a.answers).length;
 return {correct,total,available,answered,blank:total-answered,percent:available?Math.round(correct/available*100):null,usedMs:Math.max(0,(a.completedAt??a.updatedAt)-a.startedAt)};
}
export function formatClock(ms){const s=Math.ceil(Math.max(0,ms)/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60,pad=n=>String(n).padStart(2,'0');return h?`${h}:${pad(m)}:${pad(r)}`:`${pad(m)}:${pad(r)}`;}
export function durationLabel(ms){const min=Math.round(ms/60000);if(min<1)return 'menos de 1 min';const h=Math.floor(min/60),m=min%60;return h?(m?`${h} h ${m} min`:`${h} h`):`${m} min`;}

// Questões possíveis de um simulado: as das aulas dos módulos dele que existem no banco.
export function poolFor(simulado,roadmap,bankById){
 const modules=new Set(simulado.moduleIds),seen=new Set(),pool=[];
 for(const m of roadmap?.modules??[]){if(!modules.has(m.id))continue;for(const lesson of m.lessons??[])for(const id of lesson.questionIds??[]){const q=bankById.get(id);if(!q||seen.has(id)||!QUESTION_ID.test(id))continue;if(!q.alternatives?.some(a=>a.letter===q.answer))continue;seen.add(id);pool.push({id,moduleId:m.id,source:id.startsWith('equacao:')?'bank':'enem',level:q.level});}}
 return pool;
}
const shuffle=(list,random)=>{const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
// Espalha pelos módulos (um de cada por vez) e evita repetir questões de tentativas anteriores.
function spread(candidates,count,used,random){
 const fresh=candidates.filter(c=>!used.has(c.id)),rest=candidates.filter(c=>used.has(c.id)),picked=[];
 for(const group of [fresh,rest]){const byModule=new Map();for(const c of shuffle(group,random))(byModule.get(c.moduleId)??byModule.set(c.moduleId,[]).get(c.moduleId)).push(c);const queues=shuffle([...byModule.values()],random);while(picked.length<count&&queues.some(q=>q.length))for(const q of queues){if(picked.length>=count)break;if(q.length)picked.push(q.shift());}}
 return picked;
}
export function pickQuestions(simulado,pool,usedIds=new Set(),random=Math.random){
 const bank=pool.filter(c=>c.source==='bank'),preferred=simulado.hard?bank.filter(c=>c.level!=='EASY'):bank,bankPool=preferred.length>=simulado.count?preferred:bank;
 const enem=pool.filter(c=>c.source==='enem'),enemCount=Math.min(enem.length,Math.round(simulado.count*(simulado.enemShare??0)));
 const fromEnem=spread(enem,enemCount,usedIds,random),fromBank=spread(bankPool,simulado.count-fromEnem.length,usedIds,random);
 let picked=[...fromEnem,...fromBank];
 if(picked.length<simulado.count){const ids=new Set(picked.map(c=>c.id));picked=[...picked,...spread(enem.filter(c=>!ids.has(c.id)),simulado.count-picked.length,usedIds,random)];}
 return shuffle(picked,random).map(c=>c.id);
}
