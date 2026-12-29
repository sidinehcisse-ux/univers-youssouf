/* ===== Les jeux 3D de l'univers de Youssouf (déc. 2026) =====
   J3.kart(ctx)   Le grand prix des copains (course de karts 3D)
   J3.cubes(ctx)  Mon monde en cubes (construire en 3D)
   J3.animal(ctx) Mon animal magique (animal à adopter et à soigner)
   J3.bulles(ctx) Les bulles magiques (on éclate les bulles avec les mains devant la caméra)
   ctx = {W: conteneur, say(texte), star(n), get(clé, défaut), set(clé, valeur), img(emoji) → url d'image ou null}
   Style dessin animé : matériaux toon + contours, comme la maison (maison3D). */
var J3=(function(){
"use strict";
const css=`.j3ui{position:absolute;inset:0;pointer-events:none;font-family:"Baloo 2","Nunito",system-ui,sans-serif;color:#3a2a3f}
.j3ui>*{pointer-events:auto}
.j3b{font:800 20px "Baloo 2",system-ui,sans-serif;min-height:56px;min-width:56px;padding:6px 16px;border-radius:999px;border:4px solid #3a2a3f;background:#fff;color:#3a2a3f;cursor:pointer;box-shadow:0 5px 0 #3a2a3f;touch-action:none;user-select:none;-webkit-user-select:none}
.j3b:active,.j3b.on{transform:translateY(3px);box-shadow:0 2px 0 #3a2a3f}
.j3b.on{background:#ffd23f}
.j3hud{position:absolute;top:10px;left:50%;transform:translateX(-50%);display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.j3pill{background:#fff;border:4px solid #3a2a3f;border-radius:999px;padding:4px 16px;font-weight:800;font-size:22px;box-shadow:0 4px 0 #3a2a3f;white-space:nowrap}
.j3big{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
.j3big b{font-size:min(28vw,220px);color:#fff;-webkit-text-stroke:8px #3a2a3f;paint-order:stroke;font-weight:800;animation:j3pop .9s ease-out}
@keyframes j3pop{0%{transform:scale(.3);opacity:0}30%{transform:scale(1.15);opacity:1}100%{transform:scale(1);opacity:.95}}
.j3panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;border:5px solid #3a2a3f;border-radius:30px;padding:18px 22px;box-shadow:0 8px 0 #3a2a3f;text-align:center;max-width:min(560px,92%);max-height:88%;overflow:auto}
.j3panel h2{margin:0 0 8px;font-size:32px;color:#3a2a3f;text-shadow:none}.j3panel p{font-size:20px;margin:6px 0}
.j3row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:10px}
.j3card{display:flex;flex-direction:column;align-items:center;gap:4px;font:800 18px "Baloo 2",sans-serif;padding:10px 14px;border-radius:22px;border:4px solid #3a2a3f;background:#fff8e6;cursor:pointer;box-shadow:0 5px 0 #3a2a3f;min-width:110px}
.j3card img{width:64px;height:64px}.j3card span.e{font-size:52px;line-height:1}
.j3bar{display:flex;align-items:center;gap:6px;background:#fff;border:4px solid #3a2a3f;border-radius:999px;padding:3px 10px 3px 6px;box-shadow:0 4px 0 #3a2a3f}
.j3bar i{display:block;width:90px;height:16px;border-radius:9px;background:#eee;overflow:hidden;border:2px solid #3a2a3f}.j3bar i u{display:block;height:100%;background:#51cf66;transition:width .4s}
.j3bar img{width:30px;height:30px}
.j3pal{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:96%;background:rgba(255,255,255,.85);border:4px solid #3a2a3f;border-radius:26px;padding:8px}
.j3sw{width:52px;height:52px;border-radius:14px;border:4px solid #3a2a3f;cursor:pointer;box-shadow:0 4px 0 #3a2a3f;font-size:26px;display:grid;place-items:center;background:#fff}
.j3sw.on{outline:5px solid #ff7a2f;outline-offset:2px}
.j3bub{position:absolute;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 9%,rgba(255,255,255,.25) 10% 45%,rgba(255,255,255,.05) 70%),var(--c,rgba(120,200,255,.35));border:4px solid rgba(255,255,255,.95);box-shadow:0 0 18px rgba(255,255,255,.6),inset 0 0 22px rgba(255,255,255,.55);font:800 46px "Baloo 2",sans-serif;color:#3a2a3f;pointer-events:auto;cursor:pointer}
.j3bub img{width:62%;height:62%}
.j3pop{position:absolute;pointer-events:none;width:14px;height:14px;border-radius:50%;animation:j3fly .6s ease-out forwards}
@keyframes j3fly{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}`;
function addCss(){if(document.getElementById("j3css"))return;const s=document.createElement("style");s.id="j3css";s.textContent=css;document.head.appendChild(s)}
function el(h){const d=document.createElement("div");d.innerHTML=h.trim();return d.firstElementChild}
function alive(x){return document.body.contains(x)}
let AC=null;function snd(f,d,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,AC.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*(d<0?.5:2)),AC.currentTime+Math.abs(d||.15));g.gain.setValueAtTime(vol||.15,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+Math.abs(d||.15));o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+Math.abs(d||.15)+.02)}catch(e){}}
const sfx={pop:()=>snd(700,.12,"sine",.2),star:()=>{snd(880,.1,"triangle",.15);setTimeout(()=>snd(1320,.15,"triangle",.15),90)},bad:()=>snd(220,-.25,"square",.08),boost:()=>snd(300,.4,"sawtooth",.08),place:()=>snd(420,-.08,"triangle",.15),win:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>snd(f,.2,"triangle",.15),i*140))};

/* ---------- boîte à outils 3D « dessin animé » ---------- */
function kit(T,W,o){o=o||{};
 const w=W.clientWidth||800,h=W.clientHeight||600;
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:!!o.shot});R.setPixelRatio(Math.min(o.pr||2,devicePixelRatio||1));R.setSize(w,h);R.outputColorSpace=T.SRGBColorSpace;
 if(o.shadow!==false){R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap}
 R.domElement.style.cssText="display:block;width:100%;height:100%;touch-action:none";W.prepend(R.domElement);
 const S=new T.Scene(),C=new T.PerspectiveCamera(o.fov||50,w/h,.1,600);
 const sky=(a,b)=>{const cv=document.createElement("canvas");cv.width=4;cv.height=256;const g=cv.getContext("2d"),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;S.background=t};
 sky(o.sky1||"#7cc8ff",o.sky2||"#d8f1ff");
 const hemi=new T.HemisphereLight("#ffffff",o.groundLight||"#6fb45a",1.35);S.add(hemi);
 const sun=new T.DirectionalLight("#ffffff",2);sun.position.set(14,26,18);if(o.shadow!==false){sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sz=o.shadowSize||26;Object.assign(sun.shadow.camera,{left:-sz,right:sz,top:sz,bottom:-sz,near:1,far:120});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03}S.add(sun);S.add(sun.target);
 const grad=(()=>{const t=new T.DataTexture(new Uint8Array([110,185,255]),3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
 const MC={},mat=c=>MC[c]||(MC[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
 const OLM=new T.MeshBasicMaterial({color:"#3a2a3f",side:T.BackSide});
 const GC={},geo=(k,f)=>GC[k]||(GC[k]=f());
 const rbox=(w,h,d,r)=>geo("rb"+[w,h,d,r],()=>{r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const b=r*.6,iw=w-2*b,ih=h-2*b,rr=Math.max(.001,r-b),s=new T.Shape(),x=-iw/2,y=-ih/2;
   s.moveTo(x+rr,y);s.lineTo(x+iw-rr,y);s.quadraticCurveTo(x+iw,y,x+iw,y+rr);s.lineTo(x+iw,y+ih-rr);s.quadraticCurveTo(x+iw,y+ih,x+iw-rr,y+ih);s.lineTo(x+rr,y+ih);s.quadraticCurveTo(x,y+ih,x,y+ih-rr);s.lineTo(x,y+rr);s.quadraticCurveTo(x,y,x+rr,y);
   const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:4});g.center();return g});
 const sph=(r,d)=>geo("s"+r+"_"+d,()=>new T.SphereGeometry(r,d||18,Math.round((d||18)*.7)));
 const cylG=(a,b,hh,n)=>geo("c"+[a,b,hh,n],()=>new T.CylinderGeometry(a,b,hh,n||16));
 const coneG=(r,hh,n)=>geo("k"+[r,hh,n],()=>new T.ConeGeometry(r,hh,n||16));
 function mesh(g,c,x,y,z,par,op){op=op||{};const m=new T.Mesh(g,typeof c==="string"?mat(c):c);m.position.set(x,y,z);m.castShadow=op.cast!==false;m.receiveShadow=op.recv!==false;
   if(op.ol){if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,sx=bb.max.x-bb.min.x,sy=bb.max.y-bb.min.y,sz=bb.max.z-bb.min.z;const l=new T.Mesh(g,OLM);l.scale.set(1+op.ol/Math.max(sx,.01),1+op.ol/Math.max(sy,.01),1+op.ol/Math.max(sz,.01));l.castShadow=l.receiveShadow=false;l.userData.ol=1;m.add(l)}
   (par||S).add(m);return m}
 const OL=.06;
 const B=(w,h,d,x,y,z,c,par,op)=>mesh(rbox(w,h,d,(op&&op.r)??Math.min(.08,w/4,h/4,d/4)),c,x,y+h/2,z,par,Object.assign({ol:OL},op));
 const Ball=(r,x,y,z,c,par,op)=>mesh(sph(r,op&&op.d),c,x,y,z,par,Object.assign({ol:OL},op));
 const Cyl=(a,b,hh,x,y,z,c,par,op)=>mesh(cylG(a,b,hh,op&&op.n),c,x,y+hh/2,z,par,Object.assign({ol:OL},op));
 const Cone=(r,hh,x,y,z,c,par,op)=>mesh(coneG(r,hh,op&&op.n),c,x,y+hh/2,z,par,Object.assign({ol:OL},op));
 const tree=(x,z,s,kind,par)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);(par||S).add(g);
   if(kind==="sapin"){Cyl(.18,.26,1,0,0,0,"#7a4a2a",g);[[1.5,1.6,.8],[1.2,1.4,1.7],[.85,1.2,2.5]].forEach(([r,hh,y],i)=>Cone(r,hh,0,y,0,["#2e9e55","#38b263","#45c46f"][i],g))}
   else if(kind==="palmier"){for(let i=0;i<6;i++)Cyl(.16-.012*i,.18-.012*i,.6,Math.sin(i*.3)*.25,i*.58,0,"#b8864e",g,{n:8});const top=new T.Group();top.position.set(.5,3.6,0);g.add(top);for(let i=0;i<7;i++){const p=new T.Group();B(2.2,.06,.45,1.1,0,0,i%2?"#3fb35a":"#2f9e4c",p,{r:.03});p.rotation.y=i/7*Math.PI*2;p.rotation.z=-.35;top.add(p)}}
   else if(kind==="baobab"){Cyl(.55,.95,3.2,0,0,0,"#a98466",g,{n:10});[[-.7,3.9,0],[.8,4.1,.2],[0,4.4,-.6],[.1,4.1,.7]].forEach(([a,b,c])=>Ball(.8,a,b,c,"#6fa83c",g))}
   else{Cyl(.2,.3,1.6,0,0,0,"#8a5631",g,{n:10});const cs=kind==="rose"?["#ffb3cf","#ff9cc2","#ffc6dc"]:["#4cbf56","#5ccf63","#3fae4c"];[[0,2.4,0,1.25],[.7,2.1,.3,.8],[-.65,2.15,-.2,.85],[.1,2.9,-.3,.8]].forEach(([a,b,c,r],i)=>Ball(r,a,b,c,cs[i%3],g))}
   g.rotation.y=x*1.7+z;return g};
 const cloud=(x,y,z,s,anim)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);[[0,0,0,1.3],[1.3,-.2,0,1],[-1.3,-.25,.1,.95],[.5,.6,-.2,.9],[-.6,.5,.2,.8]].forEach(([a,b,c,r])=>mesh(sph(r,14),"#ffffff",a,b,c,g,{cast:false,recv:false}));S.add(g);if(anim)anim.push(t=>{g.position.x=x+Math.sin(t*.05+z)*6});return g};
 const label=(txt,sc,par)=>{const cv=document.createElement("canvas");cv.width=512;cv.height=140;const g=cv.getContext("2d");g.fillStyle="#ffffff";g.strokeStyle="#3a2a3f";g.lineWidth=8;g.beginPath();g.roundRect(6,12,496,108,54);g.fill();g.stroke();g.fillStyle="#3a2a3f";g.font="bold 58px 'Baloo 2',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,256,68);
   const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false}));s.scale.set(2.6*(sc||1),.71*(sc||1),1);s.renderOrder=20;(par||S).add(s);return s};
 const beam=(x1,y1,z1,x2,y2,z2,r,c,par)=>{const a=new T.Vector3(x1,y1,z1),b=new T.Vector3(x2,y2,z2),d=b.clone().sub(a),L=d.length();const m=mesh(cylG(r,r,L,10),c,0,0,0,par,{ol:.04});m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
 // enfant dessin animé (Youssouf et les copains)
 const kid=(o2,par)=>{o2=o2||{};const g=new T.Group();const skin=o2.skin||"#7a4a2c",shirt=o2.shirt||"#2b2b2b";if(o2.pants==null&&o2.shirt==null){o2.pants="#9aa3ad";o2.shoes=o2.shoes||"#ffffff"}
   let legL=null,legR=null;if(!o2.sit){[-.13,.13].forEach((x,i)=>{const lg=new T.Group();lg.position.set(x,.55,0);g.add(lg);Cyl(.09,.09,.55,0,-.55,0,o2.pants||"#2d4f9e",lg);if(o2.shoes)B(.2,.12,.3,0,-.58,.05,o2.shoes,lg,{r:.05});i?legR=lg:legL=lg})}
   mesh(geo("torso",()=>new T.CapsuleGeometry(.27,.35,6,14)),shirt,0,.95,0,g,{ol:OL});const head=new T.Group();head.position.set(0,1.66,0);g.add(head);
   const FC=o2.face||(o2.hair==="tresses"||o2.tresses?"sara":"youssouf"),HC=o2.hairC||"#1a110c",SK=skin,SKD="#"+new T.Color(SK).multiplyScalar(.8).getHexString(),SKL="#"+new T.Color(SK).lerp(new T.Color("#ffd2a6"),.18).getHexString();
   const hb=Ball(.4,0,0,0,SK,head);hb.scale.set(...({sara:[.94,1.06,.95],kassim:[.97,1.08,.96],ousmane:[1.05,.96,1]}[FC]||[1,1,1]));
   Ball(.2,0,-.2,.2,SK,head,{ol:0}).scale.set(1.25,.8,.9);
   const ear=FC==="ousmane"?.12:.09;[-1,1].forEach(sd=>{Ball(ear,sd*.39,-.03,0,SK,head,{ol:.025}).scale.set(.6,1,.8);Ball(ear*.5,sd*.42,-.03,.02,SKD,head,{ol:0}).scale.set(.5,1,.6)});
   if(!o2.helmet){
    if(FC==="ousmane"){const cp=mesh(geo("haircap2",()=>new T.SphereGeometry(.412,28,16,0,Math.PI*2,0,1.12)),"#2a1e17",0,.01,-.01,head,{ol:.03});cp.rotation.x=-.28;B(.16,.025,.03,.3,.25,.1,SK,head,{ol:0,r:.01}).rotation.z=-.5}
    else if(FC==="kassim"){const bn=mesh(geo("bonnet",()=>new T.SphereGeometry(.44,28,16,0,Math.PI*2,0,1.45)),"#23262d",0,.06,-.02,head,{ol:.04});bn.rotation.x=-.18;bn.scale.set(1,1.12,1);
      const cu=mesh(geo("bcuff",()=>new T.CylinderGeometry(.445,.45,.17,28)),"#7f9472",0,.13,0,head,{ol:.03});cu.rotation.x=-.18;
      for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const rb=B(.02,.17,.02,Math.sin(a)*.452,.13,Math.cos(a)*.452,"#6c8060",head,{ol:0,r:.005});rb.rotation.y=a;rb.rotation.x=-.18}
      for(let i=0;i<9;i++){const a=i*2.4,r=.04+(i%3)*.05;Ball(.09,Math.cos(a)*r,.6+Math.sin(i)*.03,-.08+Math.sin(a)*r,"#1b1d22",head,{ol:0})}Ball(.13,0,.62,-.08,"#23262d",head,{ol:.03})}
    else{const cap=mesh(geo("haircap",()=>new T.SphereGeometry(.42,28,16,0,Math.PI*2,0,1.25)),HC,0,.02,-.01,head,{ol:.035});cap.rotation.x=-.36;
     if(FC==="youssouf")for(let i=0;i<26;i++){const a=i*2.4,r=.08+((i*37)%10)/38;Ball(.06,Math.cos(a)*r,.4-r*.42,-.05+Math.sin(a)*r*.85,HC,head,{ol:0})}
     if(FC==="sara"){Ball(.18,0,.18,-.36,HC,head,{ol:.03});let px=.0,py=.05,pz=-.48;for(let i=0;i<9;i++){const t=i/8,x=.22+t*.18,y=-.08-t*.95,z=-.32+Math.min(1,t*1.6)*.78,r=.11-t*.04;Ball(r,x,y,z,HC,head,{ol:.02}).scale.set(1,.85,1)}
      const tie=mesh(geo("scr",()=>new T.TorusGeometry(.07,.025,6,16)),o2.noeud||"#e7c26a",.4,-.98,.45,head,{ol:.01});tie.rotation.x=1.3;
      [-1,1].forEach(sd=>{const hp=mesh(geo("hoop",()=>new T.TorusGeometry(.05,.012,6,18)),"#e0b04a",sd*.4,-.15,.03,head,{ol:0});hp.rotation.y=Math.PI/2})}}}
   else{const hm=Ball(.46,0,.1,0,o2.helmet,head);hm.scale.set(1,.85,1);B(.55,.08,.2,0,.14,.36,"#bfe9ff",head,{r:.03,ol:0})}
   const ey=FC==="kassim"?.82:FC==="ousmane"?.9:1;
   [-.14,.14].forEach(e=>{const sd=e>0?1:-1;const w=Ball(.075,e,.05,.33,"#fbf6ef",head,{ol:0});w.scale.set(1.25,.72*ey,.55);
     Ball(.048,e,.045,.365,"#4a2a18",head,{ol:0}).scale.set(1,1,.5);Ball(.026,e,.045,.385,"#120a06",head,{ol:0}).scale.set(1,1,.5);Ball(.012,e+.016,.065,.395,"#ffffff",head,{ol:0});
     const lid=mesh(geo("lid",()=>new T.SphereGeometry(.08,18,8,0,Math.PI*2,0,Math.PI*.42)),SK,e,.05,.33,head,{ol:0,cast:false});lid.scale.set(1.28,.8*ey,.62);lid.rotation.x=.25;
     const ln=B(.17,.016,.02,e,.083,.372,"#140c08",head,{ol:0,r:.006});ln.rotation.z=-sd*.12;
     if(FC==="sara"){const l=B(.04,.012,.012,e+sd*.085,.095,.36,"#140c08",head,{ol:0,r:.004});l.rotation.z=sd*.6}
     const br=B(FC==="kassim"?.15:.13,FC==="kassim"?.038:.028,.03,e+sd*.01,.18,.365,HC==="#1a110c"?"#1a110c":HC,head,{ol:0,r:.012});br.rotation.z=-sd*(FC==="sara"?.22:.1);
     if(FC==="kassim"){mesh(geo("lunette",()=>new T.TorusGeometry(.1,.015,6,22)),"#2b2230",e,.05,.405,head,{ol:0,cast:false})}});
   if(FC==="kassim"){B(.07,.018,.018,0,.06,.41,"#2b2230",head,{ol:0,r:.005});[-1,1].forEach(sd=>B(.2,.018,.018,sd*.25,.07,.3,"#2b2230",head,{ol:0,r:.005}).rotation.y=sd*1.2)}
   Ball(.05,0,-.03,.395,SK,head,{ol:0}).scale.set(1,1.3,.8);Ball(.055,0,-.08,.39,SKL,head,{ol:0}).scale.set(1.35,.75,.8);[-1,1].forEach(sd=>Ball(.018,sd*.035,-.095,.43,"#2a160d",head,{ol:0}).scale.set(1.2,.6,.5));
   const LW={youssouf:1,sara:.9,kassim:1.05,ousmane:1.15}[FC]||1;
   const up=Ball(.06,0,-.175,.375,"#5a2b22",head,{ol:0});up.scale.set(1.45*LW,.42,.55);
   const mo=Ball(.062,0,-.205,.37,FC==="sara"?"#8a4036":"#7a3a2e",head,{ol:0});mo.scale.set(1.35*LW,.5,.55);
   B(.15*LW,.012,.012,0,-.19,.405,"#2a120c",head,{ol:0,r:.005});[-1,1].forEach(sd=>{const c=B(.035,.012,.012,sd*.085*LW,-.18,.4,"#2a120c",head,{ol:0,r:.005});c.rotation.z=sd*.5});const sm=mo;
   const armL=new T.Group();armL.position.set(-.3,1.18,0);g.add(armL);mesh(geo("arm",()=>new T.CapsuleGeometry(.08,.35,4,8)),shirt,0,-.25,0,armL,{ol:.03});Ball(.09,0,-.5,0,skin,armL);
   const armR=new T.Group();armR.position.set(.3,1.18,0);g.add(armR);mesh(geo("arm",()=>0),shirt,0,-.25,0,armR,{ol:.03});Ball(.09,0,-.5,0,skin,armR);
   if(o2.robe){const rb=mesh(geo("robe",()=>new T.ConeGeometry(.42,.6,20)),o2.robe,0,.62,0,g,{ol:OL});if(o2.robe2)for(let i=0;i<3;i++){const st=mesh(geo("rst",()=>new T.TorusGeometry(.3,.03,6,24)),o2.robe2,0,.45+i*.15,0,g,{ol:0});st.rotation.x=Math.PI/2;st.scale.setScalar(1.25-i*.18)}}
   if(o2.boubou){const bb=mesh(geo("boubou",()=>new T.CylinderGeometry(.3,.5,.95,20)),o2.boubou,0,.78,0,g,{ol:OL});if(o2.boubou2){for(let i=0;i<4;i++)B(.06,.6,.02,-.15+i*.1,.55,.43-Math.abs(i-1.5)*.02,o2.boubou2,g,{ol:0,r:.01});B(.3,.05,.02,0,1.15,.27,o2.boubou2,g,{ol:0,r:.01})}}
   if(o2.casquette){const cq=Ball(.44,0,.3,-.04,o2.casquette,head);cq.scale.set(1,.48,1);const vz=B(.4,.05,.34,0,.22,.42,o2.casquette,head,{r:.04})}
   if(o2.noeud){[-1,1].forEach(sd=>{const n=Ball(.11,sd*.12,.42,-.05,o2.noeud,head);n.scale.set(1.3,.8,.5)});Ball(.05,0,.42,-.03,o2.noeud,head)}
   if(o2.sac){B(.42,.5,.2,0,.72,-.3,o2.sac,g,{r:.08});[-.12,.12].forEach(x=>B(.05,.5,.05,x,.75,-.17,"#3a2a3f",g,{ol:0,r:.02}))}
   if(o2.ecusson){const e=Ball(.07,.12,1.08,.26,o2.ecusson,g,{ol:.02});e.scale.z=.3}
   if(o2.hs)head.scale.setScalar(o2.hs);if(o2.hs&&o2.hs>1)head.position.y+= (o2.hs-1)*.35;if(o2.bs){g.children.forEach(c=>{if(c!==head){c.scale.y*=o2.bs;c.position.y*=o2.bs}});head.position.y=1.66*o2.bs+(o2.hs>1?(o2.hs-1)*.35:0)}
   g.userData={head,armL,armR,legL,legR};(par||S).add(g);return g};
 let dead=false;const ro=()=>{if(dead||!alive(R.domElement))return;const w2=W.clientWidth,h2=W.clientHeight;if(!w2||!h2)return;R.setPixelRatio(Math.min(o.pr||2,devicePixelRatio||1));R.setSize(w2,h2);C.aspect=w2/h2;C.updateProjectionMatrix()};addEventListener("resize",ro);
 const loop=f=>{let last=performance.now();const L=t=>{if(dead||!alive(R.domElement)){dead=true;try{R.dispose()}catch(e){};removeEventListener("resize",ro);return}const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;f(dt,t/1000);R.render(S,C);requestAnimationFrame(L)};requestAnimationFrame(L)};
 return {T,R,S,C,sun,hemi,sky,mat,geo,rbox,sph,cylG,coneG,mesh,B,Ball,Cyl,Cone,tree,cloud,label,beam,kid,loop,OL,stop:()=>{dead=true}}}

