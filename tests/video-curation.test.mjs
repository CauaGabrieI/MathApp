import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathVideoSeeds} from '../content/path-video-seeds.mjs';
import {curateLessonVideos,classifyVideoTitle,curationScore,CURATION_LIMITS} from '../content/video-curation.mjs';
import {normalizeVideoTitle} from '../public/video-topics.js';
import {roleLabel} from '../public/videos.js';

const read=file=>JSON.parse(fs.readFileSync(new URL('../'+file,import.meta.url)));
const path=read('public/learning-path.json');
const seeds=pathVideoSeeds(path,[...read('video-catalog.json'),...read('video-catalog-roadmap.json')]);
const {lessons,seeds:curatedSeeds}=curateLessonVideos(path,seeds);
const titles=id=>(lessons[id]??[]).map(v=>normalizeVideoTitle(v.title));

test('cada aula tem no máximo 1 principal, 3 complementares e 2 de aprofundamento, sem repetir vídeo',()=>{
 for(const [id,list] of Object.entries(lessons)){
  const count=role=>list.filter(v=>v.role===role).length;
  assert.ok(count('principal')<=CURATION_LIMITS.principal,id);
  assert.ok(count('complementar')<=CURATION_LIMITS.complementar,id);
  assert.ok(count('aprofundamento')<=CURATION_LIMITS.aprofundamento,id);
  assert.equal(new Set(list.map(v=>v.id)).size,list.length,id);
  if(count('principal'))assert.equal(list[0].role,'principal',id);
 }
});

test('shorts nunca entram e vídeos de vestibular militar ou desafio nunca são o principal',()=>{
 for(const [id,list] of Object.entries(lessons))for(const v of list){
  assert.ok(!classifyVideoTitle(v.title).short,id+' '+v.title);
  if(v.role==='principal')assert.ok(!classifyVideoTitle(v.title).advanced,id+' '+v.title);
 }
});

test('Sistema decimal não mostra fatores primos, e eles ficam em Números primos e fatoração',()=>{
 assert.ok(titles('math.m01.t01').length>0);
 assert.ok(titles('math.m01.t01').every(t=>!/fatores primos|conjuntos numericos/.test(t)),titles('math.m01.t01').join('\n'));
 assert.match(titles('math.m01.t01')[0],/sistema de numeracao decimal/);
 assert.ok(titles('math.m01.t09').some(t=>/fatores primos/.test(t)));
 assert.ok(titles('math.m01.t02').every(t=>!/fatoracao/.test(t)));
});

test('PA e termo geral começa por uma aula introdutória e não por soma dos termos',()=>{
 const list=lessons['math.m12.t02'];
 assert.match(normalizeVideoTitle(list[0].title),/progressao aritmetica/);
 assert.ok(list.filter(v=>v.role!=='aprofundamento').every(v=>!/soma dos termos/.test(normalizeVideoTitle(v.title))));
 assert.ok(titles('math.m12.t03').some(t=>/soma/.test(t)));
});

test('correções explícitas: razão de PA, escalas de temperatura e sistemas do 2º grau ficam fora',()=>{
 assert.ok(titles('math.m02.t01').every(t=>!/progress/.test(t)));
 assert.ok(titles('math.m02.t06').every(t=>!/temperatura/.test(t)));
 assert.ok(titles('math.m06.t08').every(t=>!/2o grau|segundo grau/.test(t)));
 assert.equal(curationScore('SISTEMAS DE EQUAÇÕES DO 2º GRAU',{id:'math.m06.t08',title:'Sistemas lineares 2x2'}),0);
});

test('a curadoria só restringe: nenhum ID sai do catálogo e todo vídeo curado continua ligado à aula',()=>{
 assert.equal(curatedSeeds.length,seeds.length);
 assert.deepEqual(curatedSeeds.map(s=>s.id),seeds.map(s=>s.id));
 for(const [lessonId,list] of Object.entries(lessons))for(const [rank,v] of list.entries()){
  assert.ok(curatedSeeds.some(s=>s.id===v.id&&s.lessonIds?.includes(lessonId)&&s.lessonRoles?.[lessonId]?.rank===rank&&s.lessonRoles[lessonId].role===v.role),lessonId+' '+v.id);
 }
 assert.ok(Object.keys(lessons).length>=170);
});

test('rótulos da interface: principal, complementar e aprofundamento',()=>{
 assert.equal(roleLabel({role:'principal'},2),'Comece por este');
 assert.equal(roleLabel({role:'complementar'},0),'Comece por este');
 assert.equal(roleLabel({role:'complementar'},1),'Complementar');
 assert.equal(roleLabel({role:'aprofundamento'},0),'Aprofundamento');
});

test('cobertura e relatório publicados estão em dia com a curadoria',()=>{
 execFileSync(process.execPath,['scripts/curate-lesson-videos.mjs','--check'],{cwd:new URL('..',import.meta.url)});
});
