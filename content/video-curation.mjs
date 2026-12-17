// Offline, title-based curation of the per-lesson video candidates.
//
// The catalog (video-catalog-roadmap.json) keeps every verified ID; this layer
// only decides, per lesson, which candidates are shown and in which role:
//   principal      – the first video to watch (one per lesson)
//   complementar   – alternative explanations / practice (up to 3)
//   aprofundamento – contest, olympiad or military-exam level (up to 2)
// A video whose title fits a sibling lesson better is moved there, shorts are
// dropped and duplicates collapse. Live availability is still checked at runtime.
import {scoreLessonVideo,matchesLessonVideo,VIDEO_LESSON_PROFILES} from '../public/lesson-topics.js';
import {normalizeVideoTitle,isVideoLesson} from '../public/video-topics.js';

export const CURATION_LIMITS=Object.freeze({principal:1,complementar:3,aprofundamento:2});

const SHORT=/#shorts?\b|\bshorts?\b/;
const HASHTAG=/#(?!0?1\b)[a-z]{3,}/;
const ADVANCED=/\b(?:ime|ita|afa|efomm|espcex|epcar|colegio naval|escola naval|militar(?:es)?|olimpiad[a-z]*|obmep|desafio|braba|cabulos[a-z]*|pedrada|nivel hard|dificilimo|impossivel)\b/;
const PRACTICE=/\b(?:exercicios?|questao|questoes|resolvid[ao]s?|lista)\b/;
const ENTRY=/\b(?:aula ?0?1|aula 1 de|introducao|o que (?:e|sao)|conceito|definicao|do zero|entenda|aprenda)\b/;
const SERIES_LATE=/\baula ?0?([2-9]|1\d)\b|\(aula ([2-9]) de/;
// Titles that list several unrelated subjects ("regra de 3, funções, PA, PG…") are revisions, not a lesson.
const isBroad=text=>(text.match(/,/g)?.length??0)>=2||/\btodos os assuntos|tudo de\b|revisao geral|aulao\b/.test(text);
const STOP=new Set(['que','com','uma','dos','das','por','sem','nos','nas','seu','sua','matematica','aula','basica','basico','simples','numeros','numero','como','para','sobre','entre','metodo','calculo']);
const stem=word=>word.replace(/(?:oes|aes|ais|eis|is|es|s)$/,'');

// Explicit corrections where a title legitimately matches the lesson's accept
// pattern but teaches the neighbouring concept. Keep each entry justified.
const LESSON_REJECT={
 // "Decomposição em fatores primos" is factorisation (t09), not place value;
 // set-theory overviews belong to number sets, not the decimal system.
 'math.m01.t01':text=>/fatores? primos|conjuntos numericos|racionais|irracionais/.test(text),
 // Factorisation "de números inteiros" is t09; rationals/irrationals overviews are number sets.
 'math.m01.t02':text=>/racionais e irracionais|fatoracao/.test(text),
 // Factorisation, divisors and divisibility of integers are m01.t07–t10, not sign rules.
 'math.m01.t11':text=>/fatora|divisor|divisibilidade|criterios/.test(text),
 // Videos only about the sum of terms belong to the PA/PG sum lessons.
 'math.m12.t02':text=>/soma dos termos|interpolacao|\bpa e pg\b|progressao geometrica/.test(text)&&!/termo geral/.test(text),
 'math.m12.t04':text=>/soma dos termos|infinit|\bpa e pg\b|progressao aritmetica/.test(text)&&!/termo geral/.test(text),
 // Girard relations for higher-degree polynomials go beyond sum/product of quadratic roots.
 'math.m07.t03':text=>/polinomi|maximo|minimo/.test(text),
 // "Razão" of a progression is a different concept from ratio/rate.
 'math.m02.t01':text=>/escala|progress|\bp ?a\b|\bp ?g\b|semelhanca/.test(text),
 // Temperature scales are physics, not map/model scales.
 'math.m02.t06':text=>/temperatura|calorimetr|termometr/.test(text),
 // 2x2 linear systems, not systems with a quadratic equation (m07.t05).
 'math.m06.t08':text=>/\b2 ?o? grau|segundo grau|quadratic/.test(text),
 // The general idea of function, not a specific family (m09/m10/m11).
 'math.m08.t01':text=>/afim|primeiro grau|\b[12] ?o? grau|segundo grau|quadratic|exponencial|logarit/.test(text),
 'math.m08.t05':text=>/\b2 ?o? grau|segundo grau|quadratic/.test(text),
 // Archimedes' area under a parabola is not concavity nor an optimisation problem.
 'math.m10.t01':text=>/\barea\b/.test(text),
 'math.m10.t06':text=>/calcular a area|quadratura|arquimedes/.test(text),
 // Vector addition in physics is an application, not the law of cosines lesson itself.
 'math.m15.t04':text=>/fisica|vetor/.test(text),
 // Angles between parallel lines cut by a transversal are m13.t02.
 'math.m17.t05':text=>/angulos/.test(text),
 // Statistical interpolation, not arithmetic interpolation in a PA.
 'math.m23.t04':text=>/progress|\bp ?a\b/.test(text),
 // Logic and set theory, not the number sets of m01.
 'math.m25.t07':text=>/numeric|naturais|inteiros/.test(text)
};
// Channels whose catalogue targets military/olympiad exams: still offered, but a
// regular explanation from another channel is preferred as the first video.
const CONTEST_CHANNELS=new Set(['UniversoMilitares']);

const stripNoise=title=>normalizeVideoTitle(title).replace(/[^a-z0-9#,\s]/g,' ').replace(/\s+/g,' ').trim();

export function classifyVideoTitle(title){
 const text=stripNoise(title);
 return {short:SHORT.test(text),hashtag:HASHTAG.test(text),advanced:ADVANCED.test(text),practice:PRACTICE.test(text),entry:ENTRY.test(text),late:SERIES_LATE.test(text),broad:isBroad(text)};
}

// Concept words of a lesson: its title plus the editorial search phrases.
function lessonWords(lesson){
 const profile=VIDEO_LESSON_PROFILES[lesson.id];
 const source=[lesson.title,lesson.videoTerms,...(profile?.queries??[])].filter(Boolean).join(' ');
 return [...new Set(normalizeVideoTitle(source).replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(word=>word.length>=3&&!STOP.has(word)).map(stem))];
}
// How many of the lesson's concept words the title names. Used to rank within a
// lesson and to decide which of two sibling lessons a shared video belongs to.
export function conceptOverlap(title,lesson){
 const words=new Set(normalizeVideoTitle(title).replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(Boolean).map(stem));
 return lessonWords(lesson).filter(word=>words.has(word)).length;
}
const fitScore=(title,lesson)=>{const base=scoreLessonVideo(title,lesson);return base>0?base+conceptOverlap(title,lesson)*4:0;};

function lessonContexts(path){
 const out=new Map();
 for(const module of path.modules??[]){
  const lessons=module.lessons??[];
  // Siblings are the lessons of the same curriculum module, even when the pack shows them in another module.
  const source=lesson=>lesson.sourceModuleId??module.id;
  for(const lesson of lessons)out.set(lesson.id,{id:lesson.id,title:lesson.title,videoTerms:lesson.videoTerms??lesson.title,moduleTitle:lesson.sourceModuleTitle??module.title,moduleId:source(lesson),siblings:(path.modules??[]).flatMap(m=>(m.lessons??[]).filter(item=>(item.sourceModuleId??m.id)===source(lesson))).map(item=>item.id)});
 }
 return out;
}

// Higher is better. Zero means the title does not belong to this lesson.
export function curationScore(title,lesson,channelHandle=''){
 if(!lesson||!title||!isVideoLesson(title))return 0;
 const text=stripNoise(title),kind=classifyVideoTitle(title);
 if(kind.short)return 0;
 if(LESSON_REJECT[lesson.id]?.(text))return 0;
 const fit=fitScore(title,lesson);
 if(fit<=0)return 0;
 let score=fit;
 if(kind.entry)score+=6;
 if(kind.late)score-=3;
 if(kind.practice)score-=4;
 if(kind.hashtag)score-=8;
 if(kind.broad)score-=10;
 if(kind.advanced)score-=12;
 if(CONTEST_CHANNELS.has(channelHandle))score-=6;
 return Math.max(1,score);
}

/**
 * @param {object} path  public/learning-path.json
 * @param {object[]} seeds catalog entries (with lessonIds, title, channelHandle)
 * @returns {{seeds:object[], lessons:Record<string,{id:string,role:string,score:number,title:string,channelHandle:string}[]>, report:object[]}}
 */
export function curateLessonVideos(path,seeds){
 const contexts=lessonContexts(path);
 const candidates=new Map(); // lessonId -> Map(videoId -> seed)
 for(const seed of seeds){
  // Only audited catalog entries (title verified with oEmbed) can be curated.
  if(!seed.lessonIds||!seed.title||!seed.verifiedAt)continue;
  for(const lessonId of seed.lessonIds){
   if(!contexts.has(lessonId))continue;
   const bucket=candidates.get(lessonId)??new Map();
   if(!bucket.has(seed.id))bucket.set(seed.id,seed);
   candidates.set(lessonId,bucket);
  }
 }
 // Lessons with no linked candidate (for example, lessons added to the path
 // later) search the whole catalog by title, with the same scoring.
 for(const [lessonId,context] of contexts){
  const linked=candidates.get(lessonId);
  if(linked&&[...linked.values()].some(seed=>curationScore(seed.title,context,seed.channelHandle)>0))continue;
  const bucket=linked??new Map();
  for(const seed of seeds){
   if(!seed.title||!seed.verifiedAt||bucket.has(seed.id))continue;
   if(curationScore(seed.title,context,seed.channelHandle)>0)bucket.set(seed.id,seed);
  }
  if(bucket.size)candidates.set(lessonId,bucket);
 }
 const lessons={},report=[];
 // Pre-pass: when a sibling lesson fits a video strictly better, the sibling
 // also receives it, and here it is demoted: it can only fill the remaining
 // slots after this lesson's own videos and never becomes the principal one.
 const demoted=new Map(); // lessonId -> Set(videoId)
 for(const [lessonId,bucket] of [...candidates]){
  const context=contexts.get(lessonId);
  for(const seed of [...bucket.values()]){
   const own=curationScore(seed.title,context,seed.channelHandle)?fitScore(seed.title,context):0;
   const better=context.siblings.filter(id=>id!==lessonId).map(id=>({id,score:fitScore(seed.title,contexts.get(id))})).filter(item=>item.score>own&&curationScore(seed.title,contexts.get(item.id),seed.channelHandle)>0).sort((a,b)=>b.score-a.score)[0];
   if(!better)continue;
   const set=demoted.get(lessonId)??new Set();set.add(seed.id);demoted.set(lessonId,set);
   const target=candidates.get(better.id)??new Map();
   if(!target.has(seed.id))target.set(seed.id,seed);
   candidates.set(better.id,target);
   report.push({lessonId,videoId:seed.id,title:seed.title,action:'shared',reason:'combina mais com '+better.id,target:better.id});
  }
 }
 for(const [lessonId,context] of contexts){
  const bucket=candidates.get(lessonId);
  if(!bucket)continue;
  const scored=[];
  for(const seed of bucket.values()){
   const own=curationScore(seed.title,context,seed.channelHandle);
   if(!own){report.push({lessonId,videoId:seed.id,title:seed.title,action:'removed',reason:classifyVideoTitle(seed.title).short?'short (vídeo curto)':'não corresponde à aula'});continue;}
   scored.push({seed,score:own,kind:classifyVideoTitle(seed.title),demoted:demoted.get(lessonId)?.has(seed.id)??false});
  }
  // Deterministic order: score, then entry videos, then title and id.
  scored.sort((a,b)=>Number(a.demoted)-Number(b.demoted)||b.score-a.score||Number(b.kind.entry)-Number(a.kind.entry)||a.seed.title.localeCompare(b.seed.title)||a.seed.id.localeCompare(b.seed.id));
  const regular=scored.filter(item=>!item.kind.advanced),advanced=scored.filter(item=>item.kind.advanced);
  const picks=[];
  // Principal: best regular explanation (not a problem list); fall back to the best regular one.
  // An advanced (contest-level) video never becomes principal.
  const own=regular.filter(item=>!item.demoted);
  const principal=own.find(item=>!item.kind.practice&&!item.kind.hashtag&&!item.kind.broad)??own.find(item=>!item.kind.broad)??regular.find(item=>!item.kind.broad)??null;
  if(principal)picks.push({...principal,role:'principal'});
  // Complementar: other channels first for variety, then by score.
  const rest=regular.filter(item=>item!==principal&&(!item.kind.broad||principal===null)),seen=new Set(principal?[principal.seed.channelHandle]:[]),diverse=[];
  for(const item of rest)if(!seen.has(item.seed.channelHandle)){seen.add(item.seed.channelHandle);diverse.push(item);}
  for(const item of rest)if(!diverse.includes(item))diverse.push(item);
  diverse.slice(0,CURATION_LIMITS.complementar).forEach(item=>picks.push({...item,role:'complementar'}));
  advanced.slice(0,CURATION_LIMITS.aprofundamento).forEach(item=>picks.push({...item,role:'aprofundamento'}));
  for(const item of scored)if(!picks.some(pick=>pick.seed.id===item.seed.id))report.push({lessonId,videoId:item.seed.id,title:item.seed.title,action:'trimmed',reason:'acima do limite de vídeos por aula'});
  if(picks.length)lessons[lessonId]=picks.map(pick=>({id:pick.seed.id,role:pick.role,score:pick.score,title:pick.seed.title,channelHandle:pick.seed.channelHandle}));
 }
 // Rewrite seeds: lessonIds keep only the lessons that curated the video, plus
 // non-curriculum IDs (archived roadmap lessons) untouched.
 const curatedBy=new Map();
 for(const [lessonId,list] of Object.entries(lessons))list.forEach((item,rank)=>{const entry=curatedBy.get(item.id)??{};entry[lessonId]={role:item.role,rank};curatedBy.set(item.id,entry);});
 const outSeeds=seeds.map(seed=>{
  const curated=curatedBy.get(seed.id)??{};
  if(!seed.lessonIds&&!Object.keys(curated).length)return seed;
  // Archived roadmap IDs stay; curriculum IDs become exactly the curated lessons
  // (a video shared with a sibling lesson is linked to it here).
  const lessonIds=[...new Set([...(seed.lessonIds??[]).filter(id=>!contexts.has(id)),...Object.keys(curated)])];
  return {...seed,lessonIds,lessonRoles:curated};
 });
 return {seeds:outSeeds,lessons,report};
}

export {matchesLessonVideo};
