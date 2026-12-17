// Regenerates the per-lesson video coverage and a human-readable curation report
// from the catalog and content/video-curation.mjs. Offline: no YouTube request.
//   node scripts/curate-lesson-videos.mjs          write the files
//   node scripts/curate-lesson-videos.mjs --check  fail if they are out of date
import fs from 'node:fs/promises';
import {pathVideoSeeds} from '../content/path-video-seeds.mjs';
import {curateLessonVideos,CURATION_LIMITS} from '../content/video-curation.mjs';

const readJson=async file=>JSON.parse(await fs.readFile(file,'utf8'));
const path=await readJson('public/learning-path.json');
const previous=await readJson('content/lesson-video-coverage.json');
const seeds=pathVideoSeeds(path,[...await readJson('video-catalog.json'),...await readJson('video-catalog-roadmap.json')]);
const {lessons,report}=curateLessonVideos(path,seeds);
const before=new Map(previous.lessons.map(row=>[row.id,row]));
const all=path.modules.flatMap(module=>module.lessons.map(lesson=>({...lesson,moduleTitle:lesson.sourceModuleTitle??module.title})));

const rows=all.map(lesson=>{
 const picks=lessons[lesson.id]??[],old=before.get(lesson.id);
 if(picks.length)return {id:lesson.id,title:lesson.title,status:'verified',videoIds:picks.map(pick=>pick.id),roles:Object.fromEntries(picks.map(pick=>[pick.id,pick.role]))};
 const status=old?.status==='verified'?'curated_out':old?.status??'no_match_confirmed';
 return {id:lesson.id,title:lesson.title,status,videoIds:[]};
});
const coverage={
 schemaVersion:2,
 checkedAt:previous.checkedAt,
 curatedWith:'content/video-curation.mjs',
 source:previous.source,
 method:'youtube_oembed_and_editorial_lesson_concepts+offline_title_curation',
 limits:CURATION_LIMITS,
 modules:path.modules.length,
 total:rows.length,
 covered:rows.filter(row=>row.videoIds.length).length,
 lessons:rows
};

const titles=new Map(seeds.map(seed=>[seed.id,seed.title]));
const esc=value=>String(value??'').replace(/\|/g,'\\|');
const counts=report.reduce((acc,row)=>(acc[row.action]=(acc[row.action]??0)+1,acc),{});
let md=`# Curadoria de vídeos por aula

Gerado por \`node scripts/curate-lesson-videos.mjs\` a partir de \`video-catalog-roadmap.json\` e \`content/video-curation.mjs\`. É uma curadoria **pelo título**: ninguém assistiu aos vídeos inteiros. A disponibilidade e o canal continuam sendo conferidos no YouTube quando o app mostra o vídeo.

- Aulas com vídeo: **${coverage.covered} de ${coverage.total}**.
- Por aula: até ${CURATION_LIMITS.principal} principal ("Comece por este"), ${CURATION_LIMITS.complementar} complementares e ${CURATION_LIMITS.aprofundamento} de aprofundamento (vestibulares militares, olimpíadas, desafios).
- Vídeos curtos (#shorts) e títulos que não correspondem à aula saem da lista (${counts.removed??0} ocorrências). Os que combinam mais com outra aula do mesmo módulo passam para ela e ficam só como reserva na aula original (${counts.shared??0}). Os que excedem o limite ficam no catálogo, sem aparecer (${counts.trimmed??0}).
- Nenhum ID foi apagado do catálogo.

## Seleção por aula

| Aula | Papel | Vídeo | Canal |
|---|---|---|---|
`;
for(const lesson of all){
 const picks=lessons[lesson.id]??[];
 if(!picks.length){md+=`| ${lesson.id} ${esc(lesson.title)} | — | _sem vídeo confirmado_ | |\n`;continue;}
 picks.forEach((pick,i)=>{md+=`| ${i?'':lesson.id+' '+esc(lesson.title)} | ${pick.role} | ${esc(pick.title)} (\`${pick.id}\`) | ${esc(pick.channelHandle)} |\n`;});
}
md+=`\n## Removidos ou realocados\n\n| Aula | Ação | Motivo | Vídeo |\n|---|---|---|---|\n`;
for(const row of report.filter(row=>row.action!=='trimmed'))md+=`| ${row.lessonId} | ${row.action} | ${esc(row.reason)} | ${esc(row.title??titles.get(row.videoId))} (\`${row.videoId}\`) |\n`;

const outputs=[['content/lesson-video-coverage.json',JSON.stringify(coverage,null,2)+'\n'],['docs/video-curation-report.md',md]];
if(process.argv.includes('--check')){
 const stale=[];for(const [file,body] of outputs){let current='';try{current=await fs.readFile(file,'utf8');}catch{}if(current!==body)stale.push(file);}
 if(stale.length){console.error('Curadoria de vídeos desatualizada: '+stale.join(', ')+'. Rode node scripts/curate-lesson-videos.mjs');process.exit(1);}
 console.log('Curadoria de vídeos em dia.');
}else{
 for(const [file,body] of outputs)await fs.writeFile(file,body);
 console.log(`Curadoria: ${coverage.covered}/${coverage.total} aulas com vídeo; ações ${JSON.stringify(counts)}.`);
}
