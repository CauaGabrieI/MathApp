// Grupos da tela de videoaulas seguem os níveis do pack de Matemática, na ordem de estudo.
export const VIDEO_MODULE_GROUPS=[
 {id:'level-base',label:'Nível 1 · Base',moduleIds:['math.m01','math.m26','math.m27','math.m28','math.m04','math.m02','math.m05']},
 {id:'level-fundamental',label:'Nível 2 · Fundamental',moduleIds:['math.m06','math.m29','math.m07','math.m13','math.m18']},
 {id:'level-medio',label:'Nível 3 · Médio',moduleIds:['math.m30','math.m31','math.m08','math.m11','math.m15','math.m12','math.m21','math.m32','math.m19','math.m20','math.m16','math.m17','math.m33']},
 {id:'level-avancado',label:'Nível 4 · Avançado',moduleIds:['math.m34','math.m35','math.m36','math.m37','math.m38','math.m39','math.m40','math.m41','math.m42','math.m43']},
];

const modulesOf=curriculum=>Array.isArray(curriculum?.modules)?curriculum.modules:[];
export function videoCategories(curriculum){
 const byId=new Map(modulesOf(curriculum).map(module=>[module.id,module]));
 // Módulos "Em breve" (ainda sem aulas) não têm vídeo para mostrar.
 const hasLessons=module=>!module.comingSoon;
 const groups=VIDEO_MODULE_GROUPS.map(group=>({...group,modules:group.moduleIds.map(id=>byId.get(id)).filter(module=>module&&hasLessons(module))})).filter(group=>group.modules.length);
 const known=new Set(VIDEO_MODULE_GROUPS.flatMap(group=>group.moduleIds));
 const grouped=new Set(groups.flatMap(group=>group.modules.map(module=>module.id)));
 const remaining=modulesOf(curriculum).filter(module=>!grouped.has(module.id)&&!(known.has(module.id)&&!hasLessons(module)));
 if(!remaining.length)return groups;
 // Modules of other subjects are grouped under their subject (stage) title;
 // anything left keeps the generic group.
 const stages=Array.isArray(curriculum?.stages)?[...curriculum.stages].sort((a,b)=>a.order-b.order):[];
 const extra=[];
 for(const stage of stages){const modules=remaining.filter(module=>stage.moduleIds?.includes(module.id)&&!String(module.id).startsWith('math.'));if(modules.length)extra.push({id:'subject-'+(stage.subjectId??stage.id),label:stage.title,moduleIds:modules.map(module=>module.id),modules});}
 const placed=new Set(extra.flatMap(group=>group.moduleIds));
 const rest=remaining.filter(module=>!placed.has(module.id));
 return [...groups,...(rest.length?[{id:'other-subjects',label:'Outros assuntos',moduleIds:rest.map(module=>module.id),modules:rest}]:[]),...extra];
}
export function videoModules(curriculum){return videoCategories(curriculum).flatMap(group=>group.modules);}
export function videoLessons(curriculum,moduleId){return [...(videoModules(curriculum).find(module=>module.id===moduleId)?.lessons??[])].sort((a,b)=>(a.displayOrder??a.order)-(b.displayOrder??b.order));}
export function isValidVideoSelection(curriculum,moduleId,lessonId=''){
 const module=videoModules(curriculum).find(item=>item.id===moduleId);
 return Boolean(module&&(!lessonId||module.lessons?.some(lesson=>lesson.id===lessonId)));
}
export function defaultVideoSelection(curriculum){
 const module=videoModules(curriculum)[0],lesson=module?.lessons?.[0];
 return {moduleId:module?.id??'',lessonId:lesson?.id??''};
}
export function videoSelection(curriculum,moduleId,lessonId=''){
 if(isValidVideoSelection(curriculum,moduleId,lessonId))return {moduleId,lessonId};
 return defaultVideoSelection(curriculum);
}