/* =====================================================================
   1. LE GRAND PRIX DES COPAINS : course de karts 3D, 3 tours
   ===================================================================== */
function kart(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";
 const K=kit(T,W,{fov:62,sky1:"#5fb8ff",sky2:"#dff4ff",shadowSize:40});const {S,C,B,Ball,Cyl,Cone,mesh,mat}=K;S.fog=new T.Fog("#dff4ff",90,240);
 const anim=[];
 // ----- le circuit : une boucle douce -----
 const P=[[0,0],[40,-6],[70,10],[78,40],[58,62],[30,56],[8,72],[-26,70],[-48,48],[-40,22],[-60,0],[-42,-24],[-14,-20]].map(([x,z])=>new T.Vector3(x,0,z));
 const curve=new T.CatmullRomCurve3(P,true,"centripetal");const L=curve.getLength();const N=600,RW=5;
 const pts=[],tans=[],nors=[];for(let i=0;i<=N;i++){const u=i/N,p=curve.getPointAt(u%1),t=curve.getTangentAt(u%1);pts.push(p);tans.push(t);nors.push(new T.Vector3(-t.z,0,t.x).normalize())}
 const ground=mesh(new T.CircleGeometry(260,64),"#6cc94e",10,-.02,24,S,{cast:false});ground.rotation.x=-Math.PI/2;
 // route (ruban)
 const ribbon=(half,y,col,from,to)=>{col=new T.MeshToonMaterial({color:col,side:T.DoubleSide,gradientMap:mat("#fff").gradientMap});const pos=[],idx=[];for(let i=0;i<=N;i++){const p=pts[i],n=nors[i];pos.push(p.x+n.x*from*half,y,p.z+n.z*from*half,p.x+n.x*to*half,y,p.z+n.z*to*half);if(i<N){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,typeof col==="string"?mat(col):col);m.receiveShadow=true;S.add(m);return m};
 ribbon(RW+1.4,.01,"#e9d8b4",-1,1);ribbon(RW,.03,"#7d8597",-1,1);
 // bordures rouges et blanches
 {const n=N/2,cm=[new T.InstancedMesh(K.rbox(1.6,.25,.7,.08),mat("#ff5a5a"),n),new T.InstancedMesh(K.rbox(1.6,.25,.7,.08),mat("#ffffff"),n)];const o=new T.Object3D();const c=[0,0];
  for(let i=0;i<N;i++){[-1,1].forEach(sd=>{const p=pts[i],n2=nors[i],k=(i>>1)%2;if(c[k]>=n)return;o.position.set(p.x+n2.x*sd*(RW+.35),.12,p.z+n2.z*sd*(RW+.35));o.rotation.set(0,Math.atan2(tans[i].x,tans[i].z)+Math.PI/2,0);o.updateMatrix();cm[k].setMatrixAt(c[k]++,o.matrix)})}
  cm.forEach((m,k)=>{m.count=c[k];m.receiveShadow=true;S.add(m)})}
 // pointillés au centre
 {const n=N/6,m=new T.InstancedMesh(new T.PlaneGeometry(.35,2.2),new T.MeshBasicMaterial({color:"#ffffff"}),n);const o=new T.Object3D();let k=0;for(let i=0;i<N&&k<n;i+=6){const p=pts[i];o.position.set(p.x,.05,p.z);o.rotation.set(-Math.PI/2,0,-Math.atan2(tans[i].x,tans[i].z));o.updateMatrix();m.setMatrixAt(k++,o.matrix)}m.count=k;S.add(m)}
 // ligne de départ en damier + arche
 {const cv=document.createElement("canvas");cv.width=160;cv.height=32;const g=cv.getContext("2d");for(let i=0;i<10;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?"#222":"#fff";g.fillRect(i*16,j*16,16,16)}const t=new T.CanvasTexture(cv);t.magFilter=T.NearestFilter;const st=new T.Mesh(new T.PlaneGeometry(RW*2,2),new T.MeshBasicMaterial({map:t}));st.position.set(pts[0].x,.06,pts[0].z);st.rotation.set(-Math.PI/2,0,-Math.atan2(tans[0].x,tans[0].z)+Math.PI/2);S.add(st);
  const ar=new T.Group();ar.position.copy(pts[0]);ar.rotation.y=Math.atan2(tans[0].x,tans[0].z);S.add(ar);[-1,1].forEach(sd=>Cyl(.45,.45,6,sd*(RW+1.2),0,0,"#ff7a2f",ar));B(RW*2+3.4,1.4,.8,0,5.6,0,"#ffd23f",ar,{r:.2});const lb=K.label("🏁 DÉPART",1.6,ar);lb.position.set(0,6.3,.6);
  for(let i=0;i<7;i++){const b=Ball(.5,-RW-1+i*(RW*2+2)/6,7.6+Math.sin(i)*.3,0,["#ff5a5a","#4dabf7","#51cf66","#ffd23f","#ff8fab","#a78bfa","#ff9a1f"][i],ar);anim.push(t=>{b.position.y=7.6+Math.sin(t*2+i)*.25})}}
 // décor : arbres, tribunes, nuages, montagnes
 const nearRoad=(x,z,m)=>{for(let i=0;i<N;i+=4){const p=pts[i];if((p.x-x)**2+(p.z-z)**2<m*m)return true}return false};
 let placed=0;for(let k=0;k<400&&placed<90;k++){const x=-90+Math.random()*190,z=-60+Math.random()*170;if(nearRoad(x,z,RW+5))continue;placed++;K.tree(x,z,.9+Math.random()*.7,["rond","sapin","rond","palmier","rose","baobab"][k%6])}
 const stand=new T.Group();stand.position.set(pts[20].x+nors[20].x*(RW+6),0,pts[20].z+nors[20].z*(RW+6));stand.rotation.y=Math.atan2(tans[20].x,tans[20].z)+Math.PI/2;S.add(stand);for(let r=0;r<3;r++)B(14,.8,1.4,0,r*.8,r*1.4,["#4dabf7","#ffffff","#4dabf7"][r],stand);for(let i=0;i<14;i++){const f=Ball(.32,-6.3+i*.97,2.8+(i%3)*.8,1.4*(i%3)+.2,["#ff8fab","#ffd23f","#51cf66","#a78bfa","#ff9a1f"][i%5],stand);anim.push(t=>{f.position.y=2.8+(i%3)*.8+Math.abs(Math.sin(t*5+i))*.35})}
 [[-120,-80,40,"#8bc34a"],[0,-140,60,"#7cb342"],[130,-60,45,"#9ccc65"],[160,120,50,"#8bc34a"],[-150,130,55,"#7cb342"]].forEach(([x,z,r,c])=>{const m=mesh(K.sph(r,20),c,x,-r*.5,z,S,{cast:false});m.scale.y=.55});
 for(let i=0;i<8;i++)K.cloud(-120+i*35,26+(i%3)*5,-70+((i*37)%120),2+(i%3),anim);
 // ----- les karts -----
 const makeKart=(col,who)=>{const g=new T.Group(),body=new T.Group();g.add(body);
   B(1.7,.45,2.6,0,.28,0,col,body,{r:.2});B(1.3,.35,1,0,.55,-.9,col,body,{r:.15});Cone(.5,.7,0,.42,1.55,col,body,{n:4}).rotation.x=Math.PI/2;
   B(1.9,.1,.5,0,.85,-1.35,"#3a2a3f",body,{r:.04});[-.7,.7].forEach(x=>B(.1,.5,.1,x,.45,-1.3,"#3a2a3f",body,{r:.03}));
   const wheels=[];[[-.95,.8],[.95,.8],[-.95,-.85],[.95,-.85]].forEach(([x,z])=>{const wg=new T.Group();wg.position.set(x,.38,z);body.add(wg);const w=mesh(K.cylG(.38,.38,.34,16),"#2b2b2b",0,0,0,wg,{ol:.04});w.rotation.z=Math.PI/2;const hub=mesh(K.cylG(.16,.16,.36,10),"#ffd23f",0,0,0,wg,{ol:0});hub.rotation.z=Math.PI/2;wheels.push(w,hub)});
   const sw=mesh(K.geo("volant",()=>new T.TorusGeometry(.22,.05,6,16)),"#3a2a3f",0,1.05,.45,body,{ol:0});sw.rotation.x=-1;
   const d=K.kid(Object.assign({sit:true},who),body);d.position.set(0,.05,-.15);d.scale.setScalar(.82);d.userData.armL.rotation.x=-1.1;d.userData.armR.rotation.x=-1.1;
   const nm=who.n==='Youssouf'?null:K.label(who.n,.5,g);if(nm)nm.position.set(0,2.4,0);
   S.add(g);return {g,body,wheels,nm,drv:d}};
 const WHO=[{n:"Youssouf",skin:"#7a4a2c",shirt:"#2b2b2b",helmet:"#1c7ed6",col:"#ff5a3c"},{n:"Sara",face:"sara",skin:"#8d5a3b",shirt:"#ff8fab",hair:"tresses",helmet:"#ff8fab",col:"#c64dff"},{n:"Kassim",face:"kassim",skin:"#6b3f24",shirt:"#51cf66",helmet:"#51cf66",col:"#2bb673"},{n:"Ousmane",face:"ousmane",skin:"#5a3520",shirt:"#4dabf7",helmet:"#4dabf7",col:"#1c7ed6"}];
 const karts=WHO.map((w,i)=>Object.assign(makeKart(w.col,w),{who:w,s:[-13,-2,-5.5,-9][i],lat:[0,-2,2,-1.5][i],v:0,lap:0,done:false,spin:0,boost:0,place:0,aiV:20+Math.random()*1.5,aiPh:Math.random()*6}));
 const me=karts[0];
 // ----- objets sur la piste : étoiles, flèches turbo, plots -----
 const items=[];const at=(s,lat)=>{const u=((s/L)%1+1)%1,i=Math.round(u*N)%N,p=pts[i],n=nors[i];return new T.Vector3(p.x+n.x*lat,0,p.z+n.z*lat)};
 const starG=K.geo("star",()=>{const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.22:.5,a=i/10*Math.PI*2-Math.PI/2;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const g=new T.ExtrudeGeometry(s,{depth:.15,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1});g.center();return g});
 const addItem=(kind,s,lat)=>{const p=at(s,lat);let m;if(kind==="star"){m=mesh(starG,"#ffd23f",p.x,1,p.z,S,{ol:.05})}else if(kind==="turbo"){m=new T.Group();m.position.set(p.x,.06,p.z);S.add(m);const u=((s/L)%1+1)%1,i=Math.round(u*N)%N;m.rotation.y=Math.atan2(tans[i].x,tans[i].z);B(2.6,.06,3,0,0,0,"#00d0ff",m,{ol:.03,r:.05});[0,1].forEach(k=>{const a=Cone(.7,.9,0,.08,-.6+k*1.1,"#ffffff",m,{n:3,ol:.02});a.rotation.x=Math.PI/2;a.scale.y=.25})}else{m=new T.Group();m.position.set(p.x,0,p.z);S.add(m);Cone(.45,1.1,0,0,0,"#ff7a2f",m);Cyl(.47,.47,.18,0,.4,0,"#ffffff",m,{ol:0})}items.push({kind,s,lat,m,on:true,t:0})};
 for(let s=40;s<L-20;s+=14){const r=(s*7.3)%1;const lane=[-3,0,3][Math.floor((s*13.7)%3)];if(r<.55)for(let k=0;k<3;k++)addItem("star",s+k*2.2,lane);else if(r<.75)addItem("turbo",s,lane);else{addItem("plot",s,lane);addItem("star",s+3,lane===0?3:0)}}
 // ----- interface -----
 const ui=el(`<div class="j3ui"><div class="j3hud"><span class="j3pill" id="kLap">Tour 1/3</span><span class="j3pill" id="kPos">4e</span><span class="j3pill" id="kSt">⭐ 0</span></div>
  <button class="j3b" id="kL" style="position:absolute;left:14px;bottom:14px;width:110px;height:110px;font-size:52px">◀</button><button class="j3b" id="kR" style="position:absolute;right:14px;bottom:14px;width:110px;height:110px;font-size:52px">▶</button>
  <div class="j3big" id="kBig"></div></div>`);W.appendChild(ui);
 const $u=s=>ui.querySelector(s);let steer=0,keys={},stars=0,state="count",countT=0,finished=[],lastSay=0;const LAPS=3;
 const hold=(b,v)=>{b.onpointerdown=e=>{e.preventDefault();steer=v;b.classList.add("on")};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{if(steer===v)steer=0;b.classList.remove("on")}};hold($u("#kL"),-1);hold($u("#kR"),1);
 const kd=e=>{if(!alive(W))return removeEventListener("keydown",kd);keys[e.key]=true;if(/Arrow|^[qdaQDA]$/.test(e.key))e.preventDefault()},ku=e=>{keys[e.key]=false};addEventListener("keydown",kd);addEventListener("keyup",ku);
 const big=(t)=>{$u("#kBig").innerHTML=`<b>${t}</b>`;setTimeout(()=>{if($u("#kBig").textContent===String(t))$u("#kBig").innerHTML=""},900)};
 const ord=n=>n===1?"1er":n+"e";
 ctx.say("Le grand prix des copains ! Tourne avec les flèches. Ramasse les étoiles, passe sur les flèches bleues pour aller très vite, et évite les plots orange !");
 // ----- boucle -----
 const camPos=new T.Vector3(),camLook=new T.Vector3();let first=true;
 const place=k=>{const u=((k.s/L)%1+1)%1,p=curve.getPointAt(u),t=curve.getTangentAt(u),n=new T.Vector3(-t.z,0,t.x).normalize();k.g.position.set(p.x+n.x*k.lat,0,p.z+n.z*k.lat);k.g.rotation.y=Math.atan2(t.x,t.z);return {p,t,n}};
 K.loop((dt,time)=>{anim.forEach(f=>f(time));
  if(state==="count"){countT+=dt;const c=3-Math.floor(countT/1.1);if(c!==lastSay){lastSay=c;if(c>0){big(c);sfx.pop();ctx.say(String(c))}else{big("Partez !");sfx.win();ctx.say("Partez !");state="race"}}}
  const st=(keys.ArrowLeft||keys.q||keys.Q||keys.a||keys.A)?-1:(keys.ArrowRight||keys.d||keys.D)?1:steer;
  karts.forEach((k,i)=>{
   if(state==="race"||k.done){
    if(k===me&&!k.done){k.lat=Math.max(-RW+.9,Math.min(RW-.9,k.lat+st*dt*7.5));const top=k.boost>0?36:k.spin>0?6:24;k.v+=(top-k.v)*dt*(k.v<top?1.3:3)}
    else if(!k.done){const lead=(k.lap*L+k.s)-(me.lap*L+me.s);const top=(k.boost>0?33:k.spin>0?6:k.aiV)-Math.max(-4,Math.min(5,lead*.08));k.v+=(top-k.v)*dt*1.2;k.lat+=(Math.sin(time*.4+k.aiPh)*2.6-k.lat)*dt*.8}
    else k.v*=Math.pow(.3,dt);
    k.s+=k.v*dt;if(k.s>=L){k.s-=L;k.lap++;if(k===me&&k.lap<LAPS){ctx.say(k.lap===LAPS-1?"Dernier tour !":"Tour "+(k.lap+1)+" !");sfx.star();items.forEach(it=>{if(!it.on){it.on=true;it.m.visible=true}})}if(k.lap>=LAPS&&!k.done){k.done=true;finished.push(k);if(k===me)finish()}}
    k.boost=Math.max(0,k.boost-dt);k.spin=Math.max(0,k.spin-dt)}
   const pl=place(k);k.body.rotation.z=(k===me?-st:0)*.08;k.body.rotation.y=k.spin>0?k.spin*12:0;k.body.position.y=Math.abs(Math.sin(time*18+i))*.03*(k.v/20);
   k.wheels.forEach(w=>w.rotation.x+=k.v*dt*2.5);
   // objets
   if(!k.done)items.forEach(it=>{if(!it.on)return;let ds=k.s-it.s;if(Math.abs(ds)>1.4||Math.abs(k.lat-it.lat)>1.5)return;
     if(it.kind==="star"){if(k===me){it.on=false;it.m.visible=false;stars++;$u("#kSt").textContent="⭐ "+stars;sfx.star()}}
     else if(it.kind==="turbo"){if(k.boost<.5){k.boost=1.6;if(k===me){sfx.boost();if(time-lastSay>4){lastSay=time;ctx.say("Turbo !")}}}}
     else if(k.spin<=0){k.spin=1;if(k===me){sfx.bad();k.v*=.4}else k.v*=.5;it.on=false;it.m.visible=false}});
  });
  items.forEach(it=>{if(it.kind==="star"&&it.on){it.m.rotation.y+=dt*3;it.m.position.y=1+Math.sin(time*3+it.s)*.15}});
  // classement
  const order=karts.slice().sort((a,b)=>(b.done?1e9-finished.indexOf(b):b.lap*L+b.s)-(a.done?1e9-finished.indexOf(a):a.lap*L+a.s));me.place=order.indexOf(me)+1;
  if(state==="race"){$u("#kLap").textContent="Tour "+Math.min(LAPS,me.lap+1)+"/"+LAPS;$u("#kPos").textContent=ord(me.place)}
  // caméra derrière Youssouf
  const u=((me.s/L)%1+1)%1,t=curve.getTangentAt(u);const want=me.g.position.clone().addScaledVector(t,-7.5).add(new T.Vector3(0,3.6,0)),look=me.g.position.clone().addScaledVector(t,6).add(new T.Vector3(0,1,0));
  if(first){camPos.copy(want);camLook.copy(look);first=false}const kk=1-Math.pow(.004,dt);camPos.lerp(want,kk);camLook.lerp(look,kk);C.position.copy(camPos);C.lookAt(camLook);
  C.fov+=((me.boost>0?72:62)-C.fov)*dt*3;C.updateProjectionMatrix();
  K.sun.position.set(me.g.position.x+14,26,me.g.position.z+18);K.sun.target.position.copy(me.g.position);
 });
 function finish(){state="fin";const p=me.place;const msg=p===1?"Bravo ! Tu as gagné la course !":p===2?"Super, tu es deuxième !":p===3?"Bien joué, tu es troisième !":"Tu es quatrième. Tu feras mieux la prochaine fois !";
  sfx.win();ctx.star(p===1?3:p===2?2:1);ctx.say(msg+" Tu as ramassé "+stars+" étoiles.");
  setTimeout(()=>{if(!alive(W))return;const pod=el(`<div class="j3panel"><h2>${p===1?"🏆":p===2?"🥈":p===3?"🥉":"🏁"} ${ord(p)} !</h2><p>${msg}</p><p>⭐ ${stars} étoiles ramassées</p><div class="j3row"><button class="j3b" id="kAg">🔁 Rejouer</button></div></div>`);ui.appendChild(pod);pod.querySelector("#kAg").onclick=()=>{K.stop();W.innerHTML="";kart(ctx)}},1800)}
}

/* =====================================================================
   2. MON MONDE EN CUBES : construire en 3D, sauvegardé (uy_cubes)
   ===================================================================== */
const CUBES=[{n:"l’herbe",c:"#5fc24a",e:"🟩"},{n:"la terre",c:"#9b6a3c",e:"🟫"},{n:"la pierre",c:"#9aa3ad",e:"🪨"},{n:"le bois",c:"#c98a4b",e:"🪵"},{n:"les feuilles",c:"#2f9e44",e:"🍃"},{n:"le sable",c:"#f2d48b",e:"🏖️"},{n:"l’eau",c:"#4dabf7",e:"💧",glass:.6},{n:"le rouge",c:"#ff5a5a",e:"🟥"},{n:"l’orange",c:"#ff9a1f",e:"🟧"},{n:"le jaune",c:"#ffd23f",e:"🟨"},{n:"le bleu",c:"#1c7ed6",e:"🟦"},{n:"le violet",c:"#9b5de5",e:"🟪"},{n:"le rose",c:"#ff8fab",e:"🌸"},{n:"le blanc",c:"#f8f9fa",e:"⬜"},{n:"le noir",c:"#343a40",e:"⬛"},{n:"la vitre",c:"#bfe9ff",e:"🪟",glass:.45},{n:"l’or",c:"#ffc300",e:"🥇"}];
function cubes(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";
 const K=kit(T,W,{fov:45,shadowSize:22});const {S,C,mat,mesh}=K;S.fog=new T.Fog("#d8f1ff",70,150);
 const GS=12,MAXH=14,anim=[];
 const ground=mesh(new T.CircleGeometry(90,48),"#7ed957",0,-.01,0,S,{cast:false});ground.rotation.x=-Math.PI/2;
 const board=mesh(K.rbox(GS*2+.6,.4,GS*2+.6,.2),"#8fdc6a",0,-.2,0,S,{ol:.06,cast:false});
 const grid=new T.Group();S.add(grid);{const m=new T.MeshBasicMaterial({color:"#5fb043",transparent:true,opacity:.55});for(let i=-GS;i<=GS;i++){const a=new T.Mesh(new T.PlaneGeometry(.04,GS*2),m);a.rotation.x=-Math.PI/2;a.position.set(i,.005,0);grid.add(a);const b=new T.Mesh(new T.PlaneGeometry(GS*2,.04),m);b.rotation.x=-Math.PI/2;b.position.set(0,.005,i);grid.add(b)}}
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;K.tree(Math.cos(a)*(GS+6+(i%3)*3),Math.sin(a)*(GS+6+(i%3)*3),.9+(i%3)*.3,["rond","sapin","rose"][i%3])}
 for(let i=0;i<6;i++)K.cloud(-40+i*16,18+(i%2)*4,-30-(i%3)*8,1.8,anim);
 // blocs
 const bg=K.rbox(.98,.98,.98,.1);const mats=CUBES.map(c=>c.glass?new T.MeshToonMaterial({color:c.c,transparent:true,opacity:c.glass,gradientMap:mat("#fff").gradientMap}):mat(c.c));
 const OLG=new T.MeshBasicMaterial({color:"#3a2a3f",side:T.BackSide});
 const blocks=new Map(),key=(x,y,z)=>x+","+y+","+z;
 const add=(x,y,z,t,quiet)=>{if(Math.abs(x)>=GS||Math.abs(z)>=GS||y<0||y>=MAXH)return false;const k=key(x,y,z);if(blocks.has(k)||blocks.size>3000)return false;
   const m=new T.Mesh(bg,mats[t]);m.position.set(x,y+.5,z);m.castShadow=!CUBES[t].glass;m.receiveShadow=true;const o=new T.Mesh(bg,OLG);o.scale.setScalar(1.05);m.add(o);m.userData={x,y,z,t};S.add(m);blocks.set(k,m);
   if(!quiet){m.scale.setScalar(.2);const t0=performance.now();anim.push(function f(){const p=Math.min(1,(performance.now()-t0)/160);m.scale.setScalar(.2+.8*(1-(1-p)**3)*1.0+Math.sin(p*Math.PI)*.12);if(p>=1){m.scale.setScalar(1);anim.splice(anim.indexOf(f),1)}})}return true};
 const del=(x,y,z)=>{const k=key(x,y,z),m=blocks.get(k);if(!m)return;S.remove(m);blocks.delete(k)};
 const save=()=>{clearTimeout(save.t);save.t=setTimeout(()=>ctx.set("uy_cubes",{b:[...blocks.values()].map(m=>[m.userData.x,m.userData.y,m.userData.z,m.userData.t]),a:pets.map(p=>[p.kind,p.g.position.x,p.g.position.z])}),400)};
 // animaux qui se promènent sur le monde
 const pets=[];const topAt=(x,z)=>{let h=0;for(let y=MAXH-1;y>=0;y--)if(blocks.has(key(Math.round(x),y,Math.round(z)))&&!CUBES[blocks.get(key(Math.round(x),y,Math.round(z))).userData.t].glass){h=y+1;break}return h};
 const addPet=(kind,x,z)=>{const g=new T.Group();g.position.set(x,0,z);S.add(g);const B=K.B,Ball=K.Ball;
   if(kind==="mouton"){[[-.25,.25],[.25,.25],[-.25,-.25],[.25,-.25]].forEach(([a,b])=>K.Cyl(.07,.07,.35,a,0,b,"#3a2a3f",g,{ol:0}));[[0,.55,0,.42],[.25,.6,.1,.3],[-.25,.6,-.1,.3],[0,.75,0,.3]].forEach(([a,b,c,r])=>Ball(r,a,b,c,"#ffffff",g));Ball(.22,0,.62,.45,"#3a2a3f",g);[-.08,.08].forEach(e=>Ball(.05,e,.68,.63,"#ffffff",g,{ol:0}))}
   else if(kind==="poule"){Ball(.3,0,.4,0,"#ffffff",g);Ball(.17,0,.72,.18,"#ffffff",g);Ball(.07,0,.92,.18,"#ff5a5a",g,{ol:.02});const bk=K.Cone(.06,.14,0,.7,.36,"#ffb020",g,{ol:.02});bk.rotation.x=Math.PI/2}
   else{/* chat */B(.6,.35,.35,0,.2,0,"#ff9a1f",g,{r:.15});Ball(.24,.35,.62,0,"#ff9a1f",g);[-.1,.1].forEach(z2=>K.Cone(.08,.16,.38,.82,z2,"#ff9a1f",g,{ol:.02}));[-.08,.08].forEach(z2=>Ball(.04,.56,.66,z2,"#222",g,{ol:0}));const tl=K.Cyl(.04,.04,.45,-.35,.35,0,"#ff9a1f",g,{ol:.02});tl.rotation.z=.8;g.children.forEach(c=>c.rotation.y=-Math.PI/2)}
   const p={kind,g,dir:Math.random()*6,t:0};pets.push(p);return p};
 const loaded=ctx.get("uy_cubes",null);
 const IDEAS={
  maison:()=>{const o=[];for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)for(let y=0;y<4;y++){const wall=Math.abs(x)===3||Math.abs(z)===3;if(!wall)continue;if(z===3&&x===0&&y<2)continue;if((y===1||y===2)&&Math.abs(x)===3&&Math.abs(z)===1){o.push([x,y,z,15]);continue}if(y===1&&z===3&&Math.abs(x)===2){o.push([x,y,z,15]);continue}o.push([x,y,z,y===0?2:13])}for(let k=0;k<4;k++)for(let x=-3+k;x<=3-k;x++)for(let z=-3+k;z<=3-k;z++)if(Math.abs(x)===3-k||Math.abs(z)===3-k||k===3)o.push([x,4+k,z,7]);return o},
  pyramide:()=>{const o=[];for(let y=0;y<6;y++)for(let x=-5+y;x<=5-y;x++)for(let z=-5+y;z<=5-y;z++)if(Math.abs(x)===5-y||Math.abs(z)===5-y||y===5)o.push([x,y,z,5]);return o},
  arbre:(cx,cz)=>{const o=[];for(let y=0;y<4;y++)o.push([cx,y,cz,3]);for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)for(let y=3;y<6;y++){if(Math.abs(x)+Math.abs(z)+(y-3)>4||(x===0&&z===0&&y<4))continue;o.push([cx+x,y,cz+z,4])}return o},
  case:()=>{const o=[];for(let y=0;y<3;y++)for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const d=Math.hypot(x,z);if(d>2.4&&d<=3.3&&!(z===3&&x===0&&y<2))o.push([x,y,z,y===2?1:5])}for(let k=0;k<4;k++){const r=4-k;for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++){const d=Math.hypot(x,z);if(d<=r+.3&&d>r-1.2)o.push([x,3+k,z,k===3?1:9])}}o.push([0,7,0,1]);return o},
  mosquee:()=>{const o=[];for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)for(let y=0;y<4;y++){if(Math.abs(x)===3||Math.abs(z)===3){if(z===3&&Math.abs(x)<=1&&y<3)continue;o.push([x,y,z,(y===1||y===2)&&Math.abs(z)===3&&Math.abs(x)===2?15:13])}}for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)o.push([x,4,z,13]);for(let y=5;y<9;y++)for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){const r=Math.sqrt(Math.max(0,6.2-(y-4.6)**2*1.1));if(Math.hypot(x,z)<=r&&Math.hypot(x,z)>r-1.3)o.push([x,y,z,y>=8?16:10])}for(let y=0;y<11;y++)o.push([5,y,3,13]);o.push([5,11,3,16]);return o},
  ecole:()=>{const o=[];for(let x=-5;x<=5;x++)for(let z=-2;z<=2;z++)for(let y=0;y<4;y++){if(Math.abs(x)===5||Math.abs(z)===2){if(z===2&&x===0&&y<2)continue;o.push([x,y,z,(y===1||y===2)&&z===2&&Math.abs(x)%2===1?15:8])}}for(let x=-5;x<=5;x++)for(let z=-2;z<=2;z++)o.push([x,4,z,7]);for(let y=5;y<9;y++)o.push([-5,y,-2,13]);o.push([-4,8,-2,10],[-3,8,-2,13],[-4,7,-2,10],[-3,7,-2,13]);return o},
  fusee:()=>{const o=[];for(let y=0;y<12;y++){const r=y<9?1.6:y<11?1:.4;for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){const d=Math.hypot(x,z);if(d<=r+.2&&d>r-1)o.push([x,y,z,y>=9?7:(y===5&&Math.abs(x)<=0&&z>0)?15:13])}}[[2,0],[-2,0],[0,2],[0,-2]].forEach(([x,z])=>{for(let y=0;y<3;y++)o.push([x*1.5|0||x,y,z*1.5|0||z,7])});o.push([0,12,0,7]);return o},
  arcenciel:()=>{const o=[],cols=[7,8,9,0,10,11];for(let a=0;a<=40;a++){const an=a/40*Math.PI;cols.forEach((c,i)=>{const r=8-i;o.push([Math.round(Math.cos(an)*r),Math.round(Math.sin(an)*r),0,c])})}return o}};
 if(loaded&&loaded.b&&loaded.b.length){loaded.b.forEach(b=>add(b[0],b[1],b[2],b[3],true));(loaded.a||[]).forEach(a=>addPet(a[0],a[1],a[2]))}
 else{IDEAS.arbre(-6,-6).forEach(b=>add(...b,true));for(let x=3;x<9;x++)for(let z=3;z<7;z++)add(x,0,z,6,true);addPet("mouton",-3,4);addPet("poule",2,-3)}
 // interface
 let cur=7,mode="poser",night=false;
 const ui=el(`<div class="j3ui"><div class="j3hud"><button class="j3b on" id="cPo">➕ Poser</button><button class="j3b" id="cEn">➖ Enlever</button><button class="j3b" id="cId">💡 Idées</button><button class="j3b" id="cAn">🐑 Animal</button><button class="j3b" id="cNu">🌙</button><button class="j3b" id="cEf">🗑️</button></div>
  <div class="j3pal">${CUBES.map((c,i)=>`<button class="j3sw${i===cur?" on":""}" data-i="${i}" style="background:${c.c}" aria-label="${c.n}"></button>`).join("")}</div></div>`);W.appendChild(ui);const $u=s=>ui.querySelector(s);
 ui.querySelectorAll(".j3sw").forEach(b=>b.onclick=()=>{cur=+b.dataset.i;ui.querySelectorAll(".j3sw").forEach(x=>x.classList.toggle("on",x===b));setMode("poser");ctx.say(CUBES[cur].n)});
 const setMode=m=>{mode=m;$u("#cPo").classList.toggle("on",m==="poser");$u("#cEn").classList.toggle("on",m==="enlever")};
 $u("#cPo").onclick=()=>{setMode("poser");ctx.say("Touche le sol ou un cube pour poser un cube.")};
 $u("#cEn").onclick=()=>{setMode("enlever");ctx.say("Touche un cube pour l’enlever.")};
 let effT=0;$u("#cEf").onclick=()=>{if(Date.now()-effT<4000){[...blocks.values()].forEach(m=>S.remove(m));blocks.clear();pets.forEach(p=>S.remove(p.g));pets.length=0;save();ctx.say("Tout est effacé. Construis un nouveau monde !");effT=0}else{effT=Date.now();ctx.say("Touche encore la poubelle pour tout effacer.")}};
 $u("#cNu").onclick=()=>{night=!night;if(night){K.sky("#14204a","#3b4a8a");K.sun.intensity=.5;K.hemi.intensity=.6;S.fog.color.set("#2a3566")}else{K.sky("#7cc8ff","#d8f1ff");K.sun.intensity=2;K.hemi.intensity=1.35;S.fog.color.set("#d8f1ff")}$u("#cNu").textContent=night?"☀️":"🌙";ctx.say(night?"C’est la nuit !":"C’est le jour !")};
 let animK=0;$u("#cAn").onclick=()=>{const k=["mouton","poule","chat"][animK++%3];addPet(k,(Math.random()-.5)*8,(Math.random()-.5)*8);save();ctx.say(k==="mouton"?"Un mouton ! Bêêê !":k==="poule"?"Une poule ! Cot cot !":"Un chat ! Miaou !")};
 const build=(list,name)=>{let i=0;list.sort((a,b)=>a[1]-b[1]);const step=()=>{if(!alive(W))return;for(let k=0;k<6&&i<list.length;k++,i++)add(...list[i]);if(i<list.length)setTimeout(step,30);else{save();sfx.win()}};step();ctx.say("Regarde, je construis "+name+" !")};
 $u("#cId").onclick=()=>{const p=el(`<div class="j3panel"><h2>💡 Des idées</h2><p>Touche une idée, elle se construit toute seule !</p><div class="j3row">
  <button class="j3card" data-k="maison"><span class="e">🏠</span>Une maison</button><button class="j3card" data-k="pyramide"><span class="e">🔺</span>Une pyramide</button><button class="j3card" data-k="arbre"><span class="e">🌳</span>Un arbre</button><button class="j3card" data-k="arcenciel"><span class="e">🌈</span>Un arc-en-ciel</button><button class="j3card" data-k="case"><span class="e">🛖</span>Une case africaine</button><button class="j3card" data-k="mosquee"><span class="e">🕌</span>Une mosquée</button><button class="j3card" data-k="ecole"><span class="e">🏫</span>Une école</button><button class="j3card" data-k="fusee"><span class="e">🚀</span>Une fusée</button></div><div class="j3row"><button class="j3b" id="cX">✖ Fermer</button></div></div>`);ui.appendChild(p);
  p.querySelector("#cX").onclick=()=>p.remove();p.querySelectorAll(".j3card").forEach(b=>b.onclick=()=>{p.remove();const k=b.dataset.k;build(k==="arbre"?IDEAS.arbre(Math.round((Math.random()-.5)*14),Math.round((Math.random()-.5)*14)):IDEAS[k](),{maison:"une maison",pyramide:"une pyramide",arbre:"un arbre",arcenciel:"un arc-en-ciel",case:"une case africaine",mosquee:"une mosquée",ecole:"une école",fusee:"une fusée"}[k])})};
 // caméra orbitale + toucher
 const cam={th:.7,ph:.95,rad:30},goal={th:.7,ph:.95,rad:30};const el2=K.R.domElement,ptr=new Map();let moved=0;
 el2.addEventListener("pointerdown",e=>{el2.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0});
 el2.addEventListener("pointermove",e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];if(ptr.size===2){const [a,b]=[...ptr.values()],d0=Math.hypot(a[0]-b[0],a[1]-b[1]);ptr.set(e.pointerId,[e.clientX,e.clientY]);const [c,d]=[...ptr.values()],d1=Math.hypot(c[0]-d[0],c[1]-d[1]);goal.rad=Math.max(10,Math.min(55,goal.rad*d0/d1))}else{goal.th-=dx*.007;goal.ph=Math.max(.3,Math.min(1.4,goal.ph-dy*.005));ptr.set(e.pointerId,[e.clientX,e.clientY])}moved+=Math.abs(dx)+Math.abs(dy)});
 el2.addEventListener("wheel",e=>{e.preventDefault();goal.rad=Math.max(10,Math.min(55,goal.rad*(e.deltaY>0?1.1:.9)))},{passive:false});
 const ray=new T.Raycaster(),v2=new T.Vector2();
 el2.addEventListener("pointerup",e=>{ptr.delete(e.pointerId);if(moved>8)return;const r=el2.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);
   const hit=ray.intersectObjects([...blocks.values(),board],false)[0];if(!hit)return;
   if(hit.object===board){if(mode!=="poser")return;const x=Math.round(hit.point.x),z=Math.round(hit.point.z);if(add(x,0,z,cur)){sfx.place();save()}}
   else{const u=hit.object.userData;if(mode==="enlever"){del(u.x,u.y,u.z);sfx.pop();save()}else{const n=hit.face.normal;if(add(u.x+Math.round(n.x),u.y+Math.round(n.y),u.z+Math.round(n.z),cur)){sfx.place();save()}}}});
 ctx.say(loaded&&loaded.b&&loaded.b.length?"Te revoilà dans ton monde en cubes !":"Bienvenue dans ton monde en cubes ! Choisis une couleur en bas, puis touche le sol pour construire. Fais glisser pour tourner.");
 K.loop((dt,time)=>{anim.slice().forEach(f=>f(time));const k=1-Math.pow(.002,dt);cam.th+=(goal.th-cam.th)*k;cam.ph+=(goal.ph-cam.ph)*k;cam.rad+=(goal.rad-cam.rad)*k;
  C.position.set(cam.rad*Math.sin(cam.ph)*Math.sin(cam.th),2+cam.rad*Math.cos(cam.ph),cam.rad*Math.sin(cam.ph)*Math.cos(cam.th));C.lookAt(0,2,0);
  pets.forEach(p=>{p.t-=dt;if(p.t<0){p.t=1.5+Math.random()*3;p.dir+=(Math.random()-.5)*2.5;p.walk=Math.random()<.75}if(p.walk){const nx=p.g.position.x+Math.sin(p.dir)*dt*1.2,nz=p.g.position.z+Math.cos(p.dir)*dt*1.2;const h0=topAt(p.g.position.x,p.g.position.z),h1=topAt(nx,nz);
    if(Math.abs(nx)<GS-.6&&Math.abs(nz)<GS-.6&&h1-h0<=1){p.g.position.x=nx;p.g.position.z=nz}else p.dir+=Math.PI*.7}
    const hy=topAt(p.g.position.x,p.g.position.z);p.g.position.y+=(hy-p.g.position.y)*Math.min(1,dt*10)+(p.walk?Math.abs(Math.sin(time*10))*.02:0);p.g.rotation.y=p.dir});
 });
}

