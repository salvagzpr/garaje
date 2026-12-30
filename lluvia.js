// Lluvia sobre el coche: datos de Open-Meteo (gratis, sin clave) y cuánto ensucia o limpia cada día desde el último lavado.
// Aquí no va ningún lugar: lo elige el usuario y se guarda con sus datos privados.
const LLUVIA=(()=>{
/** Umbrales por día: mm en todo el día y mm en la hora más fuerte. Razones en docs/lavados.md. Un día es fuerte si cumple uno de los dos. */
const UMBRAL={nada:.2,chispeo:{dia:2.5,hora:2},fuerte:{dia:15,hora:7}};
/** Efecto: suciedad de arriba (m), de bajos y ruedas (b) y marcas de gota con arena (g), de 0 a 1. */
const EFECTO={chispeo:e=>({m:Math.min(1,e.m+.04),b:Math.min(1,e.b+.02),g:Math.min(1,e.g+.4)}),moderada:e=>({m:e.m*.65,b:e.b*.9,g:e.g*.35}),fuerte:e=>({m:e.m*.25,b:e.b*.72,g:0})};
const EXP=.55,TOPE=90,grado=d=>d==null||d<=0?0:Math.min(1,Math.pow(d/TOPE,EXP)),dia1=m=>grado(TOPE*Math.pow(m,1/EXP)+1);
const tipo=x=>!x||x[0]<UMBRAL.nada?'':x[0]>=UMBRAL.fuerte.dia||x[1]>=UMBRAL.fuerte.hora?'fuerte':x[0]<UMBRAL.chispeo.dia&&x[1]<UMBRAL.chispeo.hora?'chispeo':'moderada';
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,resta=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return iso(d)};
/** Repasa los días en orden. La lluvia del mismo día del lavado no cuenta: no se sabe si cayó antes o después. */
function repasa(d,llovido={}){if(d==null)return{m:0,b:0,g:0,dias:[]};const n=Math.min(d,TOPE);let e={m:grado(d-n),b:grado(d-n),g:0};const dias=[];
  for(let i=n-1;i>=0;i--){const f=resta(i),x=llovido[f],t=tipo(x);e={m:dia1(e.m),b:dia1(e.b),g:e.g};if(t)e=EFECTO[t](e);dias.push({f,t,mm:x?x[0]:null,m:e.m})}
  return{...e,dias}}
// ---------- Consulta ----------
const CL=(window.PROPIO?'garaje-'+PROPIO.dir+'-':'garaje-')+'lluvia',CADA=3*36e5,REINTENTO=15*6e4;let G=null,yendo=null,fallo=0;
const guardado=()=>{if(!G){try{G=JSON.parse(localStorage.getItem(CL))}catch{}if(!G||typeof G.d!='object'||!G.d)G={k:'',t:0,d:{}}}return G};
/** Suma por día local lo ya caído (sin previsión). Lanza un error si la respuesta no es la esperada. */
function lee(j,ahora=Date.now()/1000){const H=j&&j.hourly,o=j&&j.utc_offset_seconds;if(!H||!Array.isArray(H.time)||!Array.isArray(H.rain)||!Array.isArray(H.showers)||!H.time.length||H.rain.length!=H.time.length||H.showers.length!=H.time.length||!Number.isFinite(o))throw Error('respuesta no válida');
  const r={};H.time.forEach((t,i)=>{const a=H.rain[i],b=H.showers[i];if(!Number.isFinite(t)||t>ahora||a==null&&b==null)return;const p=(a||0)+(b||0);if(!Number.isFinite(p)||p<0||p>500)throw Error('dato no válido');
    // Cada valor es lo caído en la hora anterior: el de las 0:00 es del día que acaba.
    const f=new Date((t+o-1800)*1000).toISOString().slice(0,10),x=r[f]??=[0,0];x[0]=Math.round((x[0]+p)*100)/100;x[1]=Math.max(x[1],p)});return r}
/** Lo guardado solo vale para los mismos lugares. */
const firma=l=>JSON.stringify(l.map(x=>[x.f,x.la,x.lo])),datos=l=>{const s=guardado();return l.length&&s.kl==firma(l)?s.d:{}};
const en=(l,f)=>l.filter(x=>x.f<=f).pop()||l[0];
/** Una consulta cada vez: si llega otra mientras tanto (por ejemplo, al cambiar de lugar), espera y se comprueba después. */
function pide(l,d){if(yendo)return yendo.then(()=>pide(l,d));const p=yendo=consulta(l,d).finally(()=>{yendo=null});return p}
/** Pide la lluvia si hace falta. l: lugares por fecha, {f, la, lo}; d: días desde el lavado. Nunca lanza errores; dice si hay datos nuevos. */
async function consulta(l,d){if(!l.length||!d)return false;const s=guardado(),n=Math.min(d,TOPE),k=firma(l)+resta(d);
  if(s.k==k&&Date.now()-s.t<CADA&&Date.now()>=s.t||Date.now()-fallo<REINTENTO&&s.kf==k)return false;
  try{const dias=Array.from({length:n},(_,i)=>resta(i)),usa=[...new Set(dias.map(f=>en(l,f)))].slice(0,5),todo={};
    for(const x of usa){const c=new AbortController(),q=setTimeout(()=>c.abort(),12e3);try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${(+x.la).toFixed(2)}&longitude=${(+x.lo).toFixed(2)}&hourly=rain,showers&past_days=${n}&forecast_days=1&timezone=auto&timeformat=unixtime`,{signal:c.signal,referrerPolicy:'no-referrer',credentials:'omit'});if(!r.ok)throw Error('error '+r.status);const y=lee(await r.json());for(const f of dias)if(en(l,f)==x&&y[f])todo[f]=y[f]}finally{clearTimeout(q)}}
    G={k,kl:firma(l),t:Date.now(),d:todo};fallo=0;try{localStorage.setItem(CL,JSON.stringify(G))}catch{}return true}
  catch{fallo=Date.now();s.kf=k;return false}}
async function busca(t){const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=8&language=es&format=json&name='+encodeURIComponent(t.slice(0,80)),{referrerPolicy:'no-referrer',credentials:'omit'});if(!r.ok)throw Error('error '+r.status);const j=await r.json();
  return(Array.isArray(j.results)?j.results:[]).filter(x=>Number.isFinite(x.latitude)&&Number.isFinite(x.longitude)&&x.name).map(x=>({n:String(x.name),z:[x.admin1,x.country].filter(Boolean).join(', '),la:x.latitude.toFixed(2),lo:x.longitude.toFixed(2)}))}
return{UMBRAL,grado,tipo,repasa,lee,pide,busca,guardado,datos,resta}})();
