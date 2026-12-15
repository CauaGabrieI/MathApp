import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseSubjectMarkdown,createSubjectPath,mergeSubjectPaths} from '../content/subject-path.mjs';
import {SUBJECTS,validateSubjects} from '../content/subjects/index.mjs';
import {validateRoadmap,journeyProgress,SUBJECT_LESSON_ID,subjectOf} from '../public/journey-model.js';
import {validateBackup,BACKUP_APP} from '../public/backup-model.js';
import {videoCategories,videoLessons} from '../public/video-categories.js';
import {learningLesson} from '../public/lesson-topics.js';
import {channelsForSubject,VIDEO_CHANNELS} from '../public/video-topics.js';
import {recommendVideos} from '../video-service.js';

const read=file=>fs.readFileSync(new URL('../'+file,import.meta.url),'utf8');
const mathPath=JSON.parse(read('public/learning-path.json'));
const physics={id:'fis',title:'Física',description:'Movimento e forças.',builder:'markdown',curriculumFile:'tests/fixtures/subjects/fisica.md'};
const extra=createSubjectPath(physics,read(physics.curriculumFile),{order:0});
const merged=mergeSubjectPaths(mathPath,[extra]);

test('o registro de matérias tem só a Matemática publicada e valida IDs novos',()=>{
 assert.deepEqual(validateSubjects(SUBJECTS).map(s=>s.id),['math']);
 assert.ok(validateSubjects([...SUBJECTS,physics]));
 assert.throws(()=>validateSubjects([...SUBJECTS,{...physics,id:'roadmap'}]),/inválido/);
 assert.throws(()=>validateSubjects([...SUBJECTS,physics,physics]),/duplicada/);
 assert.throws(()=>validateSubjects([physics]),/Matemática/);
});

test('o Markdown de outra matéria vira módulos e aulas com IDs próprios e pré-requisitos',()=>{
 assert.equal(parseSubjectMarkdown(read(physics.curriculumFile)).length,2);
 assert.deepEqual(extra.modules.map(m=>m.id),['fis.m01','fis.m02']);
 assert.deepEqual(extra.modules[1].lessons.map(l=>l.id),['fis.m02.t01','fis.m02.t02','fis.m02.t03']);
 assert.deepEqual(extra.modules[1].prerequisiteIds,['fis.m01']);
 assert.deepEqual(extra.modules[0].prerequisiteIds,[]);
 assert.equal(extra.stage.id,'stage.fis');
 assert.equal(extra.stage.subjectId,'fis');
 for(const lesson of extra.modules.flatMap(m=>m.lessons)){assert.match(lesson.id,SUBJECT_LESSON_ID);assert.equal(subjectOf(lesson.id),'fis');}
 assert.throws(()=>parseSubjectMarkdown('### [Básico] 01. A\n- [ ] x\n### [Básico] 01. B\n- [ ] y'),/repetido/);
 assert.throws(()=>parseSubjectMarkdown('### [Básico] 01. Vazio\n'),/sem aulas/);
});

test('IDs de aulas continuam estáveis quando a ordem do Markdown muda',()=>{
 const reordered=read(physics.curriculumFile).replace('- [ ] Leis de Newton\n- [ ] Força de atrito','- [ ] Força de atrito\n- [ ] Leis de Newton');
 const again=createSubjectPath(physics,reordered,{order:0,previous:merged});
 const ids=Object.fromEntries(again.modules[1].lessons.map(l=>[l.title,l.id]));
 assert.equal(ids['Leis de Newton'],'fis.m02.t01');
 assert.equal(ids['Força de atrito'],'fis.m02.t02');
});

test('a trilha com duas matérias é válida e não altera a Matemática',()=>{
 assert.equal(validateRoadmap(merged),true);
 assert.deepEqual(merged.stages.map(s=>s.id),['stage.math','stage.fis']);
 assert.deepEqual(merged.stages.map(s=>s.order),[1,2]);
 assert.deepEqual(merged.modules.slice(0,mathPath.modules.length),mathPath.modules);
 assert.deepEqual(merged.stages[0],mathPath.stages[0]);
});

test('progresso e backup ficam separados por matéria',()=>{
 const now=Date.now(),entry=id=>({id,studied:true,startedAt:now-10,studiedAt:now-5,updatedAt:now-5});
 const progress=journeyProgress(merged,[entry('fis.m01.t01'),entry('fis.m01.t02')]);
 const row=id=>progress.modules.find(m=>m.id===id);
 assert.equal(row('fis.m01').lessonStates['fis.m01.t01'],'completed');
 assert.equal(row('math.m01').completed,0);
 const backup={app:BACKUP_APP,schemaVersion:2,ownerId:1,records:[],learningEntries:[entry('fis.m01.t01'),entry('math.m01.t01')],lastTopicId:'fis.m02.t03',exams:[],cards:[]};
 const valid=validateBackup(backup,1);
 assert.deepEqual(valid.learningEntries.map(e=>e.id),['fis.m01.t01','math.m01.t01']);
 assert.throws(()=>validateBackup({...backup,lastTopicId:'roadmap.m01.t01'},1));
});

test('videoaulas: a matéria nova aparece como grupo próprio e usa só os canais dela',async()=>{
 const groups=videoCategories(merged);
 const group=groups.find(g=>g.id==='subject-fis');
 assert.equal(group.label,'Física');
 assert.deepEqual(group.moduleIds,['fis.m01','fis.m02']);
 assert.ok(!groups.some(g=>g.id==='other-subjects'));
 assert.deepEqual(videoLessons(merged,'fis.m02').map(l=>l.id),['fis.m02.t01','fis.m02.t02','fis.m02.t03']);
 const lesson=learningLesson(merged,'fis.m01.t01');
 assert.equal(lesson.topic,'general');
 assert.equal(channelsForSubject('math').length,VIDEO_CHANNELS.length);
 assert.deepEqual(channelsForSubject('fis'),[]);
 let calls=0;
 const videos=await recommendVideos('general','all',{fetchImpl:async()=>{calls++;return new Response('',{status:404});},seedVideos:[],lesson,useCache:false});
 assert.deepEqual(videos,[]);
 assert.equal(calls,0,'sem canais cadastrados para Física, nenhum canal de Matemática é consultado');
});
