import test from 'node:test';
import {LESSON_TOTAL, CURRICULUM_MODULES, ADVANCED_MODULES} from './expected-counts.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';

class FakeElement{
 constructor(id=''){this.id=id;this.innerHTML='';this.listeners={};this.open=false;this.hidden=false;this.isConnected=true;this.classList={add(){},remove(){}};this.focused=false;}
 addEventListener(type,fn){(this.listeners[type]??=[]).push(fn);}
 dispatch(type,event={target:this}){for(const fn of this.listeners[type]??[])fn({...event,type,target:this});}
 focus(){this.focused=true;globalThis.document.activeElement=this;}
 contains(node){return Boolean(node&&node===this);}
 querySelector(selector){if(selector==='.journey-heading h1'){this.heading??=new FakeElement('journey-heading');return this.heading;}if(selector==='#journey-search'){this.search??=new FakeElement('journey-search');return this.search;}if(selector==='#journey-path'){this.path??=new FakeElement('journey-path');return this.path;}return null;}
 querySelectorAll(){return[];}
 setSelectionRange(){}
}

test('home e tela de matéria renderizam separadamente e salvam busca por matéria',async()=>{
 const previousDocument=globalThis.document,previousWindow=globalThis.window;
 const root=new FakeElement('learning-root'),dialog=new FakeElement('learning-dialog'),content=new FakeElement('learning-dialog-content');
 const elements={'learning-root':root,'learning-dialog':dialog,'learning-dialog-content':content};
 let saved;
 globalThis.document={activeElement:null,querySelector(selector){return elements[selector.slice(1)]??root.querySelector(selector);},getElementById(){return null;}};
 globalThis.window={scrollY:0,scrollTo(){}};
 try{
  const base=JSON.parse(fs.readFileSync('public/learning-path.json','utf8'));
  // Simula um módulo ainda sem aulas ("Em breve"), mesmo quando todos já têm conteúdo.
  const modules=base.modules.map(m=>m.id==='math.m43'?{...m,lessons:[],comingSoon:true}:m);
  const roadmap={...base,modules,stages:[{id:'stage.one',title:'Base',description:'Primeira matéria',order:1,moduleIds:base.modules.slice(0,13).map(m=>m.id)},{id:'stage.two',title:'Aplicações',description:'Segunda matéria',order:2,moduleIds:base.modules.slice(13).map(m=>m.id)}]};
  const {initJourney,loadJourney}=await import('../public/journey-ui.js?subjects-ui-test');
  initJourney({loadRoadmap:async()=>roadmap,state:()=>({learningEntries:[],exams:[],learningFilters:{},bank:[]}),saveView:async value=>{saved=value;},navigate(){},toast(){}});
  await loadJourney(null);
  assert.match(root.innerHTML,/data-journey-subject="stage\.one"/);
  assert.match(root.innerHTML,/data-journey-subject="stage\.two"/);
  await loadJourney('stage.two');
  assert.match(root.innerHTML,/Aplicações/);
  assert.doesNotMatch(root.innerHTML,/data-path-stage/);
  const list=root.querySelector('#journey-path').innerHTML;
  assert.match(list,/math\.m08/);
  // Níveis do pack e módulos ainda sem aulas, sem botão para abrir.
  assert.match(list,/<h3 class="journey-level-heading">Nível 4 · Avançado<\/h3>/);
  assert.match(list,/class="journey-path-module is-soon" data-path-module="math\.m43"/);
  assert.doesNotMatch(list,/data-journey-module="math\.m43"/);
  const search=root.querySelector('#journey-search');search.value='Módulo 14';search.dispatch('input');
  assert.equal(saved.pathView.queries['stage.two'],'Módulo 14');
  assert.equal(root.heading.focused,true);
 }finally{globalThis.document=previousDocument;globalThis.window=previousWindow;}
});

test('a aula onde o estudante parou é a destacada na lista e no botão de continuar',async()=>{
 const previousDocument=globalThis.document,previousWindow=globalThis.window;
 const root=new FakeElement('learning-root'),dialog=new FakeElement('learning-dialog'),content=new FakeElement('learning-dialog-content');
 const elements={'learning-root':root,'learning-dialog':dialog,'learning-dialog-content':content};
 globalThis.document={activeElement:null,querySelector(selector){return elements[selector.slice(1)]??root.querySelector(selector);},getElementById(){return null;}};
 globalThis.window={scrollY:0,scrollTo(){}};
 try{
  const roadmap=JSON.parse(fs.readFileSync('public/learning-path.json','utf8'));
  const first=roadmap.modules.find(m=>m.id==='math.m02'),stopped=first.lessons.find(l=>(l.displayOrder??l.order)===5);
  const {initJourney,loadJourney}=await import('../public/journey-ui.js?resume-ui-test');
  initJourney({loadRoadmap:async()=>roadmap,state:()=>({learningEntries:[{id:stopped.id,studied:false,startedAt:1,updatedAt:1}],learningLastTopicId:stopped.id,exams:[],learningFilters:{},bank:[]}),saveView:async()=>{},navigate(){},toast(){}});
  await loadJourney(roadmap.stages[0].id);
  assert.match(root.innerHTML,new RegExp(`class="journey-continue-action" data-journey-lesson="${stopped.id.replace(/\./g,'\\.')}"`));
  const path=root.querySelector('#journey-path').innerHTML,resumed=[...path.matchAll(/class="journey-lesson [^"]*is-resume"[^>]*data-journey-lesson="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(resumed,[stopped.id]);
  assert.match(root.innerHTML,/<small>Continuar de onde parei<\/small>/);
  assert.match(path,new RegExp(`journey-lesson lesson-state-in_progress is-resume" data-journey-lesson="${stopped.id.replace(/\./g,'\\.')}"`));
 }finally{globalThis.document=previousDocument;globalThis.window=previousWindow;}
});
