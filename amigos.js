// Los coches de los amigos: modelo 3D y ficha. Sin datos personales: ni nombres, ni matrículas, ni fechas suyas.
const COCHES={
p208:{n:'Peugeot 208',m:'208',t:'Peugeot 208 Active',p:'Blanco, de 2015 y con cinco puertas. Primera generación.',tema:'#345563',
 cif:[['82','CV, si es el 1.2 PureTech'],['285','litros de maletero'],['50','litros de depósito']],
 a:[['Longitud','3,97 m'],['Anchura sin espejos','1,74 m'],['Altura','1,46 m'],['Entre ejes','2,54 m'],['Neumáticos','185/65 R15'],['Plazas','5'],['Maletero con asientos abatidos','1.076 l']],
 bt:'Motores habituales del Active de 2015',b:[['1.2 PureTech 82','gasolina, 3 cilindros, 1.199 cm³, 118 Nm'],['1.6 BlueHDi 100','diésel, 102 CV, 1.560 cm³']],
 nota:['Falta saber qué motor lleva: está en el permiso de circulación, en las casillas P.1 (cilindrada) y P.3 (combustible). El depósito es de 50 l en gasolina y de 45 l en el 1.6 BlueHDi.','En 2015 convivieron dos frontales. El dibujo lleva el nuevo, con la parrilla más ancha.'],
 f:[['Encycarpedia','https://www.encycarpedia.com/peugeot/15-208-puretech-82-hatch'],['CarExpert','https://carexpert.com.au/peugeot/208/2015-active-dc08b853'],['Cars-data','https://cars-data.com/en/peugeot/208/2015-hatchback-facelift-6585/active-1-6-bluehdi-100--82879/specs'],['Top Gear','https://www.topgear.com/car-reviews/peugeot/208-gti/16-bluehdi-active-3dr/spec']]},
expert:{n:'Peugeot Expert',m:'EXPERT',t:'Peugeot Expert Combi',p:'Roja, de 2005, con placa amarilla holandesa y luz de faros amarilla. Primera generación, con el frontal de 2004.',tema:'#a9906a',
 cif:[['95','CV, si es el 2.0 HDi 95'],['80','litros de depósito'],['8','plazas, según versión']],
 a:[['Longitud','4,52 m'],['Anchura','1,84 m'],['Altura','1,92 m'],['Entre ejes','2,82 m'],['Peso en vacío','1.716 kg'],['Peso máximo','2.505 kg'],['Neumáticos','205/65 R15'],['Altura libre','13,5 cm']],
 bt:'Motor 2.0 HDi 95',b:[['Cilindrada','1.997 cm³'],['Par máximo','215 Nm'],['Velocidad máxima','160 km/h'],['Consumo mixto oficial','7,0 l/100 km']],
 nota:['Los datos son del Combi 2.0 HDi 95 de ocho plazas. Falta confirmar que sea ese motor: también hubo un 2.0 HDi de 109 CV.','La trasera del dibujo, con dos hojas, es un supuesto: en la foto no se ve.'],
 f:[["L'argus",'https://www.largus.fr/fiche-technique/Peugeot/Expert/I/2007/Combi+4+Portes/20+HDi95+Combi+Premium+8pl-834136.html'],["L'argus, HDi 110",'https://www.largus.fr/fiche-technique/Peugeot/Expert+Fg/I/2006/Fourgon/230L+(5m3)+HDi110+Cft+Vitré-735876.html']]},
berlingo:{n:'Citroën Berlingo',m:'BERLINGO',t:'Citroën Berlingo 1.9\u00a0D',p:'Gris, de 2001. Con ventanas y sin los asientos de atrás, para trabajar.',tema:'#3f6b52',
 cif:[['69','CV a 4.600 rpm'],['2.800','litros de carga, sin asientos traseros'],['60','litros de depósito']],
 a:[['Longitud','4,11 m'],['Anchura','1,72 m'],['Altura','1,80 m'],['Entre ejes','2,69 m'],['Peso','1.260 kg'],['Neumáticos','175/70 R14'],['Frenos delanteros','disco, 266 mm'],['Frenos traseros','tambor, 228 mm']],
 bt:'Motor 1.9 diésel',b:[['Cilindrada','1.868 cm³, sin turbo'],['Par máximo','125 Nm a 2.500 rpm'],['Velocidad máxima','142 km/h'],['De 0 a 100 km/h','16,3 s'],['Consumo mixto oficial','6,6 l/100 km']],
 nota:['Son los datos del 1.9 D Combi SX. Según la versión cambian los neumáticos: los de verdad vienen en la ficha técnica y en el flanco de la rueda.','Quitar o poner asientos puede afectar a las plazas autorizadas. Conviene preguntarlo en la ITV.'],
 f:[['km77','https://www.km77.com/coches/citroen/berlingo/1996/estandar/sx/berlingo-19d-combi-sx/datos']]}};
