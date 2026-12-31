// Peugeot 208 Active de cinco puertas, 2015. Parte del modelo «Peugeot 208 3-Door 2012-2019» de szymonpasterczyk (Sketchfab, CC BY 4.0). El original no se guarda en el repositorio.
// Uso: node fuente/p208.mjs scene.gltf  ->  modelos/p208.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo} from './util.mjs';import * as K from './kit.mjs';
const t=new Taller(),l=await K.lee(process.argv[2]),{Sup,pieza,cinta,espejo,reduce,parte}=K,by=Object.fromEntries(l.map(x=>[x.n.slice(7),x])),DY=.0;
const pon=(ids,no,m,r=1,dy=0,err=.002)=>{for(const i of[].concat(ids)){let g=by[i].g.clone();if(dy)g.translate(0,dy,0);if(r<1)g=reduce(g,r,err);g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!='position'&&k!='normal')g.deleteAttribute(k);(t.p[no+'|'+m]??=[]).push(g)}};
const par=(id,no,m,r,dy)=>{let g=by[id].g.clone().translate(0,dy,0);g=K.solo(reduce(g,r,.002));for(const q of[g,espejo(g)])t.pon(no,m,q,50)};
// Chapa: capó, aletas, puertas, paragolpes, portón, techo, alerón y costados
// Fuera el tirador de origen, los distintivos GTi y el montante de la versión de tres puertas: con cristales claros se vería
for(const i of[387,395,417,418,416,415,350])by[i].g=K.filtra(by[i].g,(x,y,z)=>!(z<-.06&&z>-.42&&y>.68&&y<.965&&Math.abs(x)>.70));
for(const i of[387,395,417,418,323,419,416])by[i].g=K.filtra(by[i].g,(x,y,z)=>!(z>-.60&&z<-.30&&y>.985&&y<1.398&&Math.abs(x)>.52));
for(const i of[417,418])by[i].g=K.filtra(by[i].g,(x,y,z)=>!(z>.78&&z<1.06&&y>.28&&y<.96&&Math.abs(x)>.70));
for(const i of[417,418,350,415,416,323])by[i].g=K.filtra(by[i].g,(x,y,z)=>!(z<-1.0&&z>-1.32&&y>1.0&&y<1.13&&Math.abs(x)>.62));
pon([419],'coche','pintura',.36);pon([407,400,356],'coche','pintura',.30);pon([388,396,370,373,360,420,136],'coche','pintura',.36);pon(365,'coche','pintura',.36,-.646);
pon([417,418],'coche','plastico',.22);pon([387,395],'coche','plastico',.3);pon([323,369,372],'coche','plastico',.4);pon([354],'coche','negro',.6);pon([355],'coche','oscuro',.3);pon([406,399],'coche','oscuro',.8);
pon([389,397],'coche','espejo');{const r=(x,y)=>Math.abs(x)<.43&&y>.315&&y<.625;by.r1={g:K.filtra(by[403].g,r)};by.r2={g:K.filtra(by[403].g,(x,y)=>!r(x,y))};pon('r1','coche','oscuro');pon('r2','coche','cromo');t.pon('coche','esfera',caja(0,.45,1.93,1.0,.42,.02,.01))}pon(343,'coche','oscuro',.6);
// Faros y pilotos
pon([327,334],'luces','reflector',.7);pon([331,338,332,339],'luces','cromo');pon([328,335],'coche','vidriohumo');pon([173,175],'luces','cromo');pon([329,337],'luces','grismate',.7);pon([330,336],'coche','negro');
par('299','coche','faro',1,-.316);pon([101,318],'pilotos','rojovidrio');pon([97,315],'pilotos','fondopiloto');pon([103,320,98,316],'pilotos','rojovidrio');par('303','pilotos','vidriohumo',1,-.792);pon([102,319],'pilotos','blanco');pon([140],'coche','cromo',1,-.28);
// Cristales
pon(347,'coche','vidriocoche',1,-1.722);pon(352,'coche','vidriocoche',1,-1.812);pon([377,379,381,383],'coche','vidriocoche',1,-1.808);
// ---- De tres a cinco puertas: se tapan las juntas de origen y se ponen las nuevas
const chapa=K.une([419,388,396,370,373,400,407].map(i=>by[i].g)),S=new Sup(chapa),TODO=new Sup(K.une([419,417,418,387,395,388,396,323].map(i=>by[i].g).concat([377,379,381,383].map(i=>by[i].g.clone().translate(0,-1.808,0)))));
if(process.argv[4])globalThis.S=S;
const nuevo=(m,g,p=0)=>t.espejo('coche',m,g,p);
// Junta de origen, detrás de la puerta única
const BZ=-.415;{const f=[];for(let y=.275;y<.985;y+=.025)f.push([y,-.50,-.075]);nuevo('pintura',K.puente(S,f),50)}
// Unión de aleta y puerta: al simplificar quedaban huecos en el canto
{const f=[];for(let y=.30;y<.93;y+=.02)f.push([y,.835,.985]);nuevo('pintura',K.puente(S,f,{off:.0015}),50)}
const junta=(p,c=false)=>nuevo('surco',cinta(S,'x',p,.006,{off:.0045,cierra:c,paso:.015}));
junta([[.905,.94],[.905,.75],[.90,.55],[.885,.36]]);junta([[-.055,1.0],[-.05,.75],[-.035,.5],[-.035,.275]]);
junta([[-.93,1.03],[-.985,.95],[-.98,.86],[-.90,.70],[-.80,.52],[-.72,.36],[-.69,.275]]);
// Montante central y ventanilla trasera
nuevo('negro',cinta(TODO,'x',[[-.075,1.00],[-.095,1.20],[-.115,1.405]],.085,{off:.006,paso:.02}));
nuevo('surco',cinta(TODO,'x',[[-.075,1.00],[-.095,1.20],[-.115,1.405]],.005,{off:.008}));
// Cintura bajo la ventanilla trasera: franja continua, sin proyectar, porque ahí la chapa y la luna del original dejan un hueco
{const f=[];for(let i=0;i<=16;i++){const z=-.13-.55*i/16,y=1.000+(-.26-z)*.037,q=v=>[.810-.60*(v-1.0)-(z+.5)*-.004,v,z];f.push([q(y-.012),q(y),q(y+.012),q(y+.022)])}for(const g of[f,f.map(r=>[...r].reverse())])nuevo('negro',K.rejilla(g),50)}
// Banda serigrafiada y labio del techo sobre el parabrisas: el borde del original sale mellado
{const L=new Sup(by[347].g.clone().translate(0,-1.722,0)),zt=x=>.425-.36*x*x,xs=K.serie(0,.52,12);nuevo('negro',cinta(L,'y',xs.map(x=>[x,zt(x)+.055]),.075,{off:.004}),0);nuevo('pintura',cinta(L,'y',xs.map(x=>[x,zt(x)+.022]),.030,{off:.012}),50)}
// Tiradores negros, con su cazoleta
for(const z of[.075,-.80]){nuevo('pintura',pieza(S,'x',redondea([[z-.115,.878],[z-.115,.925],[z+.115,.915],[z+.115,.868]],.4,5),{off:.004,canto:.006,paso:.015,bisel:.003}),50);nuevo('negro',pieza(S,'x',redondea([[z-.095,.888],[z-.095,.916],[z+.095,.907],[z+.095,.879]],.35,5),{off:.028,canto:.034,paso:.012,bomba:.003,bisel:.007}),50)}
// Antinieblas ciegos: rejilla negra con lamas
const SD=new Sup(K.une([406,407,408,404,370,373].map(i=>by[i].g)));{const q=redondea([[.47,.265],[.555,.405],[.70,.452],[.795,.415],[.80,.335],[.66,.262]],.22,4);nuevo('negro',pieza(SD,'z',q,{off:.012,canto:.03,paso:.02,bisel:.004,liso:.04}),35);for(const[a,b,v]of[[.52,.77,.325],[.54,.785,.36],[.57,.78,.395]])nuevo('plastico',cinta(SD,'z',[[a,v],[b,v+.012]],.009,{off:.020}),0)}
// Trasera: reflector rojo, tercera luz, varilla cromada con rótulo y «208»
const SR=new Sup(K.une([356,400,136,360,352].map(i=>i==352?by[i].g.clone().translate(0,-1.812,0):by[i].g)));t.espejo('pilotos','rojovidrio',pieza(SR,'-z',redondea([[0,.532],[0,.568],[.145,.576],[.150,.545]],.2,4),{off:.022,canto:.02,paso:.012,bisel:.003}),45);
t.pon('pilotos','rojovidrio',caja(0,1.392,-1.585,.30,.026,.03,.010,4),50);{const y=.985,z=x=>SR.toca('-z',x,y)?.p.z??-1.8;t.pon('coche','cromo',tubo([-.16,-.08,0,.08,.16].map(x=>[x,y,z(x)-.012]),.012,24,10),50)}
K.rotulo(t,SR,'-z','208',.415,.835,.115,.030,.006);
// Matrículas
K.placaM(t,new Sup(K.une([403,407,343,417,418,406,425,423,405,404].map(i=>by[i].g))),0,.47,'z');K.placaM(t,new Sup(by[356].g),0,.80,'-z');
// Ruedas de 185/65 R15, bajos e interior sencillo
const EJ=[[1.292,.735],[-1.262,.735]];K.ruedas(t,EJ,{R:.310,ancho:.185,rl:.190,radios:9,doble:0,gr:3.4,paso:.402,xi:.835});
t.pon('bajos','negro',caja(0,.26,0,1.30,.08,3.3,.02));for(const s of[1,-1])t.pon('bajos','negro',caja(s*.70,.26,-.01,.14,.08,1.75,.02));t.pon('coche','interior',caja(0,.36,-.35,1.36,.05,2.2,.01));
t.pon('coche','salpicadero',caja(0,.86,.88,1.40,.24,.42,.09,5),50);t.pon('coche','salpicadero',caja(.36,1.0,.84,.40,.08,.12,.03,4),50);K.volante(t,.36,.92,.60,.165);for(const x of[.36,-.36])K.asiento(t,x,.52,.12,{w:.48,alto:.58});for(const x of[.40,0,-.40])K.asiento(t,x,.52,-.70,{w:.42,alto:.52});
for(const s of[1,-1])t.pon('coche','interior',caja(s*.735,.66,-.05,.05,.60,1.9,.02,2));t.pon('coche','oscuro',caja(0,1.29,.50,.22,.06,.03,.02,3));
// Interior visto a través de cristales claros: paneles de puerta, bandeja, consola y banco trasero
for(const s of[1,-1]){t.pon('coche','oscuro',caja(s*.722,.80,.30,.04,.05,.70,.015,3),50);t.pon('coche','oscuro',caja(s*.722,.80,-.62,.04,.05,.55,.015,3),50);t.pon('coche','negro',cil([s*.60,.99,-.02],[s*.66,.55,.02],.012,.012,8))}
t.pon('coche','oscuro',caja(0,.54,.30,.20,.22,.80,.05,4),50);t.pon('coche','negro',cil([0,.62,.42],[0,.76,.40],.010,.014,10));t.pon('coche','negro',new T.SphereGeometry(.026,14,10).translate(0,.78,.40),60);t.pon('coche','interior',caja(0,.94,-1.28,1.16,.03,.44,.01,2));t.pon('coche','oscuro',caja(0,.97,.72,.24,.15,.05,.02,3),50);
t.pon('coche','negro',cil([0,1.462,-1.12],[0,1.60,-1.27],.005,.003,8));
t.sombrea({alcance:.40,rayos:24,sin:K.SIN});K.aclara(t,/pintura/,.74);await t.escribe(process.argv[3]||new URL('../modelos/p208.glb',import.meta.url).pathname);
