// Material de apoio: o texto do pack de cada módulo, para ler no app (rota #apoio/NN).
let config,current=null;
const root=()=>document.getElementById('apoio-root');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cache=new Map();
const TAGS=['h2','h3','h4','p','br','strong','em','code','pre','ul','ol','li','blockquote','table','thead','tbody','tr','th','td','hr','div','span','math','semantics','mrow','mi','mn','mo','ms','mtext','mspace','msup','msub','msubsup','mfrac','msqrt','mroot','mover','munder','munderover','mtable','mtr','mtd','mstyle','mpadded','mphantom','menclose','annotation'];
const ATTRS=['class','display','encoding','mathvariant','stretchy','fence','separator','lspace','rspace','accent','accentunder','movablelimits','columnalign','rowspacing','columnspacing','width','height','depth','scriptlevel','displaystyle','minsize','maxsize','symmetric','largeop','notation','align','start'];
export function initApoio(options){config=options;root()?.addEventListener('click',event=>{const b=event.target.closest('[data-apoio-jump]');if(!b)return;document.getElementById(b.dataset.apoioJump)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});}
async function load(number){if(cache.has(number))return cache.get(number);const r=await fetch(`/apoio-${number}.json?v=apoio1`);if(!r.ok)throw new Error('Não foi possível abrir o material de apoio.');const json=await r.json();cache.set(number,json);return json;}
export async function renderApoio(number){
 const el=root();if(!el)return;
 if(!/^\d{2}$/.test(number??'')){el.innerHTML='<div class="learning-empty" role="alert"><h2>Material não encontrado.</h2><button class="button primary" data-page="mapa">Voltar a Aprender</button></div>';return;}
 current=number;el.innerHTML='<div class="lesson-loading" role="status">Abrindo o material de apoio…</div>';
 let data;try{data=await load(number);}catch(error){if(current!==number)return;el.innerHTML=`<div class="learning-empty" role="alert"><h2>${esc(error.message)}</h2><p>Confira a conexão e tente de novo.</p><button class="button primary" data-page="mapa">Voltar a Aprender</button></div>`;return;}
 if(current!==number)return;
 const html=globalThis.DOMPurify?DOMPurify.sanitize(data.html,{ALLOWED_TAGS:TAGS,ALLOWED_ATTR:ATTRS}):'';
 el.innerHTML=`<button class="text-button apoio-back" data-open-module="${esc(data.moduleId)}"><span class="i i-arrow-left" aria-hidden="true"></span> Voltar ao módulo</button><div class="page-heading"><div><div class="eyebrow">Material de apoio · Módulo ${esc(String(data.number).padStart(2,'0'))}</div><h1 id="apoio-heading" tabindex="-1">${esc(data.title)}<span>.</span></h1><p>O mesmo conteúdo do PDF do pack: teoria, exemplos, exercícios com gabarito, resumo e miniteste.</p></div></div><nav class="apoio-toc" aria-label="Seções do material"></nav><article class="apoio-content">${html}</article>`;
 const sections=[...el.querySelectorAll('.apoio-content h2')];sections.forEach((h,i)=>h.id='apoio-sec-'+(i+1));
 el.querySelector('.apoio-toc').innerHTML=sections.map(h=>`<button class="apoio-chip" data-apoio-jump="${h.id}">${esc(h.textContent.replace(/,.*$/,'').replace(/^\d+\.\s*/,''))}</button>`).join('');
 el.querySelectorAll('.apoio-content table').forEach(t=>{const wrap=document.createElement('div');wrap.className='apoio-table';t.replaceWith(wrap);wrap.append(t);});
 el.querySelector('#apoio-heading')?.focus({preventScroll:true});
}
