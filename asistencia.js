// Asistencia en carretera: botón SOS, teléfonos de la aseguradora y qué hacer fuera de España. Sin red: todo está en este archivo.
// Teléfonos públicos, comprobados el 02/01/2027. Fuentes y dudas en docs/asistencia.md. La compañía sale del seguro anotado, no de aquí.
const ASIS=[{si:/l[ií]nea\s*directa/i,n:'Línea Directa',
  coche:{es:['919 180 180'],fuera:['+800 120 123 80','+34 919 180 180']},
  moto:{es:['919 181 181'],fuera:['+800 120 123 80','+34 919 181 181']}}];
/** Sin pedir la ubicación: el móvil cambia solo de zona horaria al cruzar la frontera. Solo decide qué cartel va primero. */
const enEspana=()=>/^(Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Madrid');
const tlf=t=>'tel:'+t.replace(/[^\d+]/g,''),llama=(t,g,c='')=>`<a class="num ${c}" href="${tlf(t)}"><b>${h(t)}</b><span>${g}</span></a>`;
function asistencia(){
  const v=vig(),s=v.hoy||v.sig||v.ant[0],c=coche(),a=s&&ASIS.find(x=>x.si.test(s.cia||'')),n=a&&a[ve],suyo=(/\+?\d[\d .-]{6,}\d/.exec(s?.tel||'')||[])[0],
    limpio=t=>t.replace(/\D/g,'').replace(/^(00)?34(?=\d{9}$)/,''),otro=suyo&&!(n&&[...n.es,...n.fuera].some(t=>limpio(t)==limpio(suyo)))?llama(suyo,'Anotado en su seguro','alt'):'',
    fuera=`<div class="poste"><h3>Fuera de España</h3>${n?llama(n.fuera[0],'Número internacional de '+a.n)+llama(n.fuera[1],'Si el primero no conecta','alt'):''}<p><b>En una autopista de Francia,</b> use el poste SOS naranja o llame al 112: solo puede ir una grúa autorizada. Avise también a su seguro y guarde la factura.</p></div>`,
    dentro=n||otro?`<div class="panel"><h3>En España</h3>${n?llama(n.es[0],a.n+', 24 horas'):''}${otro}</div>`:'',
    datos=[['Matrícula',c.mat],['Póliza',s?.pol],['Titular',s?.tit]].filter(x=>x[1]);
  abre(`<div class="asis"><h2>Asistencia en carretera</h2>${!s?'<p class="ojo">No hay ningún seguro anotado en este vehículo. Anótelo y aquí saldrá su teléfono.</p>':!n&&!otro?`<p class="ojo">No hay teléfono de ${h(s.cia||'su seguro')}. Añádalo en «Seguro», «Teléfono».</p>`:s!=v.hoy?'<p class="ojo">El seguro anotado no está en vigor hoy. Compruebe cuál es el actual.</p>':''}
  ${enEspana()?dentro+fuera:fuera+dentro}
  <a class="num urge" href="tel:112"><b>112</b><span>Heridos, fuego o peligro. En toda la Unión Europea</span></a>
  ${datos.length?`<div><small>Téngalo a mano</small><dl class="dat">${datos.map(x=>`<dt>${x[0]}</dt><dd>${h(x[1])}</dd>`).join('')}</dl></div>`:''}
  <p class="mut">${n?'Teléfonos comprobados el 2 de enero de 2027. ':''}La cobertura depende de su póliza.</p><div class="pie"><button data-cierra>Cerrar</button></div></div>`)}
document.addEventListener('click',e=>{if(e.target.closest('[data-sos]'))asistencia()});
