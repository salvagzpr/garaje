// Citroën Berlingo 1.9D de 2001, con ventanas y sin asientos traseros. Parte del modelo «Peugeot Partner 2004» de DR1KING100K (Sketchfab, CC BY 4.0),
// que comparte carrocería. El frontal anterior a la reforma de 2002, las ruedas y los bajos son propios. El original no se guarda en el repositorio.
// Uso: node fuente/berlingo.mjs scene.gltf  ->  modelos/berlingo.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo} from './util.mjs';import * as K from './kit.mjs';import {maderas} from './carga.mjs';
const t=new Taller(),l=await K.lee(process.argv[2]),{Sup,pieza,cinta,espejo,reduce,parte,corta,signo,infla,rejilla}=K,E=1.11,DY=.115,DZ=.166;
const g=re=>{const x=l.find(x=>re.test(x.n));if(!x)throw Error('falta '+re);const q=x.g.clone();for(const k of Object.keys(q.attributes))if(k!='position'&&k!='normal')q.deleteAttribute(k);return q.scale(E,E,E).translate(0,DY,DZ)};
const pon=(q,no,m,r=1)=>{if(r<1)q=reduce(q,r,.002);q=q.index?q.toNonIndexed():q;if(!q.attributes.position.count)return;(t.p[no+'|'+m]??=[]).push(q)};
const ZC=1.585;let cuerpo=g(/partner013_body/),neg=g(/partner004_/);const S0=new Sup(K.une([cuerpo,neg]));
// ---- Cuerpo hasta el paso de rueda delantero; el resto se hace nuevo
let c=corta(cuerpo,ZC);{const[a,b]=parte(c,(x,y,z)=>Math.max(z+1.70,y-.655));pon(a,'coche','plastico',.5);const[f,r]=parte(b,(x,y,z)=>Math.max(1.45-z,y-.60));pon(f,'coche','plastico');const esp=(x,y,z)=>Math.abs(x)>.835&&y>.95&&y<1.35&&z>.25&&z<.85;pon(K.filtra(r,esp),'coche','negro',.8);const tch=(x,y)=>y>1.60;pon(K.filtra(r,(x,y,z)=>!esp(x,y,z)&&tch(x,y)),'coche','pintura');pon(K.filtra(r,(x,y,z)=>!esp(x,y,z)&&!tch(x,y)),'coche','pintura',.85)}
// Fuera baca, alerón y letreros; quedan molduras, gomas, manillas y limpiaparabrisas
// La banda lateral corrida es de la Partner de 2004: aquí va del color del coche, con dos molduras cortas encima
{const ng=corta(neg,ZC),lado=(x,y,z)=>Math.abs(x)>.55&&y<.74&&z>-1.25&&z<1.0,detras=(x,y,z)=>z<-1.80&&y>.72&&Math.abs(x)<.66;pon(K.filtra(ng,lado),'coche','pintura');pon(K.filtra(ng,(x,y,z)=>!lado(x,y,z)&&!detras(x,y,z)),'coche','negro')}
pon(corta(K.filtra(g(/partner027_/),(x,y)=>y<1.0),ZC),'bajos','negro',.6);
for(const n of[/partner022_/,/partner023_/,/partner024_/,/partner025_/])pon(g(n),'coche','vidriocoche');pon(g(/partner026_/),'coche','ambar');pon(g(/partner019_/),'coche','espejo');
// Pilotos ahumados: rojo arriba y al borde, casi negro en el centro. Los de la Partner tienen huecos abiertos: se hacen nuevos.
{const SL=new K.SupF((x,y)=>-1.964+1.7*Math.max(0,Math.abs(x)-.665)**1.6+.02*Math.max(0,y-.85));t.espejo('pilotos','rojovidrio',pieza(SL,'-z',redondea([[.652,.655],[.652,.905],[.765,.908],[.812,.880],[.822,.655]],.12,4),{off:.010,canto:.07,paso:.015,bisel:.004}),45);t.espejo('pilotos','negro',pieza(SL,'-z',redondea([[.690,.690],[.684,.800],[.803,.800],[.808,.690]],.08,3),{off:.0125,canto:.004,paso:.015,bisel:0}),45);t.espejo('pilotos','surco',cinta(SL,'-z',[[.655,.803],[.812,.803]],.004,{off:.014}),0)}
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
K.faro(t,S,FA,[[.530,.712,.060],[.708,.712,.034]]);