/* =====================================================================
   3. MON ANIMAL MAGIQUE : adopter, nourrir, laver, jouer, dormir (uy_pet)
   ===================================================================== */
const PETS={chat:{n:"chat",e:"🐱",cols:["#ff9a1f","#f8f9fa","#555b66","#d9a066"],food:["🐟","le poisson"],ears:"pointues",tail:"long"},
 chien:{n:"chien",e:"🐶",cols:["#c98a4b","#f8f9fa","#2b2b2b","#e8c07d"],food:["🦴","l’os"],ears:"tombantes",tail:"court"},
 lapin:{n:"lapin",e:"🐰",cols:["#f8f9fa","#c9a27a","#9aa3ad","#ffd6e0"],food:["🥕","la carotte"],ears:"longues",tail:"pompon"},
 dragon:{n:"bébé dragon",e:"🐲",cols:["#51cf66","#9b5de5","#4dabf7","#ff8fab"],food:["🍓","la fraise"],ears:"cornes",tail:"dragon"}};
const PNAMES=["Biscuit","Caramel","Pompon","Noisette","Filou","Moka","Câlin","Tchoupi"];
const ACCS=[{lv:2,n:"un joli nœud",e:"🎀"},{lv:3,n:"un chapeau",e:"🎩"},{lv:4,n:"des lunettes",e:"🕶️"},{lv:5,n:"une couronne",e:"👑"}];
function animal(ctx){addCss();const W=ctx.W;W.style.position="relative";let P=ctx.get("uy_pet",null);
 if(!P||!P.type){adopt(ctx,p=>{P=p;ctx.set("uy_pet",P);animal(ctx)});return}
 const T=window.T3;const K=kit(T,W,{fov:38,sky1:"#ffe3ec",sky2:"#fff6e0",groundLight:"#ffd9b0",shadowSize:10});const {S,C,B,Ball,Cyl,Cone,mesh}=K;
 // pièce douillette
 const fl=mesh(K.rbox(14,.3,10,.1),"#e2b27a",0,-.15,0,S,{ol:0});B(14,6,.3,0,0,-5,"#bfe3ff",S,{r:.05,ol:0});B(.3,6,10,-7,0,0,"#cfe9ff",S,{r:.05,ol:0});
 const rug=mesh(K.cylG(2.6,2.6,.05,40),"#ff9ec7",0,0,0,S,{ol:.04});rug.position.y=.03;mesh(K.cylG(1.8,1.8,.06,40),"#ffc2dc",0,.04,0,S,{ol:0});
 // fenêtre avec soleil ou lune
 B(2.6,2.2,.12,3,2.2,-4.8,"#ffffff",S,{r:.06});const sky=mesh(new T.PlaneGeometry(2.2,1.8),new T.MeshBasicMaterial({color:"#8fd3ff"}),3,3.3,-4.72,S,{cast:false});const astre=mesh(K.sph(.3),new T.MeshBasicMaterial({color:"#ffe14a"}),3.5,3.7,-4.68,S,{cast:false});
 // panier, gamelle, balle, étagère
 const basket=new T.Group();basket.position.set(-4,0,-2.5);S.add(basket);Cyl(1.2,1,.6,0,0,0,"#c98a4b",basket,{n:24});mesh(K.cylG(1,1,.1,24),"#ffd6e8",0,.55,0,basket,{ol:0});
 const bowl=new T.Group();bowl.position.set(3,0,1.5);S.add(bowl);Cyl(.55,.4,.35,0,0,0,"#4dabf7",bowl,{n:20});const food=new T.Group();bowl.add(food);
 B(2.4,.15,.6,-4.5,3.2,-4.6,"#c98a4b",S,{r:.04});[["#ff6b6b",-5.2],["#ffd43b",-4.6],["#51cf66",-4]].forEach(([c,x])=>Ball(.22,x,3.57,-4.6,c,S));
 const ball=Ball(.3,2.5,.3,-1,"#ff6b6b",S);mesh(K.geo("bstripe",()=>new T.TorusGeometry(.3,.05,6,20)),"#ffffff",0,0,0,ball,{ol:0});
 // l'animal
 const pet=new T.Group();S.add(pet);const body=new T.Group();pet.add(body);const sp=PETS[P.type],col=P.col||sp.cols[0],light=col==="#f8f9fa"?"#ffd6e0":"#fff4e6";
 const torso=Ball(.85,0,.95,0,col,body);torso.scale.set(1,.9,1.1);Ball(.55,0,.85,.55,light,body,{ol:0}).scale.set(1,.9,.6);
 const legs=[];[[-.45,.45],[.45,.45],[-.45,-.45],[.45,-.45]].forEach(([x,z])=>legs.push(Cyl(.2,.22,.5,x,0,z,col,body)));
 const head=new T.Group();head.position.set(0,2,.35);body.add(head);Ball(.75,0,0,0,col,head);Ball(.38,0,-.18,.55,light,head,{ol:.03}).scale.set(1.2,.8,.7);
 const eyes=[];[-.28,.28].forEach(x=>{const e=new T.Group();e.position.set(x,.12,.62);head.add(e);Ball(.17,0,0,0,"#ffffff",e,{ol:.03});Ball(.11,0,0,.08,"#2b2140",e,{ol:0});Ball(.04,.04,.05,.18,"#ffffff",e,{ol:0});eyes.push(e)});
 Ball(.08,0,-.08,.78,P.type==="dragon"?"#2b2140":"#ff6b9a",head,{ol:.02});[-.45,.45].forEach(x=>Ball(.12,x,-.12,.55,"#ff9ec7",head,{ol:0}).scale.set(1,.6,.4));
 const mouth=mesh(K.geo("pmouth",()=>new T.TorusGeometry(.1,.025,6,12,Math.PI)),"#5a1f1f",0,-.27,.68,head,{cast:false});mouth.rotation.z=Math.PI;
 if(sp.ears==="pointues")[-.4,.4].forEach(x=>{const c=Cone(.25,.5,x,.45,-.05,col,head,{n:4});c.rotation.z=-x*.6});
 else if(sp.ears==="tombantes")[-.68,.68].forEach(x=>{const c=Ball(.3,x,.05,0,P.col==="#2b2b2b"?"#555":"#8b5a33",head);c.scale.set(.5,1.2,.8);c.rotation.z=x*.4});
 else if(sp.ears==="longues")[-.25,.25].forEach(x=>{const c=Ball(.22,x,.95,-.05,col,head);c.scale.set(.7,2.2,.6);Ball(.12,x,.95,.05,"#ffb3cf",head,{ol:0}).scale.set(.6,1.9,.5)});
 else{[-.3,.3].forEach(x=>{const c=Cone(.14,.5,x,.5,-.1,"#ffd23f",head,{n:8});c.rotation.z=-x*.5});for(let i=0;i<4;i++)Cone(.13,.3,0,1.2-i*.25,-.7-i*.3,"#ffd23f",body,{n:4}).rotation.x=-.8;[-1,1].forEach(sd=>{const wg=Ball(.4,sd*.8,1.5,-.4,"#ffd23f",body);wg.scale.set(.25,1,1.2)})}
 const tail=new T.Group();tail.position.set(0,1,-.85);body.add(tail);if(sp.tail==="pompon")Ball(.25,0,0,0,"#ffffff",tail);else if(sp.tail==="court"){const t2=Ball(.18,0,.15,-.1,col,tail);t2.scale.set(.8,1.5,.8)}else{for(let i=0;i<4;i++)Ball(.16-i*.015,0,i*.18,-i*.18,i===3&&sp.tail==="dragon"?"#ffd23f":col,tail)}
 // accessoires débloqués
 const acc=new T.Group();head.add(acc);const showAcc=()=>{acc.clear();const lv=P.lvl||1;if(lv>=2){const n=Ball(.15,.45,.62,.1,"#ff4d8d",acc,{ol:.03});n.scale.set(1.5,1,.6)}if(lv>=3&&lv<5){Cyl(.45,.45,.08,0,.62,0,"#3a2a3f",acc,{n:20});Cyl(.3,.3,.45,0,.66,0,"#3a2a3f",acc,{n:20});Cyl(.31,.31,.1,0,.7,0,"#ff4d8d",acc,{n:20,ol:0})}if(lv>=4){[-.28,.28].forEach(x=>{const g=mesh(K.geo("glass",()=>new T.TorusGeometry(.17,.035,6,16)),"#3a2a3f",x,.12,.75,acc,{ol:0})});B(.2,.04,.04,0,.12,.76,"#3a2a3f",acc,{ol:0})}if(lv>=5){Cyl(.36,.4,.3,0,.68,0,"#ffc300",acc,{n:10});for(let i=0;i<5;i++){const a=i/5*Math.PI*2;Cone(.08,.22,Math.cos(a)*.34,.95,Math.sin(a)*.34,"#ffc300",acc,{n:4,ol:.02})}}};showAcc();
 pet.scale.setScalar(.85+(Math.min(5,P.lvl||1)-1)*.06);
 // saleté (taches) et mousse
 const dirt=[];const dirtG=new T.Group();body.add(dirtG);const mkDirt=()=>{dirtG.clear();dirt.length=0;const n=Math.round((100-P.need.propre)/15);for(let i=0;i<n;i++){const a=i*2.1,y=.6+(i%3)*.4;const d=Ball(.13,Math.sin(a)*.8,y,Math.cos(a)*.85,"#8b6b4a",dirtG,{ol:0});d.scale.set(1,.6,.3);d.lookAt(d.position.clone().multiplyScalar(2));dirt.push(d)}};
 // besoins (baisse douce avec le temps réel)
 const now=Date.now(),hrs=Math.min(48,(now-(P.ts||now))/36e5);const rate={faim:10,propre:5,joie:8,energie:6};P.need=P.need||{faim:80,propre:80,joie:80,energie:80};Object.keys(rate).forEach(k=>P.need[k]=Math.max(20,Math.min(100,P.need[k]-rate[k]*hrs)));P.ts=now;mkDirt();
 const save=()=>{P.ts=Date.now();ctx.set("uy_pet",P)};save();
 const IC={faim:"🍖",propre:"🛁",joie:"⚽",energie:"😴"};
 const ui=el(`<div class="j3ui"><div class="j3hud">${Object.keys(IC).map(k=>`<span class="j3bar" title="${k}">${ctx.img(IC[k])?`<img src="${ctx.img(IC[k])}" alt="">`:IC[k]}<i><u id="n_${k}"></u></i></span>`).join("")}<span class="j3pill" id="pLv"></span></div>
  <div class="j3pal" style="gap:10px"><button class="j3b" id="aF">${sp.food[0]} Manger</button><button class="j3b" id="aL">🧽 Laver</button><button class="j3b" id="aJ">⚽ Jouer</button><button class="j3b" id="aD">😴 Dormir</button></div></div>`);W.appendChild(ui);const $u=s=>ui.querySelector(s);
 const bars=()=>{Object.keys(IC).forEach(k=>{const u=$u("#n_"+k);u.style.width=P.need[k]+"%";u.style.background=P.need[k]<40?"#ff6b6b":P.need[k]<70?"#ffd43b":"#51cf66"});$u("#pLv").textContent="⭐ "+P.name+" · niveau "+(P.lvl||1)};bars();
 const xp=n=>{P.xp=(P.xp||0)+n;const lv=1+Math.floor(P.xp/60);if(lv>(P.lvl||1)){P.lvl=lv;const a=ACCS.find(x=>x.lv===lv);ctx.star(2);sfx.win();ctx.say("Bravo ! "+P.name+" grandit ! Niveau "+lv+"."+(a?" Il a gagné "+a.n+" !":""));pet.scale.setScalar(.85+(Math.min(5,lv)-1)*.06);showAcc()}save();bars()};
 // actions
 let busy=false,act="",actT=0,sleeping=false,happy=0,hearts=[],bubbles=[];
 const heart=(n,emo)=>{for(let i=0;i<(n||3);i++){const h=K.label(emo||"❤️",.5);h.scale.set(.7,.7,1);h.material.map.dispose();const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d");g.font="100px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(emo||"❤️",64,70);h.material.map=new T.CanvasTexture(cv);h.position.set(pet.position.x+(Math.random()-.5)*1.4,2.6+Math.random()*.4,pet.position.z+.5);h.userData.t=0;hearts.push(h)}};
 pet.position.set(0,0,0);
 const goTo=(x,z,cb)=>{act="walk";const t0={x:pet.position.x,z:pet.position.z},d=Math.hypot(x-t0.x,z-t0.z);let p=0;actT=0;pet.userData.walk={t0,x,z,d,cb,p}};
 $u("#aF").onclick=()=>{if(busy||sleeping)return;busy=true;food.clear();for(let i=0;i<5;i++)Ball(.12,(Math.random()-.5)*.5,.4,(Math.random()-.5)*.5,P.type==="lapin"?"#ff8c1a":P.type==="chien"?"#c98a4b":P.type==="chat"?"#9aa3ad":"#ff4d6d",food,{ol:.02});ctx.say("Miam ! Voici "+sp.food[1]+" pour "+P.name+".");
  goTo(2.2,1.2,()=>{act="eat";actT=0;setTimeout(()=>{food.clear();P.need.faim=100;xp(10);heart(3,"😋");ctx.say(P.name+" a bien mangé. Merci !");act="";busy=false;goTo(0,0,()=>{act=""})},2600)})};
 $u("#aL").onclick=()=>{if(busy||sleeping)return;busy=true;act="wash";ctx.say("Frotte "+P.name+" avec ton doigt pour enlever les taches !");sponge.visible=true};
 $u("#aJ").onclick=()=>{if(busy||sleeping)return;busy=true;act="play";actT=0;ctx.say("Attrape la balle, "+P.name+" !");const sx=ball.position.x,sz=ball.position.z,tx=(Math.random()-.5)*8,tz=-1.5+Math.random()*3;pet.userData.ballFly={sx,sz,tx,tz,t:0};sfx.pop()};
 $u("#aD").onclick=()=>{if(busy&&!sleeping)return;sleeping=!sleeping;$u("#aD").textContent=sleeping?"☀️ Réveiller":"😴 Dormir";if(sleeping){busy=true;ctx.say("Bonne nuit, "+P.name+". Fais de beaux rêves.");goTo(-4,-2.5,()=>{act="sleep";actT=0});K.hemi.intensity=.45;K.sun.intensity=.4;sky.material.color.set("#1d2b5a");astre.material.color.set("#f5f3ce")}else{act="";busy=false;P.need.energie=100;xp(8);K.hemi.intensity=1.35;K.sun.intensity=2;sky.material.color.set("#8fd3ff");astre.material.color.set("#ffe14a");ctx.say(P.name+" est bien reposé !");goTo(0,0,()=>{act=""})}};
 // éponge pour laver
 const sponge=new T.Group();S.add(sponge);B(.7,.35,.5,0,0,0,"#ffd43b",sponge,{r:.12});sponge.visible=false;const ray=new T.Raycaster(),v2=new T.Vector2(),cel=K.R.domElement;let rub=0;
 cel.addEventListener("pointermove",e=>{if(act!=="wash")return;const r=cel.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);const hit=ray.intersectObject(body,true)[0];if(!hit)return;sponge.position.copy(hit.point).add(new T.Vector3(0,0,.3));
   if(e.buttons||e.pointerType==="touch"){rub++;if(rub%4===0){const b=Ball(.1+Math.random()*.12,hit.point.x+(Math.random()-.5)*.4,hit.point.y,hit.point.z+.2,"#ffffff",S,{ol:.02});b.userData.t=0;bubbles.push(b)}dirt.forEach(d=>{if(d.visible){const wp=d.getWorldPosition(new T.Vector3());if(wp.distanceTo(hit.point)<.5){d.visible=false;sfx.pop()}}});
     if(rub>60&&dirt.every(d=>!d.visible)){act="";busy=false;sponge.visible=false;rub=0;P.need.propre=100;mkDirt();xp(10);heart(4,"✨");sfx.win();ctx.say("Tout propre ! "+P.name+" sent bon !");bubbles.forEach(b=>b.userData.t=Math.max(b.userData.t,1.2))}}});
 cel.addEventListener("pointerdown",e=>{if(act==="wash")return;const r=cel.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);if(ray.intersectObject(body,true)[0]&&!sleeping){happy=1.2;heart(3);sfx.star();P.need.joie=Math.min(100,P.need.joie+5);xp(2);if(Math.random()<.5)ctx.say(["Il adore les câlins !","Ronron…","Hi hi, ça chatouille !","Je t’aime !"][Math.floor(Math.random()*4)])}});
 // accueil
 const low=Object.keys(P.need).filter(k=>P.need[k]<45);ctx.say("Coucou "+P.name+" !"+(low.includes("faim")?" Il a faim.":low.includes("propre")?" Il a besoin d’un bain.":low.includes("energie")?" Il est fatigué.":low.includes("joie")?" Il veut jouer avec toi !":" Il est tout content de te voir !"));
 C.position.set(0,4.2,10.5);C.lookAt(0,1.4,0);
 let blinkT=2;
 K.loop((dt,t)=>{
  // respiration, clignement, queue
  body.scale.y=1+Math.sin(t*2.2)*.02;blinkT-=dt;const bl=blinkT<0&&blinkT>-.15;if(blinkT<-.15)blinkT=2+Math.random()*3;eyes.forEach(e=>e.scale.y=(bl||act==="sleep")?.1:1);tail.rotation.y=Math.sin(t*(happy>0?14:4))*(happy>0?.8:.35);
  if(happy>0){happy-=dt;pet.position.y=Math.abs(Math.sin(happy*8))*.5}else if(act!=="walk"&&act!=="play")pet.position.y=0;
  if(act==="walk"){const w=pet.userData.walk;w.p+=dt*2.6/Math.max(.5,w.d);const p=Math.min(1,w.p);pet.position.x=w.t0.x+(w.x-w.t0.x)*p;pet.position.z=w.t0.z+(w.z-w.t0.z)*p;pet.rotation.y=Math.atan2(w.x-w.t0.x,w.z-w.t0.z);pet.position.y=Math.abs(Math.sin(t*12))*.12;legs.forEach((l,i)=>l.rotation.x=Math.sin(t*14+i*Math.PI)*.4);if(p>=1){legs.forEach(l=>l.rotation.x=0);pet.rotation.y=0;const cb=w.cb;act="";cb&&cb()}}
  else if(act==="eat"){head.rotation.x=.5+Math.sin(t*14)*.12;pet.rotation.y=.9}
  else if(act==="sleep"){head.rotation.x=.35;body.scale.y=1+Math.sin(t*1.2)*.04;if(Math.random()<dt*.7)heart(1,"💤")}
  else head.rotation.x*=.9;
  if(act!=="eat"&&act!=="sleep"){head.rotation.y=Math.sin(t*.7)*.25}
  if(pet.userData.ballFly){const f=pet.userData.ballFly;f.t+=dt;const p=Math.min(1,f.t/1);ball.position.set(f.sx+(f.tx-f.sx)*p,.3+Math.sin(p*Math.PI)*2.5,f.sz+(f.tz-f.sz)*p);ball.rotation.x+=dt*8;if(p>=1){pet.userData.ballFly=null;goTo(f.tx,f.tz-.6,()=>{heart(3,"⚽");sfx.star();ball.position.set(.6,.3,.9);goTo(0,0,()=>{P.need.joie=100;xp(10);ctx.say("Bravo ! "+P.name+" a rapporté la balle !");act="";busy=false})})}}
  hearts=hearts.filter(h=>{h.userData.t+=dt;h.position.y+=dt*.9;h.material.opacity=Math.max(0,1-h.userData.t/1.6);h.material.transparent=true;if(h.userData.t>1.6){S.remove(h);return false}return true});
  bubbles=bubbles.filter(b=>{b.userData.t+=dt;b.position.y+=dt*.5;if(b.userData.t>1.6){S.remove(b);return false}return true});
 });
}
function adopt(ctx,done){const ui=el(`<div class="j3ui" style="background:linear-gradient(#ffe3ec,#fff6e0)"><div class="j3panel" id="ad"></div></div>`);ctx.W.appendChild(ui);const box=ui.querySelector("#ad");let p={};
 const img=e=>ctx.img(e)?`<img src="${ctx.img(e)}" alt="">`:`<span class="e">${e}</span>`;
 const step1=()=>{box.innerHTML=`<h2>🏡 Adopte ton animal magique</h2><p>Quel animal veux-tu ?</p><div class="j3row">${Object.keys(PETS).map(k=>`<button class="j3card" data-k="${k}">${img(PETS[k].e)}${PETS[k].n}</button>`).join("")}</div>`;ctx.say("Adopte ton animal magique ! Quel animal veux-tu ? Un chat, un chien, un lapin ou un bébé dragon ?");box.querySelectorAll(".j3card").forEach(b=>b.onclick=()=>{p.type=b.dataset.k;step2()})};
 const step2=()=>{const sp=PETS[p.type];box.innerHTML=`<h2>${img(sp.e)}</h2><p>De quelle couleur ?</p><div class="j3row">${sp.cols.map(c=>`<button class="j3sw" data-c="${c}" style="background:${c};width:80px;height:80px"></button>`).join("")}</div>`;ctx.say("Choisis sa couleur !");box.querySelectorAll(".j3sw").forEach(b=>b.onclick=()=>{p.col=b.dataset.c;step3()})};
 const step3=()=>{box.innerHTML=`<h2>Comment s’appelle-t-il ?</h2><div class="j3row">${PNAMES.map(n=>`<button class="j3b" data-n="${n}">${n}</button>`).join("")}</div>`;ctx.say("Choisis son prénom !");box.querySelectorAll("[data-n]").forEach(b=>{b.onpointerenter=()=>{};b.onclick=()=>{p.name=b.dataset.n;p.lvl=1;p.xp=0;p.ts=Date.now();p.need={faim:70,propre:60,joie:80,energie:90};sfx.win();ctx.star(1);ctx.say("Bienvenue "+p.name+" !");ui.remove();done(p)}})};
 step1()}

