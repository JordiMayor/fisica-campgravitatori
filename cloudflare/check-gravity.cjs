const fs=require('fs'),vm=require('vm'),assert=require('assert');
for(const lang of ['ca','es','en']){
 const base=__dirname+'/public/campgravitatori/'+(lang==='ca'?'':lang+'/'),els=new Map();
 const el=s=>{if(!els.has(s))els.set(s,{innerHTML:'',textContent:'',checked:true,classList:{toggle(){},contains(){return false},add(){},remove(){}},dataset:{},addEventListener(){},setAttribute(){},getAttribute(){return ''},before(){},append(){},prepend(){},remove(){},scrollIntoView(){}});return els.get(s)};
 const menu=fs.readFileSync(base+'index.html','utf8');for(const key of ['force','field','potential','work']){const card=menu.match(new RegExp('data-experiment-symbol="'+key+'"[^>]*>([\\s\\S]*?)</button>'))[1];assert(card.includes('class="katex"'));assert.equal(card.includes('class="mord accent"'),['force','field'].includes(key));}assert(!menu.includes('\u20d7'));
 const ctx={console,Intl,Math,Number,Set,Map,JSON,encodeURIComponent,decodeURIComponent,katex:require('katex'),document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el('new'+Math.random())}};vm.createContext(ctx);const run=s=>vm.runInContext(s,ctx);
 for(const f of ['app.js','lesson.js'])run(fs.readFileSync(base+f,'utf8'));
 const near=(a,b)=>assert(Math.abs(a-b)<=Math.max(Math.abs(b)*1e-12,1e-25),a+' != '+b);
 run("charges=[{x:0,y:0,q:10}];P={x:3,y:4};qforce=2");
 const d=run('calc(P)');near(d.x,-6.67430e-11*10*3/125);near(d.y,-6.67430e-11*10*4/125);near(d.v,-6.67430e-11*10/5);
 run("mode='force'");near(run('Math.hypot(vectorCalc(P).x,vectorCalc(P).y)'),6.67430e-11*20/25);
 assert.equal(run("displayedCharge({q:2,unit:'g'})"),2000);assert.equal(run("displayedCharge({q:2000,unit:'t'})"),2);assert.equal(run("vectorSymbol()"),'F');run("mode='field'");assert.equal(run('vectorSymbol()'),'g');assert.equal(run('vectorUnit()'),'N/kg');
 run("experimentChosen=true;lessonStarted=false;mode='work';startType='infinity';endType='infinity';placeWorkEndpoint('I',{x:1,y:2});placeWorkEndpoint('F',{x:3,y:4})");assert.equal(run('startType'),'point');assert.equal(run('endType'),'point');assert.equal(run('I.x'),1);assert.equal(run('F.y'),4);assert.equal(run('infinity'),false);
 run('experimentChosen=true');
 for(const m of ['force','field','potential','work']){run("reset();mode="+JSON.stringify(m)+";render()");el('#startLesson').onclick();assert.equal(run('lessonStarted'),true);const n=['force','field'].includes(m)?run('plan().length'):1;for(let i=0;i<n;i++){run('stage='+i+';update()');assert(!el('#result').innerHTML.includes('warning'),m+' '+i);assert(el('#steps').innerHTML.includes('blackboard'));assert(!el('#steps').innerHTML.includes('NaN'));}}
 run("charges=[{x:0,y:0,q:10}];mode='work';qtest=2;I={x:5,y:0};F={x:10,y:0};startType='point';endType='point'");let w=run('qtest*(workData().a.v-workData().b.v)');assert(w<0);near(w,2*6.67430e-11*10*(1/10-1/5));run('I={x:10,y:0};F={x:5,y:0}');near(run('qtest*(workData().a.v-workData().b.v)'),-w);
 run("startType='point';endType='infinity';I={x:5,y:0}");assert(run('qtest*(workData().a.v-workData().b.v)')<0);run("startType='infinity';endType='point'");assert(run('qtest*(workData().a.v-workData().b.v)')>0);
 run("startType='point';I={x:-5,y:0};F={x:5,y:0}");assert.equal(run('workData().a.v-workData().b.v'),0);run('I={...F}');assert.throws(()=>run('workData()'));assert.throws(()=>run('calc({x:0,y:0})'));
 run("charges=[{x:-3,y:0,q:10},{x:3,y:0,q:10}];P={x:0,y:0}");near(run('calc(P).x'),0);assert(run('calc(P).v')<0);
 run("reset();charges[0].q=-1;render()");el('#startLesson').onclick();assert.equal(run('lessonStarted'),false);
 const lesson=fs.readFileSync(base+'lesson.js','utf8');assert(lesson.includes("frac('-Gm_{'"));assert(lesson.includes("unit('J/kg')"));assert(!lesson.includes('Kq'));assert(!lesson.includes("unit('C')"));
 run("lessonStarted=false;mode='work';startType='point';endType='point';I={x:0,y:4};F={x:3,y:4};render()");
 assert.equal(run("workSymbol('I')"),'P');assert.equal(run("workSymbol('F')"),'Q');
 assert(el('#plot').innerHTML.includes('P · '));assert(el('#plot').innerHTML.includes('Q · '));
 run("lessonStarted=true;legacyUpdate()");assert(el('#steps').innerHTML.includes(encodeURIComponent('V_{P}')));assert(el('#steps').innerHTML.includes(encodeURIComponent('V_{Q}')));
 console.log('PASS gravity '+lang+': inverse square, attraction, superposition, SI conversions, all lesson steps, work sign, infinity, singularities and positive masses');
}

