import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MODULE01_LESSONS} from '../content/review/module01.mjs';
import {LESSON_CONTENT} from '../content/lessons/index.mjs';
import {validateLessonCandidate} from '../content/lesson-schema.mjs';
import {approvedExercises} from '../content/pedagogy-exercises.mjs';
import {createLearningPath} from '../content/learning-path.mjs';
import {createRoadmap} from '../content/roadmap.mjs';
import {orderedLessons,validateRoadmap,nextLesson,journeyProgress,examResult,examQuestion} from '../public/journey-model.js';
import {parseMathMarkdown,buildCurriculum} from '../scripts/import-curriculum.mjs';
const read = file => JSON.parse(fs.readFileSync(file,'utf8'));
const curriculum=read('public/curriculum.json'),legacy=createRoadmap().roadmap,index=read('public/curriculum-index.json');
const generate=options=>createLearningPath(curriculum,legacy,index,{theoryCandidates:LESSON_CONTENT,...options}).path;

test('o conteúdo autoral é completo, variado e publicado direto, com a teoria fora dos exercícios',()=>{
 const ids=new Set(curriculum.modules.flatMap(m=>m.topics.map(t=>t.id))),all=Object.values(LESSON_CONTENT);
 assert.equal(Object.keys(MODULE01_LESSONS).length,10);
 for(const l of all)assert.equal(validateLessonCandidate(l,ids),true);
 const prod=generate(),withTheory=prod.modules.flatMap(m=>m.lessons).filter(l=>l.theory);
 assert.equal(withTheory.length,all.length);
 assert.ok(withTheory.every(l=>!l.theory.exercises));
 assert.ok(all.every(l=>l.reviewStatus==='published'&&l.exercises.every(e=>e.reviewStatus==='published')));
 const published=read('public/study-bank.json'),bankIds=new Set(published.map(p=>p.id));
 assert.ok(all.flatMap(l=>l.exercises).every(q=>bankIds.has(q.id)));
 const draft=structuredClone(LESSON_CONTENT['math.m01.t11']);draft.reviewStatus='draft';
 assert.equal(approvedExercises({[draft.id]:draft},curriculum).length,0,'rascunhos não entram no banco');
 const invalid=structuredClone(all[0]);invalid.exercises[0].choices[1]=invalid.exercises[0].choices[0];
 assert.throws(()=>validateLessonCandidate(invalid,ids),/alternativas/);
 const equivalent=structuredClone(MODULE01_LESSONS['math.m01.t03']);
 equivalent.exercises[2].choices[3]='30/45';
 assert.throws(()=>validateLessonCandidate(equivalent,ids),/equivalentes/,'2/3 e 30/45 não podem ser opções distintas neste item');
 const decimal=structuredClone(MODULE01_LESSONS['math.m01.t04']);
 decimal.exercises[0].choices[2]='4,70';
 assert.throws(()=>validateLessonCandidate(decimal,ids),/equivalentes/,'4,7 e 4,70 não devem duplicar um distrator');
});

test('ordem editorial muda sem perder IDs, ordem do Markdown nem conclusão; frações vêm após a aritmética',()=>{
 const path=generate(),m=path.modules[0],byId=id=>path.modules.find(row=>row.id===id);
 // As aulas do antigo módulo 01 continuam com os mesmos IDs, agora espalhadas pelos módulos 1 a 4 e 13 do pack.
 const fromM01=path.modules.flatMap(row=>orderedLessons(row)).filter(l=>l.id.startsWith('math.m01.'));
 assert.deepEqual(fromM01.map(l=>l.order),[1,5,6,7,8,9,10,3,12,4,13,2,11,14,15]);
 assert.deepEqual(orderedLessons(m).map(l=>l.id),['math.m01.t01','math.m01.t05','math.m01.t06']);
 assert.deepEqual(orderedLessons(byId('math.m07')).map(l=>l.order),[1,4,2,3,5,7]);
 assert.ok(byId('math.m27').displayOrder>byId('math.m01').displayOrder,'frações depois da aritmética');
 assert.equal(nextLesson(path,[{id:'math.m01.t01',studied:true}]).id,'math.m01.t05');
 assert.equal(validateRoadmap(path),true);
 const entries=m.lessons.map(l=>({id:l.id,studied:true,startedAt:1}));
 assert.equal(journeyProgress(path,entries).modules[0].learned,true);
 const again=buildCurriculum(parseMathMarkdown(fs.readFileSync('content/math-curriculum.md','utf8')),curriculum);
 assert.deepEqual(again.modules.flatMap(m=>m.topics.map(l=>l.id)),curriculum.modules.flatMap(m=>m.topics.map(l=>l.id)));
});