/* =====================================================================
   4. LES BULLES MAGIQUES : la caméra voit tes mains, éclate les bonnes bulles !
   ===================================================================== */
const BMODES=[{k:"couleurs",n:"Les couleurs",e:"🎨"},{k:"chiffres",n:"Les chiffres",e:"🔢"},{k:"lettres",n:"Les lettres",e:"🔤"},{k:"animaux",n:"Les animaux",e:"🐘"},{k:"libre",n:"Tout éclater !",e:"🫧"}];
const BCOLS=[["rouge","rgba(255,80,80,.55)"],["bleue","rgba(60,140,255,.55)"],["verte","rgba(70,200,90,.55)"],["jaune","rgba(255,210,50,.6)"],["violette","rgba(160,90,230,.55)"],["orange","rgba(255,150,40,.6)"]];
const BANIM=[["🐘","l’éléphant"],["🦁","le lion"],["🐒","le singe"],["🦒","la girafe"],["🐢","la tortue"],["🐟","le poisson"],["🐔","la poule"],["🐄","la vache"],["🐸","la grenouille"],["🦋","le papillon"]];
let HL=null,HLload=null;
function bulles(ctx){addCss();const W=ctx.W;W.style.position="relative";W.style.background="linear-gradient(#7cc8ff,#d8f1ff)";
 const ui=el(`<div class="j3ui"><video id="bV" playsinline muted style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scaleX(-1);opacity:.9"></video><canvas id="bC" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas><div id="bZ" style="position:absolute;inset:0"></div>
  <div class="j3hud"><span class="j3pill" id="bQ">🫧 Les bulles magiques</span><span class="j3pill" id="bS">⭐ 0</span><span class="j3pill" id="bI">📷 …</span></div><div class="j3big" id="bBig"></div><div class="j3panel" id="bMenu"></div></div>`);W.appendChild(ui);
 const $u=s=>ui.querySelector(s),V=$u("#bV"),cv=$u("#bC"),g=cv.getContext("2d"),Z=$u("#bZ");let stream=null,camOn=false,hands=[],mode=null,target=null,score=0,goal=8,bubs=[],spawnT=0,running=false,lastV=-1;
 const img=e=>ctx.img(e)?`<img src="${ctx.img(e)}" alt="">`:e;
 // caméra + suivi des mains (MediaPipe, sur l'appareil : rien n'est envoyé)
 const startCam=async()=>{try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw 0;stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:false});V.srcObject=stream;await V.play();camOn=true;$u("#bI").textContent="📷 Je prépare tes mains…";
   if(!HL){HLload=HLload||(async()=>{const VV="1.4.0",BB=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VV}`;const m=await import(BB+"/vision_bundle.mjs");const fs=await m.FilesetResolver.forVisionTasks(BB+"/wasm");const op=d=>({baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",delegate:d},runningMode:"VIDEO",numHands:2});try{HL=await m.HandLandmarker.createFromOptions(fs,op("GPU"))}catch(e){HL=await m.HandLandmarker.createFromOptions(fs,op("CPU"))}})();await HLload}
   $u("#bI").textContent="✋ La caméra voit tes mains !"}catch(e){camOn=false;$u("#bI").textContent="👆 Touche les bulles avec ton doigt";V.style.display="none"}};
 const stopCam=()=>{try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){}stream=null};
 const menu=()=>{running=false;Z.innerHTML="";bubs=[];const m=$u("#bMenu");m.style.display="";m.innerHTML=`<h2>🫧 Les bulles magiques</h2><p>Mets-toi devant la caméra et éclate les bulles avec tes mains !</p><div class="j3row">${BMODES.map(x=>`<button class="j3card" data-k="${x.k}">${img(x.e).replace(/^([^<].*)$/,'<span class="e">$1</span>')}${x.n}</button>`).join("")}</div>`;
  m.querySelectorAll(".j3card").forEach(b=>b.onclick=()=>{m.style.display="none";start(b.dataset.k)});ctx.say("Les bulles magiques ! Mets-toi devant la caméra et éclate les bulles avec tes mains. Choisis un jeu !")};
 const newTarget=()=>{if(mode==="couleurs"){target=BCOLS[Math.floor(Math.random()*BCOLS.length)];ask("Éclate les bulles "+target[0]+"s !","Les bulles "+target[0]+"s")}
  else if(mode==="chiffres"){target=1+Math.floor(Math.random()*9);ask("Éclate les bulles avec le chiffre "+target+" !","Le chiffre "+target)}
  else if(mode==="lettres"){target="AEIOUBMPLRST"[Math.floor(Math.random()*12)];ask("Éclate les bulles avec la lettre "+target+" !","La lettre "+target)}
  else if(mode==="animaux"){target=BANIM[Math.floor(Math.random()*BANIM.length)];ask("Trouve "+target[1]+" !",target[1])}
  else{target=null;ask("Éclate toutes les bulles !","Toutes les bulles !")}};
 const ask=(s,q)=>{$u("#bQ").textContent="🎯 "+q;ctx.say(s)};
 const start=async k=>{mode=k;score=0;$u("#bS").textContent="⭐ 0";goal=mode==="libre"?25:8;if(!camOn&&!stream)await startCam();if(!alive(W))return;newTarget();running=true};
 const content=()=>{// une bulle sur deux est la bonne
  const good=Math.random()<.5;if(mode==="couleurs"){const c=good?target:BCOLS[Math.floor(Math.random()*BCOLS.length)];return {html:"",c:c[1],ok:c===target}}
  if(mode==="chiffres"){const v=good?target:1+Math.floor(Math.random()*9);return {html:String(v),ok:v===target}}
  if(mode==="lettres"){const v=good?target:"AEIOUBMPLRST"[Math.floor(Math.random()*12)];return {html:v,ok:v===target}}
  if(mode==="animaux"){const a=good?target:BANIM[Math.floor(Math.random()*BANIM.length)];return {html:img(a[0]),ok:a===target,say:a[1]}}
  const c=BCOLS[Math.floor(Math.random()*BCOLS.length)];return {html:"",c:c[1],ok:true}};
 const spawn=()=>{const w=W.clientWidth,h=W.clientHeight,r=Math.max(46,Math.min(80,w*.06));const c=content();const d=document.createElement("div");d.className="j3bub";d.style.width=d.style.height=r*2+"px";if(c.c)d.style.setProperty("--c",c.c);d.innerHTML=c.html;Z.appendChild(d);
  const b={d,x:r+Math.random()*(w-2*r),y:h+r,r,vy:-(45+Math.random()*35)*(h/600),ph:Math.random()*6,c};d.onpointerdown=e=>{e.preventDefault();pop(b)};bubs.push(b)};
 const burst=(x,y,col)=>{for(let i=0;i<10;i++){const p=document.createElement("i");p.className="j3pop";const a=i/10*Math.PI*2;p.style.cssText=`left:${x}px;top:${y}px;background:${col||"#fff"};--dx:${Math.cos(a)*70}px;--dy:${Math.sin(a)*70}px`;Z.appendChild(p);setTimeout(()=>p.remove(),650)}};
 const pop=b=>{if(b.dead||!running)return;b.dead=true;b.d.remove();burst(b.x,b.y,b.c.c||"#fff");
  if(b.c.ok){sfx.pop();score++;$u("#bS").textContent="⭐ "+score;if(b.c.say&&mode==="animaux")ctx.say(b.c.say+" !");
    if(score>=goal){running=false;sfx.win();ctx.star(2);Z.innerHTML="";bubs=[];$u("#bBig").innerHTML="<b>🎉</b>";ctx.say("Bravo ! Tu as gagné !");setTimeout(()=>{$u("#bBig").innerHTML="";if(alive(W))menu()},2600)}
    else if(mode!=="libre"&&score%3===0)newTarget()}
  else{sfx.bad();if(mode==="chiffres")ctx.say("Non, ça c’est le "+b.c.html+".");else if(mode==="lettres")ctx.say("Non, ça c’est la lettre "+b.c.html+".");else if(mode==="animaux")ctx.say("Non, ça c’est "+b.c.say+".");else ctx.say("Pas cette couleur !")}};
 menu();
 let last=performance.now();
 const loop=t=>{if(!alive(W)){stopCam();return}const dt=Math.min(.05,(t-last)/1000);last=t;const w=W.clientWidth,h=W.clientHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  // mains
  hands=[];if(camOn&&HL&&V.readyState>=2&&V.currentTime!==lastV){lastV=V.currentTime;try{const r=HL.detectForVideo(V,performance.now());const vw=V.videoWidth,vh=V.videoHeight,s=Math.max(w/vw,h/vh),ox=(w-vw*s)/2,oy=(h-vh*s)/2;(r.landmarks||[]).forEach(lm=>{[8,12,4,0,9].forEach(i=>{const p=lm[i];hands.push({x:w-(p.x*vw*s+ox),y:p.y*vh*s+oy,tip:i===8||i===12})})})}catch(e){}bulles.lastHands=hands}else if(camOn)hands=bulles.lastHands||[];
  g.clearRect(0,0,w,h);hands.forEach(p=>{if(!p.tip)return;g.beginPath();g.arc(p.x,p.y,22,0,7);g.fillStyle="rgba(255,255,255,.55)";g.fill();g.lineWidth=5;g.strokeStyle="#ffd23f";g.stroke()});
  if(running){spawnT-=dt;if(spawnT<0&&bubs.length<9){spawn();spawnT=.9}
   bubs.forEach(b=>{b.y+=b.vy*dt;b.x+=Math.sin(t/700+b.ph)*.6;b.d.style.transform=`translate(${b.x-b.r}px,${b.y-b.r}px)`;if(b.y<-b.r)b.dead=true,b.d.remove();hands.forEach(p=>{if(!b.dead&&Math.hypot(p.x-b.x,p.y-b.y)<b.r+18)pop(b)})});bubs=bubs.filter(b=>!b.dead)}
  requestAnimationFrame(loop)};requestAnimationFrame(loop);
}

/* =====================================================================
   5. MON POTAGER : planter des graines, arroser, voir pousser, récolter (uy_potager)
   ===================================================================== */
const SEEDS=[{k:"tomate",n:"la tomate",pl:"tomates",e:"🍅",c:"#e8463b"},{k:"carotte",n:"la carotte",pl:"carottes",e:"🥕",c:"#ff8c1a"},{k:"salade",n:"la salade",pl:"salades",e:"🥬",c:"#62c46b"},{k:"fraise",n:"la fraise",pl:"fraises",e:"🍓",c:"#ff3b5c"},{k:"mais",n:"le maïs",pl:"épis de maïs",e:"🌽",c:"#ffd23f"},{k:"tournesol",n:"le tournesol",pl:"tournesols",e:"🌻",c:"#ffc300"}];
const STAGE_TXT=["La graine dort dans la terre. Arrose-la !","Une petite pousse sort de la terre !","La plante grandit !","Des fleurs apparaissent !","C’est prêt ! Tu peux récolter !"];
function potager(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";
 const K=kit(T,W,{fov:40,sky1:"#ffbf75",sky2:"#fff0cf",groundLight:"#c99a5a",shadowSize:14});const {S,C,B,Ball,Cyl,Cone,mesh,mat}=K;S.fog=new T.Fog("#fff0cf",50,110);const anim=[];
 const gr=mesh(new T.CircleGeometry(90,48),"#e8c98a",0,-.01,0,S,{cast:false});gr.rotation.x=-Math.PI/2;
 // décor : mur ocre, manguier, palmier, puits, poules
 for(let i=0;i<9;i++){B(2.2,1.1,.4,-8.8+i*2.2,0,-7,"#e9a15f",S,{r:.12});B(.35,.12,.1,-8.8+i*2.2,.75,-6.78,i%2?"#ffffff":"#2a9d8f",S,{ol:0,r:.03})}
 K.tree(-10,-4,1.1,"rond");K.tree(10,-4.5,1,"palmier");K.tree(11,3,.9,"baobab");for(let i=0;i<5;i++)K.cloud(-30+i*15,16+(i%2)*3,-30,1.8,anim);
 // les 6 carrés de potager
 const beds=[];const st=ctx.get("uy_potager",null)||{beds:[],panier:{}};st.panier=st.panier||{};
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){const i=r*3+c,x=-5+c*5,z=-2+r*4.2;const g=new T.Group();g.position.set(x,0,z);S.add(g);
   B(3.8,.45,3,0,0,0,"#8b5a2b",g,{r:.1});const soil=mesh(K.rbox(3.4,.1,2.6,.05),"#6b4423",0,.45,0,g,{ol:0});soil.userData.bed=i;const plant=new T.Group();plant.position.y=.5;g.add(plant);
   const sign=new T.Group();sign.position.set(-1.6,0,1.55);g.add(sign);Cyl(.05,.05,.9,0,0,0,"#8b5a33",sign,{ol:.02});
   const b=Object.assign({i,g,soil,plant,sign,seed:null,stage:0,wet:0,grow:0,weeds:0},st.beds[i]||{});b.g=g;b.soil=soil;b.plant=plant;b.sign=sign;beds.push(b)}
 const save=()=>ctx.set("uy_potager",{beds:beds.map(b=>({seed:b.seed,stage:b.stage,wet:b.wet,weeds:b.weeds})),panier:st.panier});
 const drawSign=b=>{b.sign.children.slice(1).forEach(c=>b.sign.remove(c));if(!b.seed)return;const sd=SEEDS.find(x=>x.k===b.seed);const cv=document.createElement("canvas");cv.width=cv.height=128;const g2=cv.getContext("2d");g2.fillStyle="#fff";g2.fillRect(0,0,128,128);g2.strokeStyle="#3a2a3f";g2.lineWidth=10;g2.strokeRect(0,0,128,128);const im=ctx.img(sd.e);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
   if(im){const I=new Image();I.onload=()=>{g2.drawImage(I,14,14,100,100);tx.needsUpdate=true};I.src=im}else{g2.font="90px sans-serif";g2.textAlign="center";g2.textBaseline="middle";g2.fillText(sd.e,64,70)}
   const pl=new T.Mesh(new T.PlaneGeometry(.6,.6),new T.MeshBasicMaterial({map:tx}));pl.position.set(0,1,.04);b.sign.add(pl)};
 // dessiner la plante selon son âge
 const drawPlant=b=>{const P=b.plant;P.clear();const sd=SEEDS.find(x=>x.k===b.seed);
   // mauvaises herbes
   for(let w=0;w<b.weeds;w++){const wx=-1.3+((w*1.7)%2.6),wz=-1+((w*1.3)%2);for(let j=0;j<3;j++){const l=Cone(.06,.35,wx+(j-1)*.08,0,wz,"#7a9a2a",P,{ol:.015});l.rotation.z=(j-1)*.4}}
   if(!sd)return;const s=b.stage,spots=[[-.9,-.6],[0,-.6],[.9,-.6],[-.9,.6],[0,.6],[.9,.6]];
   spots.forEach(([x,z])=>{const g=new T.Group();g.position.set(x,0,z);P.add(g);
    if(s===0){const m=Ball(.22,0,0,0,"#5a3820",g,{ol:.02});m.scale.y=.4;return}
    const leaf=(h,ang,sz,col)=>{const l=Ball(sz,Math.sin(ang)*sz*.9,h,Math.cos(ang)*sz*.9,col||"#4cbf56",g,{ol:.02});l.scale.set(.6,.25,1.2);l.rotation.y=ang};
    if(s===1){Cyl(.025,.03,.25,0,0,0,"#3c9a3c",g,{ol:.01});leaf(.25,0,.12);leaf(.25,Math.PI,.12);return}
    if(sd.k==="salade"){const n=s===2?4:s===3?7:10;for(let j=0;j<n;j++){const l=Ball(.12+s*.05,Math.sin(j*2.4)*.1*s,.08+j*.02,Math.cos(j*2.4)*.1*s,j%2?"#62c46b":"#8fe08f",g,{ol:.02});l.scale.y=.6}return}
    if(sd.k==="carotte"){for(let j=0;j<(s+1)*2;j++){const l=Cone(.04,.3+s*.12,Math.sin(j)*.06,0,Math.cos(j)*.06,"#2f9e44",g,{ol:.015});l.rotation.z=Math.sin(j*1.3)*.4;l.rotation.x=Math.cos(j*1.3)*.4}if(s>=4){const ca=Cone(.12,.35,0,-.25,0,"#ff8c1a",g,{ol:.02});ca.rotation.x=Math.PI;ca.position.y=.1}return}
    if(sd.k==="fraise"){for(let j=0;j<5;j++)leaf(.08,j*1.25,.14+s*.03);if(s===3)for(let j=0;j<3;j++)Ball(.06,Math.sin(j*2)*.2,.2,Math.cos(j*2)*.2,"#ffffff",g,{ol:.015});if(s>=4)for(let j=0;j<3;j++){const f=Cone(.08,.16,Math.sin(j*2)*.22,.02,Math.cos(j*2)*.22,"#ff3b5c",g,{ol:.02});f.rotation.x=Math.PI}return}
    const hgt=sd.k==="mais"?[0,0,.7,1.3,1.7][s]:sd.k==="tournesol"?[0,0,.7,1.4,1.9][s]:[0,0,.45,.7,.8][s];
    Cyl(.035,.05,hgt,0,0,0,"#3c9a3c",g,{ol:.015});for(let j=0;j<s+1;j++)leaf(hgt*(.3+j*.18),j*2.1,.12+.03*s,sd.k==="mais"?"#57b947":"#4cbf56");
    if(sd.k==="tournesol"&&s>=3){const fl=new T.Group();fl.position.set(0,hgt,.05);g.add(fl);const sc=s>=4?1:.55;for(let j=0;j<12;j++){const pt=Ball(.09*sc,Math.sin(j/12*Math.PI*2)*.2*sc,Math.cos(j/12*Math.PI*2)*.2*sc,0,"#ffc300",fl,{ol:.015});pt.scale.set(.6,1.4,.4);pt.rotation.z=-j/12*Math.PI*2}Ball(.13*sc,0,0,.03,"#7a4a2a",fl,{ol:.02}).scale.z=.5;return}
    if(sd.k==="mais"&&s>=4){[-1,1].forEach(sd2=>{const cob=Ball(.1,sd2*.1,hgt*.6,0,"#ffd23f",g,{ol:.02});cob.scale.y=2.2;cob.rotation.z=sd2*.3})}
    if(sd.k==="tomate"){if(s===3)for(let j=0;j<3;j++)Ball(.05,Math.sin(j*2)*.15,hgt*.75,Math.cos(j*2)*.15,"#ffd23f",g,{ol:.015});if(s>=4)for(let j=0;j<3;j++)Ball(.11,Math.sin(j*2)*.16,hgt*.55+j*.08,Math.cos(j*2)*.16,"#e8463b",g,{ol:.02})}
   });
   if(b.stage<4&&b.seed&&b.wet<=0){const d=K.label("💧 ?",.45,P);d.position.set(0,1.6,0)}
   if(b.stage>=4){const d=K.label("🧺 Prêt !",.5,P);d.position.set(0,2.2,0)}};
 beds.forEach(b=>{drawPlant(b);drawSign(b)});
 // arrosoir animé
 const can=new T.Group();S.add(can);Cyl(.35,.35,.6,0,0,0,"#4dabf7",can);const sp2=Cyl(.05,.09,.8,.45,.25,0,"#4dabf7",can);sp2.rotation.z=-1;const hd=mesh(K.geo("hdl",()=>new T.TorusGeometry(.25,.05,6,14,Math.PI)),"#4dabf7",-.05,.6,0,can,{ol:.02});can.position.set(7.5,0,3.5);
 const drops=[];
 // Youssouf jardinier
 const yo=K.kid({},S);yo.position.set(0,0,5.5);yo.rotation.y=Math.PI;const hat=Cyl(.5,.5,.06,0,1.95,0,"#f2d48b",yo,{n:20});Cyl(.3,.32,.25,0,1.98,0,"#f2d48b",yo,{n:20});
 // interface
 let tool="planter",seed=null;
 const ui=el(`<div class="j3ui"><div class="j3hud"><button class="j3b on" id="tP">🌱 Planter</button><button class="j3b" id="tA">🚿 Arroser</button><button class="j3b" id="tH">🌿 Désherber</button><button class="j3b" id="tR">🧺 Récolter</button><span class="j3pill" id="pan">🧺 0</span></div>
  <div class="j3pal" id="seeds">${SEEDS.map((sd,i)=>`<button class="j3sw" data-i="${i}" style="width:64px;height:64px" aria-label="${sd.n}">${ctx.img(sd.e)?`<img src="${ctx.img(sd.e)}" style="width:44px">`:sd.e}</button>`).join("")}</div></div>`);W.appendChild(ui);const $u=s2=>ui.querySelector(s2);
 const panTxt=()=>{const n=Object.values(st.panier).reduce((a,b)=>a+b,0);$u("#pan").textContent="🧺 "+n};panTxt();
 const setTool=t=>{tool=t;["tP","tA","tH","tR"].forEach((id,i)=>$u("#"+id).classList.toggle("on",["planter","arroser","desherber","recolter"][i]===t));$u("#seeds").style.display=t==="planter"?"":"none";can.visible=true};
 $u("#tP").onclick=()=>{setTool("planter");ctx.say("Choisis une graine en bas, puis touche un carré de terre.")};
 $u("#tA").onclick=()=>{setTool("arroser");ctx.say("Touche une plante pour l’arroser.")};
 $u("#tH").onclick=()=>{setTool("desherber");ctx.say("Les mauvaises herbes prennent l’eau des plantes. Touche-les pour les arracher !")};
 $u("#tR").onclick=()=>{setTool("recolter");ctx.say("Touche les plantes prêtes pour les récolter.")};
 ui.querySelectorAll("#seeds .j3sw").forEach(b2=>b2.onclick=()=>{seed=SEEDS[+b2.dataset.i];ui.querySelectorAll("#seeds .j3sw").forEach(x=>x.classList.toggle("on",x===b2));setTool("planter");ctx.say("Des graines de "+seed.n.replace(/^l[ae] |^l’/,"")+". Touche un carré de terre pour les planter.")});
 const walkTo=(x,z,cb)=>{yo.userData.walk={x0:yo.position.x,z0:yo.position.z,x,z,p:0,cb}};
 const act=b=>{const bx=b.g.position.x,bz=b.g.position.z;
  if(tool==="planter"){if(b.seed){ctx.say(b.stage>=4?"Cette plante est prête. Récolte-la !":"Il y a déjà une plante ici.");return}if(!seed){ctx.say("Choisis d’abord une graine en bas.");return}
    walkTo(bx,bz+2,()=>{b.seed=seed.k;b.stage=0;b.wet=0;drawPlant(b);drawSign(b);sfx.place();save();ctx.say("Tu as planté "+seed.n+" ! Maintenant, il faut l’arroser.")})}
  else if(tool==="arroser"){if(!b.seed){ctx.say("Il n’y a rien de planté ici.");return}if(b.stage>=4){ctx.say("Elle est prête ! Récolte-la.");return}if(b.wet>0){ctx.say("Elle a déjà assez d’eau. Attends un peu qu’elle pousse !");return}
    walkTo(bx+1.6,bz+1.8,()=>{can.position.set(bx+1.2,1.4,bz+.9);can.userData.pour=1.6;b.wet=1;sfx.boost();setTimeout(()=>{if(!alive(W))return;b.grow=b.weeds>0?14:6;drawPlant(b);save();ctx.say(b.weeds>0?"Glou glou ! Mais attention, les mauvaises herbes boivent l’eau. Arrache-les !":"Glou glou ! La plante boit. Regarde, elle va pousser !")},400)})}
  else if(tool==="desherber"){if(!b.weeds){ctx.say("Pas de mauvaises herbes ici, bravo !");return}walkTo(bx,bz+2,()=>{b.weeds=0;drawPlant(b);sfx.pop();save();ctx.say("Bravo ! Les mauvaises herbes sont parties.");if(b.grow>6)b.grow=4})}
  else{if(!b.seed||b.stage<4){ctx.say(b.seed?"Pas encore prête. Il faut l’arroser et attendre.":"Il n’y a rien à récolter ici.");return}
    walkTo(bx,bz+2,()=>{const sd=SEEDS.find(x=>x.k===b.seed);st.panier[sd.k]=(st.panier[sd.k]||0)+6;b.seed=null;b.stage=0;b.wet=0;drawPlant(b);drawSign(b);panTxt();sfx.win();ctx.star(2);save();ctx.say("Super récolte ! Tu as ramassé six "+sd.pl+" ! Elles vont dans ton panier.")})}};
 // toucher
 const ray=new T.Raycaster(),v2=new T.Vector2(),ce=K.R.domElement;let down=null;
 ce.addEventListener("pointerdown",e=>{down=[e.clientX,e.clientY]});
 ce.addEventListener("pointerup",e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>10)return;const r=ce.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);
   const hit=ray.intersectObjects(beds.map(b=>b.g),true)[0];if(!hit)return;let o=hit.object;while(o&&!beds.find(b=>b.g===o))o=o.parent;const b=beds.find(x=>x.g===o);if(b)act(b)});
 // caméra douce qui bouge un peu au glisser
 let camX=0;ce.addEventListener("pointermove",e=>{if(e.buttons&&down)camX=Math.max(-4,Math.min(4,camX-(e.movementX||0)*.02))});
 C.position.set(0,11,16);C.lookAt(0,0,0);
 ctx.say(st.beds.length?"Te revoilà dans ton potager ! Va voir tes plantes.":"Bienvenue dans ton potager ! Choisis une graine, plante-la, puis arrose-la pour qu’elle pousse.");
 // des mauvaises herbes poussent parfois
 let weedT=25;
 K.loop((dt,t)=>{anim.forEach(f=>f(t));
  C.position.x+=(camX-C.position.x)*dt*3;C.lookAt(C.position.x*.5,0,0);
  const w=yo.userData.walk;if(w){w.p+=dt*1.6/Math.max(.6,Math.hypot(w.x-w.x0,w.z-w.z0)/3);const p=Math.min(1,w.p);yo.position.x=w.x0+(w.x-w.x0)*p;yo.position.z=w.z0+(w.z-w.z0)*p;yo.rotation.y=Math.atan2(w.x-w.x0,w.z-w.z0);yo.position.y=Math.abs(Math.sin(t*12))*.06;if(p>=1){yo.userData.walk=null;yo.rotation.y=Math.PI;yo.position.y=0;w.cb&&w.cb()}}
  else{yo.userData.armR.rotation.z=Math.sin(t*2)*.1}
  if(can.userData.pour>0){can.userData.pour-=dt;can.rotation.z=-.7;if(Math.random()<.6){const d=Ball(.05,can.position.x+.6,can.position.y+.1,can.position.z,"#7fd3ff",S,{ol:0,cast:false});d.userData.v=0;drops.push(d)}if(can.userData.pour<=0){can.rotation.z=0;can.position.set(7.5,0,3.5)}}
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.userData.v+=dt*9;d.position.y-=d.userData.v*dt;if(d.position.y<.5){S.remove(d);drops.splice(i,1)}}
  beds.forEach(b=>{if(b.grow>0){b.grow-=dt;if(b.grow<=0&&b.weeds===0){b.stage=Math.min(4,b.stage+1);b.wet=0;drawPlant(b);save();sfx.star();ctx.say(STAGE_TXT[b.stage])}else if(b.grow<=0){b.wet=0;drawPlant(b);save()}}
    b.plant.children.forEach((c,i)=>{c.rotation.z=Math.sin(t*1.5+i)*.03})});
  weedT-=dt;if(weedT<0){weedT=40+Math.random()*30;const cand=beds.filter(b=>b.seed&&b.weeds<2&&b.stage<4);if(cand.length){const b=cand[Math.floor(Math.random()*cand.length)];b.weeds++;drawPlant(b);save()}}
 });
}

/* =====================================================================
   6. LE PARC DES COPAINS EN 3D : choisis un enfant, touche un jeu du parc
   ===================================================================== */
function parc(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";
 // Même style que la maison de la savane (demande du papa) : ciel orangé, sable, mur ocre décoré, baobabs, palmiers, bougainvilliers
 const K=kit(T,W,{fov:42,sky1:"#ffb86b",sky2:"#ffe9c4",groundLight:"#c99a5a",shadowSize:24});const {S,C,B,Ball,Cyl,Cone,mesh,beam}=K;S.fog=new T.Fog("#ffe2b8",60,130);const anim=[];
 const gr=mesh(new T.CircleGeometry(100,56),"#e8c98a",0,-.01,0,S,{cast:false});gr.rotation.x=-Math.PI/2;
 // taches d'herbe et touffes
 for(let i=0;i<26;i++){const a=i*2.39,r=4+(i*7.3)%17;const g=mesh(new T.CircleGeometry(1.4+(i%3)*.9,14),"#b9c45a",Math.cos(a)*r,.005,Math.sin(a)*r,S,{cast:false});g.rotation.x=-Math.PI/2}
 {const n=600,m=new T.InstancedMesh(K.coneG(.07,.35,4),K.mat("#7fbf4d"),n),o=new T.Object3D();let k=0;for(let i=0;i<n/3;i++){const a=Math.random()*Math.PI*2,r=3+Math.random()*19;if(r>8.6&&r<11.4)continue;const x=Math.cos(a)*r,z=Math.sin(a)*r;for(let j=0;j<3;j++){o.position.set(x+(j-1)*.07,.15,z+(j%2)*.05);o.rotation.set((j-1)*.35,0,(j-1)*.3);o.scale.setScalar(.7+Math.random()*.6);o.updateMatrix();m.setMatrixAt(k++,o.matrix)}}m.count=k;S.add(m)}
 // allée en latérite
 const path=mesh(new T.RingGeometry(9,11,64),"#d9a066",0,.01,0,S,{cast:false});path.rotation.x=-Math.PI/2;
 // mur d'enceinte ocre avec frise blanche et turquoise, portail bleu
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2+.087,x=Math.cos(a)*22,z=Math.sin(a)*22;if(z>18&&Math.abs(x)<4)continue;const w=B(4,1.2,.4,x,0,z,"#e9a15f",S,{r:.12});w.rotation.y=-a+Math.PI/2;const f=B(.5,.15,.1,0,.25,.22,i%2?"#ffffff":"#2a9d8f",w,{ol:0,r:.03});f.position.set(0,.25,.22)}
 [-3.6,3.6].forEach(x=>B(.7,1.9,.7,x,0,21.7,"#b4532a",S,{r:.1}));
 [[-18,-8,"baobab",1.2],[-15,10,"palmier",1.1],[16,-12,"baobab",1.1],[18,6,"palmier",1],[-6,-17,"rond",1.2],[7,-18,"palmier",1.1],[-19,2,"rond",1.1],[12,15,"palmier",1]].forEach(([x,z,k,sc])=>K.tree(x,z,sc,k));
 // bougainvilliers en fleurs et pots en terre cuite
 [[-12,-14],[14,-4],[-16,14],[10,12],[3,-16]].forEach(([x,z],i)=>{const g=new T.Group();g.position.set(x,0,z);S.add(g);[[0,.55,0,.6],[.5,.4,.1,.45],[-.5,.4,-.05,.45]].forEach(([a,b,c,r])=>Ball(r,a,b,c,"#2f8f3e",g));for(let k=0;k<7;k++){const a=k*.9;Ball(.11,Math.cos(a)*.55,.55+(k%2)*.3,Math.sin(a)*.55+.1,i%2?"#ff4fa3":"#ff7ac0",g,{ol:.02})}});
 [[-4,-6],[5,-7]].forEach(([x,z])=>{Cyl(.35,.26,.55,x,0,z,"#c0582d",S);Ball(.38,x,.8,z,"#2f8f3e",S)});
 for(let i=0;i<6;i++)K.cloud(-40+i*16,20+(i%2)*4,-40,2,anim);
 const pick=[];const zone=(id,g)=>{g.userData.zone=id;pick.push(g);return g};
 // toboggan
 const tob=zone("toboggan",new T.Group());tob.position.set(-7,0,-4);tob.rotation.y=.6;S.add(tob);
 [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([x,z])=>Cyl(.1,.1,2.4,x,0,z,"#c96b3c",tob));B(1.6,.15,1.6,0,2.4,0,"#ffd23f",tob,{r:.06});
 for(let i=0;i<6;i++)B(1,.1,.3,0,.35+i*.38,-1-i*.05,"#4dabf7",tob,{r:.04});[-.55,.55].forEach(x=>beam(x,0,-1.4,x,2.5,-.7,.06,"#4dabf7",tob));
 const sl=B(1.1,.12,3.6,0,1.2,2.1,"#51cf66",tob,{r:.05});sl.rotation.x=.62;[-.6,.6].forEach(x=>{const r=B(.1,.3,3.6,x,1.3,2.1,"#2bb673",tob,{r:.04});r.rotation.x=.62});
 // balançoire
 const bal=zone("balancoire",new T.Group());bal.position.set(7,0,-5);bal.rotation.y=-.5;S.add(bal);[-1.8,1.8].forEach(x=>[-.9,.9].forEach(z=>beam(x,0,z,x,3.1,0,.09,"#c96b3c",bal)));beam(-2,3.05,0,2,3.05,0,.1,"#c96b3c",bal);
 const seats=[-.9,.9].map(x=>{const g=new T.Group();g.position.set(x,3.05,0);bal.add(g);[-.35,.35].forEach(z2=>Cyl(.02,.02,2.3,z2,-2.3,0,"#666",g,{ol:0}));B(.9,.08,.4,0,-2.35,0,x<0?"#ff8fab":"#ffd23f",g,{r:.03});return g});
 // bascule
 const bas=zone("bascule",new T.Group());bas.position.set(8,0,5);bas.rotation.y=-1.2;S.add(bas);Cone(.5,.7,0,0,0,"#9b5de5",bas,{n:4});const plank=new T.Group();plank.position.y=.7;bas.add(plank);B(4.2,.15,.45,0,0,0,"#ffd23f",plank,{r:.05});[-1.9,1.9].forEach(x=>{Cyl(.04,.04,.4,x,.05,0,"#ff5a5a",plank);B(.2,.08,.5,x,.45,0,"#ff5a5a",plank,{r:.03})});
 // tourniquet
 const tou=zone("tourniquet",new T.Group());tou.position.set(-1,0,6.5);S.add(tou);const disk=new T.Group();tou.add(disk);mesh(K.cylG(1.6,1.6,.18,28),"#ff9a1f",0,.3,0,disk,{ol:.06});mesh(K.cylG(1.62,1.62,.06,28),"#ffd23f",0,.42,0,disk,{ol:0});Cyl(.08,.08,1.2,0,.4,0,"#666",disk);[0,1,2,3].forEach(i=>{const a=i*Math.PI/2;beam(0,1.4,0,Math.cos(a)*1.4,1,Math.sin(a)*1.4,.05,"#ff5a5a",disk)});
 // bac à sable
 const bac=zone("sable",new T.Group());bac.position.set(-8,0,5);S.add(bac);[[0,-1.7,4,.4],[0,1.7,4,.4],[-1.8,0,.4,3],[1.8,0,.4,3]].forEach(([x,z,w,d])=>B(w,.45,d,x,0,z,"#c98a4b",bac,{r:.1}));mesh(K.rbox(3.4,.2,3,.1),"#f2d48b",0,.2,0,bac,{ol:0});const castle=new T.Group();castle.position.set(.4,.3,-.2);bac.add(castle);
 B(.3,.25,.3,-.6,0,.6,"#ff5a5a",bac,{r:.05});Cyl(.12,.18,.3,-.3,.3,.8,"#4dabf7",bac);
 // lac et canards
 const lac=zone("lac",new T.Group());lac.position.set(1,0,-12);S.add(lac);const water=mesh(new T.CircleGeometry(4.5,48),new T.MeshPhongMaterial({color:"#4fc3f7",shininess:100,emissive:"#1b6fa0",emissiveIntensity:.2}),0,.04,0,lac,{cast:false});water.rotation.x=-Math.PI/2;water.scale.set(1.4,1,1);const rim=mesh(K.geo("prim",()=>new T.TorusGeometry(4.5,.3,8,48)),"#cfc6b5",0,.07,0,lac,{ol:.03});rim.rotation.x=-Math.PI/2;rim.scale.set(1.4,1,1);
 const ducks=[];for(let i=0;i<4;i++){const g=new T.Group();lac.add(g);const c=i===3?"#8b5a2b":"#ffd23f";Ball(.32,0,.15,0,c,g);Ball(.2,.25,.48,0,i===3?"#2f7d3a":c,g);const bk=Cone(.07,.18,.48,.42,0,"#ff9a1f",g,{ol:.02});bk.rotation.z=-Math.PI/2;Ball(.035,.36,.55,.11,"#222",g,{ol:0});Ball(.035,.36,.55,-.11,"#222",g,{ol:0});ducks.push({g,ph:i*1.6,r:2+i*.7})}
 for(let i=0;i<4;i++){const lp=mesh(K.cylG(.4,.4,.03,16),"#3fae4c",-3+i*1.8,.06,1.5-(i%2)*2.5,lac,{ol:.02})}
 // banc, glaces, ballons
 const banc=new T.Group();banc.position.set(0,0,-3);S.add(banc);B(2.4,.12,.6,0,.5,0,"#c98a4b",banc,{r:.04});B(2.4,.5,.1,0,.65,-.28,"#c98a4b",banc,{r:.04});[-1,1].forEach(x=>B(.12,.5,.5,x,0,0,"#555",banc,{r:.03}));
 const glace=zone("glace",new T.Group());glace.position.set(13,0,-1);glace.rotation.y=-1.4;S.add(glace);B(2.2,1.2,1.2,0,0,0,"#ffffff",glace,{r:.15});[[-.6,"#ff8fab"],[0,"#ffffff"],[.6,"#ff8fab"]].forEach(([x,c])=>B(.6,.2,1.25,x,1.2,0,c,glace,{r:.05}));[-1,1].forEach(x=>Cyl(.04,.04,1.4,x,1.2,0,"#999",glace));B(2.6,.15,1.6,0,2.6,0,"#ff5a5a",glace,{r:.08});const cone=new T.Group();cone.position.set(0,3,0);glace.add(cone);const ck=Cone(.25,.6,0,0,0,"#e8a86b",cone,{n:12});ck.rotation.x=Math.PI;ck.position.y=-.3;Ball(.28,0,.15,0,"#ff8fab",cone);Ball(.22,0,.48,0,"#7a4a2a",cone);
 const balloons=[];[["#ff5a5a",-12,-2],["#4dabf7",-11.5,-2.3],["#ffd23f",-12.3,-2.5]].forEach(([c,x,z],i)=>{const b=Ball(.4,x,3.2+i*.3,z,c,S);b.scale.y=1.2;beam(x,0,z,x,2.8+i*.3,z,.01,"#666",S);balloons.push(b)});
 // les copains
 const WHO={youssouf:{n:"Youssouf",skin:"#7a4a2c",shirt:"#2b2b2b",pants:"#9aa3ad",shoes:"#ffffff"},sara:{n:"Sara",skin:"#8d5a3b",shirt:"#ff8fab",hair:"tresses",pants:"#9b5de5"},kassim:{n:"Kassim",face:"kassim",skin:"#6b3f24",shirt:"#51cf66",pants:"#2d4f9e"},ousmane:{n:"Ousmane",face:"ousmane",skin:"#5a3520",shirt:"#4dabf7",pants:"#343a40"}};
 const kids={};Object.keys(WHO).forEach((k,i)=>{const g=K.kid(WHO[k]);const home=[-2.25+i*1.5,0,13];g.position.set(...home);g.rotation.y=Math.PI;const lb=K.label(WHO[k].n,.55,g);lb.position.set(0,2.5,0);kids[k]={g,home,busy:false,k,lb};g.rotation.y=0;g.userData.kid=k;pick.push(g)});
 let who="youssouf";
 const ui=el(`<div class="j3ui"><div class="j3hud">${Object.keys(WHO).map(k=>`<button class="j3b${k===who?" on":""}" data-k="${k}">${WHO[k].n}</button>`).join("")}</div></div>`);W.appendChild(ui);
 const sayK=(k,t)=>ctx.sayAs?ctx.sayAs(k,t):ctx.say(t);
 ui.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{who=b.dataset.k;ui.querySelectorAll("[data-k]").forEach(x=>x.classList.toggle("on",x===b));const g=kids[who].g;g.userData.jump=1;sayK(who,"C’est moi, "+WHO[who].n+" ! Touche un jeu du parc !")});
 // déplacement et animations de jeu
 const SPOTS={toboggan:{p:()=>tob.localToWorld(new T.Vector3(0,0,-1.9)),say:"Je monte l’échelle… et je glisse ! Wiiii !",dur:4.5},balancoire:{p:()=>bal.localToWorld(new T.Vector3(-.9,0,.9)),say:"Je me balance très haut ! Pousse-moi !",dur:6},bascule:{p:()=>bas.localToWorld(new T.Vector3(-1.9,0,.8)),say:"En haut, en bas ! La bascule, c’est rigolo !",dur:6},tourniquet:{p:()=>tou.localToWorld(new T.Vector3(1.4,0,1.4)),say:"Ça tourne, ça tourne ! J’ai la tête qui tourne !",dur:5},sable:{p:()=>bac.localToWorld(new T.Vector3(0,0,2.2)),say:"Je construis un château de sable !",dur:5},lac:{p:()=>lac.localToWorld(new T.Vector3(0,0,7.2)),say:"Coucou les canards ! Coin coin !",dur:4},glace:{p:()=>glace.localToWorld(new T.Vector3(0,0,1.6)),say:"Une glace à la fraise et au chocolat, s’il vous plaît !",dur:4}};
 const goPlay=(k,z)=>{const kd=kids[k];if(kd.busy)return;kd.busy=true;const to=SPOTS[z].p();kd.walk={x0:kd.g.position.x,z0:kd.g.position.z,x:to.x,z:to.z,p:0,cb:()=>{kd.play={z,t:0,dur:SPOTS[z].dur};sayK(k,SPOTS[z].say);ctx.star&&Math.random()<.3&&ctx.star(1)}}};
 const goHome=kd=>{kd.walk={x0:kd.g.position.x,z0:kd.g.position.z,x:kd.home[0],z:kd.home[2],p:0,cb:()=>{kd.busy=false;kd.g.rotation.y=Math.PI}}};
 // caméra
 const cam={th:0,ph:1.02,rad:27},goal={th:0,ph:1.02,rad:27};const ce=K.R.domElement,ptr=new Map();let moved=0;
 ce.addEventListener("pointerdown",e=>{ce.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0});
 ce.addEventListener("pointermove",e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];goal.th-=dx*.006;goal.ph=Math.max(.5,Math.min(1.35,goal.ph-dy*.004));ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy)});
 ce.addEventListener("wheel",e=>{e.preventDefault();goal.rad=Math.max(14,Math.min(55,goal.rad*(e.deltaY>0?1.1:.9)))},{passive:false});
 const ray=new T.Raycaster(),v2=new T.Vector2();
 ce.addEventListener("pointerup",e=>{ptr.delete(e.pointerId);if(moved>8)return;const r=ce.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);const hit=ray.intersectObjects(pick,true)[0];if(!hit)return;let o=hit.object;while(o&&!o.userData.zone&&!o.userData.kid)o=o.parent;if(!o)return;
   if(o.userData.kid){const k=o.userData.kid;who=k;ui.querySelectorAll("[data-k]").forEach(x=>x.classList.toggle("on",x.dataset.k===k));kids[k].g.userData.jump=1;sayK(k,["Salut ! On joue ensemble ?","Coucou ! J’adore le parc !","Viens, on va au toboggan !","Bonjour ! Il fait beau aujourd’hui !"][Math.floor(Math.random()*4)]);return}
   if(o.userData.zone==="lac"){ducks.forEach(d=>d.quack=1)}goPlay(who,o.userData.zone)});
 ctx.say("Bienvenue au parc des copains ! Choisis un enfant en haut, puis touche un jeu : le toboggan, la balançoire, la bascule, le tourniquet, le bac à sable, le lac ou le marchand de glaces !");
 K.loop((dt,t)=>{anim.forEach(f=>f(t));
  const k=1-Math.pow(.003,dt);cam.th+=(goal.th-cam.th)*k;cam.ph+=(goal.ph-cam.ph)*k;cam.rad+=(goal.rad-cam.rad)*k;C.position.set(cam.rad*Math.sin(cam.ph)*Math.sin(cam.th),cam.rad*Math.cos(cam.ph),5+cam.rad*Math.sin(cam.ph)*Math.cos(cam.th));C.lookAt(0,0,0);
  ducks.forEach(d=>{const a=t*.35+d.ph;d.g.position.set(Math.cos(a)*d.r*1.3,.05+Math.sin(t*2+d.ph)*.03,Math.sin(a)*d.r*.75);d.g.rotation.y=-a;if(d.quack>0){d.quack-=dt;d.g.position.y+=Math.abs(Math.sin(d.quack*20))*.15}});
  balloons.forEach((b,i)=>{b.position.y=3.2+i*.3+Math.sin(t*1.5+i)*.12});cone.rotation.y=t;
  // les balançoires et la bascule bougent toujours un peu
  let balPlay=null,basPlay=null,touPlay=null;
  Object.values(kids).forEach(kd=>{const g=kd.g,{armL,armR,head}=g.userData;
   if(g.userData.jump>0){g.userData.jump-=dt*2;g.position.y=Math.abs(Math.sin(g.userData.jump*6))*.5}
   if(kd.walk){const w=kd.walk;const d=Math.hypot(w.x-w.x0,w.z-w.z0);w.p+=dt*3.2/Math.max(.5,d);const p=Math.min(1,w.p);g.position.x=w.x0+(w.x-w.x0)*p;g.position.z=w.z0+(w.z-w.z0)*p;g.rotation.y=Math.atan2(w.x-w.x0,w.z-w.z0);g.position.y=Math.abs(Math.sin(t*12))*.08;armL.rotation.x=Math.sin(t*12)*.6;armR.rotation.x=-Math.sin(t*12)*.6;if(p>=1){kd.walk=null;armL.rotation.x=armR.rotation.x=0;g.position.y=0;w.cb&&w.cb()}return}
   if(kd.play){const P=kd.play;P.t+=dt;const f=P.t/P.dur;
    if(P.z==="toboggan"){const top=tob.localToWorld(new T.Vector3(0,2.55,0)),bot=tob.localToWorld(new T.Vector3(0,0,3.9)),start=tob.localToWorld(new T.Vector3(0,0,-1.9));
      if(f<.4){const q=f/.4;g.position.lerpVectors(start,top,q);g.position.y=top.y*q}else if(f<.75){const q=(f-.4)/.35;g.position.lerpVectors(top,bot,q);g.position.y=top.y*(1-q)+.1;armL.rotation.z=-2.4;armR.rotation.z=2.4;g.rotation.y=tob.rotation.y}else{armL.rotation.z=armR.rotation.z=0;g.position.y=Math.abs(Math.sin(t*10))*.2}}
    else if(P.z==="balancoire"){balPlay=kd;const sw=Math.sin(P.t*2.4)*Math.min(1,P.t*.5)*.8;seats[0].rotation.x=sw;const pp=seats[0].localToWorld(new T.Vector3(0,-2.5,0));g.position.copy(pp);g.rotation.y=bal.rotation.y;armL.rotation.z=-2.8;armR.rotation.z=2.8}
    else if(P.z==="bascule"){basPlay=kd;plank.rotation.z=Math.sin(P.t*2.5)*.3;const pp=plank.localToWorld(new T.Vector3(-1.9,.1,0));g.position.copy(pp);g.position.y-=.6;g.rotation.y=bas.rotation.y+Math.PI/2}
    else if(P.z==="tourniquet"){touPlay=kd;disk.rotation.y+=dt*(2+P.t*.3);const pp=disk.localToWorld(new T.Vector3(1.2,.45,0));g.position.copy(pp);g.rotation.y=-disk.rotation.y;head.rotation.z=Math.sin(t*6)*.2}
    else if(P.z==="sable"){armR.rotation.x=-1+Math.sin(t*8)*.5;g.position.y=-.3;if(castle.children.length<Math.floor(f*6)){const n=castle.children.length;const tw=Cyl(.18,.22,.4,-.6+(n%3)*.5,0,Math.floor(n/3)*.5,"#e8c070",castle,{n:8});Cone(.2,.25,0,.4,0,"#e8c070",tw,{n:8})}}
    else if(P.z==="lac"){armR.rotation.z=2.4+Math.sin(t*8)*.4}
    else if(P.z==="glace"){if(f>.4){armR.rotation.x=-1.4}}
    if(f>=1){kd.play=null;armL.rotation.set(0,0,0);armR.rotation.set(0,0,0);head.rotation.z=0;if(P.z==="sable"&&castle.children.length>8)castle.clear();g.position.y=0;goHome(kd)}return}
   head.rotation.y=Math.sin(t*.8+kd.home[0])*.3;armR.rotation.z=Math.sin(t*3+kd.home[0])>0.92?2.4:0});
  if(!balPlay){seats.forEach((s2,i)=>s2.rotation.x=Math.sin(t*1.2+i)*.08)}if(!basPlay)plank.rotation.z*=.95;if(!touPlay)disk.rotation.y+=dt*.15;
 });
}

/* =====================================================================
   7. LA COURSE DE YOUSSOUF EN 3D : 3 couloirs, sauter, glisser, ramasser les lettres d’un mot
   ===================================================================== */
const CLV=[{n:"La savane",mot:"LION",sky:["#ffb86b","#ffe9c4"],gr:"#e8c98a",side:"#d9b46a",trees:["baobab","palmier"],e:"🦁"},
 {n:"La plage",mot:"MER",sky:["#5fc0ff","#e0f6ff"],gr:"#f2d48b",side:"#4fc3f7",trees:["palmier"],e:"🏖️"},
 {n:"La forêt",mot:"ARBRE",sky:["#7cc8ff","#e3f7d8"],gr:"#6cc94e",side:"#4caf50",trees:["sapin","rond"],e:"🌲"},
 {n:"Le village",mot:"MAISON",sky:["#9ad0ff","#fff3e0"],gr:"#cfd8dc",side:"#7ed957",trees:["rond","rose"],e:"🏘️"},
 {n:"La nuit étoilée",mot:"LUNE",sky:["#14204a","#3b4a8a"],gr:"#5c6bc0",side:"#3949ab",trees:["sapin"],e:"🌙",night:true}];
function course(ctx){addCss();const W=ctx.W;W.style.position="relative";const T=window.T3;let unlocked=ctx.get("uy_course_niv",0);
 const ui=el(`<div class="j3ui"><div class="j3panel" id="cm"></div></div>`);W.appendChild(ui);
 const img=e=>ctx.img(e)?`<img src="${ctx.img(e)}" alt="">`:`<span class="e">${e}</span>`;
 const menu=()=>{const m=ui.querySelector("#cm");m.innerHTML=`<h2>🏃 La course de Youssouf</h2><p>Cours, saute, glisse, et ramasse les lettres du mot !</p><div class="j3row">${CLV.map((l,i)=>`<button class="j3card" data-i="${i}" ${i>unlocked?"disabled style=\"opacity:.45\"":""}>${img(i>unlocked?"🔒":l.e)}${i+1}. ${l.n}</button>`).join("")}</div>`;
  ctx.say("La course de Youssouf ! Choisis un monde.");m.querySelectorAll(".j3card").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i>unlocked){ctx.say("Termine d’abord le monde d’avant !");return}ui.remove();run(i)})};menu();
 function run(lv){const L=CLV[lv];const K=kit(T,W,{fov:60,sky1:L.sky[0],sky2:L.sky[1],shadowSize:18,groundLight:L.night?"#3949ab":"#6fb45a"});const {S,C,B,Ball,Cyl,Cone,mesh}=K;S.fog=new T.Fog(L.sky[1],40,95);
  if(L.night){K.sun.intensity=.7;K.hemi.intensity=.8;for(let i=0;i<120;i++){const st=mesh(K.sph(.15,6),new T.MeshBasicMaterial({color:"#fff8c0"}),(Math.random()-.5)*160,15+Math.random()*40,-60-Math.random()*60,S,{cast:false});st.userData.tw=Math.random()*6}const moon=mesh(K.sph(4,24),new T.MeshBasicMaterial({color:"#fff3b0"}),25,30,-90,S,{cast:false})}
  const LANES=[-2.2,0,2.2];
  // sol qui défile : tuiles recyclées
  const tiles=[];for(let i=0;i<14;i++){const g=new T.Group();g.position.z=-i*10;S.add(g);mesh(K.rbox(7.8,.4,10,.1),L.gr,0,-.2,0,g,{ol:0,cast:false});[-1.1,1.1].forEach(x=>{const ln=mesh(new T.PlaneGeometry(.12,8),new T.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.5}),x,.02,0,g,{cast:false});ln.rotation.x=-Math.PI/2});
   [-1,1].forEach(sd=>{const sid=mesh(new T.PlaneGeometry(40,10),L.side,sd*23.9,-.05,0,g,{cast:false});sid.rotation.x=-Math.PI/2});
   if(i%2===0)[-1,1].forEach(sd=>{if(lv===3&&Math.random()<.6){const h=new T.Group();h.position.set(sd*(8+Math.random()*4),0,(Math.random()-.5)*6);g.add(h);B(3,2.4,3,0,0,0,["#ffe0b3","#ffd6e0","#d6f3e1","#e6dcff"][Math.floor(Math.random()*4)],h,{r:.1});const rf=Cone(2.6,1.6,0,2.4,0,["#e5573f","#7b5cff","#2a9d8f"][Math.floor(Math.random()*3)],h,{n:4});rf.rotation.y=Math.PI/4;B(.7,1.2,.1,0,0,1.52,"#8b5a33",h,{r:.05})}else K.tree(sd*(6+Math.random()*7),(Math.random()-.5)*6,.9+Math.random()*.5,L.trees[Math.floor(Math.random()*L.trees.length)],g)});
   if(lv===1&&i%3===0){const w=mesh(new T.PlaneGeometry(30,10),new T.MeshPhongMaterial({color:"#29b6f6",shininess:90}),22,-.03,0,g,{cast:false});w.rotation.x=-Math.PI/2}
   tiles.push(g)}
  for(let i=0;i<6;i++)K.cloud(-40+i*16,18+(i%2)*4,-70,2.2);
  // Youssouf
  const yo=K.kid({shoes:"#ffffff"});yo.rotation.y=Math.PI;const shadowB=null;
  // objets
  const objs=[];const word=L.mot;let next=0;
  const letterTex=ch=>{const cv=document.createElement("canvas");cv.width=cv.height=128;const g2=cv.getContext("2d");g2.fillStyle="#ffd23f";g2.beginPath();g2.arc(64,64,58,0,7);g2.fill();g2.lineWidth=8;g2.strokeStyle="#3a2a3f";g2.stroke();g2.fillStyle="#3a2a3f";g2.font="bold 80px 'Baloo 2',sans-serif";g2.textAlign="center";g2.textBaseline="middle";g2.fillText(ch,64,70);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t};
  const spawn=(z)=>{const r=Math.random(),lane=Math.floor(Math.random()*3);let o;
   if(r<.22){o={k:"rocher",lane,z,m:new T.Group()};const rk=Ball(.75,0,.45,0,"#9aa3ad",o.m,{d:8});rk.scale.set(1.2,.75,1);}
   else if(r<.36){o={k:"barre",lane,z,m:new T.Group()};[-1,1].forEach(sd=>Cyl(.12,.12,1.9,sd*.95,0,0,"#ff7a2f",o.m));B(2.2,.35,.3,0,1.45,0,"#ffffff",o.m,{r:.08});for(let k=0;k<3;k++)B(.35,.37,.32,-.7+k*.7,1.44,0,"#ff5a5a",o.m,{r:.05,ol:0})}
   else if(r<.46){o={k:"bloc",lane,z,m:new T.Group()};if(lv===1)K.tree(0,0,.6,"palmier",o.m);else{B(1.7,1.6,1.2,0,0,0,"#c98a4b",o.m,{r:.12});B(1.75,.2,1.25,0,.55,0,"#8b5a33",o.m,{r:.05,ol:0})}}
   else{const n=3+Math.floor(Math.random()*3);for(let k=0;k<n;k++){const f={k:"fruit",lane,z:z-k*1.6,m:new T.Group()};const fc=["#ff4d4d","#ffd23f","#ff9a1f","#51cf66"][Math.floor(Math.random()*4)];Ball(.32,0,.9,0,fc,f.m);Cyl(.03,.03,.2,0,1.2,0,"#5a3820",f.m,{ol:0});f.m.position.set(LANES[lane],0,f.z);S.add(f.m);objs.push(f)}return}
   o.m.position.set(LANES[lane],0,z);S.add(o.m);objs.push(o)};
  const spawnLetter=z=>{if(next>=word.length)return;const lane=Math.floor(Math.random()*3);const o={k:"lettre",ch:word[next],lane,z,m:new T.Group()};const sp=new T.Sprite(new T.SpriteMaterial({map:letterTex(word[next])}));sp.scale.set(1.3,1.3,1);sp.position.y=1.1;o.m.add(sp);o.m.position.set(LANES[lane],0,z);S.add(o.m);objs.push(o);
   // on dégage le couloir de la lettre
   objs.forEach(x=>{if(x!==o&&x.k!=="fruit"&&x.lane===lane&&Math.abs(x.z-z)<6){S.remove(x.m);x.dead=true}})};
  // interface
  const ui2=el(`<div class="j3ui"><div class="j3hud"><span class="j3pill" id="rW"></span><span class="j3pill" id="rH">❤️❤️❤️</span><span class="j3pill" id="rF">🍎 0</span></div>
   <button class="j3b" id="bL" style="position:absolute;left:14px;bottom:14px;width:96px;height:96px;font-size:44px">◀</button><button class="j3b" id="bD" style="position:absolute;left:122px;bottom:14px;width:96px;height:96px;font-size:40px">⤓</button>
   <button class="j3b" id="bU" style="position:absolute;right:122px;bottom:14px;width:96px;height:96px;font-size:40px">⤒</button><button class="j3b" id="bR" style="position:absolute;right:14px;bottom:14px;width:96px;height:96px;font-size:44px">▶</button><div class="j3big" id="rBig"></div></div>`);W.appendChild(ui2);const $u=q=>ui2.querySelector(q);
  const drawWord=()=>{$u("#rW").innerHTML="🔤 "+word.split("").map((c,i)=>`<span style="color:${i<next?"#2bb673":"#c9b8ff"}">${c}</span>`).join(" ")};drawWord();
  let lane=1,x=0,y=0,vy=0,slide=0,hearts=3,inv=0,fruits=0,v=9,dist=0,state="go",spawnZ=-30,letterT=6,t0=0;
  const left=()=>{if(lane>0){lane--;sfx.place()}},right=()=>{if(lane<2){lane++;sfx.place()}},jump=()=>{if(y<=.01&&state==="go"){vy=9;slide=0;sfx.boost()}},duck=()=>{if(state!=="go")return;slide=.75;if(y>0)vy=-12};
  $u("#bL").onpointerdown=e=>{e.preventDefault();left()};$u("#bR").onpointerdown=e=>{e.preventDefault();right()};$u("#bU").onpointerdown=e=>{e.preventDefault();jump()};$u("#bD").onpointerdown=e=>{e.preventDefault();duck()};
  const kd=e=>{if(!alive(W))return removeEventListener("keydown",kd);if(e.key==="ArrowLeft"||e.key==="q")left();else if(e.key==="ArrowRight"||e.key==="d")right();else if(e.key==="ArrowUp"||e.key===" "||e.key==="z")jump();else if(e.key==="ArrowDown"||e.key==="s")duck();else return;e.preventDefault()};addEventListener("keydown",kd);
  let sw=null;const ce=K.R.domElement;ce.addEventListener("pointerdown",e=>{sw=[e.clientX,e.clientY]});ce.addEventListener("pointerup",e=>{if(!sw)return;const dx=e.clientX-sw[0],dy=e.clientY-sw[1];sw=null;if(Math.max(Math.abs(dx),Math.abs(dy))<25){jump();return}if(Math.abs(dx)>Math.abs(dy))dx<0?left():right();else dy<0?jump():duck()});
  const big=t=>{$u("#rBig").innerHTML=`<b>${t}</b>`;setTimeout(()=>{if(alive(W))$u("#rBig").innerHTML=""},1000)};
  ctx.say(L.n+" ! Ramasse les lettres du mot "+word.split("").join(", ")+" : "+word.toLowerCase()+". Saute par-dessus les rochers, glisse sous les barrières !");
  K.loop((dt,t)=>{
   if(state==="go"){v=Math.min(17,9+dist/90);dist+=v*dt;yo.position.z-=v*dt;
    // spawn
    while(spawnZ>yo.position.z-80){spawn(spawnZ);spawnZ-=8+Math.random()*6}
    letterT-=dt;if(letterT<0&&next<word.length&&!objs.some(o=>o.k==="lettre"&&!o.dead)){spawnLetter(yo.position.z-60);letterT=4}}
   // mouvements
   x+=(LANES[lane]-x)*Math.min(1,dt*12);vy-=26*dt;y=Math.max(0,y+vy*dt);if(y===0)vy=Math.max(0,vy);slide=Math.max(0,slide-dt);
   yo.position.x=x;yo.position.y=y;const ud=yo.userData,ph=t*(v*1.3);
   if(state==="go"&&y===0&&slide<=0){ud.legL.rotation.x=Math.sin(ph)*.9;ud.legR.rotation.x=-Math.sin(ph)*.9;ud.armL.rotation.x=-Math.sin(ph)*.9;ud.armR.rotation.x=Math.sin(ph)*.9;yo.position.y=Math.abs(Math.sin(ph))*.12}
   else if(y>0){ud.legL.rotation.x=-.8;ud.legR.rotation.x=.4;ud.armL.rotation.z=-2.4;ud.armR.rotation.z=2.4}
   if(y===0)ud.armL.rotation.z=ud.armR.rotation.z=0;
   yo.scale.y=slide>0?.5:1;yo.rotation.x=slide>0?-.5:0;yo.visible=inv>0?Math.floor(t*12)%2===0:true;inv=Math.max(0,inv-dt);
   // tuiles recyclées
   tiles.forEach(g=>{if(g.position.z>yo.position.z+15)g.position.z-=140});
   // collisions
   objs.forEach(o=>{if(o.dead)return;if(o.z>yo.position.z+8){S.remove(o.m);o.dead=true;return}
    if(o.k==="fruit"||o.k==="lettre"){o.m.rotation.y+=dt*3}
    if(Math.abs(o.z-yo.position.z)<.8&&o.lane===lane&&state==="go"){
     if(o.k==="fruit"){if(y<1.8){S.remove(o.m);o.dead=true;fruits++;$u("#rF").textContent="🍎 "+fruits;sfx.star()}}
     else if(o.k==="lettre"){S.remove(o.m);o.dead=true;next++;drawWord();sfx.win();ctx.say(o.ch.toLowerCase()==="l"?"Le L !":"La lettre "+o.ch+" !");if(next>=word.length)win()}
     else if(inv<=0){const ok=(o.k==="rocher"&&y>.7)||(o.k==="barre"&&slide>0);if(!ok){hearts--;inv=1.5;sfx.bad();$u("#rH").textContent="❤️".repeat(Math.max(0,hearts))+"🤍".repeat(3-Math.max(0,hearts));if(hearts<=0)lose();else ctx.say(o.k==="rocher"?"Aïe ! Saute par-dessus les rochers !":o.k==="barre"?"Glisse sous la barrière !":"Change de couloir !")}}}});
   for(let i=objs.length-1;i>=0;i--)if(objs[i].dead)objs.splice(i,1);
   // caméra
   C.position.set(x*.5,4.2,yo.position.z+7.5);C.lookAt(x*.6,1.2,yo.position.z-6);K.sun.position.set(x+10,22,yo.position.z+14);K.sun.target.position.set(x,0,yo.position.z-4);
  });
  function win(){state="fin";ctx.star(3);sfx.win();big("🏆");const nx=lv+1;if(nx>unlocked&&nx<CLV.length){unlocked=nx;ctx.set("uy_course_niv",nx)}
   ctx.say("Bravo ! Tu as trouvé le mot "+word.toLowerCase()+" ! Et tu as ramassé "+fruits+" fruits !");setTimeout(()=>{if(!alive(W))return;const p=el(`<div class="j3panel"><h2>🏆 ${word}</h2><p>Bravo ! Tu as trouvé toutes les lettres !</p><p>🍎 ${fruits} fruits</p><div class="j3row">${lv+1<CLV.length?`<button class="j3b" id="nx">➡️ Monde suivant</button>`:""}<button class="j3b" id="ag">🔁 Rejouer</button></div></div>`);ui2.appendChild(p);
    const rs=i=>{K.stop();W.innerHTML="";const u=el(`<div class="j3ui"></div>`);W.appendChild(u);run(i)};p.querySelector("#ag").onclick=()=>rs(lv);const n=p.querySelector("#nx");if(n)n.onclick=()=>rs(lv+1)},2000)}
  function lose(){state="fin";ctx.say("Oh non ! Ce n’est pas grave, essaie encore !");setTimeout(()=>{if(!alive(W))return;const p=el(`<div class="j3panel"><h2>💪 Essaie encore !</h2><p>Tu as trouvé ${next} lettre${next>1?"s":""} sur ${word.length}.</p><div class="j3row"><button class="j3b" id="ag">🔁 Recommencer</button></div></div>`);ui2.appendChild(p);p.querySelector("#ag").onclick=()=>{K.stop();W.innerHTML="";run(lv)}},1500)}
 }
}

