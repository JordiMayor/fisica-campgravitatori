(()=>{
const key='jm-electric-exercise';
try{
 const s=JSON.parse(sessionStorage.getItem(key)||'null');sessionStorage.removeItem(key);
 const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.abs(p.x)<1e6&&Math.abs(p.y)<1e6;
 if(s&&['force','field','potential','work'].includes(s.mode)&&Array.isArray(s.charges)&&s.charges.length<=50&&s.charges.every(c=>point(c)&&Number.isFinite(c.q))&&[s.P,s.Q,s.I,s.F].every(point)&&Number.isFinite(s.qtest)){
  experimentChosen=!!s.experimentChosen;mode=s.mode;charges=s.charges.map(c=>({...c,unit:unitKey(c.unit)}));qtestUnit=unitKey(s.qtestUnit,'nC');P=s.P;Q=s.Q;I=s.I;F=s.F;qtest=s.qtest;qforce=Number.isFinite(s.qforce)?s.qforce:2;qforceUnit=unitKey(s.qforceUnit);infinity=!!s.infinity;startType=['point','P','infinity'].includes(s.startType)?s.startType:'point';endType=['point','P','infinity'].includes(s.endType)?s.endType:(infinity?'infinity':'point');if(!s.sharedPoints){if(mode==='potential')P={...s.Q};Q={...s.F}}restoreSharedPoints();stage=Number.isInteger(s.stage)?Math.max(0,Math.min(s.stage,plan().length-1)):0;
  if(point(s.center))center=s.center;if(Number.isFinite(s.zoom))zoom=Math.max(.05,Math.min(4,s.zoom));
  document.querySelectorAll('nav button[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));render();if(isVectorMode())go(0);
 }
}catch{}
document.querySelectorAll('[data-language]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem(key,JSON.stringify({sharedPoints:true,experimentChosen,mode,charges,P,Q,I,F,qtest,qtestUnit,qforce,qforceUnit,infinity,startType,endType,stage,zoom,center}))}catch{}}));
})();