test('associação indevida é removida da aula e conservada somente para tentativas antigas',()=>{
 const path=generate(),m=path.modules[0];
 for(const l of ['math.m01.t01','math.m01.t02'].map(id=>path.modules.flatMap(row=>row.lessons).find(row=>row.id===id))){
  assert.equal(l.resources.length,0);assert.ok(l.questionIds.every(id=>id.startsWith(`equacao:${l.id}:`)));
  assert.doesNotMatch(JSON.stringify(l),/irracional|dízima|√2/);
 }
 assert.equal(m.historicalQuestionIds.length,4);
 assert.ok(m.historicalQuestionIds.every(id=>!m.lessons.flatMap(l=>l.questionIds).includes(id)));
 assert.deepEqual(path.archiveModules.map(({archived,...m})=>m),legacy.modules);
});

test('dependências são conceituais e recomendações livres, com referências inexistentes/cíclicas rejeitadas',()=>{
 const path=generate();
 const byId=id=>path.modules.find(row=>row.id===id);
 assert.deepEqual(byId('math.m19').prerequisiteIds,['math.m01']);
 assert.deepEqual(byId('math.m21').prerequisiteIds,['math.m02','math.m11','math.m12']);
 assert.deepEqual(byId('math.m20').prerequisiteIds,['math.m18','math.m19']);
 assert.equal(path.prerequisitePolicy,'recommended');
 const cyclic=structuredClone(path);cyclic.modules[0].lessons[0].prerequisiteIds=['math.m01.t05'];
 assert.throws(()=>validateRoadmap(cyclic),/Ciclo/);
 const missing=structuredClone(path);missing.modules[0].lessons[0].prerequisiteIds=['math.m99.t99'];
 assert.throws(()=>validateRoadmap(missing),/inexistente/);
});

test('resultado e revisão de prova usam snapshot mesmo após mudar o banco',()=>{
 const old={id:'enemdev:2024:1',answer:'B',statement:'Conteúdo usado'},current={...old,answer:'A',statement:'Outro conteúdo'};
 const exam={questionIds:[old.id],answers:{[old.id]:'B'},questionSnapshots:[old]};
 assert.equal(examResult(exam,[current]).percent,100);
 assert.equal(examQuestion(exam,old.id,[current]).statement,'Conteúdo usado');
 assert.equal(examResult({...exam,questionSnapshots:undefined},[old]).percent,100,'provas sem snapshot continuam legíveis');
 assert.equal(examResult({...exam,questionSnapshots:undefined},[]).percent,null,'não atribuir erro ou nota inventada a um gabarito histórico ausente');
 assert.equal(examResult({...exam,questionSnapshots:undefined},[]).unavailable,1);
});

test('somente aula e item publicados são adaptados ao motor atual',()=>{
 const lesson=structuredClone(MODULE01_LESSONS['math.m01.t01']);
 lesson.reviewStatus='editorial_review_pending_human';
 assert.equal(approvedExercises({[lesson.id]:lesson},curriculum).length,0);
 lesson.reviewStatus='published';lesson.exercises.slice(1).forEach(e=>{e.reviewStatus='draft';});
 const bank=approvedExercises({[lesson.id]:lesson},curriculum);
 assert.equal(bank.length,1);assert.equal(bank[0].id,lesson.exercises[0].id);
 assert.equal(bank[0].alternatives.find(a=>a.letter===bank[0].answer).text,lesson.exercises[0].correctAnswer);
 assert.equal(bank[0].learning.lessonId,lesson.id);
 assert.ok(bank[0].explanation.includes(lesson.exercises[0].solutionSteps[0]));
 // Content approved by a person before v3 still counts as published.
 const legacy=structuredClone(MODULE01_LESSONS['math.m01.t01']),approval={reviewStatus:'approved',reviewedBy:'fixture-only',reviewedAt:'2026-01-01T00:00:00Z'};
 Object.assign(legacy,approval);legacy.exercises.forEach(e=>Object.assign(e,approval));
 assert.equal(approvedExercises({[legacy.id]:legacy},curriculum).length,legacy.exercises.length);
});
