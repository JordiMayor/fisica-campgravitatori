(()=>{
let sid='',last='',timer;
function session(){if(sid)return sid;try{sid=sessionStorage.getItem('jm-physics-session')||crypto.randomUUID();sessionStorage.setItem('jm-physics-session',sid)}catch{sid=crypto.randomUUID()}return sid}
function send(kind){if(navigator.doNotTrack==='1')return;const phase=mode==='force'&&plan()[stage]?.kind==='field'?'force':isVectorMode()?plan()[stage]?.kind:mode,step=isVectorMode()?document.querySelector('.stage-title')?.textContent||'':document.querySelector('nav button.active')?.textContent||'';
const d={kind,session:session(),path:location.pathname,referrer:document.referrer,activity:mode==='force'?'force_mode':mode==='field'?'field_mode':mode,phase,step};const key=JSON.stringify([d.path,d.activity,d.phase,d.step]);if(kind==='step'&&key===last)return;last=key;
fetch('/api/event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),keepalive:true}).catch(()=>{});
}
send('page');const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>send('step'),1200)});for(const id of ['lesson','steps']){const el=document.getElementById(id);if(el)observer.observe(el,{childList:true,subtree:true,characterData:true})}
})();
