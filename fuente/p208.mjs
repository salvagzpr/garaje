// Peugeot 208 Active de cinco puertas, 2015. Parte del modelo «Peugeot 208 3-Door 2012-2019» de szymonpasterczyk (Sketchfab, CC BY 4.0). El original no se guarda en el repositorio.
// Uso: node fuente/p208.mjs scene.gltf  ->  modelos/p208.glb
import {T,V,Taller,caja,cil,tubo,redondea,circulo} from './util.mjs';import * as K from './kit.mjs';
const t=new Taller(),l=await K.lee(process.argv[2]),{Sup,pieza,cinta,espejo,reduce,parte}=K,by=Object.fromEntries(l.map(x=>[x.n.slice(7),x])),DY=.0;
const pon=(ids,no,m,r=1,dy=0,err=.002)=>{for(const i of[].concat(ids)){let g=by[i].g.clone();if(dy)g.translate(0,dy,0);if(r<1)g=reduce(g,r,err);g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!='position'&&k!='normal')g.deleteAttribute(k);(t.p[no+'|'+m]??=[]).push(g)}};
const par=(id,no,m,r,dy)=>{let g=by[id].g.clone().translate(0,dy,0);g=K.solo(reduce(g,r,.002));for(const q of[g,espejo(g)])t.pon(no,m,q,50)};
// Chapa: capó, aletas, puertas, paragolpes, portón, techo, alerón y costados
// El tirador negro y los distintivos GTi sobran en un Active; los espejos van del color de la carrocería
for(const i of[387,395]){by[i].g=K.filtra(by[i].g,(x,y,z)=>!(z<-.06&&z>-.42&&y>.74&&y<.965&&Math.abs(x)>.70));const[a,b]=[K.filtra(by[i].g,(x,y)=>Math.abs(x)>.86&&y>.955),K.filtra(by[i].g,(x,y)=>!(Math.abs(x)>.86&&y>.955))];by[i].g=b;by[i+'e']={g:a}}
for(const i of[417,418,350,415,416,323])by[i].g=K.filtra(by[i].g,(x,y,z)=>!(z<-1.0&&z>-1.32&&y>1.0&&y<1.13&&Math.abs(x)>.62));
pon([419],'coche','pintura',.36);pon([407,400,356],'coche','pintura',.30);pon([388,396,370,373,360,420,136],'coche','pintura',.36);pon(365,'coche','pintura',.36,-.646);pon(['387e','395e'],'coche','pintura',.5);
pon([417,418],'coche','plastico',.22);pon([387,395],'coche','plastico',.3);pon([323,369,372],'coche','plastico',.4);pon([354],'coche','oscuro',.6);pon([355],'coche','oscuro',.3);pon([406,399],'coche','oscuro',.8);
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
const junta=(p,c=false)=>nuevo('surco',cinta(S,'x',p,.006,{off:.0045,cierra:c,paso:.015}));
junta([[-.055,1.0],[-.05,.75],[-.035,.5],[-.035,.275]]);
junta([[-.93,1.03],[-.985,.95],[-.98,.86],[-.90,.70],[-.80,.52],[-.72,.36],[-.69,.275]]);
// Montante central y ventanilla trasera
nuevo('negro',cinta(TODO,'x',[[-.075,1.00],[-.095,1.20],[-.115,1.405]],.085,{off:.006,paso:.02}));nuevo('negro',cinta(TODO,'x',[[-.42,1.03],[-.42,1.2],[-.425,1.385]],.21,{off:.006,paso:.03}));
nuevo('surco',cinta(TODO,'x',[[-.075,1.00],[-.095,1.20],[-.115,1.405]],.005,{off:.008}));
// Tiradores del color de la carrocería
for(const z of[.075,-.80])nuevo('pintura',pieza(S,'x',redondea([[z-.09,.885],[z-.09,.915],[z+.09,.905],[z+.09,.875]],.35,5),{off:.024,canto:.03,paso:.015,bomba:.004,bisel:.008}),50);
// Matrículas
K.placaM(t,new Sup(K.une([403,407,343,417,418,406,425,423,405,404].map(i=>by[i].g))),0,.47,'z');K.placaM(t,new Sup(by[356].g),0,.80,'-z');
// Ruedas de 185/65 R15, bajos e interior sencillo
const EJ=[[1.292,.735],[-1.262,.735]];K.ruedas(t,EJ,{R:.310,ancho:.185,rl:.190,radios:7,doble:.10,gr:1.5,paso:.39,xi:.83});
t.pon('bajos','negro',caja(0,.26,0,1.30,.08,3.3,.02));for(const s of[1,-1])t.pon('bajos','negro',caja(s*.70,.26,-.01,.14,.08,1.75,.02));t.pon('coche','interior',caja(0,.36,-.35,1.36,.05,2.2,.01));
t.pon('coche','salpicadero',caja(0,.86,.88,1.40,.24,.42,.09,5),50);t.pon('coche','salpicadero',caja(.36,1.0,.84,.40,.08,.12,.03,4),50);K.volante(t,.36,.92,.60,.165);for(const x of[.36,-.36])K.asiento(t,x,.52,.12,{w:.48,alto:.58});for(const x of[.40,0,-.40])K.asiento(t,x,.52,-.70,{w:.42,alto:.52});
for(const s of[1,-1])t.pon('coche','interior',caja(s*.735,.66,-.05,.05,.60,1.9,.02,2));t.pon('coche','oscuro',caja(0,1.29,.50,.22,.06,.03,.02,3));
t.sombrea({alcance:.40,rayos:24,sin:K.SIN});K.aclara(t,/pintura/,.74);await t.escribe(process.argv[3]||new URL('../modelos/p208.glb',import.meta.url).pathname);
