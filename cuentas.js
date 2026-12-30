// Aceite y filtros (cuándo se cambiaron y cuándo toca) y lo que cuesta mantener cada vehículo.
// Todo sale de las pestañas de siempre: los cambios son filas de «Revisiones» y los próximos, de «Avisos». Se carga antes que app.js.
// de: de dónde sale el plazo propuesto. Sin fuente no se propone ninguno.
const CAMBIOS={
coche:[{k:'aceite',n:'Aceite y filtro de aceite',pz:'aceite',en:['aceite','motor'],re:/aceite/,g:'varilla',rep:12,de:'Su costumbre es cada año. El manual del 406 HDi admite hasta 20.000 km o 2 años.'},
  {k:'aire',n:'Filtro de aire',pz:'aceite',en:['aceite','motor'],re:/filtros?( de| del)? aire|filtros$/,g:'aire',rep:12,de:'Un año, como el aceite: es lo que usted tenía anotado.'},
  {k:'gasoleo',n:'Filtro de gasóleo',pz:'aceite',en:['aceite','motor'],re:/filtro.*(gas[oó]leo|gasoil|combustible|di[eé]sel)/,g:'gasoleo',de:'Sin plazo confirmado para su motor. Mírelo en el libro de mantenimiento o pregunte en el taller.'},
  {k:'habitaculo',n:'Filtro del habitáculo',pz:'interior',en:['interior','aceite'],re:/filtro.*(habit[aá]culo|polen|cabina)/,g:'cabina',rep:12,de:'Cada año, o antes si los cristales se empañan.'}],
moto:[{k:'aceite',n:'Aceite y filtro de aceite',pz:'aceite',en:['aceite'],re:/aceite(?!.*transmisi)/,g:'varilla',repkm:5000,de:'Aceite cada 5.000 km, según el manual de Yamaha.'},
  {k:'transmision',n:'Aceite de transmisión',pz:'transmision',en:['transmision','aceite'],re:/transmisi[oó]n/,g:'varilla',repkm:10000,de:'10.000 km según un manual de la X-MAX 300 de otro mercado. Confírmelo en el suyo.'},
  {k:'aire',n:'Filtro de aire',pz:'filtroaire',en:['filtroaire','aceite'],re:/filtros?( de| del)? aire|filtros$/,g:'aire',repkm:20000,de:'20.000 km según el manual de Yamaha; antes si circula por caminos.'}]};
