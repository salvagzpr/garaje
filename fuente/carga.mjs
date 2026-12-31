// Lo que llevan la Expert y la Berlingo detrás. Expert: herramientas, madera, sacos, mantas y una bicicleta a medio desmontar.
import {T,V,caja,cil,tubo,redondea,torno} from './util.mjs';
const N='carga',giro=(g,rx,ry,rz,x,y,z)=>g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z));
export function carga(t){const p=(m,g,a=35)=>t.pon(N,m,g,a),Y=.53;
  const cart=(x,y,z,w,h,d,ry=0,abierta)=>{p('carton',giro(caja(0,0,0,w,h,d,.004,1),0,ry,0,x,y+h/2,z));p('blanco',giro(caja(0,h/2+.001,0,.05,.002,d+.004,.0005,1),0,ry,0,x,y+h/2,z));p('blanco',giro(caja(0,0,d/2+.001,.05,h*.5,.002,.0005,1),0,ry,0,x,y+h*.75,z));if(abierta)for(const s of[1,-1])p('carton',giro(caja(s*w*.62,h/2+.05,0,w*.42,.005,d*.96,.001,1),0,ry,0,x,y+h/2,z))};
  const cubo=(x,y,z,m,r=.14,h=.28)=>{p(m,cil([x,y,z],[x,y+h,z],r*.88,r,28));p('blanco',cil([x,y+h,z],[x,y+h+.015,z],r*1.05,r*1.05,28));p('acero',new T.TorusGeometry(r,.003,6,24,Math.PI).rotateX(-.5).translate(x,y+h-.03,z))};
  const caj=(x,y,z,m,w=.52,h=.25,d=.36,ry=0)=>{const q=[[0,.012,0,w,.02,d],[w/2,h/2,0,.016,h,d],[-w/2,h/2,0,.016,h,d],[0,h/2,d/2,w,h,.016],[0,h/2,-d/2,w,h,.016],[0,h-.01,d/2+.01,w+.03,.022,.025],[0,h-.01,-d/2-.01,w+.03,.022,.025]];for(const[a,b,c,e,f,g]of q)p(m,giro(caja(a,b,c,e,f,g,.005,1),0,ry,0,x,y,z))};
  // Suelo de trabajo y tablones largos por el lado derecho
  p('maderaclara',caja(0,Y,-1.05,1.18,.02,1.95,.004,1));for(let i=0;i<6;i++)p(i%2?'maderaclara':'maderaoscura',giro(caja(0,0,0,.115,.028,2.35,.003,1),.045,.015*(i-2),0,-.44+.018*(i%3),Y+.05+i*.031,-.93));
  for(let i=0;i<3;i++)p('acero',cil([-.42+i*.045,Y+.04,-1.95],[-.40+i*.045,Y+.34,.12],.014,.014,12));p('blanco',cil([-.30,Y+.05,-1.95],[-.27,Y+.42,.05],.025,.025,16));
  // Zona de asientos: cajas, sacos, cajón de herramientas
  cart(.50,Y,-.28,.42,.36,.40,.08);cart(.06,Y,-.26,.44,.42,.40,-.12);cart(.48,Y+.36,-.26,.38,.30,.34,-.2,1);cart(.02,Y+.42,-.30,.36,.26,.32,.25);cart(-.52,Y+.24,-.30,.34,.40,.36,.1);
  p('naranja',giro(new T.SphereGeometry(.21,24,16).scale(1.15,.8,.9),.2,.4,.1,-.50,Y+.80,-.30),60);p('azulclaro',giro(caja(0,0,0,.38,.11,.30,.05,5),0,.4,.12,.45,Y+.74,-.27),60);
  // Sacos de mortero
  for(let i=0;i<4;i++)p(i%2?'saco':'blanco',giro(caja(0,0,0,.62,.13,.40,.055,5),.02*i,.06*(i%2),.03*(i-1),.36,Y+.08+i*.115,-.78),60);
  // Herramientas
  p('rojo',giro(caja(0,0,0,.50,.22,.24,.02,3),0,.15,0,.36,Y+.65,-.78));p('oscuro',giro(caja(0,.12,0,.50,.03,.24,.01,2),0,.15,0,.36,Y+.65,-.78));p('acero',giro(new T.TorusGeometry(.07,.009,8,20,Math.PI),0,.15,0,.36,Y+.78,-.78));
  p('amarillo',giro(caja(0,0,0,.30,.20,.13,.02,3),0,-.5,0,-.08,Y+.12,-.72));p('oscuro',cil([-.08,Y+.20,-.72],[.10,Y+.24,-.62],.028,.022,16));
  caj(-.12,Y+.22,-.80,'verde',.50,.24,.34,.05);for(let i=0;i<7;i++)p(['acero','amarillo','rojo','oscuro'][i%4],cil([-.30+i*.06,Y+.28,-.86+.04*(i%3)],[-.33+i*.065,Y+.60-.03*(i%3),-.80+.05*(i%2)],.012,.012,8));
  // Bobina de cable
  p('maderaoscura',cil([.36,Y+.02,-1.20],[.36,Y+.04,-1.20],.19,.19,30));p('oscuro',cil([.36,Y+.04,-1.20],[.36,Y+.20,-1.20],.15,.15,30));p('maderaoscura',cil([.36,Y+.20,-1.20],[.36,Y+.22,-1.20],.19,.19,30));for(let i=0;i<4;i++)p('naranja',new T.TorusGeometry(.155,.011,8,34).rotateX(Math.PI/2).translate(.36,Y+.065+i*.036,-1.20),60);
  cubo(.38,Y+.23,-1.20,'blanco',.12,.24);cubo(.06,Y,-1.16,'azulclaro');cubo(-.16,Y,-1.24,'blanco',.13,.26);cubo(.02,Y+.30,-1.18,'blanco',.13,.26);cubo(-.20,Y+.28,-1.22,'azulclaro',.12,.24);
  // Maletero: cajas de plástico, manta y garrafa
  caj(.29,Y,-1.62,'azulclaro',.56,.28,.38);caj(.31,Y+.28,-1.62,'gris',.54,.26,.36,.06);for(let i=0;i<5;i++)p(['naranja','amarillo','verde','rojo','blanco'][i],giro(caja(0,0,0,.09,.16+.03*(i%3),.10,.02,2),.1*i,.5*i,.15,.21+i*.095,Y+.60,-1.62));
  cart(-.16,Y,-1.72,.40,.30,.34,.04);p('verde',giro(caja(0,0,0,.17,.34,.27,.03,3),0,.1,0,-.42,Y+.40,-1.80));
  // Manta de colores, en pliegues, sobre las cajas del maletero
  for(const[k,m]of['manta1','manta2','manta1','manta3'].entries()){const A=[];for(let i=0;i<=26;i++){const f=[];for(let j=0;j<=5;j++){const u=i/26,v=(k+j/5)/4,x=-.40+u*.62;f.push([x,Y+.34+.09*Math.sin(u*9+v*3)*(.4+v)+.13*Math.sin(u*3.1)-.24*Math.max(0,v-.72),-1.44-v*.52+.02*Math.sin(u*13)])}A.push(f)}const o=[];for(let i=0;i<26;i++)for(let j=0;j<5;j++){const[a,b,c,d]=[A[i][j],A[i+1][j],A[i+1][j+1],A[i][j+1]];o.push(...a,...b,...c,...a,...c,...d,...a,...c,...b,...a,...d,...c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));p(m,g,0)}
  // Segunda altura: lo que asoma por las ventanas
  cart(.50,Y+.66,-.30,.36,.28,.32,.12);cart(.10,Y+.68,-.34,.40,.30,.34,-.18,1);cart(-.55,Y+.64,-.68,.32,.34,.34,.06);cart(-.20,Y+.55,-1.26,.34,.30,.30,.3);caj(.12,Y+.58,-1.22,'rojo',.46,.22,.32,-.15);
  for(let i=0;i<4;i++)p(['maderaclara','maderaoscura'][i%2],giro(caja(0,0,0,.022,.09,1.55,.002,1),-.02,.05,.02*i,-.66+i*.03,Y+.77+i*.018,-1.05));p('acero',giro(caja(0,0,0,.30,.34,.012,.003,1),.25,.3,0,.10,Y+.98,-1.26));p('maderaoscura',cil([.10,Y+1.10,-1.24],[.02,Y+.62,-.60],.016,.016,10));
  // Alfombra enrollada y escalera de aluminio cruzadas por arriba
  p('manta1',giro(new T.CylinderGeometry(.085,.085,1.25,24),Math.PI/2,.05,0,-.42,Y+.93,-1.25),50);for(const z of[-.72,-1.10,-1.48])p('manta2',giro(new T.CylinderGeometry(.087,.087,.05,24),Math.PI/2,.05,0,-.42-(z+1.25)*.05,Y+.93,z),50);
  for(const x of[.10,.38])p('aluminio',giro(caja(0,0,0,.022,.06,1.75,.003,1),.035,-.03,0,x-.28,Y+1.06,-1.05));for(let i=0;i<6;i++)p('aluminio',cil([-.18,Y+1.03+i*.010,-1.80+i*.29],[.10,Y+1.03+i*.010,-1.80+i*.29],.011,.011,8));
  // Lona colgada por dentro en la luna izquierda, como en la foto
  {const o=[];for(let i=0;i<20;i++)for(let j=0;j<5;j++){const q=(a,b)=>{const u=a/20,v=b/5;return[.10+u*.56,1.70-v*(.13+.07*Math.sin(u*7)+.05*Math.sin(u*15)),-1.985+.012*Math.sin(u*30)*v]},[a,b,c,d]=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)];o.push(...a,...b,...c,...a,...c,...d,...a,...c,...b,...a,...d,...c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));p('grismate',g,0)}
  bici(t,p)}