/* ---------- animaux 3D dessin animé (safari) ---------- */
function animal3d(K,kind){const T=K.T,{B,Ball,Cyl,Cone}=K;const g=new T.Group(),bd=new T.Group();g.add(bd);const legs=[];let head=null,tail=null;
 const leg=(x,z,h,r,c)=>{const l=new T.Group();l.position.set(x,h,z);bd.add(l);Cyl(r,r*.85,h,0,-h,0,c,l,{n:10});legs.push(l);return l};
 const eyes=(par,x,y,z,s)=>{[-1,1].forEach(sd=>{Ball(.09*s,sd*x,y,z,"#ffffff",par,{ol:.02});Ball(.055*s,sd*x,y,z+.05*s,"#1b1b1b",par,{ol:0})})};
 if(kind==="elephant"){const c="#9aa3ad";const b=Ball(1.3,0,2.1,0,c,bd);b.scale.set(1,.85,1.35);[[-.6,.9],[.6,.9],[-.6,-.9],[.6,-.9]].forEach(([x,z])=>leg(x,z,1.3,.32,c));head=new T.Group();head.position.set(0,2.6,1.6);bd.add(head);Ball(.75,0,0,0,c,head);
   [-1,1].forEach(sd=>{const e=Ball(.7,sd*.75,.1,-.2,"#b5bcc4",head);e.scale.set(.15,1,.9)});for(let i=0;i<6;i++)Ball(.22-i*.02,0,-.35-i*.3,.55+Math.sin(i*.5)*.25,c,head,{ol:.04});[-1,1].forEach(sd=>{const t=Cone(.08,.5,sd*.3,-.45,.55,"#fffaf0",head,{n:8});t.rotation.x=1.6});eyes(head,.35,.2,.6,1.2);
   tail=new T.Group();tail.position.set(0,2.2,-1.7);bd.add(tail);Cyl(.05,.05,.7,0,-.7,0,c,tail,{ol:.02})}
 else if(kind==="girafe"){const c="#f2c14e";const b=Ball(.85,0,2.4,0,c,bd);b.scale.set(.85,.75,1.25);[[-.35,.6],[.35,.6],[-.35,-.6],[.35,-.6]].forEach(([x,z])=>leg(x,z,2,.15,c));
   const nk=new T.Group();nk.position.set(0,2.7,.8);nk.rotation.x=.35;bd.add(nk);Cyl(.2,.28,2.6,0,0,0,c,nk,{n:12});head=new T.Group();head.position.set(0,2.75,.15);nk.add(head);const hh=Ball(.35,0,0,.15,c,head);hh.scale.set(.9,.85,1.4);[-.12,.12].forEach(x=>{Cyl(.04,.04,.35,x,.25,0,"#8b5a33",head,{ol:.02});Ball(.07,x,.62,0,"#8b5a33",head,{ol:.02})});eyes(head,.2,.1,.35,1);
   for(let i=0;i<14;i++){const a=i*2.4,sp=Ball(.14,Math.sin(a)*.72,2.4+Math.cos(a*1.3)*.35,Math.cos(a)*.95,"#a0522d",bd,{ol:0});sp.scale.set(1,1,.3);sp.lookAt(sp.position.clone().sub(new T.Vector3(0,2.4,0)).multiplyScalar(3).add(new T.Vector3(0,2.4,0)))}
   tail=new T.Group();tail.position.set(0,2.4,-1);bd.add(tail);Cyl(.03,.03,.9,0,-.9,0,c,tail,{ol:.02})}
 else if(kind==="zebre"){const c="#ffffff";const b=Ball(.75,0,1.45,0,c,bd);b.scale.set(.8,.75,1.3);[[-.3,.55],[.3,.55],[-.3,-.55],[.3,-.55]].forEach(([x,z])=>leg(x,z,1.05,.12,c));for(let i=0;i<6;i++){const r=K.mesh(K.geo("zs",()=>new T.TorusGeometry(.62,.05,5,20)),"#222",0,1.45,-.7+i*.28,bd,{ol:0});r.scale.set(.95,.85,1)}
   head=new T.Group();head.position.set(0,2.1,.95);head.rotation.x=.5;bd.add(head);const hh=Ball(.3,0,0,.2,c,head);hh.scale.set(.8,.9,1.6);B(.08,.35,.6,0,.1,-.1,"#222",head,{r:.03});eyes(head,.18,.12,.3,.9);[-.12,.12].forEach(x=>Cone(.06,.2,x,.25,0,c,head,{n:6,ol:.02}));tail=new T.Group();tail.position.set(0,1.6,-.95);bd.add(tail);Cyl(.03,.03,.6,0,-.6,0,"#222",tail,{ol:.02})}
 else if(kind==="lion"){const c="#e0a84e";const b=Ball(.8,0,1.3,0,c,bd);b.scale.set(.8,.75,1.35);[[-.35,.6],[.35,.6],[-.35,-.6],[.35,-.6]].forEach(([x,z])=>leg(x,z,.9,.16,c));head=new T.Group();head.position.set(0,1.75,1);bd.add(head);
   const mane=Ball(.65,0,0,-.1,"#b5651d",head);mane.scale.set(1,1,.6);Ball(.45,0,0,.15,c,head);Ball(.2,0,-.12,.5,"#f5d29a",head,{ol:.02});Ball(.06,0,-.02,.6,"#5a3820",head,{ol:0});eyes(head,.17,.12,.5,.9);[-1,1].forEach(sd=>Ball(.12,sd*.3,.38,.05,c,head));
   tail=new T.Group();tail.position.set(0,1.5,-1);bd.add(tail);Cyl(.04,.04,.9,0,-.4,-.4,c,tail,{ol:.02}).rotation.x=-.8;Ball(.12,0,-.75,-.75,"#b5651d",tail)}
 else if(kind==="hippo"){const c="#8e7ba6";const b=Ball(1,0,1,0,c,bd);b.scale.set(1,.8,1.4);[[-.45,.6],[.45,.6],[-.45,-.6],[.45,-.6]].forEach(([x,z])=>leg(x,z,.5,.25,c));head=new T.Group();head.position.set(0,1.2,1.3);bd.add(head);const hh=Ball(.6,0,0,.2,c,head);hh.scale.set(1,.8,1.1);[-1,1].forEach(sd=>{Ball(.1,sd*.25,.1,.85,"#5a4a70",head,{ol:0});Ball(.1,sd*.35,.5,-.05,c,head)});eyes(head,.28,.4,.25,1)}
 else if(kind==="croco"){const c="#4f9a3a";const b=Ball(.5,0,.4,0,c,bd);b.scale.set(1,.5,3);[[-.45,.8],[.45,.8],[-.45,-.6],[.45,-.6]].forEach(([x,z])=>leg(x,z,.3,.1,c));head=new T.Group();head.position.set(0,.4,1.5);bd.add(head);const sn=B(.6,.3,1.2,0,-.15,.5,c,head,{r:.12});eyes(head,.18,.22,.1,1);for(let i=0;i<5;i++)Cone(.08,.12,0,.6,-1+i*.45,"#3b7a2a",bd,{n:4,ol:.02});tail=new T.Group();tail.position.set(0,.4,-1.4);bd.add(tail);const tl=Cone(.3,1.6,0,0,-.8,c,tail,{n:8});tl.rotation.x=-Math.PI/2}
 else if(kind==="autruche"){const b=Ball(.6,0,1.9,0,"#2b2b2b",bd);b.scale.set(.9,.8,1.1);Ball(.35,0,2,-.6,"#ffffff",bd);[-.2,.2].forEach(x=>leg(x,0,1.5,.07,"#f1a5a5"));const nk=new T.Group();nk.position.set(0,2.2,.5);bd.add(nk);Cyl(.07,.1,1.2,0,0,0,"#f1a5a5",nk,{n:8});head=new T.Group();head.position.set(0,1.3,.05);nk.add(head);Ball(.18,0,0,0,"#f1a5a5",head);const bk=Cone(.07,.25,0,-.05,.2,"#ffb020",head,{n:6,ol:.02});bk.rotation.x=Math.PI/2;eyes(head,.1,.06,.13,.8)}
 else if(kind==="rhino"){const c="#8d939b";const b=Ball(1,0,1.4,0,c,bd);b.scale.set(.85,.75,1.3);[[-.45,.7],[.45,.7],[-.45,-.7],[.45,-.7]].forEach(([x,z])=>leg(x,z,.9,.26,c));head=new T.Group();head.position.set(0,1.4,1.3);bd.add(head);const hh=Ball(.5,0,0,.2,c,head);hh.scale.set(.9,.8,1.3);Cone(.13,.55,0,.25,.75,"#e8e2d4",head,{n:8}).rotation.x=.5;eyes(head,.3,.18,.3,1);[-1,1].forEach(sd=>Cone(.1,.2,sd*.25,.45,-.1,c,head,{n:6,ol:.02}))}
 else if(kind==="gazelle"){const c="#d9a066";const b=Ball(.5,0,1.25,0,c,bd);b.scale.set(.75,.75,1.3);Ball(.3,0,1.05,0,"#fff4e6",bd,{ol:0}).scale.set(1,.5,1.6);[[-.2,.4],[.2,.4],[-.2,-.4],[.2,-.4]].forEach(([x,z])=>leg(x,z,1,.06,c));head=new T.Group();head.position.set(0,1.75,.6);bd.add(head);Ball(.22,0,0,.08,c,head).scale.set(.9,.9,1.3);[-1,1].forEach(sd=>{const h=Cone(.04,.5,sd*.08,.25,-.05,"#3a2a2a",head,{n:6,ol:.01});h.rotation.x=-.4});eyes(head,.12,.08,.2,.7)}
 else if(kind==="flamant"){const c="#ff8fb1";const b=Ball(.45,0,1.6,0,c,bd);b.scale.set(.8,.75,1.2);leg(0,0,1.2,.04,c);const nk=new T.Group();nk.position.set(0,1.8,.3);bd.add(nk);Cyl(.05,.06,.9,0,0,0,c,nk,{n:8});head=new T.Group();head.position.set(0,1,.05);nk.add(head);Ball(.14,0,0,0,c,head);const bk=Cone(.05,.25,0,-.08,.18,"#2b2b2b",head,{n:6,ol:.02});bk.rotation.x=2.2;eyes(head,.08,.04,.1,.6)}
 else if(kind==="singe"){const c="#8b5a33";Ball(.38,0,.9,0,c,bd);const f=Ball(.25,0,.85,.22,"#e8c39e",bd,{ol:0});f.scale.set(1,1,.4);head=new T.Group();head.position.set(0,1.45,0);bd.add(head);Ball(.3,0,0,0,c,head);Ball(.18,0,-.05,.2,"#e8c39e",head,{ol:.02});[-1,1].forEach(sd=>Ball(.1,sd*.3,.05,0,"#e8c39e",head,{ol:.02}));eyes(head,.1,.06,.25,.7);
   [-1,1].forEach(sd=>{const a=new T.Group();a.position.set(sd*.3,1.1,0);bd.add(a);Cyl(.06,.06,.7,0,0,0,c,a,{ol:.02});a.rotation.z=sd*2.6;legs.push(a)});tail=new T.Group();tail.position.set(0,.8,-.3);bd.add(tail);const tt=Cyl(.04,.04,.8,0,0,-.3,c,tail,{ol:.02});tt.rotation.x=-1}
 g.userData={bd,legs,head,tail,kind};return g}