t.espejo('coche','negro',cinta(S,'z',[[.648,.648],[.656,.782]],.006,{off:.002}),0);for(const s of[1,-1]){const p=S.punto('z',.708,.706,.004).p;t.pon('luces','ambar',new T.SphereGeometry(.013,14,10).translate(s*p.x,p.y,p.z),60)}
// Rejilla: panel del color del coche con dos ranuras y una lama
t.espejo('coche','negro',pieza(S,'z',redondea([[0,.654],[0,.738],[.20,.735],[.315,.720],[.322,.668],[.30,.654]],.18,3),{off:.003,canto:.004,paso:.02,bisel:0}),30);t.espejo('coche','pintura',pieza(S,'z',redondea([[0,.688],[0,.706],[.312,.700],[.312,.684]],.1,2),{off:.014,canto:.012,paso:.012,bisel:.003}),40);
for(const y of[.663,.708]){const h=(d)=>[[-.088,y-.030+d],[0,y+.022+d],[.088,y-.030+d]];t.pon('coche','cromo',pieza(S,'z',[[-.092,y-.036],[-.070,y-.036],[0,y+.004],[.070,y-.036],[.092,y-.036],[0,y+.034]],{off:.030,canto:.022,paso:.012,bisel:.005,liso:.03}),40)}
const SP=new Sup(K.une([PG,espejo(PG)]));t.espejo('coche','blanco',cinta(SP,'z',[[.47,.418],[.60,.424],[.80,.432]],.007,{off:.003}),0);t.espejo('coche','blanco',cinta(SP,'x',[[1.92,.434],[1.60,.440]],.007,{off:.003}),0);t.pon('coche','acero',new T.TorusGeometry(.020,.006,8,20,Math.PI*1.3).rotateZ(2.7).translate(.50,.335,SP.toca('z',.50,.335).p.z+.012),60);t.espejo('coche','negro',pieza(SP,'z',redondea([[0,.395],[0,.325],[.44,.325],[.50,.345],[.50,.395]],.12,2),{off:.006,canto:.006,paso:.03,bisel:0}),30);for(const y of[.345,.372])t.espejo('coche','plastico',cinta(SP,'z',[[0,y],[.49,y]],.008,{off:.012}),0);K.placaM(t,SP,0,.468,'z');
const junta=(eje,p)=>t.espejo('coche','surco',cinta(S,eje,p,.007,{off:.0012}),0);junta('y',[[0,1.962],[.33,1.945]]);
// ---- Trasera de dos hojas: se alisa la parte baja del portón y se rehace encima
const f=K.ajusta(S0,'-z',K.serie(-.62,.62,26),K.serie(.62,1.14,24),(x,y)=>Math.abs(x)>.42||y>1.06),SR=new K.SupF(f),L2=[[.655,.625],[.655,1.135],[0,1.135],[0,.625]];
t.espejo('coche','pintura',pieza(SR,'-z',redondea(L2.map(q=>q),.04,2),{off:.014,canto:.05,paso:.035,bisel:.012,liso:.02}),30);const S3={toca:(e,u,v)=>{const h=SR.toca(e,u,v);h.p.addScaledVector(h.n,.014);return h},punto:(e,u,v,o)=>SR.punto(e,u,v,o+.014)};
// Montante central de las lunas, con sus gomas
const ST=new Sup(K.une([cuerpo,neg,g(/partner023_/)]));t.pon('coche','pintura',pieza(ST,'-z',[[-.058,1.10],[-.052,1.70],[.052,1.70],[.058,1.10]],{off:.012,canto:.03,paso:.03,bisel:.004,liso:.05}),35);
for(const s of[1,-1])t.pon('coche','negro',cinta(ST,'-z',[[s*.062,1.17],[s*.056,1.66]],.014,{off:.0135}),0);
const U=[[0,.63],[0,1.12],[0,1.72]];t.pon('coche','surco',cinta(S3,'-z',[[0,.628],[0,1.13]],.009,{off:.0015}),0);t.pon('coche','surco',cinta(ST,'-z',[[0,1.12],[0,1.71]],.009,{off:.0135}),0);
// Tercera luz, que tapa el hueco del original sobre las lunas
t.pon('coche','pintura',caja(0,1.738,-1.822,.60,.062,.022,.010,4),45);t.pon('pilotos','rojovidrio',caja(0,1.740,-1.834,.30,.024,.012,.006,4),45);
t.pon('coche','pintura',pieza(SR,'-z',redondea([[-.072,1.122],[-.068,1.176],[.068,1.176],[.072,1.122]],.15,4),{off:.030,canto:.035,paso:.02,bisel:.008}),45);
// Tiras negras con los rótulos
t.pon('coche','negro',pieza(S3,'-z',redondea([[.014,.905],[.014,.985],[.60,.985],[.60,.905]],.2,4),{off:.010,canto:.012,paso:.025,bisel:.004}),40);t.pon('coche','negro',pieza(S3,'-z',redondea([[-.014,.915],[-.014,.985],[-.60,.985],[-.60,.915]],.2,4),{off:.010,canto:.012,paso:.025,bisel:.004}),40);
K.rotulo(t,S3,'-z','CITROEN',.40,.945,.30,.066,.014);K.rotulo(t,S3,'-z','Berlingo',-.46,.952,.22,.048,.014);
// Rebaje y visera de la matrícula, en la hoja izquierda
t.pon('coche','pintura',pieza(S3,'-z',redondea([[.03,.842],[.03,.872],[.60,.872],[.60,.842]],.35,4),{off:.030,canto:.035,paso:.015,bomba:.004,bisel:.010}),50);t.pon('coche','pintura',cinta(S3,'-z',redondea([[.03,.865],[.03,.655],[.60,.655],[.60,.865]],.12,4),.018,{off:.006,cierra:true}),50);K.placaM(t,S3,.315,.755,'-z');
// Tirador, bombín, bisagras y dos limpialunetas
t.pon('coche','negro',pieza(S3,'-z',redondea([[-.018,1.005],[-.018,1.115],[-.085,1.115],[-.085,1.005]],.25,4),{off:.016,canto:.02,paso:.015,bisel:.006}),45);t.pon('coche','surco',pieza(S3,'-z',redondea([[.014,1.010],[.014,1.11],[.060,1.11],[.060,1.010]],.25,4),{off:.002,canto:.002,paso:.015,bisel:0}),45);t.pon('coche','acero',cil([-.125,1.05,f(-.125,1.05)-.012],[-.125,1.05,f(-.125,1.05)-.019],.013,.013,16));
for(const s of[1,-1]){const q=(x,y,o)=>ST.punto('-z',x,y,o)?.p.toArray();const A=[q(s*.13,1.085,.030),q(s*.22,1.125,.034),q(s*.34,1.165,.030)].filter(Boolean),B=[q(s*.16,1.172,.022),q(s*.34,1.170,.022),q(s*.52,1.176,.022)].filter(Boolean);if(A.length>1)t.pon('limpia','oscuro',tubo(A,.010,14,8));if(B.length>1)t.pon('limpia','oscuro',tubo(B,.006,14,8));if(A[0])t.pon('limpia','oscuro',cil([A[0][0],A[0][1],A[0][2]+.035],A[0],.018,.014,14))}
const SC0=new Sup(cuerpo);for(const y of[1.26])t.espejo('coche','grismate',caja(SC0.toca('x',-1.90,y).p.x+.004,y,-1.90,.026,.085,.034,.006,2));t.espejo('coche','blanco',cinta(new Sup(cuerpo),'x',[[-1.72,.455],[-1.90,.455]],.007,{off:.004}),0);
// ---- Costados: molduras cortas, tapa del depósito (lado derecho) y rótulo del motor
const SC=new Sup(K.une([cuerpo,neg]));for(const q of[[[.86,.578],[.86,.648],[-.17,.648],[-.17,.578]],[[-.235,.578],[-.235,.648],[-.93,.648],[-.93,.578]]])t.espejo('coche','negro',pieza(SC,'x',redondea(q,.10,3),{off:.016,canto:.024,paso:.03,bisel:.008,liso:.03}),45);K.rotulo(t,SC,'x','19D',.76,.613,.095,.030,.0175,1);
{const m=q=>espejo(q);t.pon('coche','surco',m(cinta(SC,'x',circulo([-1.10,.775],.072,34),.006,{off:.002,cierra:true})),0);t.pon('coche','pintura',m(pieza(SC,'x',circulo([-1.10,.775],.066,34),{off:.004,canto:.006,paso:.015,bisel:.003})),45);t.pon('coche','grismate',m(pieza(SC,'x',circulo([-1.10,.775],.030,24),{off:.008,canto:.01,paso:.012,bisel:.003})),45)}
K.baca(t,SC,{x:.60,z0:-1.72,z1:.22,alto:.05,barras:5,rail:.07});

maderas(t);
// Ruedas de 175/70 R14 con tapacubos
const EJ=[[1.242,.713],[-1.424,.720]];K.ruedas(t,EJ,{R:.300,ancho:.175,rl:.183,tapa:6,hueco:[.037,.026],radio:.735,tuercas:5,paso:.35,xi:.80});t.pon('bajos','negro',caja(0,.29,0,1.30,.09,3.4,.02));for(const q of[1,-1])t.pon('bajos','negro',caja(q*.70,.28,-.08,.14,.08,1.9,.02));
t.pon('escape','acero',cil([.42,.25,-1.7],[.42,.25,-1.90],.019,.019,16));
t.sombrea({alcance:.42,rayos:24,sin:K.SIN});K.aclara(t);await t.escribe(process.argv[3]||new URL('../modelos/berlingo.glb',import.meta.url).pathname);
