import {cp,mkdir,rm,writeFile,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import katex from 'katex';
import {gravity} from './gravity.mjs';
import {translate} from './i18n/localize.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),out=fileURLToPath(new URL('./public/',import.meta.url));
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
// Render complete mathematical symbols at build time, without Unicode combining arrows.
function renderExperimentSymbols(source,gravitational=false){
 const symbols={force:'\\vec{F}',field:gravitational?'\\vec{g}':'\\vec{E}',potential:'V',work:'W'};
 return source.replace(/(<span\b[^>]*\bdata-experiment-symbol="(force|field|potential|work)"[^>]*>)[\s\S]*?<\/span>/g,(_,open,key)=>open+katex.renderToString(symbols[key],{displayMode:false,throwOnError:true,output:'html',strict:'error',trust:false})+'</span>');
}
const flags={};for(const lang of ['ca','es','en'])flags[lang]=`<img src="data:image/svg+xml;base64,${Buffer.from(await readFile(new URL('./flags/'+lang+'.svg',import.meta.url))).toString('base64')}" width="24" height="16" alt="" aria-hidden="true">`;
function navigation(lang,admin=false){return `<div class="languageSelector" role="navigation" aria-label="Language" style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px;padding:12px;font:14px system-ui">${admin?'':`<a class="home-button" href="https://classes.jordimayor.net/" style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border:1px solid #a7bbb4;border-radius:7px;background:#fff;color:#075f60;font-weight:650;text-decoration:none" title="${({ca:'Tornar a Classes de Jordi Mayor',es:'Volver a Clases de Jordi Mayor',en:'Back to Jordi Mayor Classes'})[lang]}"><span aria-hidden="true" style="font-size:21px;line-height:1">⌂</span> Home</a>`}${['ca','es','en'].map(l=>`<a data-language="${l}" ${l===lang?'aria-current="page"':''} href="${admin?'/admin?lang='+l:'/campelectric/'+(l==='ca'?'':l+'/')}" style="display:inline-flex;align-items:center;gap:7px;color:#075f60;text-decoration:none">${flags[l]} ${({ca:'Valencià',es:'Castellano',en:'English'})[l]}</a>`).join('')}</div>`}
// A second experiment uses the same markup, controls and lesson engine.
const gravityRows=(await readFile(new URL('./i18n/translations.tsv',import.meta.url),'utf8')).trim().split('\n').map(r=>r.split('\t')).filter(r=>r.length===3);
function translateGravity(source,lang){
 if(lang==='ca')return source;
 const column=lang==='es'?1:2;
 const map=new Map(gravityRows.map(r=>[gravity(r[0]),gravity(r[column],'',lang)]));
 const extra=[
 ['Atracció gravitatòria: la força sobre m₀ apunta sempre cap a la massa font. El vector unitari va de la font a P; el signe negatiu invertix el seu sentit.','Atracción gravitatoria: la fuerza sobre m₀ siempre apunta hacia la masa fuente. El vector unitario va de la fuente a P; el signo negativo invierte su sentido.','Gravitational attraction: the force on m₀ always points towards the source mass. The unit vector runs from the source to P; the negative sign reverses its direction.'],
 ['Les masses han de ser positives.','Las masas deben ser positivas.','Masses must be positive.'],
 ['La gravitació és sempre atractiva: dibuixem en P la força dirigida cap a cada massa font.','La gravitación siempre es atractiva: dibujamos en P la fuerza dirigida hacia cada masa fuente.','Gravity is always attractive: draw the force at P towards each source mass.'],
 ['amb signe negatiu: el camp apunta cap a la massa font','con signo negativo: el campo apunta hacia la masa fuente','with a negative sign: the field points towards the source mass'],
 ['amb masses positives i signe negatiu perquè la força apunta cap a la font','con masas positivas y signo negativo porque la fuerza apunta hacia la fuente','using positive masses and a negative sign because the force points towards the source'],
 ['El treball del camp és positiu perquè V inicial > V final: disminuïx l’energia potencial i el camp afavorix el trasllat.','El trabajo del campo es positivo porque V inicial > V final: disminuye la energía potencial y el campo favorece el traslado.','The field does positive work because initial V > final V: potential energy decreases and the field favours the displacement.'],
 ['El treball del camp és negatiu perquè V inicial < V final: augmenta l’energia potencial i cal aportar treball extern positiu si no varia l’energia cinètica.','El trabajo del campo es negativo porque V inicial < V final: aumenta la energía potencial y hay que aportar trabajo externo positivo si no cambia la energía cinética.','The field does negative work because initial V < final V: potential energy increases, requiring positive external work if kinetic energy stays constant.'],
 ['El treball del camp és nul perquè els dos punts tenen el mateix potencial.','El trabajo del campo es nulo porque ambos puntos tienen el mismo potencial.','The field does zero work because both points have the same potential.'],
 ['Masses puntuals fixes. G = 6,67430 · 10⁻¹¹ N·m²/kg².','Masas puntuales fijas. G = 6,67430 · 10⁻¹¹ N·m²/kg².','Fixed point masses. G = 6.67430 · 10⁻¹¹ N·m²/kg².'],
 ['Potencial gravitatori','Potencial gravitatorio','Gravitational potential'],['quilograms','kilogramos','kilograms'],['grams','gramos','grams'],['tones','toneladas','tonnes']
 ];for(const r of extra)map.set(r[0],r[column]);
 const keys=[...map.keys()].sort((a,b)=>b.length-a.length);
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return source.replace(new RegExp(keys.map(escape).join('|'),'g'),s=>map.get(s));
}
for(const lang of ['ca','es','en']){
 const folder=out+'campgravitatori/'+(lang==='ca'?'':lang+'/');await mkdir(folder,{recursive:true});await cp(root+'dist',folder,{recursive:true});
 for(const file of ['index.html','app.js','lesson.js','style.css']){
  let source=await readFile(root+'dist/'+file,'utf8');
  if(file==='app.js'){let a=source.indexOf('function potentialSteps'),b=source.indexOf('const svg=');source=source.slice(0,a)+source.slice(b)}
  source=translateGravity(gravity(source,file),lang);
  if(file==='index.html')source=source.replace('lang="ca"',`lang="${lang}"`).replace(/<div class="brand">.*?<\/div>/,'<div class="brand">Jordi Mayor - Classes Particulars - Curs 2026-2027 <span>'+({ca:'LABORATORI DE FÍSICA',es:'LABORATORIO DE FÍSICA',en:'PHYSICS LABORATORY'})[lang]+'</span></div>').replace('</header>','</header>'+navigation(lang).replaceAll('/campelectric/','/campgravitatori/')).replace('</body>','<script src="language-state.js"></script><script src="analytics.js" defer></script></body>');
  if(file==='app.js'&&lang==='en')source=source.replace("'ca-ES'","'en-GB'");
  if(file==='lesson.js'&&lang==='en')source=source.replace("fmt(n).replaceAll('.', '').replace(',', '{,}')","new Intl.NumberFormat('en-US',{useGrouping:false,maximumFractionDigits:3}).format(n)");
  if(file==='index.html')source=renderExperimentSymbols(source,true);
  await writeFile(folder+file,source);
 }
 await writeFile(folder+'language-state.js',gravity(await readFile(new URL('./language-state.js',import.meta.url),'utf8'),'language-state.js'));
 await cp(new URL('./analytics.js',import.meta.url),folder+'analytics.js');
}
await writeFile(out+'_redirects','/ /campgravitatori/ 302\n/campgravitatori /campgravitatori/ 301\n');