/* =====================================================================
   8. LE SAFARI PHOTO 3D : la jeep roule, on photographie les animaux (uy_safari)
   ===================================================================== */
const SAF=[{k:"lion",n:"Le lion",f:"Le lion est le roi de la savane. Il dort jusqu’à vingt heures par jour !"},{k:"elephant",n:"L’éléphant",f:"L’éléphant est le plus gros animal sur terre. Il boit avec sa trompe."},{k:"girafe",n:"La girafe",f:"La girafe est l’animal le plus grand du monde. Sa langue est toute bleue !"},{k:"zebre",n:"Le zèbre",f:"Chaque zèbre a des rayures différentes, comme nos empreintes de doigts."},{k:"hippo",n:"L’hippopotame",f:"L’hippopotame passe la journée dans l’eau pour se rafraîchir."},{k:"croco",n:"Le crocodile",f:"Le crocodile reste immobile au soleil pour se réchauffer."},{k:"autruche",n:"L’autruche",f:"L’autruche est le plus grand oiseau. Elle ne vole pas, mais elle court très vite !"},{k:"rhino",n:"Le rhinocéros",f:"Le rhinocéros a une ou deux cornes sur le nez. Il aime se rouler dans la boue."},{k:"gazelle",n:"La gazelle",f:"La gazelle saute très haut et court très vite pour échapper au lion."},{k:"flamant",n:"Le flamant rose",f:"Le flamant rose dort sur une seule patte. Il est rose grâce à ce qu’il mange !"},{k:"singe",n:"Le singe",f:"Le singe grimpe aux arbres et adore les fruits."}];
function safari(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";
 const K=kit(T,W,{fov:55,sky1:"#ffb86b",sky2:"#fff0cf",groundLight:"#c99a5a",shadowSize:30});const {S,C,B,Ball,Cyl,Cone,mesh}=K;S.fog=new T.Fog("#fff0cf",60,160);const anim=[];
 const gr=mesh(new T.CircleGeometry(200,60),"#d8b46a",0,-.01,0,S,{cast:false});gr.rotation.x=-Math.PI/2;
 for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,r=8+Math.random()*80;const p=mesh(new T.CircleGeometry(2+Math.random()*4,12),"#b9c45a",Math.cos(a)*r,.0,Math.sin(a)*r,S,{cast:false});p.rotation.x=-Math.PI/2}
 // piste en boucle
 const P=[[0,0],[35,-10],[55,15],[40,45],[5,50],[-30,40],[-45,10],[-25,-15]].map(([x,z])=>new T.Vector3(x,0,z));const curve=new T.CatmullRomCurve3(P,true);const L=curve.getLength();
 {const N=300,pos=[],idx=[];for(let i=0;i<=N;i++){const u=i/N%1,p=curve.getPointAt(u),t=curve.getTangentAt(u),n=new T.Vector3(-t.z,0,t.x);pos.push(p.x+n.x*2.2,.02,p.z+n.z*2.2,p.x-n.x*2.2,.02,p.z-n.z*2.2);if(i<N){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshToonMaterial({color:"#c49a5a",side:T.DoubleSide}));m.receiveShadow=true;S.add(m)}
 // décor
 for(let i=0;i<45;i++){const a=Math.random()*Math.PI*2,r=10+Math.random()*90,x=Math.cos(a)*r,z=Math.sin(a)*r+20;let ok=true;for(let j=0;j<60;j++){const p=curve.getPointAt(j/60);if((p.x-x)**2+(p.z-z)**2<36){ok=false;break}}if(ok)K.tree(x,z,.9+Math.random()*.6,["baobab","rond","palmier","baobab"][i%4])}
 [[-120,-60,45],[0,-130,60],[130,-40,50],[150,110,55]].forEach(([x,z,r])=>{const m=mesh(K.sph(r,18),"#c9a26a",x,-r*.55,z,S,{cast:false});m.scale.y=.45});for(let i=0;i<6;i++)K.cloud(-60+i*24,24,-80,2.5,anim);
 const pond=mesh(new T.CircleGeometry(7,40),new T.MeshPhongMaterial({color:"#4fb3d9",shininess:90}),15,.04,22,S,{cast:false});pond.rotation.x=-Math.PI/2;pond.scale.set(1.4,1,1);
 // les animaux
 const extra=[];
 const spots={lion:[22,-14],elephant:[52,-4],girafe:[62,30],zebre:[48,52],hippo:[15,22],croco:[6,26],autruche:[-12,58],rhino:[-40,48],gazelle:[-55,20],flamant:[22,18],singe:[-35,-20]};
 const beasts=SAF.map(a=>{const g=animal3d(K,a.k);const [x,z]=spots[a.k];g.position.set(x,a.k==="hippo"?-.6:0,z);g.rotation.y=Math.atan2(25-x,15-z);S.add(g);g.userData.info=a;g.userData.home=[x,z];g.userData.ph=Math.random()*6;
   if(a.k==="singe"){K.tree(x,z,1.4,"rond");g.position.y=2.6}if(a.k==="zebre"||a.k==="gazelle"){[1,2].forEach(n=>{const g2=animal3d(K,a.k);g2.position.set(x+n*2.2,0,z+n*1.3);g2.rotation.y=g.rotation.y+.3;g2.userData.info=a;g2.userData.home=[x+n*2.2,z+n*1.3];g2.userData.ph=n;S.add(g2);extra.push(g2)})}
   return g});
 // la jeep
 const jeep=new T.Group();S.add(jeep);B(2.2,.9,3.6,0,.5,0,"#e9c46a",jeep,{r:.25});B(2,.7,1.6,0,1.4,-.4,"#e9c46a",jeep,{r:.15});B(1.8,.5,.08,0,1.55,.45,"#bfe9ff",jeep,{r:.04,ol:0});B(2.3,.12,.5,0,.95,1.9,"#555",jeep,{r:.04});
 const jw=[];[[-1.1,1.1],[1.1,1.1],[-1.1,-1.1],[1.1,-1.1]].forEach(([x,z])=>{const w=K.mesh(K.cylG(.45,.45,.4,16),"#2b2b2b",x,.45,z,jeep,{ol:.04});w.rotation.z=Math.PI/2;jw.push(w)});
 const yo=K.kid({},jeep);yo.position.set(-.45,.9,-.3);yo.scale.setScalar(.8);const hat=Cyl(.5,.5,.06,0,1.95,0,"#f2d48b",yo,{n:20});Cyl(.3,.32,.25,0,1.98,0,"#f2d48b",yo,{n:20});const cam=B(.3,.22,.18,.35,1.25,.3,"#3a2a3f",yo,{r:.05});
 // interface
 let got=new Set(ctx.get("uy_safari",[]));let s=0,v=5,run=true,flash=0,camOff=new T.Vector3(0,7,-12),look=null,lastSaid="";
 const ui=el(`<div class="j3ui"><div class="j3hud"><span class="j3pill" id="sN">📷 ${got.size}/${SAF.length}</span><button class="j3b" id="sP">⏸️</button><button class="j3b" id="sA">📒 Mon album</button></div><div id="sFl" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .4s"></div><div class="j3big" id="sBig"></div></div>`);W.appendChild(ui);const $u=q=>ui.querySelector(q);
 $u("#sP").onclick=()=>{run=!run;$u("#sP").textContent=run?"⏸️":"▶️";ctx.say(run?"La jeep repart !":"La jeep s’arrête. Regarde bien autour de toi !")};
 const albumUI=()=>{const p=el(`<div class="j3panel"><h2>📒 Mon album photo du safari</h2><div class="j3row">${SAF.map(a=>`<div class="j3card" style="opacity:${got.has(a.k)?1:.35};cursor:default">${got.has(a.k)?(ctx.img(AN_E[a.k])?`<img src="${ctx.img(AN_E[a.k])}">`:`<span class="e">${AN_E[a.k]}</span>`):`<span class="e">❔</span>`}${got.has(a.k)?a.n:"???"}</div>`).join("")}</div><div class="j3row"><button class="j3b" id="aX">✖ Fermer</button></div></div>`);ui.appendChild(p);p.querySelector("#aX").onclick=()=>p.remove();ctx.say("Ton album : tu as photographié "+got.size+" animaux sur "+SAF.length+".")};
 $u("#sA").onclick=albumUI;
 const photo=g=>{const a=g.userData.info;$u("#sFl").style.opacity=1;setTimeout(()=>$u("#sFl").style.opacity=0,120);sfx.pop();g.userData.happy=1.2;
  const fresh=!got.has(a.k);got.add(a.k);ctx.set("uy_safari",[...got]);$u("#sN").textContent="📷 "+got.size+"/"+SAF.length;
  const big=el(`<div class="j3panel" style="top:auto;bottom:16px;transform:translateX(-50%)"><h2>📸 ${a.n}</h2><p>${a.f}</p></div>`);ui.appendChild(big);setTimeout(()=>big.remove(),5000);
  ctx.say((fresh?"Clic ! Nouvelle photo ! ":"Clic ! ")+a.n+". "+a.f);if(fresh){ctx.star(1);if(got.size===SAF.length)setTimeout(()=>{sfx.win();ctx.star(3);ctx.say("Bravo ! Tu as photographié tous les animaux du safari !")},4500)}};
 const ray=new T.Raycaster(),v2=new T.Vector2(),ce=K.R.domElement;let dn=null;
 ce.addEventListener("pointerdown",e=>{dn=[e.clientX,e.clientY]});ce.addEventListener("pointerup",e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>10)return;const r=ce.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);const hit=ray.intersectObjects(beasts.concat(extra),true)[0];if(!hit)return;let o=hit.object;while(o&&!o.userData.info)o=o.parent;if(o)photo(o)});
 ctx.say("C’est parti pour le safari ! La jeep roule dans la savane. Quand tu vois un animal, touche-le pour le prendre en photo !");
 const cp=new T.Vector3(),cl=new T.Vector3();let first=true;
 K.loop((dt,t)=>{anim.forEach(f=>f(t));if(run){s=(s+v*dt)%L}const u=s/L,p=curve.getPointAt(u),tg=curve.getTangentAt(u);jeep.position.copy(p);jeep.rotation.y=Math.atan2(tg.x,tg.z);jw.forEach(w=>w.rotation.x+=run?v*dt*2:0);jeep.position.y=run?Math.abs(Math.sin(t*9))*.05:0;
  // annonce l'animal proche
  let near=null,dm=22;beasts.forEach(g=>{const d=g.position.distanceTo(jeep.position);if(d<dm){dm=d;near=g}});if(near&&near.userData.info.k!==lastSaid&&!got.has(near.userData.info.k)){lastSaid=near.userData.info.k;ctx.say("Regarde ! Un animal ! Touche-le pour la photo !")}
  beasts.concat(extra).forEach(g=>{const U=g.userData,ph=U.ph;if(U.head)U.head.rotation.x=Math.sin(t*1.5+ph)*.12;if(U.tail)U.tail.rotation.z=Math.sin(t*3+ph)*.4;if(U.happy>0){U.happy-=dt;U.bd.position.y=Math.abs(Math.sin(U.happy*8))*.4}
   if(U.kind==="zebre"||U.kind==="gazelle"||U.kind==="autruche"){const a=t*.15+ph;g.position.x=U.home[0]+Math.sin(a)*2.5;g.position.z=U.home[1]+Math.cos(a*.8)*2;U.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*6+i*Math.PI)*.4)}});
  const want=jeep.position.clone().add(new T.Vector3(-tg.x*12+tg.z*4,7,-tg.z*12-tg.x*4)),lk=jeep.position.clone().addScaledVector(tg,8);if(first){cp.copy(want);cl.copy(lk);first=false}const k=1-Math.pow(.02,dt);cp.lerp(want,k);cl.lerp(lk,k);C.position.copy(cp);C.lookAt(cl);
  K.sun.position.set(jeep.position.x+14,26,jeep.position.z+18);K.sun.target.position.copy(jeep.position)});
}
const AN_E={lion:"🦁",elephant:"🐘",girafe:"🦒",zebre:"🦓",hippo:"🦛",croco:"🐊",autruche:"🐦",rhino:"🦏",gazelle:"🦌",flamant:"🦩",singe:"🐒"};