/** Bicicleta apoyada en el costado izquierdo, sin la rueda delantera, que va suelta delante de la ventana trasera. */
function bici(t,p){const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(0,0,.20)).setPosition(.70,.74,-1.36),v=(z,y,x=0)=>V(x,y,z).applyMatrix4(M).toArray(),c=(m,a,b,r,r2=r)=>p(m,cil(a,b,r,r2,12),40);
  // z hacia delante. Cotas de una bicicleta de talla M
  const eje=v(-.43,.30),ped=v(0,.24),sill=v(-.13,.74),dir=v(.40,.78),dir2=v(.43,.66),pun=v(.60,.31);
  const F='bici';c(F,ped,sill,.016);c(F,ped,dir2,.019);c(F,sill,dir,.016);for(const s of[.05,-.05]){c(F,v(0,.24,s*.5),v(-.43,.30,s),.009);c(F,v(-.12,.70,s*.3),v(-.43,.30,s),.008);c('negro',v(.44,.64,s),v(.60,.31,s),.011)}c(F,dir2,dir,.021);c('negro',v(.43,.66,.05),v(.43,.66,-.05),.014);
  c('cromo',sill,v(-.16,.90),.012);p('negro',new T.SphereGeometry(.07,18,12).scale(1.0,.45,1.9).applyMatrix4(M.clone().multiply(new T.Matrix4().makeTranslation(0,.92,-.18))),60);
  // Manillar girado, como cuando se ha aflojado la potencia
  c('cromo',dir,v(.41,.86),.012);const man=[v(.24,.93,-.12),v(.36,.90,-.05),v(.42,.87,0),v(.46,.90,.05),v(.56,.94,.10)];p('cromo',tubo(man,.011,24,10),60);c('negro',man[0],man[1],.016);c('negro',man[3],man[4],.016);
  c('acero',v(0,.24,.07),v(0,.24,-.07),.02);p('cromo',new T.TorusGeometry(.085,.005,6,36).rotateY(Math.PI/2).applyMatrix4(M.clone().multiply(new T.Matrix4().makeTranslation(-.045,.24,0))),60);c('acero',v(0,.24,-.07),v(.12,.12,-.07),.010);c('acero',v(0,.24,.07),v(-.12,.36,.07),.010);c('negro',v(.12,.12,-.05),v(.12,.12,-.14),.012);
  // Cadena caída
  p('oscuro',tubo([v(.06,.18,-.05),v(-.10,.10,-.06),v(-.24,.07,-.05),v(-.40,.24,-.05)],.005,30,6),60);
  const rueda=(MM)=>{const q=g=>g.applyMatrix4(MM);p('negro',q(new T.TorusGeometry(.325,.018,10,56).rotateY(Math.PI/2)),60);p('acero',q(new T.TorusGeometry(.300,.010,6,56).rotateY(Math.PI/2)),60);p('acero',q(cil([-.045,0,0],[.045,0,0],.017,.017,12)));for(let i=0;i<24;i++){const a=i/24*6.2832,s=i%2?1:-1;p('acero',q(cil([s*.03,.016*Math.cos(a+.6*s),.016*Math.sin(a+.6*s)],[0,.298*Math.cos(a),.298*Math.sin(a)],.0011,.0011,4)),0)}};
  rueda(M.clone().multiply(new T.Matrix4().makeTranslation(0,.30,-.43)));rueda(new T.Matrix4().makeRotationFromEuler(new T.Euler(-.10,1.38,.0)).setPosition(-.34,1.21,-1.93))}

