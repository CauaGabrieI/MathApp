import test from 'node:test';
import {LESSON_TOTAL, CURRICULUM_MODULES, ADVANCED_MODULES} from './expected-counts.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {VIDEO_MODULE_GROUPS,defaultVideoSelection,isValidVideoSelection,videoCategories,videoLessons,videoModules,videoSelection} from '../public/video-categories.js';

const path=JSON.parse(fs.readFileSync('public/learning-path.json','utf8'));
const curriculum={modules:Array.from({length:25},(_,index)=>{const n=String(index+1).padStart(2,'0');return{id:`math.m${n}`,order:index+1,title:`Módulo ${n}`,lessons:[{id:`math.m${n}.t01`,order:1,title:'Introdução'},{id:`math.m${n}.t02`,order:2,title:'Aplicações'}]};})};

test('categorias seguem os níveis do pack e cobrem cada módulo com aulas uma vez, sem os módulos "Em breve"',()=>{
 const categories=videoCategories(path);
 assert.deepEqual(categories.map(group=>group.label),['Nível 1 · Base','Nível 2 · Fundamental','Nível 3 · Médio','Nível 4 · Avançado']);
 const withLessons=path.modules.filter(module=>module.lessons.length).map(module=>module.id);
 assert.deepEqual(categories.flatMap(group=>group.modules).map(module=>module.id),[...path.modules].sort((a,b)=>a.displayOrder-b.displayOrder).map(module=>module.id).filter(id=>withLessons.includes(id)));
 assert.deepEqual(videoModules(path).map(module=>module.id).sort(),[...withLessons].sort());
 // Os módulos sintéticos de antes do pack continuam acessíveis num grupo genérico.
 const old=videoCategories(curriculum);
 assert.deepEqual(old.flatMap(group=>group.modules).map(module=>module.id).sort(),curriculum.modules.map(module=>module.id).sort());
});

test('seleção de módulo e aula valida IDs e usa a primeira aula como padrão',()=>{
 assert.deepEqual(defaultVideoSelection(path),{moduleId:'math.m01',lessonId:path.modules[0].lessons[0].id});
 assert.equal(isValidVideoSelection(path,'math.m02','math.m03.t02'),true);
 assert.equal(isValidVideoSelection(path,'math.m02','math.m04.t01'),false);
 assert.deepEqual(videoSelection(path,'math.m02','math.m03.t02'),{moduleId:'math.m02',lessonId:'math.m03.t02'});
 assert.deepEqual(videoSelection(path,'math.m99',''),{moduleId:'math.m01',lessonId:path.modules[0].lessons[0].id});
 assert.deepEqual(videoLessons(path,'math.m01').map(lesson=>lesson.id),['math.m01.t01','math.m01.t05','math.m01.t06']);
});

test("novos módulos do currículo continuam acessíveis sem uma categoria editorial",()=>{
 const added={id:"math.m90",title:"Novo módulo",lessons:[{id:"math.m90.t01",title:"Nova aula"}]};
 const categories=videoCategories({modules:[...path.modules,added]});
 assert.equal(categories.at(-1).label,"Outros assuntos");
 assert.deepEqual(categories.at(-1).modules,[added]);
});