const $=s=>document.querySelector(s),h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pide=new URLSearchParams(location.search).get('c'),uno=COCHES[pide]?pide:null;let ve=null;
const CRED={p208:'Modelo 3D derivado de <a href="https://sketchfab.com/3d-models/peugeot-208-3-door-2012-2019-e564b1d9486d4c818b97b301303c08bf">Peugeot 208 3-Door 2012-2019</a>, de szymonpasterczyk',berlingo:'Modelo 3D derivado de <a href="https://sketchfab.com/3d-models/peugeot-partner-2004-188d3703aa2c4f9087a9efb75396c3b9">Peugeot Partner 2004</a>, de DR1KING100K'};
const tabla=l=>`<dl>${l.map(([a,b])=>`<dt>${h(a)}</dt><dd>${h(b)}</dd>`).join('')}</dl>`;
async function pon(v){if(v==ve)return;ve=v;const c=COCHES[v];document.documentElement.dataset.v=v;document.title=c.n;$('meta[name=theme-color]').content=c.tema;MANDO.para(v);$('#mod').textContent=c.m;$('#mod').style.setProperty('--n',c.m.length);c.m.length>4?$('#mod').dataset.l=1:delete $('#mod').dataset.l;
  $('#cual').hidden=!!uno;$('#cual').innerHTML=Object.keys(COCHES).map(k=>`<button data-c="${k}" aria-current="${k==v}">${COCHES[k].n.split(' ')[1]}</button>`).join('');
  $('#ficha').innerHTML=`<div><h1>${h(c.t)}</h1><p>${h(c.p)}</p></div><div class="cif">${c.cif.map(([a,b])=>`<div><b>${h(a)}</b><small>${h(b)}</small></div>`).join('')}</div><div class="dos"><section><h2>Medidas</h2>${tabla(c.a)}</section><section><h2>${h(c.bt)}</h2>${tabla(c.b)}<h2 style="margin-top:24px">A tener en cuenta</h2>${c.nota.map(x=>`<p class="nota">${h(x)}</p>`).join('')}</section></div>
  <footer><p>Datos: ${c.f.map(([a,b])=>`<a href="${h(b)}" target="_blank" rel="noopener">${h(a)}</a>`).join(', ')}. El claxon es un sonido sintetizado, no una grabación del coche.</p><p>${CRED[v]?CRED[v]+', <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modificado':'Modelo 3D propio'}. Sin relación con ${h(c.n.split(' ')[0])}.</p></footer>`;
  if(!window.ESCENA){$('#carga').textContent='Este navegador no puede mostrar el coche en 3D.';$('#palanca').hidden=true;return}
  $('#carga').hidden=!!hechos.has(v);try{await ESCENA.pon(v);hechos.add(v);if(ve==v)$('#carga').hidden=true}catch(e){console.error(e);if(ve==v){$('#carga').hidden=false;$('#carga').textContent='No se ha podido cargar el coche. Compruebe la conexión y vuelva a abrir la página.'}}}
const hechos=new Set();MANDO.monta($('#palanca'));$('#cual').onclick=e=>{const b=e.target.closest('[data-c]');if(b)pon(b.dataset.c)};
if(window.ESCENA){ESCENA.claro(false);ESCENA.empieza(()=>{},()=>{})}pon(uno||'p208');