/** Lo que lleva la Berlingo: tablones, listones, tableros y herramientas verdes y negras con el rótulo PARKSIDE. */
export function maderas(t){const p=(m,g,a=35)=>t.pon(N,m,g,a),Y=.52,MA=['maderaclara','pino','maderaoscura','pino'];
  // Tabla con la testa más oscura
  const tabla=(m,w,h,l,rx,ry,rz,x,y,z)=>{p(m,giro(caja(0,0,0,w,h,l,.002,1),rx,ry,rz,x,y,z));for(const s of[1,-1]){p('testa',giro(caja(0,0,s*(l/2+.0006),w-.004,h-.004,.001,.0002,1),rx,ry,rz,x,y,z));}for(let i=0;i<2;i++)p('veta',giro(caja((i-.5)*w*.42,h/2+.0004,0,.0022,.0006,l*.96,.0001,1),rx,ry,rz,x,y,z))};
  const tx=(s,w,h,rx,ry,rz,x,y,z)=>t.pon(N,'txt_'+s,giro(new T.PlaneGeometry(w,h),rx,ry,rz,x,y,z),0);
  p('oscuro',caja(0,Y,-1.02,1.22,.012,1.62,.004,1));
  // Tablones de obra, a la izquierda
  for(let i=0;i<13;i++)tabla(MA[(i*3)%4],.19,.027,1.55+.05*(i%3),0,.012*((i*7)%5-2),0,.34+.012*((i*5)%4),Y+.024+i*.0285,-1.00-.03*(i%2));
  for(let i=0;i<11;i++)tabla(MA[(i*2+1)%4],.145,.022,1.45,0,.015*((i*3)%4-1.5),0,.145-.004*i,Y+.02+i*.0235,-1.02+.03*(i%2));
  // Listones atados
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)tabla(MA[(i+j)%2],.038,.038,1.50+.04*((i*j)%3),0,0,0,-.10+i*.040,Y+.028+j*.040,-1.0-.02*((i+j)%3));
  for(const z of[-.55,-1.42]){p('naranja',caja(-.04,Y+.090,z,.170,.172,.028,.004,1));p('oscuro',caja(-.04,Y+.180,z,.05,.014,.036,.003,1))}
  // Tablones largos: suben desde el maletero y pasan entre los asientos
  for(let i=0;i<4;i++)tabla(MA[i],[.12,.045,.09,.045][i],[.027,.045,.022,.045][i],2.10,-.165,.010*(i-1),0,[-.015,.065,-.01,-.075][i],.965+[0,.036,.075,.036][i],-.76);
  // Tableros de pie contra el costado derecho
  for(let i=0;i<4;i++)p(['contrachapado','maderaclara','contrachapado','blanco'][i],giro(caja(0,0,0,.016,.60-.05*i,1.30-.14*i,.002,1),0,0,-.10,-.545+i*.021,Y+.455-.025*i,-1.02-.03*i));
  // Retales y cuñas
  for(let i=0;i<7;i++)tabla(MA[i%4],.09+.02*(i%3),.04,.13+.03*(i%2),0,i*.9,0,-.30+.06*(i%3),Y+.03+.041*Math.floor(i/3),-1.55+.13*(i%3));
  // Maletín: verde con cintura y cierres negros y el rótulo a los lados
  const mal=(x,y,z,w,h,d,ry)=>{const q=(m,a,b,c,e,f,g,r=.004)=>p(m,giro(caja(a,b,c,e,f,g,r,2),0,ry,0,x,y,z),45);q('parkside',0,h/2,0,w,h,d,.022);q('negro',0,h*.58,0,w+.006,.024,d+.006);for(const s of[1,-1]){q('negro',s*w*.30,h*.58,-d/2-.005,.045,.055,.012);q('negro',s*w*.30,h*.58,d/2+.005,.045,.055,.012)}for(const s of[1,-1])q('negro',s*.055,h+.012,0,.014,.024,.02);q('negro',0,h+.028,0,.13,.018,.026,.008);
    const R=new T.Matrix4().makeRotationY(ry).setPosition(x,y,z),ro=(a,b,c,r,l)=>t.pon(N,'txt_PARKSIDE',new T.PlaneGeometry(l,l*.219).applyMatrix4(R.clone().multiply(new T.Matrix4().makeRotationY(r).setPosition(a,b,c))),0);ro(0,h*.30,-d/2-.0015,Math.PI,Math.min(w*.72,.26));ro(0,h*.30,d/2+.0015,0,Math.min(w*.72,.26));ro(w/2+.0015,h*.30,0,Math.PI/2,d*.72);ro(-w/2-.0015,h*.30,0,-Math.PI/2,d*.72)};
  const T0=Y+.40;mal(.345,T0,-1.60,.40,.13,.30,.05);mal(.350,T0+.165,-1.60,.36,.115,.27,-.10);mal(.36,T0,-.52,.36,.14,.30,.12);
  // Taladro de batería. x, y, z: base; ry: giro
  const taladro=(x,y,z,ry,k=1)=>{const M=new T.Matrix4().makeRotationY(ry).scale(new T.Vector3(k,k,k)).setPosition(x,y,z),q=(m,g)=>p(m,g.applyMatrix4(M),45);q('negro',caja(0,.030,0,.075,.055,.115,.010,3));q('parkside',caja(0,.064,0,.060,.016,.095,.006,2));q('parkside',caja(0,0,0,.038,.115,.048,.014,4).rotateX(-.16).translate(0,.120,.004));q('negro',caja(0,0,0,.040,.085,.020,.008,3).rotateX(-.16).translate(0,.122,-.018));q('parkside',cil([0,.205,-.085],[0,.205,.070],.032,.034,24));q('negro',cil([0,.205,-.100],[0,.205,-.085],.026,.032,24));q('negro',cil([0,.205,.070],[0,.205,.098],.033,.028,24));q('oscuro',cil([0,.205,.098],[0,.205,.140],.022,.017,20));q('acero',cil([0,.205,.140],[0,.205,.225],.0035,.0035,8));q('rojo',caja(0,.165,.036,.014,.028,.014,.004,2));
    for(const s of[1,-1])t.pon(N,'txt_PARKSIDE',new T.PlaneGeometry(.12,.026).applyMatrix4(M.clone().multiply(new T.Matrix4().makeRotationY(s*Math.PI/2).setPosition(s*.0345,.205,-.008))),0)};
  taladro(.14,Y+.285,-1.62,2.1,1.1);taladro(.40,T0+.16,-.52,-.9,1.1);
  // Sierra circular, sobre los tablones
  {const M=new T.Matrix4().makeRotationY(.35).setPosition(.36,T0,-1.08),q=(m,g)=>p(m,g.applyMatrix4(M),45);q('acero',caja(0,.004,0,.15,.005,.30,.002,1));q('acero',cil([.028,.075,0],[.031,.075,0],.088,.088,40));q('negro',new T.CylinderGeometry(.098,.098,.040,32,1,false,-Math.PI/2,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(.030,.082,0));q('parkside',cil([.015,.105,0],[-.095,.105,0],.048,.044,26));q('negro',cil([-.095,.105,0],[-.112,.105,0],.044,.036,26));q('parkside',tubo([[0,.120,-.030],[0,.205,-.060],[0,.215,-.125],[0,.130,-.150]],.019,24,12));q('negro',tubo([[0,.200,-.050],[0,.216,-.095],[0,.200,-.140]],.021,14,12));q('negro',caja(0,.155,.085,.03,.075,.03,.012,3));
    t.pon(N,'txt_PARKSIDE',new T.PlaneGeometry(.13,.0285).applyMatrix4(M.clone().multiply(new T.Matrix4().makeRotationY(Math.PI/2).setPosition(.0515,.125,0))),0)}
  // Amoladora y caja de herramientas junto a los tableros
  {const M=new T.Matrix4().makeRotationY(-.5).setPosition(-.27,Y+.17,-1.42),q=(m,g)=>p(m,g.applyMatrix4(M),45);q('parkside',cil([0,.04,-.13],[0,.04,.06],.030,.034,22));q('negro',cil([0,.04,-.21],[0,.04,-.13],.026,.030,22));q('acero',caja(0,.040,.095,.052,.055,.07,.014,3));q('maderaoscura',cil([0,.002,.105],[0,.006,.105],.062,.062,30));q('negro',cil([.03,.045,.095],[.14,.055,.095],.014,.017,14))}
  mal(-.315,Y+.01,-.62,.30,.20,.42,0);mal(-.310,Y+.25,-.64,.30,.20,.40,.06);mal(-.315,Y+.49,-.64,.26,.13,.34,-.05);mal(-.31,Y+.23,-1.22,.27,.14,.34,.04);mal(-.31,Y+.40,-1.22,.25,.12,.30,-.08);
  // Alargadera, guantes, serrucho y cola
  for(let i=0;i<4;i++)p('naranja',new T.TorusGeometry(.105,.009,8,34).rotateX(Math.PI/2+.05*i).translate(-.31,Y+.555+i*.015,-1.22),60);
  p('acero',giro(caja(0,0,0,.10,.002,.42,.0005,1),0,.3,.05,.22,Y+.300,-1.18));p('negro',giro(caja(0,0,0,.11,.024,.11,.012,3),0,.3,.05,.14,Y+.302,-1.43));p('blanco',cil([.16,Y+.28,-.82],[.16,Y+.46,-.82],.036,.036,20));p('rojo',cil([.16,Y+.46,-.82],[.16,Y+.50,-.82],.016,.010,14))}
