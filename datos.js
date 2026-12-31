// Conexión con la hoja privada. Sin enlace personal no hay datos: la página pública está vacía.
// Cada cambio se guarda primero en el dispositivo y después se envía: se puede usar sin cobertura.
// Las aplicaciones de los amigos (PROPIO, en amigos.js) guardan todo solo en su dispositivo, con otro prefijo y sin hoja.
const PRE=window.PROPIO?'garaje-'+PROPIO.dir+'-':'garaje-',LOCAL=!!window.PROPIO;
const DATOS=(()=>{
const T=['vehiculos','revisiones','avisos','seguros','compras','partes','multas'];
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const lee=t=>{const m=String(t).match(/#enlace=(.+)$/);if(!m)return;let a;try{a=decodeURIComponent(m[1].trim()).split('|')}catch{return}
  if(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(a[0])&&/^\w{20,}$/.test(a[1]||''))return{u:a[0],k:a[1]}};
const n=!LOCAL&&lee(location.hash);if(n){P(PRE+'enlace',n);history.replaceState(null,'',location.pathname+location.search)}
let E=G(PRE+'enlace'),temp,enviando=false,avisa=()=>{};
const pide=async(op,x)=>{if(!E)throw Error('Falta su enlace personal.');const r=await fetch(E.u,{method:'POST',body:JSON.stringify({k:E.k,op,...x})}).then(r=>r.json());if(!r.ok)throw Error(r.error);return r.r};
const luego=t=>{clearTimeout(temp);temp=setTimeout(envia,t)};
const almacen=h=>{const kd=PRE+h,kc=PRE+'cola-'+h;let D=G(kd,{}),cola=G(kc,{});return{todas:()=>Object.values(D),una:id=>D[id],pend:()=>Object.keys(cola).length,
  pon(d){d={...d,id:String(d.id)};D[d.id]=d;if(!LOCAL)cola[d.id]=d;const ok=P(kc,cola)&&P(kd,D);luego(700);return ok},
  quita(id){delete D[id];if(!LOCAL)cola[id]=null;P(kc,cola);P(kd,D);luego(700)},
  recibe(r){D=Object.fromEntries(r.map(x=>[x.id,x]));for(const[i,d]of Object.entries(cola))if(d)D[i]=d;else delete D[i];P(kd,D)},
  async envia(){for(let l;(l=Object.keys(cola).slice(0,40)).length;){const c=l.map(id=>({id,d:cola[id]})),antes=c.map(x=>JSON.stringify(x.d));await pide('lote',{h,c});l.forEach((id,i)=>{if(JSON.stringify(cola[id]??null)==antes[i])delete cola[id]});P(kc,cola)}}}};
const A=Object.fromEntries(T.map(t=>[t,almacen(t)])),pend=()=>T.reduce((s,t)=>s+A[t].pend(),0);
const estado=e=>avisa(e?(e.message=='clave'?'El enlace personal ya no es válido.':pend()?'Cambios guardados en este dispositivo, pendientes de enviar a la hoja.':'Sin conexión con la hoja. Se muestran los últimos datos.'):'');
async function envia(){clearTimeout(temp);if(enviando||!E)return;enviando=true;let err;try{for(const t of T)await A[t].envia()}catch(e){err=e;temp=setTimeout(envia,30000)}enviando=false;estado(err)}
// Matrícula del enlace de cada amigo: #m=… Se guarda y se quita de la barra de direcciones.
if(LOCAL){const m=/^#m=([^&]{4,14})$/.exec(location.hash),v=A.vehiculos.una('coche');let t='';try{t=m?decodeURIComponent(m[1]).toUpperCase().replace(/[^A-Z0-9 -]/g,''):''}catch{}if(!v)A.vehiculos.pon({id:'coche',n:PROPIO.n,mot:PROPIO.mot,col:PROPIO.col,neu:PROPIO.neu,...(t?{mat:t}:{})});else if(t&&t!=v.mat)A.vehiculos.pon({...v,mat:t});
/* mot0: texto que traía antes, si no lo ha cambiado su dueño. Motor que se supo después de abrir la aplicación por primera vez */{const w=A.vehiculos.una('coche');if(v&&PROPIO.mot&&(!v.mot||v.mot==PROPIO.mot0))A.vehiculos.pon({...w,mot:PROPIO.mot})}
if(m)history.replaceState(null,'',location.pathname+location.search)}
return{hay:()=>LOCAL||!!E,
  /** Recupera una copia guardada. Devuelve cuántos apuntes trae, o lanza un error si el archivo no es una copia. */
  repone(txt){const j=JSON.parse(txt);if(!j||typeof j!='object'||!T.some(t=>Array.isArray(j[t])))throw Error('no es una copia');let n=0;for(const t of T){const l=(Array.isArray(j[t])?j[t]:[]).filter(x=>x&&typeof x=='object'&&x.id!=null);A[t].recibe(l);n+=l.length}return n},...A,envia,pendientes:pend,al(f){avisa=f},
  enlace:()=>E?location.origin+location.pathname+'#enlace='+encodeURIComponent(E.u+'|'+E.k):'',
  conecta(t){const n=lee(t);if(!n)return false;P(PRE+'enlace',E=n);return true},
  copia:()=>JSON.stringify(Object.fromEntries(T.map(t=>[t,A[t].todas()])),null,1),
  async trae(){if(!E)return;try{const r=await pide('todo');for(const t of T)A[t].recibe(r[t]||[]);await envia()}catch(e){estado(e)}}}
})();
addEventListener('online',()=>DATOS.envia());
// Con la página ya abierta, el enlace personal solo cambia lo que va tras #: se recarga para recogerlo. Otra ventana sin conectar se recarga al conectarse una.
addEventListener('hashchange',()=>{if(location.hash.startsWith(LOCAL?'#m=':'#enlace='))location.reload()});
addEventListener('storage',e=>{if(e.key==PRE+'enlace'&&!e.oldValue&&e.newValue)location.reload()});
