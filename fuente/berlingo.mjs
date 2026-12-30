// Citroën Berlingo 1.9D de 2001, con ventanas y sin asientos traseros. Parte del modelo «Peugeot Partner 2004» de DR1KING100K (Sketchfab, CC BY 4.0),
// que comparte carrocería. El frontal anterior a la reforma de 2002, las ruedas y los bajos son propios. El original no se guarda en el repositorio.
// Uso: node fuente/berlingo.mjs scene.gltf  ->  modelos/berlingo.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo} from './util.mjs';import * as K from './kit.mjs';
const t=new Taller(),l=await K.lee(process.argv[2]),{Sup,pieza,cinta,espejo,reduce,parte,corta,signo,infla,rejilla}=K,E=1.11,DY=.115,DZ=.166;
const g=re=>{const x=l.find(x=>re.test(x.n));if(!x)throw Error('falta '+re);const q=x.g.clone();for(const k of Object.keys(q.attributes))if(k!='position'&&k!='normal')q.deleteAttribute(k);return q.scale(E,E,E).translate(0,DY,DZ)};
const pon=(q,no,m,r=1)=>{if(r<1)q=reduce(q,r,.002);q=q.index?q.toNonIndexed():q;if(!q.attributes.position.count)return;(t.p[no+'|'+m]??=[]).push(q)};
const ZC=1.585;let cuerpo=g(/partner013_body/),neg=g(/partner004_/);const S0=new Sup(K.une([cuerpo,neg]));
// ---- Cuerpo hasta el paso de rueda delantero; el resto se hace nuevo
let c=corta(cuerpo,ZC);{const[a,b]=parte(c,(x,y,z)=>Math.max(z+1.70,y-.655));pon(a,'coche','plastico',.5);const[f,r]=parte(b,(x,y,z)=>Math.max(1.45-z,y-.60));pon(f,'coche','plastico');pon(r,'coche','pintura',.6)}
// Fuera baca, alerón y letreros; quedan molduras, gomas, manillas y limpiaparabrisas
pon(K.filtra(corta(neg,ZC),(x,y,z)=>true),'coche','plastico',.7);
pon(corta(K.filtra(g(/partner027_/),(x,y)=>y<1.0),ZC),'bajos','negro',.6);
for(const n of[/partner022_/,/partner023_/,/partner024_/,/partner025_/])pon(g(n),'coche','vidriocoche');pon(g(/partner028_/),'pilotos','rojovidrio');pon(g(/partner029_/),'pilotos','fondopiloto');pon(g(/partner026_/),'coche','ambar');pon(g(/partner019_/),'coche','espejo');
// Interior de trabajo: solo los asientos delanteros
pon(g(/partner010_/),'coche','interior',.25);pon(g(/Object009_icduz/),'coche','salpicadero',.35);pon(g(/3753165_kol/),'coche','asientos',.6);pon(g(/3753166_orta/),'coche','negro',.5);pon(g(/leather_dir/),'coche','salpicadero',.6);t.pon('coche','interior',caja(0,.50,-.80,1.24,.03,2.2,.01));
// ---- Frontal
const NB=10,NA=64,cy=.55;const sec=[];const ray=(a)=>{const d=new T.Vector3(Math.cos(a),Math.sin(a),0),h=S0.b.raycastFirst(new T.Ray(V(d.x*3,cy+d.y*3,ZC-.004),d.clone().negate()),T.DoubleSide);return h?[h.point.x,h.point.y]:null};
let a0=-1.1;while(!(ray(a0)?.[0]>.6)&&a0<.3)a0+=.004;for(let i=0;i<=NA;i++){const p=ray(a0+(Math.PI/2-a0)*i/NA);if(p)sec.push(p)}console.log('sección',a0.toFixed(2),sec[0],sec.length);sec[sec.length-1][0]=0;{const[x,y]=sec[0],n=14;sec.unshift(...Array.from({length:n},(_,i)=>[x+.006-.030*(1-i/n)**2,.235+(y-.235)*i/n]))}const base=Array.from({length:NB},(_,i)=>[sec[0][0]*i/NB,sec[0][1]]),s=[...base,...sec];const ymax=Math.max(...sec.map(p=>p[1]));
const cara=(x,y)=>2.054-.23*Math.pow(Math.abs(x)/.84,2.5)-.42*Math.max(0,y-.645)**1.05-1.5*Math.max(0,.40-y)**2;
const F=[s.map(([x,y])=>[x,y,ZC-.004])];for(let i=1;i<=40;i++){const q=1-Math.pow(i/40,1.7),k=Math.pow(1-Math.pow(q,3.4),1/3.4);F.push(s.map(([x,y],j)=>{const arr=Math.max(0,Math.min(1,(y-.62)/.16)),xx=x*q;let yy=cy+(y-cy)*q;const z=ZC+(cara(xx,yy)-ZC)*k;yy-=.40*(z-ZC)*arr*q*q;return[xx,yy,z]}))}
let morro=K.une([rejilla(F)]);{const P=morro.attributes.position,a=V(),b=V(),d=V();for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);d.fromBufferAttribute(P,i+2);const n=b.clone().sub(a).cross(d.clone().sub(a)),q=a.clone().sub(V(0,.5,1.3));if(n.dot(q)<0){P.setXYZ(i+1,d.x,d.y,d.z);P.setXYZ(i+2,b.x,b.y,b.z)}}}
const S=new Sup(K.une([morro,espejo(morro)]));const quita=f=>{const[a,b]=parte(morro,f);morro=b;return a};
const yp=.605,pg=quita((x,y,z)=>y-yp),PG=infla(pg,.010);for(const q of[PG,espejo(PG)])t.pon('coche','plastico',q,45);
const FA=redondea([[.355,.655],[.375,.735],[.48,.775],[.64,.79],[.755,.775],[.775,.72],[.765,.655],[.60,.640],[.44,.640]],.25,5);quita((x,y,z)=>Math.max(signo(x,y,FA)+.004,1.62-z));t.espejo('coche','pintura',morro,30);
K.faro(t,S,FA,[[.545,.712,.058],[.700,.712,.036]]);

