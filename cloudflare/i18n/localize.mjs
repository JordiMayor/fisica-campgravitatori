import {readFile} from 'node:fs/promises';
const rows=(await readFile(new URL('./translations.tsv',import.meta.url),'utf8')).trim().split('\n').filter(l=>l.trim()).map(l=>l.split('\t')).filter(r=>r.length===3&&r[0]);
export function translate(source,lang){if(lang==='ca')return source;const col=lang==='es'?1:2;const map=new Map(rows.map(r=>[r[0],r[col]]));const keys=[...map.keys()].sort((a,b)=>b.length-a.length);const pattern=new RegExp(keys.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');return source.replace(pattern,s=>map.get(s));}
