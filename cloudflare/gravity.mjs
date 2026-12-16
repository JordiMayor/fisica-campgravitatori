// Derive the gravitational experiment from the same interface and lesson engine.
// Internally q is retained as a storage key; its value is now kilograms.
export function gravity(source, file='', lang='ca') {
 let s=source.replaceAll('E⃗','g⃗');
 if(file==='app.js'){
  s=s.replace('K=9e9','K=6.67430e-11').replaceAll("qtest=-2","qtest=2").replace("q:-6","q:6");
  s=s.replace(/1e-6|1e-9/g,'1').replace('Math.abs(n)<1e-10?0:n','n');
  // Distances remain in metres; only the singularity tolerance is dimensional.
  s=s.replace('if(r<1)throw','if(r<1e-9)throw');
  s=s.replace('const a=K*c.q*1/r**2','const a=-K*c.q*1/r**2').replace('v:K*c.q*1/r','v:-K*c.q*1/r');
  s=s.replace(/const chargeUnits=\{[^\n]+/,'const chargeUnits={kg:{symbol:"kg",factor:1,label:"quilograms"},g:{symbol:"g",factor:1e-3,label:"grams"},t:{symbol:"t",factor:1e3,label:"tones"}};');
  s=s.replace("return mode==='force'?'F':'E'","return mode==='force'?'F':'g'");
  s=s.replace("${c.q>0?'+':c.q<0?'−':'0'}","${i+1}");
  s=s.replace("if(v===null)return;v*=numericScale(t);","if(v===null)return;if((t.dataset.prop==='q'||t.id==='qtest'||t.id==='qforce')&&v<=0){t.setAttribute('aria-invalid','true');return}v*=numericScale(t);");
 }
 if(file==='lesson.js'){
  s=s.replace(/1e-6|1e-9/g,'1');
  s=s.replace("(mode==='force'&&x==='E'?'F':x)","(x==='E'?(mode==='force'?'F':'g'):x)");
  s=s.replace("mode==='force'?x.replace(/E_/g,'F_'):x","x.replace(/E_/g,mode==='force'?'F_':'g_')");
  // Make the inward sense explicit, regardless of the old charge-sign branch.
  s=s.replace("t.c.q>0?'positiva':'negativa'","t.c.q>0?'positiva':'positiva'");
  s=s.replace("t.c.q>0?'s’allunya de la càrrega':'apunta cap a la càrrega'","t.c.q>0?'apunta cap a la massa':'apunta cap a la massa'");
  const start=s.indexOf("else if(p.kind==='draw'){const product=");
  const end=s.indexOf("\n else if(p.kind==='field')",start);
  if(start>=0&&end>start)s=s.slice(0,start)+"else if(p.kind==='draw'){html=forceChargeMath()+'<div class=\"sense\">Atracció gravitatòria: la força sobre m₀ apunta sempre cap a la massa font. El vector unitari va de la font a P; el signe negatiu invertix el seu sentit.</div>'}"+s.slice(end);
  s=s.replace("['mC','uC','nC']","['kg','g','t']");
  s=s.replace("if(document.querySelectorAll('.controls input[aria-invalid=\"true\"]').length)","if(charges.some(c=>c.q<=0)||qforce<=0||qtest<=0)throw Error('Les masses han de ser positives.');if(document.querySelectorAll('.controls input[aria-invalid=\"true\"]').length)");
  s=s.replace('[EFru]','[EFgru]').replace('q|A|r|u|E|F|V','m|A|r|u|g|E|F|V').replace('(?:q|A|V)','(?:m|A|V)');
 }
 if(file==='language-state.js')s=s.replace('jm-electric-exercise','jm-gravity-exercise').replace('Number.isFinite(c.q)','Number.isFinite(c.q)&&c.q>0').replace('Number.isFinite(s.qtest)','Number.isFinite(s.qtest)&&s.qtest>0').replace('Number.isFinite(s.qforce)','Number.isFinite(s.qforce)&&s.qforce>0');
 // Use the same unit selectors, now storing SI masses.
 s=s.replaceAll("'uC'","'kg'").replaceAll("'nC'","'kg'").replaceAll("'mC'","'g'");
 s=s.replace(/Kq/g,'-Gm').replace(/q_0/g,'m_0').replace(/q_\{/g,'m_{').replace(/q_i/g,'m_i').replace(/q₀/g,'m₀').replace(/qᵢ/g,'mᵢ').replace(/q\$\{/g,'m${').replace(/q<sub>/g,'m<sub>').replace(/q \(/g,'m (').replace(/q \(/g,'m (');
 s=s.replace("sub(mi('q'),","sub(mi('m'),").replace("'q='+","'m='+").replace('=q\\\\left','=m\\\\left');
 s=s.replaceAll("unit('C')","unit('kg')").replaceAll("unit('V')","unit('J/kg')").replaceAll("'N/C'","'N/kg'").replaceAll(' N/C',' N/kg');
 s=s.replaceAll("sn(K)+'\\\\cdot('","'-'+sn(K)+'\\\\cdot('");
 s=s.replaceAll("'Kq_","'-Gm_");
 const words=lang==='ca'?[
 ['Comprovem els signes de les dos càrregues: signes iguals impliquen repulsió; signes contraris, atracció. Dibuixem la força aplicada en P.','La gravitació és sempre atractiva: dibuixem en P la força dirigida cap a cada massa font.'],
 ['amb els signes de qᵢ i q₀','amb masses positives i signe negatiu perquè la força apunta cap a la font'],
 ['conservant el signe de la càrrega','amb signe negatiu: el camp apunta cap a la massa font'],
 ['Càrregues puntuals fixes en el buit. K = 9 · 10⁹ N·m²/C².','Masses puntuals fixes. G = 6,67430 · 10⁻¹¹ N·m²/kg².'],
 ['Model electrostàtic','Model gravitatori'],['El potencial és escalar: sumem les contribucions amb el seu signe.','El potencial gravitatori és escalar i negatiu: V = −G Σ(mᵢ/rᵢ), amb V(∞) = 0.'],['Llei de Coulomb','Llei de gravitació universal'],['llei de Coulomb','llei de gravitació universal'],
 ['Força elèctrica','Força gravitatòria'],['força elèctrica','força gravitatòria'],['Camp elèctric','Camp gravitatori'],['camp elèctric','camp gravitatori'],
 ['Càrregues','Masses'],['càrregues','masses'],['Càrrega','Massa'],['càrrega','massa'],['la massa q','la massa m'],['de q','de m'],['Unitat de q','Unitat de m'],
 ['Potencial en','Potencial gravitatori en'],['03 &nbsp; Potencial','03 &nbsp; Potencial gravitatori'],['v1.28','v1.5'],
 ['V = 0','V = 0 J/kg'],['K = 9 · 10⁹ N·m²/C²','G = 6,67430 · 10⁻¹¹ N·m²/kg²'],
 ['Canviar la unitat conserva la massa','Canviar la unitat conserva la massa'],
 ['El treball del camp és positiu: disminuïx l’energia potencial.','El treball del camp és positiu perquè V inicial > V final: disminuïx l’energia potencial i el camp afavorix el trasllat.'],
 ['El treball del camp és negatiu: cal aportar treball extern positiu si no varia l’energia cinètica.','El treball del camp és negatiu perquè V inicial < V final: augmenta l’energia potencial i cal aportar treball extern positiu si no varia l’energia cinètica.'],
 ['El treball del camp és nul.','El treball del camp és nul perquè els dos punts tenen el mateix potencial.'],
 ]:lang==='es'?[
 ['Comprobamos los signos de las dos cargas: signos iguales implican repulsión; signos contrarios, atracción. Dibujamos la fuerza aplicada en P.','La gravitación siempre es atractiva: dibujamos en P la fuerza dirigida hacia cada masa fuente.'],['conservando el signo de la carga','con signo negativo: el campo apunta hacia la masa fuente'],['con los signos de qᵢ y m₀','con masas positivas y signo negativo porque la fuerza apunta hacia la fuente'],['Ley de Coulomb','Ley de gravitación universal'],['ley de Coulomb','ley de gravitación universal'],['Fuerza eléctrica','Fuerza gravitatoria'],['fuerza eléctrica','fuerza gravitatoria'],['Campo eléctrico','Campo gravitatorio'],['campo eléctrico','campo gravitatorio'],['Cargas','Masas'],['cargas','masas'],['Carga','Masa'],['carga','masa'],['Modelo electrostático','Modelo gravitatorio']
 ]:[['Check the signs of both charges: like signs repel; opposite signs attract. Draw the force acting at P.','Gravity is always attractive: draw the force at P pointing towards each source mass.'],['keeping the charge sign','with a negative sign: the field points towards the source mass'],['Coulomb’s law','Newton’s law of gravitation'],['Electric force','Gravitational force'],['electric force','gravitational force'],['Electric field','Gravitational field'],['electric field','gravitational field'],['Charges','Masses'],['charges','masses'],['Charge','Mass'],['charge','mass'],['Electrostatic model','Gravitational model']];
 for(const [a,b]of words)s=s.replaceAll(a,b);
 return s;
}