/* =====================================================================
   9. MON DESSIN PREND VIE : le dessin de l'atelier saute, danse et vole en 3D
   ===================================================================== */
function vivant(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";const src=ctx.drawing;
 if(!src){W.innerHTML=`<div class="mload">🖍️ Fais d’abord un dessin dans l’atelier dessin !</div>`;ctx.say("Fais d’abord un dessin dans l’atelier dessin, puis appuie sur « Fais vivre mon dessin » !");return}
 const K=kit(T,W,{fov:45,shadowSize:16});const {S,C,mesh}=K;S.fog=new T.Fog("#d8f1ff",40,110);const anim=[];
 const decors={pre:{sky:["#7cc8ff","#d8f1ff"],gr:"#7ed957"},plage:{sky:["#5fc0ff","#e0f6ff"],gr:"#f2d48b"},espace:{sky:["#0b1033","#2a2f6b"],gr:"#6b6f8a"}};
 const gr=mesh(new T.CircleGeometry(80,48),"#7ed957",0,-.01,0,S,{cast:false});gr.rotation.x=-Math.PI/2;
 const deco=new T.Group();S.add(deco);
 const setDeco=k=>{deco.clear();const d=decors[k];K.sky(d.sky[0],d.sky[1]);gr.material=K.mat(d.gr);S.fog.color.set(d.sky[1]);
  if(k==="pre"){for(let i=0;i<10;i++){const a=i/10*Math.PI*2;K.tree(Math.cos(a)*(14+(i%3)*4),Math.sin(a)*(14+(i%3)*4)-6,1,["rond","sapin","rose"][i%3],deco)}for(let i=0;i<4;i++)K.cloud(-20+i*14,14,-25,1.6)}
  if(k==="plage"){const sea=mesh(new T.PlaneGeometry(200,60),new T.MeshPhongMaterial({color:"#29b6f6",shininess:90}),0,.02,-40,deco,{cast:false});sea.rotation.x=-Math.PI/2;for(let i=0;i<5;i++)K.tree(-14+i*7,-6-(i%2)*3,1,"palmier",deco)}
  if(k==="espace"){for(let i=0;i<150;i++)mesh(K.sph(.12,6),new T.MeshBasicMaterial({color:"#fff8c0"}),(Math.random()-.5)*120,8+Math.random()*40,-30-Math.random()*40,deco,{cast:false});mesh(K.sph(5,24),"#ff9a6b",-22,18,-45,deco,{cast:false});const ring=mesh(K.geo("ring",()=>new T.TorusGeometry(7.5,.5,6,40)),"#ffd8a8",-22,18,-45,deco,{cast:false});ring.rotation.x=1.2}};
 setDeco("pre");
 // le dessin devient un personnage
 const tl=new T.TextureLoader();const tex=tl.load(src);tex.colorSpace=T.SRGBColorSpace;const ar=ctx.drawingAR||1;
 const crew=[];const addOne=(x,z)=>{const g=new T.Group();g.position.set(x,0,z);S.add(g);const h=2.6,w=h*ar;const pl=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,alphaTest:.05}));pl.position.y=h/2;g.add(pl);
  const sh=mesh(new T.CircleGeometry(w*.4,24),new T.MeshBasicMaterial({color:"#000",transparent:true,opacity:.18}),0,.02,0,g,{cast:false});sh.rotation.x=-Math.PI/2;g.userData={pl,sh,ph:Math.random()*6,h};crew.push(g);return g};
 addOne(0,0);
 let mode="saute",mt=0;
 const ui=el(`<div class="j3ui"><div class="j3hud"><button class="j3b on" data-m="saute">🦘 Saute</button><button class="j3b" data-m="danse">💃 Danse</button><button class="j3b" data-m="vole">🕊️ Vole</button><button class="j3b" data-m="marche">🚶 Marche</button><button class="j3b" data-m="tourne">🌀 Tourne</button></div>
  <div class="j3pal" style="gap:8px"><button class="j3b" id="vC">➕ Un copain</button><button class="j3b" data-d="pre">🌳 Prairie</button><button class="j3b" data-d="plage">🏖️ Plage</button><button class="j3b" data-d="espace">🚀 Espace</button></div></div>`);W.appendChild(ui);
 ui.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;mt=0;ui.querySelectorAll("[data-m]").forEach(x=>x.classList.toggle("on",x===b));sfx.pop();ctx.say({saute:"Hop hop hop !",danse:"On danse !",vole:"Il s’envole !",marche:"Il se promène !",tourne:"Ça tourne !"}[mode])});
 ui.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{setDeco(b.dataset.d);ctx.say({pre:"Dans la prairie !",plage:"À la plage !",espace:"Dans l’espace !"}[b.dataset.d])});
 ui.querySelector("#vC").onclick=()=>{if(crew.length>=7)return ctx.say("Ils sont déjà nombreux !");const n=crew.length;addOne((n%2?1:-1)*Math.ceil(n/2)*3.2,-(n%3)*1.5);sfx.star();ctx.say("Un nouveau copain !")};
 K.R.domElement.addEventListener("pointerdown",()=>{crew.forEach(g=>g.userData.boing=1);sfx.boost()});
 ctx.say("Ton dessin prend vie ! Choisis ce qu’il fait : sauter, danser, voler, marcher ou tourner.");
 C.position.set(0,4,13);C.lookAt(0,2,0);
 K.loop((dt,t)=>{anim.forEach(f=>f(t));mt+=dt;
  crew.forEach((g,i)=>{const U=g.userData,ph=U.ph,pl=U.pl;let y=0,sx=1,sy=1,rz=0,ry=Math.sin(t*.5+ph)*.25;
   if(mode==="saute"){const j=Math.abs(Math.sin(t*3+ph));y=j*2;const sq=j<.15?1-(.15-j)*2:1;sy=sq;sx=2-sq}
   else if(mode==="danse"){rz=Math.sin(t*5+ph)*.35;y=Math.abs(Math.sin(t*5+ph))*.4;sx=1+Math.sin(t*10+ph)*.06}
   else if(mode==="vole"){y=3+Math.sin(t*1.5+ph)*1.2;rz=Math.sin(t*1.5+ph)*.2;g.position.x+=Math.sin(t*.6+ph)*dt*2}
   else if(mode==="marche"){const a=t*.4+ph;g.position.x=Math.sin(a)*6;g.position.z=Math.cos(a)*3-1;ry=Math.cos(a)>0?0:Math.PI;y=Math.abs(Math.sin(t*8+ph))*.25;rz=Math.sin(t*8+ph)*.08}
   else if(mode==="tourne"){ry=t*4+ph;y=.3+Math.sin(t*2)*.3}
   if(U.boing>0){U.boing-=dt*2;sy*=1+Math.sin(U.boing*12)*.2*U.boing}
   pl.position.y=U.h/2*sy+y;pl.scale.set(sx,sy,1);pl.rotation.set(0,ry,rz);U.sh.scale.setScalar(Math.max(.3,1-y*.15))});
 });
}

