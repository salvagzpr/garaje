// Luces y claxon. Los focos se dibujan con destellos, haces y un charco de luz en el suelo: no son luces de cálculo, que harían ir lento al móvil.
import * as T from './vendor/three.min.js';
// Suma luz sin tapar el fondo de la página, que está por detrás del lienzo.
const SUMA={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,toneMapped:false};
const lienzo=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return new T.CanvasTexture(c)};
const halo=lienzo(256,(g,n)=>{const m=n/2,r=g.createRadialGradient(m,m,0,m,m,m);for(const[p,a]of[[0,1],[.06,.95],[.13,.5],[.28,.2],[.55,.06],[1,0]])r.addColorStop(p,`rgba(255,255,255,${a})`);g.fillStyle=r;g.fillRect(0,0,n,n);
  // Destello horizontal, como el de una lente
  const l=g.createLinearGradient(0,0,n,0);l.addColorStop(0,'rgba(255,255,255,0)');l.addColorStop(.5,'rgba(255,255,255,.7)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;for(let i=-4;i<=4;i++){g.globalAlpha=.16*(1-Math.abs(i)/5);g.fillRect(0,m+i,n,1)}});
const charco=lienzo(256,(g,n)=>{const I=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=1-y/n,u=(x/n-.5)*2,an=.20+.72*v,l=Math.max(0,1-(u/an)**2),a=Math.pow(l,1.4)*Math.min(1,v*5)*Math.pow(1-v,1.25);I.data.set([255,255,255,Math.min(255,a*330)],(y*n+x)*4)}g.putImageData(I,0,0)});
const haz=()=>new T.ShaderMaterial({...SUMA,side:T.DoubleSide,uniforms:{c:{value:new T.Color()},k:{value:0}},
  vertexShader:'varying float l;varying vec3 n,v;void main(){l=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform vec3 c;uniform float k;varying float l;varying vec3 n,v;void main(){float b=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(c,k*b*pow(l,1.9)*smoothstep(1.,.93,l));}'});
/** f: faro izquierdo; t: piloto izquierdo; c: color de la luz; q: material del cristal que se ilumina. El otro lado es el simétrico. */
export function monta(g,L){const col=new T.Color(L.c),rojo=new T.Color(0xff2412),o={L,g,fa:[],pi:[],ha:[],vid:[]};
  for(const s of[1,-1]){const[x,y,z]=L.f;
    const d=new T.Sprite(new T.SpriteMaterial({...SUMA,map:halo,color:col,depthTest:false,opacity:0}));d.position.set(s*x,y,z+.04);d.renderOrder=20;g.add(d);o.fa.push(d);
    const h=new T.Mesh(new T.CylinderGeometry(L.r||.09,.80,3.4,28,1,true).translate(0,-1.7,0).rotateX(-Math.PI/2),haz());h.position.set(s*x,y,z);h.rotation.set(.085,s*.035,0);h.material.uniforms.c.value.copy(col);h.renderOrder=19;g.add(h);o.ha.push(h);
    const p=new T.Sprite(new T.SpriteMaterial({...SUMA,map:halo,color:rojo,depthTest:false,opacity:0}));p.position.set(s*L.t[0],L.t[1],L.t[2]-.03);p.renderOrder=20;g.add(p);o.pi.push(p)}
  const m=new T.Mesh(new T.PlaneGeometry(4.4,4.6).rotateX(-Math.PI/2).rotateY(Math.PI),new T.MeshBasicMaterial({...SUMA,map:charco,color:col,opacity:0}));m.position.set(0,.006,L.f[2]+2.35);m.renderOrder=1;g.add(m);o.ch=m;
  g.traverse(x=>{if(x.isMesh&&x.material.name&&(x.material.name==(L.q||'faro')||x.material.name=='rojovidrio'))o.vid.push(x)});for(const x of[...o.fa,...o.ha,...o.pi,m]){x.visible=false;x.userData={luz:1}}return o}
const V1=new T.Vector3();
/** a: cortas, 0 a 1. b: largas, 0 a 1. */
export function pinta(o,a,b,cam){const on=a+b>.004,k=Math.min(1,a+b);if(!on&&!o.on)return;o.on=on;
  V1.copy(cam.position);const f=Math.max(0,V1.z-o.L.f[2])/V1.length(),t=Math.max(0,o.L.t[2]-V1.z)/V1.length();
  o.fa.forEach(x=>{x.visible=on;x.material.opacity=k*(.22+.78*Math.pow(Math.min(1,f*1.25),1.5))*(f>0||k?Math.min(1,.12+f*3):0);x.scale.setScalar((.66+1.25*b)*(.75+.5*f))});
  o.ha.forEach(x=>{x.visible=on;x.material.uniforms.k.value=.17*a+.42*b;x.rotation.x=.085-.075*b});o.ch.visible=on;o.ch.material.opacity=.42*a+.52*b;
  o.pi.forEach(x=>{x.visible=on&&t>0;x.material.opacity=a*Math.min(1,t*1.6)*.75;x.scale.setScalar(.6)});
  for(const x of o.vid){const u=x.userData,r=x.material.name=='rojovidrio';if(!u.em0){u.em0=u.em.clone();u.ei0=u.ei}const n=r?a:k;u.em.copy(u.em0).lerp(r?x.material.color.clone().setHex(0xff1a10):o.fa[0].material.color,Math.min(1,n*1.4));u.ei=u.ei0*(1-n)+n*(r?1.1:.9+1.3*b);x.material.emissive.copy(u.em);x.material.emissiveIntensity=u.ei}}
