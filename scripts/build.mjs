import {approvedExercises} from '../content/pedagogy-exercises.mjs';
import {LESSON_CONTENT} from '../content/lessons/index.mjs';
import {createLearningPath} from '../content/learning-path.mjs';
import {SUBJECTS,validateSubjects} from '../content/subjects/index.mjs';
import {createSubjectPath,mergeSubjectPaths} from '../content/subject-path.mjs';
import {parseMathMarkdown,buildCurriculum} from './import-curriculum.mjs';
import {curatedPathVideoSeeds} from '../content/path-video-seeds.mjs';
import {simuladoCatalog} from '../content/simulados.mjs';
import {buildApoio} from './build-apoio.mjs';
import {createRoadmap} from '../content/roadmap.mjs';
import {validateRoadmap,roadmapIndex} from '../public/journey-model.js';
import {generateDesignSystem} from './design-system.mjs';
import fs from 'node:fs/promises';
import {normalizeSources,LEVELS} from '../public/core.js';
import {makeCurriculumIndex} from '../question-classifier.js';
import {validateLearningCurriculum} from '../public/learning-model.js';
await generateDesignSystem();
const hub=JSON.parse(await fs.readFile('public/enemhub.json','utf8'));
const dev=JSON.parse(await fs.readFile('public/enemdev.json','utf8'));
const bank=normalizeSources(hub,dev);
await fs.writeFile('public/bank.json',JSON.stringify(bank));
const curriculum=buildCurriculum(parseMathMarkdown(await fs.readFile('content/math-curriculum.md','utf8')),JSON.parse(await fs.readFile('public/curriculum.json','utf8')));validateLearningCurriculum(curriculum);
await fs.writeFile('public/curriculum.json',JSON.stringify(curriculum,null,2)+'\n');
const legacyIndex=makeCurriculumIndex(bank,curriculum);
await fs.writeFile('public/curriculum-index.json',JSON.stringify(legacyIndex));
const {roadmap,questions:studyBank}=createRoadmap();validateRoadmap(roadmap);
await fs.writeFile('public/roadmap.json',JSON.stringify(roadmap));
studyBank.push(...approvedExercises(LESSON_CONTENT,curriculum));
await fs.writeFile('public/study-bank.json',JSON.stringify(studyBank));
await fs.writeFile('public/roadmap-index.json',JSON.stringify(roadmapIndex(roadmap,legacyIndex)));
const {path:mathPath,index:learningPathIndex}=createLearningPath(curriculum,roadmap,legacyIndex,{theoryCandidates:LESSON_CONTENT,preview:process.env.PEDAGOGY_PREVIEW==='1'});
// Other subjects (content/subjects/index.mjs) join Mathematics as extra stages.
let previousPath=null;try{previousPath=JSON.parse(await fs.readFile('public/learning-path.json','utf8'));}catch{}
const extraSubjects=[];for(const subject of validateSubjects(SUBJECTS).filter(s=>s.builder==='markdown'))extraSubjects.push(createSubjectPath(subject,await fs.readFile(subject.curriculumFile,'utf8'),{order:0,previous:previousPath}));
const learningPath=mergeSubjectPaths(mathPath,extraSubjects);validateRoadmap(learningPath);
await fs.writeFile('public/learning-path.json',JSON.stringify(learningPath));
await fs.writeFile('public/simulados.json',JSON.stringify(simuladoCatalog(learningPath)));
await fs.writeFile('public/apoio.json',JSON.stringify(await buildApoio(learningPath)));
await fs.writeFile('public/learning-path-index.json',JSON.stringify(learningPathIndex));

const files=(await fs.readdir('public')).filter(file=>!['questions.json','enemdev.json','enemhub.json'].includes(file));const assets={};
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json; charset=utf-8',webmanifest:'application/manifest+json',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2',txt:'text/plain; charset=utf-8'};
for(const file of files){const buffer=await fs.readFile(`public/${file}`);assets['/'+(file==='index.html'?'':file)]={body:buffer.toString('base64'),type:types[file.split('.').pop()]??'application/octet-stream'};}
const core=(await fs.readFile('public/core.js','utf8')).replace(/export /g,'');
const videoTopics=(await fs.readFile('public/video-topics.js','utf8')).replace(/export /g,'');
const lessonTopics=(await fs.readFile('public/lesson-topics.js','utf8')).replace(/^import[^;]+;\s*/gm,'').replace(/export /g,'');
const videoService=(await fs.readFile('video-service.js','utf8')).replace(/^import[^;]+;\s*/gm,'').replace(/export /g,'');
let roadmapVideos=[];try{roadmapVideos=JSON.parse(await fs.readFile('video-catalog-roadmap.json','utf8'));}catch{}
const videoSeeds=curatedPathVideoSeeds(learningPath,[...JSON.parse(await fs.readFile('video-catalog.json','utf8')),...roadmapVideos]);
const githubService=(await fs.readFile('github-service.js','utf8')).replace(/export /g,'');
const githubClientId=JSON.parse(await fs.readFile('public/github-config.json','utf8')).clientId;
const worker=await fs.readFile('worker.js','utf8');
await fs.mkdir('dist/server',{recursive:true});await fs.mkdir('dist/.openai',{recursive:true});
await fs.writeFile('dist/server/index.js',`const ASSETS=${JSON.stringify(assets)};\nconst BANK=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(ASSETS['/bank.json'].body),c=>c.charCodeAt(0))));\n${core}\n${videoTopics}\n${lessonTopics}\nconst ROADMAP=${JSON.stringify(roadmap)};\nconst CURRICULUM=${JSON.stringify(curriculum)};\nlet learningPathCache=null;const learningPathAsset=()=>learningPathCache??=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(ASSETS['/learning-path.json'].body),c=>c.charCodeAt(0))));\nconst VIDEO_SEEDS=${JSON.stringify(videoSeeds)};\n${videoService}\nconst GITHUB_CLIENT_ID=${JSON.stringify(githubClientId)};\n${githubService}\n${worker}`);
// Hosting identity is local deployment configuration, not public application source.
try{await fs.copyFile('.openai/hosting.json','dist/.openai/hosting.json');}catch(error){if(error.code!=='ENOENT')throw error;}
console.log(`Built worker with ${files.length} assets, ${bank.filter(q=>q.source==='enemdev').length} enem.dev + ${bank.filter(q=>q.source==='enemhub').length} EnemHub questions.`);
console.log('Level distribution:',Object.keys(LEVELS).map(l=>[l,bank.filter(q=>q.source==='enemdev'&&q.level===l).length,bank.filter(q=>q.source==='enemhub'&&q.level===l).length]));