/* =====================================================================
   10. LA BOUTIQUE DU MARCHÉ : payer avec des pièces, rendre la monnaie (maths)
   ===================================================================== */
const MAR_IT=[["🍎","la pomme","#ff4d4d"],["🍌","la banane","#ffd23f"],["🥖","le pain","#d9a066"],["🍉","la pastèque","#51cf66"],["🥕","la carotte","#ff8c1a"],["🍊","l’orange","#ff9a1f"],["🧃","le jus","#9b5de5"],["🍪","le biscuit","#c98a4b"],["🥛","le lait","#ffffff"],["🍓","les fraises","#ff3b5c"]];
const MAR_LV=[{n:"Niveau 1 : je compte les pièces de 1 €",coins:[1],max:5},{n:"Niveau 2 : pièces de 1 € et 2 €",coins:[1,2],max:10},{n:"Niveau 3 : deux articles, j’additionne",coins:[1,2,5],max:15,two:true},{n:"Niveau 4 : je rends la monnaie",change:true,max:9}];
function marche(ctx){addCss();const T=window.T3,W=ctx.W;W.style.position="relative";let lv=null;
 const K=kit(T,W,{fov:40,sky1:"#ffd6a5",sky2:"#fff6e0",groundLight:"#e8c98a",shadowSize:10});const {S,C,B,Ball,Cyl,Cone,mesh}=K;
 const gr=mesh(new T.CircleGeometry(60,40),"#e8d5b0",0,-.01,0,S,{cast:false});gr.rotation.x=-Math.PI/2;
 // l'étal du marché
 B(7,1.1,2.2,0,0,0,"#c98a4b",S,{r:.1});B(7.2,.12,2.4,0,1.1,0,"#a86b3c",S,{r:.04});[-3.3,3.3].forEach(x=>[-1,1].forEach(z=>Cyl(.08,.08,3.6,x,0,z,"#8b5a33",S)));
 for(let i=0;i<7;i++){const st=B(1.05,.12,2.8,-3.15+i*1.05,3.6,0,i%2?"#ffffff":"#ff5a5a",S,{r:.04});st.rotation.x=.25}
 for(let i=0;i<14;i++)K.tree((i%2?1:-1)*(10+(i%4)*3),-6-Math.floor(i/2)*2.5,.9,["rond","palmier","baobab"][i%3]);
 const seller=K.kid({skin:"#6b3f24",shirt:"#2a9d8f",hair:"tresses"});seller.position.set(0,0,-1.8);seller.scale.setScalar(1.25);
 const shelf=new T.Group();S.add(shelf);
 const drawShelf=items=>{shelf.clear();items.forEach((it,i)=>{const g=new T.Group();g.position.set(-2.4+i*(4.8/Math.max(1,items.length-1||1)),1.25,.2);if(items.length===1)g.position.x=-1.5;shelf.add(g);
   const c=MAR_IT[it.i][2];const b=Ball(.38,0,.4,0,c,g);if(it.i===2){b.scale.set(1.6,.6,.6)}if(it.i===3){b.scale.set(1.4,1,1)}
   const cv=document.createElement("canvas");cv.width=480;cv.height=240;const g2=cv.getContext("2d");g2.scale(3,3);g2.fillStyle="#fff";g2.strokeStyle="#3a2a3f";g2.lineWidth=6;g2.beginPath();g2.roundRect(4,4,152,72,18);g2.fill();g2.stroke();g2.fillStyle="#3a2a3f";g2.font="bold 50px 'Baloo 2',sans-serif";g2.textAlign="center";g2.textBaseline="middle";g2.fillText(it.p+" €",80,44);
   const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:t}));sp.scale.set(1.3,.65,1);sp.position.set(0,-.62,1.35);g.add(sp)})};
 const tray=new T.Group();tray.position.set(0,1.18,1.3);S.add(tray);
 const coin3d=v=>{const g=new T.Group();if(v>=5){const n=B(.9,.04,.5,0,0,0,v===5?"#9ad0ff":"#ff9ec7",g,{r:.03,ol:.02})}else{K.mesh(K.cylG(v===2?.27:.22,v===2?.27:.22,.06,24),v===2?"#d9d9d9":"#e0b84a",0,0,0,g,{ol:.02});K.mesh(K.cylG(v===2?.17:.14,v===2?.17:.14,.07,24),v===2?"#e0b84a":"#d9d9d9",0,0,0,g,{ol:0})}return g};
 C.position.set(0,4.2,8.5);C.lookAt(0,1.6,0);
 const ui=el(`<div class="j3ui"><div class="j3hud"><span class="j3pill" id="mQ">🛒 Le marché</span><span class="j3pill" id="mS">⭐ 0</span></div><div class="j3pal" id="mP" style="display:none"></div><div class="j3panel" id="mM"></div></div>`);W.appendChild(ui);const $u=q=>ui.querySelector(q);
 let score=0,want=0,paid=[],task=null;
 const coinBtn=v=>`<button class="j3sw" data-v="${v}" style="width:${v>=5?96:70}px;height:70px;border-radius:${v>=5?"14px":"50%"};background:${v===1?"radial-gradient(#ffe08a,#e0b84a)":v===2?"radial-gradient(#e0b84a 45%,#d9d9d9 46%)":v===5?"#9ad0ff":"#ff9ec7"};font-size:24px;font-weight:800">${v} €</button>`;
 const menu=()=>{$u("#mP").style.display="none";const m=$u("#mM");m.style.display="";m.innerHTML=`<h2>🛒 La boutique du marché</h2><p>Achète des fruits et paie avec les bonnes pièces !</p><div class="j3row">${MAR_LV.map((l,i)=>`<button class="j3b" data-l="${i}">${l.n}</button>`).join("")}</div>`;
  m.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lv=MAR_LV[+b.dataset.l];m.style.display="none";next()});ctx.say("La boutique du marché ! Choisis un niveau.")};
 const next=()=>{paid=[];tray.clear();const r=n=>1+Math.floor(Math.random()*n);
  if(lv.change){const it={i:Math.floor(Math.random()*MAR_IT.length),p:r(lv.max)};const note=it.p<5?5:10;task={items:[it],note,change:note-it.p};drawShelf([it]);
   $u("#mQ").textContent=`🎯 Tu paies ${note} €. Combien je te rends ?`;const opts=new Set([task.change]);while(opts.size<3)opts.add(Math.max(0,task.change+(Math.floor(Math.random()*5)-2)));
   const pal=$u("#mP");pal.style.display="";pal.innerHTML=[...opts].sort(()=>Math.random()-.5).map(o=>`<button class="j3b" data-c="${o}" style="font-size:28px">${o} €</button>`).join("");const nb=coin3d(note);tray.add(nb);
   pal.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const o=+b.dataset.c;if(o===task.change){good()}else{sfx.bad();ctx.say("Non. "+MAR_IT[it.i][1]+" coûte "+it.p+" euros. Tu donnes "+note+" euros. Compte bien !")}});
   ctx.say(MAR_IT[it.i][1]+" coûte "+it.p+" euros. Tu donnes un billet de "+note+" euros. Combien la marchande doit te rendre ?");return}
  const items=lv.two?[{i:Math.floor(Math.random()*MAR_IT.length),p:r(7)},{i:Math.floor(Math.random()*MAR_IT.length),p:r(7)}]:[{i:Math.floor(Math.random()*MAR_IT.length),p:r(lv.max)}];if(lv.two&&items[0].i===items[1].i)items[1].i=(items[1].i+1)%MAR_IT.length;
  want=items.reduce((a,b)=>a+b.p,0);drawShelf(items);task={items};
  $u("#mQ").textContent=lv.two?`🎯 ${items[0].p} € + ${items[1].p} € = ?`:`🎯 Paie ${want} €`;
  const pal=$u("#mP");pal.style.display="";pal.innerHTML=lv.coins.map(coinBtn).join("")+`<button class="j3b" id="mU">↩️</button><button class="j3b" id="mOk" style="background:#51cf66;color:#fff">✅ Payer</button><span class="j3pill" id="mT">0 €</span>`;
  pal.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const v=+b.dataset.v;paid.push(v);const c=coin3d(v);c.position.set(-1.5+(paid.length%8)*.45,1.5,Math.floor(paid.length/8)*.5);c.userData.fall=1;tray.add(c);sfx.place();const tot=paid.reduce((a,b)=>a+b,0);$u("#mT").textContent=tot+" €";ctx.say(String(tot))});
  $u("#mU").onclick=()=>{paid.pop();if(tray.children.length)tray.remove(tray.children[tray.children.length-1]);$u("#mT").textContent=paid.reduce((a,b)=>a+b,0)+" €"};
  $u("#mOk").onclick=()=>{const tot=paid.reduce((a,b)=>a+b,0);if(tot===want)good();else{sfx.bad();ctx.say(tot<want?"Il manque de l’argent. Il faut "+want+" euros, tu as mis "+tot+".":"C’est trop ! Il faut "+want+" euros, tu as mis "+tot+".")}};
  ctx.say(lv.two?MAR_IT[items[0].i][1]+" coûte "+items[0].p+" euros, et "+MAR_IT[items[1].i][1]+" coûte "+items[1].p+" euros. Combien ça fait en tout ? Paie la marchande !":MAR_IT[items[0].i][1]+" coûte "+want+" euros. Donne les bonnes pièces à la marchande !")};
 const good=()=>{score++;$u("#mS").textContent="⭐ "+score;sfx.win();seller.userData.armR.rotation.z=2.5;setTimeout(()=>seller.userData.armR.rotation.z=0,1200);if(score%3===0)ctx.star(1);ctx.say(["Merci ! C’est parfait !","Bravo, le compte est bon !","Super ! Tu sais bien compter !"][score%3],()=>{if(alive(W)&&(score%8)!==0)next();else if(alive(W)){ctx.star(2);ctx.say("Bravo ! Tu es un super marchand !");menu()}})};
 menu();
 K.loop((dt,t)=>{seller.userData.head.rotation.y=Math.sin(t*.8)*.25;tray.children.forEach(c=>{if(c.userData.fall>0){c.userData.fall-=dt*3;c.position.y=Math.max(0,c.userData.fall*1.5)}});shelf.children.forEach((g,i)=>g.children[0]&&(g.children[0].position.y=.4+Math.sin(t*2+i)*.05))});
}

return {kart,cubes,animal,bulles,potager,parc,course,safari,vivant,marche,kit};
})();
