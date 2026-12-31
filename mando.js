// Mando de luces, ráfaga y claxon. Lo usan la aplicación y la página de los coches de los amigos.
const MANDO=(()=>{
const DIB={faro:'<path d="M13 5c4.500 0 8 3 8 7s-3.500 7-8 7c-2.500 0-3.500-3-3.500-7S10.500 5 13 5zM6 8.500 2.500 9.500M6 12H2M6 15.500l-3.500-1"/>',rafaga:'<path d="M13 5c4.500 0 8 3 8 7s-3.500 7-8 7c-2.500 0-3.500-3-3.500-7S10.500 5 13 5zM6 7H2M6 12H2M6 17H2"/>',claxon:'<path d="M3 10v4h4l7 5V5l-7 5zM17.500 9a4.500 4.500 0 0 1 0 6M20 6.500a8 8 0 0 1 0 11"/>'};
const svg=(n,t=24)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DIB[n]}</svg>`;
/** Notas de cada claxon, en hercios. Son sonidos sintetizados, no grabaciones de esos coches. */
const NOTAS={coche:[415,523],p208:[400,503],expert:[335,420],berlingo:[405],caddy:[400,500]};
let ax=null,suena=null,ve='coche',timbre=null;
/** Dos bocinas de membrana: onda recortada, con mucho armónico, y el eco del morro. */
function pita(si){if(!si){if(suena){const s=suena,t=ax.currentTime,f=Math.max(t,s.t0+.16);suena=null;s.v.gain.cancelScheduledValues(f);s.v.gain.setTargetAtTime(0,f,.022);s.o.forEach(o=>o.stop(f+.25))}return}
  if(suena)return;try{ax??=new(window.AudioContext||window.webkitAudioContext)();ax.resume()}catch{return}const t=ax.currentTime;
  if(!timbre){timbre=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;timbre[i]=Math.tanh(3.2*x+.5)-.25}}
  const v=ax.createGain(),a=ax.createBiquadFilter(),b=ax.createBiquadFilter(),w=ax.createWaveShaper(),e=ax.createDelay(.1),ev=ax.createGain(),o=[];w.curve=timbre;w.oversample='2x';a.type='peaking';a.frequency.value=2300;a.Q.value=1.1;a.gain.value=11;b.type='bandpass';b.frequency.value=1500;b.Q.value=.45;e.delayTime.value=.034;ev.gain.value=.22;
  for(const n of NOTAS[ve]||NOTAS.coche)for(const d of[0,2.4]){const x=ax.createOscillator(),g=ax.createGain();x.type=d?'square':'sawtooth';x.frequency.setValueAtTime(n*.94,t);x.frequency.exponentialRampToValueAtTime(n,t+.035);x.detune.value=d*3;g.gain.value=d?.16:.34;x.connect(g).connect(w);x.start(t);o.push(x)}
  w.connect(a).connect(b).connect(v);b.connect(e).connect(ev).connect(v);v.connect(ax.destination);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.55,t+.012);suena={v,o,t0:t}}
/** Mantener pulsado, con dedo, ratón o teclado. Nunca se queda pillado: se suelta también si la página se oculta. */
function manten(b,f){let on=false;const p=s=>{if(s==on)return;on=s;b.classList.toggle('dale',s);f(s)};
  b.addEventListener('pointerdown',e=>{if(e.button)return;try{b.setPointerCapture(e.pointerId)}catch{}p(true)});for(const n of['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(n,()=>p(false));
  b.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();p(true)}});b.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')p(false)});b.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pagehide',()=>p(false));document.addEventListener('visibilitychange',()=>document.hidden&&p(false))}
let caja=null;const BACA='<path d="M3 9h18M3 15h18M6 9v6M12 9v6M18 9v6M5 15v4M19 15v4"/>';
/** Cuarto botón, solo en los coches con baca. */
function conBaca(si,f){const b=document.createElement('button');b.type='button';b.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${BACA}</svg><span>Baca</span>`;b.setAttribute('aria-pressed',si);b.onclick=()=>{const s=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',s);f(s)};caja.append(b);caja.classList.add('cuatro')}
function monta(e){caja=e;e.innerHTML=`<button type="button" data-m="luces" aria-pressed="false">${svg('faro')}<span>Luces</span></button><button type="button" data-m="rafaga">${svg('rafaga')}<span>Ráfaga</span></button><button type="button" data-m="claxon">${svg('claxon')}<span>Claxon</span></button>`;
  const[l,r,c]=e.children;l.onclick=()=>{const s=!ESCENA.luces?.();ESCENA.luces?.(s);l.setAttribute('aria-pressed',!!s);document.body.classList.toggle('noche',!!s)};manten(r,s=>ESCENA.rafaga?.(s));manten(c,s=>{pita(s);if(s)navigator.vibrate?.(35)})}
/** Al cambiar de vehículo se apaga todo. */
function para(v){ve=window.PROPIO?.id||v;pita(false);ESCENA.luces?.(false);caja?.firstElementChild?.setAttribute('aria-pressed','false');document.body.classList.remove('noche')}
return{monta,para,svg,conBaca}})();