// Rejilla entre los faros, con el hueco y las lamas del color del coche
t.espejo('coche','negro',pieza(S,'z',[[0,.640],[0,.742],[.20,.738],[.325,.722],[.335,.655],[.325,.640]],{off:.004,canto:.004,paso:.025,bisel:0}),30);for(const y of[.662,.690,.718])t.espejo('coche','pintura',cinta(S,'z',[[0,y],[.318,y-.004]],.011,{off:.012}),0);
// Doble galón cromado
for(const y of[.675,.715]){const q=[[-.075,y-.022],[0,y+.018],[.075,y-.022]];t.pon('coche','cromo',cinta(S,'z',q,.017,{off:.024}),0)}
const SP=new Sup(K.une([PG,espejo(PG)]));t.espejo('coche','surco',cinta(SP,'z',[[0,.535],[.80,.535]],.006,{off:.001}),0);t.espejo('coche','negro',pieza(SP,'z',redondea([[0,.395],[0,.325],[.44,.325],[.50,.345],[.50,.395]],.12,2),{off:.006,canto:.006,paso:.03,bisel:0}),30);for(const y of[.345,.372])t.espejo('coche','plastico',cinta(SP,'z',[[0,y],[.49,y]],.008,{off:.012}),0);K.placaM(t,SP,0,.468,'z');
const junta=(eje,p)=>t.espejo('coche','surco',cinta(S,eje,p,.007,{off:.0012}),0);junta('y',[[0,1.962],[.33,1.945]]);
K.placaM(t,S0,0,.825,'-z');
// Ruedas de 175/70 R14 con tapacubos
const EJ=[[1.242,.713],[-1.424,.720]];K.ruedas(t,EJ,{R:.300,ancho:.175,rl:.183,tapa:6,hueco:[.030,.030],paso:.35,xi:.80});t.pon('bajos','negro',caja(0,.29,0,1.30,.09,3.4,.02));for(const q of[1,-1])t.pon('bajos','negro',caja(q*.70,.28,-.08,.14,.08,1.9,.02));
t.pon('escape','acero',cil([.42,.25,-1.7],[.42,.245,-2.03],.021,.021,16));
t.sombrea({alcance:.42,rayos:24,sin:K.SIN});K.aclara(t);await t.escribe(process.argv[3]||new URL('../modelos/berlingo.glb',import.meta.url).pathname);