if(window.PROPIO)CAMBIOS.coche=PROPIO.cambios;
/** ¿Habla este texto de haber cambiado esa pieza? «Filtro nuevo y aceite revisado» cuenta para el filtro, no para el aceite. */
const cubre=(x,t)=>t.en.includes(x.pz)&&String(x.q||'').toLowerCase().split(/,|;|\+| y /).some(p=>!/revisad|recoloc|nivel|rellen|limpi|mirar|fuga|comprar/.test(p)&&t.re.test(p.trim()));
const tipos=a=>CAMBIOS[ve].filter(t=>cubre(a,t)),ultimo=t=>revs().find(r=>fin(r.f)&&cubre(r,t));
const mas=(f,m)=>{const d=fin(f),n=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(n,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
/** El próximo cambio: el aviso anotado o, si no hay, el último más el plazo propuesto. */
const proximo=(t,u=ultimo(t))=>{const a=mio('avisos').filter(a=>!a.hecho&&(a.f||a.km)&&cubre(a,t)).sort((a,b)=>orden(a.f||'9999').localeCompare(orden(b.f||'9999')))[0];if(a)return a;if(!u)return;
  const n={calc:1};if(t.rep)n.f=mas(u.f,t.rep);if(t.repkm&&num(u.km)!=null)n.km=num(u.km)+t.repkm;return n.f||n.km?n:undefined};
/** Kilómetros de hoy. Con dos lecturas suyas separadas al menos tres meses se calcula un ritmo; si no, solo vale la última. */
function rodaje(){const c=coche(),l=[...revs().map(r=>[r.f,num(r.km)]),[c.kmf,num(c.km)],[c.fc,num(c.kmc)]].filter(([f,k])=>fin(f)&&k!=null&&(!c.fc||orden(f)>=orden(c.fc))).sort((a,b)=>a[1]-b[1]);
  if(!l.length)return{km:num(c.km)};const z=l[l.length-1],a=l[0],d=(fin(z[0])-fin(a[0]))/DIA,r=d>=90&&z[1]>a[1]?(z[1]-a[1])/d:0,h=Math.max(0,-dias(z[0]));return{km:z[1],f:z[0],hace:h,r,hoy:r?z[1]+r*h:z[1]}}
/** Gasto del plazo, de 0 a 1, y lo que falta. Manda lo que llegue antes, fecha o kilómetros. */
function vida(t,R=rodaje()){const u=ultimo(t),p=proximo(t,u);if(!p)return{u,p};const o=[];
  if(fin(p.f)){const d=dias(p.f),tot=u?(fin(p.f)-fin(u.f))/DIA:365;o.push({g:tot>0?1-d/tot:1,d,x:d<0?'Ya toca':d==0?'Toca hoy':plazo(d)})}
  if(num(p.km)!=null&&R.hoy!=null){const q=num(p.km)-R.hoy,tot=num(u?.km)!=null?num(p.km)-num(u.km):num(p.repkm)||t.repkm||0;o.push({g:tot>0?1-q/tot:q<=0?1:0,d:R.r?q/R.r:null,q,x:q<=0?'Ya toca':'faltan '+(R.r?'unos ':'')+ent(R.r?Math.round(q/100)*100:q)+' km'})}
  const m=o.sort((a,b)=>b.g-a.g)[0];return m?{u,p,...m,g:Math.max(0,Math.min(1,m.g))}:{u,p}}
const elEn=f=>(/^\d{4}-\d\d$/.test(f)?'en ':'el ')+fec(f);
function cambios(){const R=rodaje(),L=CAMBIOS[ve].map(t=>[t,vida(t,R)]),km=L.some(([,v])=>v.p&&num(v.p.km)!=null),viejo=km&&(R.km==null||!(R.hace<=120));
  return`<section id="cambios"><div class="cap"><h2>Aceite y filtros</h2><button class="lig" data-cambio="">Anotar cambio</button></div>${L.map(([t,v])=>{const c=v.g==null?'gris':v.g>=1?'rojo':v.g>.85?'ambar':'verde',p=v.p;
    return`<button class="cam" data-cambio="${t.k}"><span class="cap"><b>${t.n}</b><span class="est ${c}">${h(v.g==null?v.u?'Sin plazo':'Sin anotar':v.x)}</span></span><span class="uso ${t.g}${v.g==null?' nada':''}" style="--g:${((v.g||0)*100).toFixed(1)}%;--k:${(v.g||0).toFixed(2)}" role="img" aria-label="${v.g==null?'Sin plazo':Math.round(v.g*100)+' % del plazo gastado'}"><i></i></span><small>${v.u?`Cambiado ${elEn(v.u.f)}${v.u.km?`, con ${ent(v.u.km)} km`:''}.`:'Toque para anotar el último cambio.'}${p?` Toca ${[p.f&&(fin(p.f)<hoy()?'desde ':'antes de ').replace('antes de ',/^\d{4}-\d\d$/.test(p.f)?'en ':'el ')+fec(p.f),num(p.km)!=null&&'a los '+ent(p.km)+' km'].filter(Boolean).join(' o ')}${p.calc?', según el plazo habitual':''}.`:v.u?' Toque para decir cada cuánto se cambia.':''}</small></button>`}).join('')}
    <div class="cap kms"><small>${R.km==null?'Faltan los kilómetros del cuadro.':R.f?`Última lectura: ${ent(R.km)} km, ${hace(R.hace)}.${R.r?` A su ritmo, hoy unos ${ent(Math.round(R.hoy/100)*100)}.`:viejo?' Actualícela para saber cuánto falta.':''}`:`Última lectura: ${ent(R.km)} km.`}</small><button class="${viejo?'pri':'lig'}" data-km>Poner kilómetros</button></div></section>`}
/** Solo los kilómetros: lo que más se repite, en dos toques. */
function formaKm(){const c=coche(),h0=iso(new Date());abre(`<form><h2>Kilómetros del cuadro</h2><label>Kilómetros<input name="km" inputmode="numeric" required autocomplete="off" placeholder="${h(ent(c.km))}"></label><label>Fecha<input type="date" name="f" value="${h0}" max="${h0}" required></label><p id="kmmal" class="ojo" role="alert" hidden></p><div class="pie"><button class="pri">Guardar</button><button type="button" data-cierra>Cancelar</button></div></form>`);
  const f=$('#dlg form');let si;f.onsubmit=e=>{e.preventDefault();const k=+f.elements.km.value.replace(/[.\s]/g,''),m=$('#kmmal'),no=t=>{m.hidden=false;m.textContent=t};if(!Number.isInteger(k)||k<1)return no('Escriba solo la cifra.');
    if(k<(num(c.km)||0)&&si!=k){si=k;return no(`Son menos que los anotados (${ent(c.km)}). Si es correcto, pulse Guardar otra vez.`)}DATOS.vehiculos.pon({...c,km:String(k),kmf:f.elements.f.value});$('#dlg').close();dibuja()}}
const junta=l=>{const n=l.map((t,i)=>i?t.n[0].toLowerCase()+t.n.slice(1):t.n);return n.length>1?n.slice(0,-1).join(', ')+' y '+n[n.length-1]:n[0]};
/** Anotar uno o varios cambios hechos el mismo día. Deja programado el siguiente. */
function formaCambio(ks,av){const T=CAMBIOS[ve],h0=iso(new Date()),c=coche(),u1=ks.length==1&&!av&&ultimo(T.find(t=>t.k==ks[0]));
  abre(`<form id="fcam"><h2>Anotar cambio</h2><fieldset class="tipos"><legend>Qué se ha cambiado</legend>${T.map(t=>{const a=mio('avisos').find(a=>!a.hecho&&cubre(a,t)&&(num(a.rep)||num(a.repkm))),m=a?a.rep:t.rep,k=a?a.repkm:t.repkm;return`<div class="tc"><label><input type="checkbox" name="t" value="${t.k}" ${ks.includes(t.k)?'checked':''}><span>${t.n}</span></label><div class="otra"><span>Cada</span><input name="m-${t.k}" value="${h(m||'')}" inputmode="numeric" aria-label="Meses, ${t.n}"><span>meses o</span><input name="k-${t.k}" value="${h(k||'')}" inputmode="numeric" aria-label="Kilómetros, ${t.n}"><span>km</span><small>${t.de}</small></div></div>`}).join('')}</fieldset>
  <div class="dos"><label>Fecha<input type="date" name="f" value="${h0}" max="${h0}" required></label><label>Kilómetros<input name="km" inputmode="numeric" autocomplete="off" placeholder="${h(ent(c.km))}"></label></div><div class="dos"><label>Coste (€)<input name="eu" inputmode="decimal" autocomplete="off"></label><label>Taller<input name="ta" autocomplete="off"></label></div><small>En el coste, lo pagado en el taller. Si compró usted el aceite o los filtros, anótelos en Compras para no contarlos dos veces.</small><p id="cammal" class="ojo" role="alert" hidden></p><div class="pie"><button class="pri">Guardar</button><button type="button" data-cierra>Cancelar</button></div>${u1?`<div class="solo"><small>¿No lo ha cambiado ahora? Guarde solo el plazo y contará desde el último cambio, ${elEn(u1.f)}.</small><button type="button" id="soloplazo">Guardar solo el plazo</button></div>`:''}</form>`);
  const f=$('#fcam'),v=n=>f.elements[n].value.trim(),mal=t=>{const m=$('#cammal');m.hidden=false;m.textContent=t;m.scrollIntoView({block:'nearest'})};
  const marca=()=>T.filter(t=>f.querySelector(`[value="${t.k}"]:checked`)).map(t=>({t,rep:+v('m-'+t.k)||0,repkm:+v('k-'+t.k).replace(/[.\s]/g,'')||0}));
  /** Cierra los avisos de lo elegido, conserva lo que no se ha tocado y programa el siguiente. */
  const programa=(S,dia,km,cierra)=>{const N=S.map(s=>s.t.k);
    for(const a of mio('avisos').filter(a=>!a.hecho&&((cierra&&a.id==av)||tipos(a).some(t=>N.includes(t.k))))){const q=tipos(a).filter(t=>!N.includes(t.k));if(cierra)DATOS.avisos.pon({...a,hecho:dia});else DATOS.avisos.quita(a.id);if(q.length&&N.length)DATOS.avisos.pon({...a,id:'a-'+uid()+'q',q:junta(q),pz:q[0].pz})}
    const G={};S.filter(s=>s.rep||s.repkm).forEach(s=>(G[[s.t.pz,s.rep,s.repkm]]??=[]).push(s));
    Object.values(G).forEach((g,i)=>{const{rep,repkm}=g[0],a={id:'a-'+uid()+i,v:ve,pz:g[0].t.pz,q:junta(g.map(s=>s.t)),est:'Sí',alta:h0};if(rep){a.rep=String(rep);a.f=mas(dia,rep)}if(repkm){a.repkm=String(repkm);if(km)a.km=String(km+repkm)}DATOS.avisos.pon(a)});
    $('#dlg').close();dibuja()};
  f.onsubmit=e=>{e.preventDefault();const S=marca(),dia=v('f'),km=+v('km').replace(/[.\s]/g,'')||0,eu=v('eu')?cifra(v('eu')):null;
    if(!S.length)return mal('Marque al menos una cosa.');if(v('eu')&&eu==null)return mal('El coste debe ser una cifra, por ejemplo 85,50.');if(v('km')&&!km)return mal('Los kilómetros deben ser una cifra.');
    if(!km&&S.some(s=>s.repkm&&!s.rep))return mal('Escriba los kilómetros del cuadro: sin ellos no se puede calcular cuándo toca otra vez.');
    // Un cambio antiguo, anterior al último anotado, solo completa el historial.
    const N=S.filter(s=>{const u=ultimo(s.t);return!u||orden(u.f)<=orden(dia)});
    [...new Set(S.map(s=>s.t.pz))].forEach((pz,i)=>{const g=S.filter(s=>s.t.pz==pz).map(s=>s.t),o={id:'r-'+uid()+i,v:ve,pz,q:junta(g),f:dia,alta:h0};if(km)o.km=String(km);if(eu!=null)o.eu=i?'0':String(eu);if(i&&eu!=null)o.nota='Coste incluido en el otro apunte del mismo día.';if(v('ta'))o.ta=v('ta');DATOS.revisiones.pon(o)});
    if(km>(num(c.km)||0))DATOS.vehiculos.pon({...c,km:String(km),kmf:dia});programa(N,dia,km,1)};
  const b=$('#soloplazo');if(b)b.onclick=()=>{const S=marca(),k=num(u1.km)||0;if(S.length!=1||S[0].t.k!=ks[0])return mal('Para cambiar solo el plazo, deje marcada una sola cosa: '+T.find(t=>t.k==ks[0]).n+'.');
    if(!S[0].rep&&!S[0].repkm)return mal('Escriba cada cuántos meses o kilómetros.');if(!S[0].rep&&!k)return mal('Del último cambio no constan los kilómetros. Escriba el plazo en meses, o añada los kilómetros a ese apunte del historial.');programa(S,u1.f,k)}}
// ---------- Lo que cuesta ----------
/** «85,50», «85.50», «1.250» y «1.250,50». Devuelve null si no es una cifra. */
const cifra=t=>{t=String(t).replace(/[€\s]/g,'');if(/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t))t=t.replace(/\./g,'');t=t.replace(',','.');return/^\d+(\.\d{1,2})?$/.test(t)?+t:null};
const TIENDA={revisiones:'Arreglo',compras:'Compra',seguros:'Seguro'};
/** Todo lo que cuesta mantenerlo, sin multas ni combustible. Lo anterior a la compra del vehículo no lo pagó él. */
function apuntes(w=ve){const de=t=>DATOS[t].todas().filter(x=>x.v==w),fc=DATOS.vehiculos.una(w)?.fc,mia=f=>!fc||!f||orden(f)>=fc;
  return[...de('revisiones').filter(r=>!esLug(r)&&!(esLav(r)&&num(r.eu)==null)&&mia(r.f)).map(r=>({t:'revisiones',x:r,q:r.q,f:r.f,c:/^(itv|papeles)$/.test(r.pz)?'ITV e impuestos':esLav(r)?'Lavados':'Arreglos y taller'})),
    ...de('compras').filter(x=>x.est!='Por comprar').map(x=>({t:'compras',x,q:x.q,f:x.f,c:'Recambios y material'})),...de('seguros').map(s=>({t:'seguros',x:s,q:s.cia,f:s.ini,c:'Seguro'}))].map(a=>({...a,eu:num(a.x.eu)})).sort((a,b)=>orden(b.f).localeCompare(orden(a.f)))}
let periodo='';
const suma=l=>l.reduce((s,a)=>s+(a.eu||0),0);
function tique(){const A=apuntes().filter(a=>a.eu>0),anios=[...new Set(A.map(a=>(a.f||'').slice(0,4)).filter(Boolean))];if(periodo&&!anios.includes(periodo))periodo='';
  const l=A.filter(a=>!periodo||(a.f||'').startsWith(periodo)),tot=suma(l),falta=apuntes().filter(a=>a.eu==null&&(!periodo||(a.f||'').startsWith(periodo))).length,C=['Arreglos y taller','Recambios y material','Seguro','ITV e impuestos','Lavados'].map(c=>[c,l.filter(a=>a.c==c)]).filter(c=>c[1].length);
  const ini=l.map(a=>fin(a.f)).filter(Boolean).sort((a,b)=>a-b)[0],des=periodo?new Date(+periodo,0,1):ini,has=periodo?new Date(Math.min(hoy(),new Date(+periodo,11,31))):hoy(),mes=des?(has-des)/DIA/30.44:0,otro=ve=='moto'?'coche':'moto',so=suma(apuntes(otro).filter(a=>!periodo||(a.f||'').startsWith(periodo)));
  return`${anios.length?`<div class="per" role="group" aria-label="Periodo">${['',...anios].map(y=>`<button data-periodo="${y}" aria-pressed="${y==periodo}">${y||'Todo'}</button>`).join('')}</div>`:''}<div class="tique"><div class="papel"><p class="tt">${ve=='moto'?'Mantener la moto':'Mantener el coche'}<span>${periodo||(ini?`Desde ${MES[ini.getMonth()]} de ${ini.getFullYear()}`:'Sin precios anotados')}</span></p>
  ${C.map(([c,g])=>`<details class="li"><summary><span>${c}</span><i></i><b>${eur(suma(g))}</b></summary>${g.map(a=>`<button data-edita="${a.t}|${h(a.x.id)}"><span>${h(a.q)}<small>${h(fec(a.f,1))}</small></span><b>${eur(a.eu)}</b></button>`).join('')}</details>`).join('')}
  <p class="tot"><span>Total</span><b>${eur(tot)}</b></p>${mes>=3&&tot?`<p class="lin"><span>De media, al mes</span><b>${eur(tot/mes)}</b></p>`:''}${so?`<p class="lin"><span>Coche y moto juntos</span><b>${eur(tot+so)}</b></p>`:''}${falta?`<p class="pend">${falta==1?'Falta 1 precio':`Faltan ${falta} precios`}: el total real puede ser mayor.</p>`:''}<p class="lin">Sin multas ni combustible.</p></div></div>`}
const sinPrecio=()=>apuntes().filter(a=>a.eu==null),filaP=a=>`<div class="precio"><label><span>${h(a.q)}<small>${h([TIENDA[a.t],fec(a.f,1)].join(' · '))}</small></span><span class="eu"><input data-cuesta="${a.t}|${h(a.x.id)}" inputmode="decimal" autocomplete="off" enterkeyhint="done" placeholder="—"> €</span></label><small class="dice" role="status"></small></div>`;
function costes(){const s=sinPrecio(),n=5;return`<section id="costes"><h2>Lo que cuesta</h2><div id="tique">${tique()}</div>${s.length?`<div class="faltan"><h3>Poner precios que faltan</h3><p class="mut">Escriba la cifra y se guarda sola. Si varias cosas fueron en la misma factura, ponga el total en una y 0 en las demás. También 0 si no le costó nada.</p>${s.slice(0,n).map(filaP).join('')}${s.length>n?`<details><summary>Ver los otros ${s.length-n}</summary>${s.slice(n).map(filaP).join('')}</details>`:''}</div>`:''}</section>`}
document.addEventListener('change',e=>{const i=e.target.closest?.('[data-cuesta]');if(!i)return;const[t,id]=i.dataset.cuesta.split('|'),x=DATOS[t].una(id),d=i.closest('.precio'),m=$('.dice',d);if(!x)return;const v=i.value.trim(),n=v?cifra(v):null;d.classList.remove('ok','mal');
  if(v&&n==null){d.classList.add('mal');m.textContent='Escriba solo la cifra, por ejemplo 85,50.';return}
  const o={...x};if(n==null)delete o.eu;else o.eu=String(n);DATOS[t].pon(o);if(n!=null)d.classList.add('ok');m.textContent=n==null?'':n?'Anotado: '+eur(n):'Anotado: sin coste aparte';
  // Solo se rehace el tique: la lista se queda quieta para seguir escribiendo en la siguiente.
  const q=$('#tique'),ab=[...q.querySelectorAll('details')].map(z=>[$('summary span',z).textContent,z.open]);q.innerHTML=tique();q.querySelectorAll('details').forEach(z=>z.open=!!ab.find(y=>y[0]==$('summary span',z).textContent)?.[1])});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches?.('[data-cuesta]'))e.target.blur()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('cambio'in d)formaCambio(d.cambio?[d.cambio]:[CAMBIOS[ve][0].k]);else if('km'in d)formaKm();else if('periodo'in d){periodo=d.periodo;$('#tique').innerHTML=tique()}});
/** Con un precio a medio escribir no se redibuja la página al volver los datos de la hoja. */
const escribiendo=()=>!!document.activeElement?.matches?.('[data-cuesta]');
