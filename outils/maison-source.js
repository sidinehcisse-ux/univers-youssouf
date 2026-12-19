/*MAISON-START*/
/* ===== La maison de Youssouf en 3D : deux étages, jardin potager, balcon ===== */
const MROOMS=[
 {id:"hall",n:"Le hall d’entrée",e:"🚪",t:"Le hall, c’est l’entrée de la maison. On enlève ses chaussures et on accroche son manteau. L’escalier monte au premier étage.",go:()=>go(home),b:"🏠 Retour à l’accueil"},
 {id:"salon",n:"Le salon ouvert",e:"🛋️",t:"Le salon est ouvert sur la cuisine : c’est là qu’on se retrouve en famille. Et ici, il y a le studio magique pour discuter avec le Hibou !",go:()=>go(studio),b:"🎭 Parler avec le Hibou"},
 {id:"cuisine",n:"La cuisine américaine",e:"🍳",t:"Une cuisine américaine, c’est une cuisine ouverte sur le salon, avec un comptoir. On y prépare de bons petits plats !",go:()=>go(cuisine),b:"👩‍🍳 Cuisiner une recette"},
 {id:"sdb",n:"La salle de bain",e:"🛁",t:"Dans la salle de bain, on se lave les mains, on prend son bain et on se brosse les dents matin et soir.",go:()=>go(corps),b:"🧍 Découvrir mon corps"},
 {id:"jardin",n:"Le jardin potager",e:"🥕",t:"Dans le potager, on plante des graines. On arrose, et ça pousse : des tomates, des carottes, des salades !",go:()=>go(potager3d),b:"🌱 Cultiver mon potager"},
 {id:"balcon",n:"Le balcon",e:"🌙",t:"Du balcon, on regarde le ciel. Le soir, on voit la Lune et les étoiles !",go:()=>go(espace),b:"🚀 Voyager dans l’espace"},
 {id:"jeux",n:"L’espace de jeux",e:"🎮",t:"Au premier étage, voici l’espace de jeux, avec les ballons, le petit toboggan et les jouets.",go:()=>go(jeux),b:"🎮 Jouer"},
 {id:"detente",n:"L’espace détente",e:"🌙",t:"L’espace détente, pour se reposer sur les gros coussins et écouter une histoire tout doucement.",go:()=>go(contes),b:"📖 Écouter une histoire"},
 {id:"apprendre",n:"L’espace pour apprendre",e:"📚",t:"Ici, il y a un bureau, des livres et un tableau. C’est l’endroit pour apprendre et réfléchir.",go:()=>go(ecole),b:"🏫 Aller à l’école"},
 {id:"dessin",n:"L’espace de dessin",e:"🎨",t:"L’espace de dessin, avec le chevalet, les crayons et la peinture. Laisse parler ton imagination !",go:()=>go(dessin),b:"🖍️ Dessiner"}];
function maison(){title("La maison de Youssouf");document.body.classList.add("nodock");
  view.innerHTML=`<div class="mwrap" id="mw"><div class="mload" id="ml">🏠 La maison se construit…</div>
   <div class="mtop"><button class="btn alt" id="mtoit">🚪 Ouvrir la maison</button><button class="btn alt" id="metg">⬆️ Étage</button><button class="btn alt" id="mvue">🏡 Le jardin</button></div>
   <div class="mcard" id="mc" hidden><div class="mct"><span class="em" id="mce"></span><b id="mcn"></b></div><p id="mcx"></p><div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn" id="mgo"></button><button class="btn alt" id="mclose">✖</button></div></div></div>
   <p class="lead" style="text-align:center;margin-top:8px">👆 Fais glisser pour tourner autour de la maison · ouvre-la et touche une pièce pour y entrer</p>`;
  say("Bienvenue dans la maison de Youssouf ! Fais tourner la maison avec ton doigt, et touche une pièce pour la visiter.");
  loadScript("three-lite.js").then(()=>{if(!$("#mw"))return;$("#ml").remove();maisonRun()}).catch(()=>{$("#ml").textContent="😕 La maison 3D ne peut pas s’afficher sur cet appareil."})}
/* ===== Maison de Youssouf 3D, style dessin animé (toon + contours) =====
   maison3D(T, W, style, opts) → {open(bool), floor(n), focus(id), dispose(), pickAt(x,y)}
   styles : "poupee" (maison de poupée), "savane" (maison sahélienne), "ile" (île volante) */
function maison3D(T,W,style,opts){
 opts=opts||{};
 const w=W.clientWidth,h=W.clientHeight;
 const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:!!opts.shot});
 R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 R.outputColorSpace=T.SRGBColorSpace;W.prepend(R.domElement);R.domElement.className="mcan";
 const S=new T.Scene(),C=new T.PerspectiveCamera(40,w/h,.1,400);
 const ST={
  poupee:{sky:["#7cc8ff","#d8f1ff"],ground:"#7ed957",wall:"#fff3dc",wall2:"#ffe0b3",trim:"#ffffff",roof:"#e5573f",roof2:"#c8432f",door:"#3d8bfd",shut:"#3d8bfd",fog:"#cfeeff"},
  savane:{sky:["#ffb86b","#ffe9c4"],ground:"#e8c98a",wall:"#e9a15f",wall2:"#f3c08a",trim:"#b4532a",roof:"#c96b3c",roof2:"#9c4a26",door:"#1f6fb2",shut:"#2a9d8f",fog:"#ffe2b8"},
  ile:{sky:["#6a8dff","#ffd6f0"],ground:"#78d66a",wall:"#fdf7ff",wall2:"#e9dcff",trim:"#ffffff",roof:"#7b5cff",roof2:"#5a3fd6",door:"#ff7a59",shut:"#ff7a59",fog:"#e6dcff"}}[style];
 // ciel en dégradé
 {const cv=document.createElement("canvas");cv.width=4;cv.height=256;const g=cv.getContext("2d"),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,ST.sky[0]);gr.addColorStop(1,ST.sky[1]);g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;S.background=t}
 S.fog=new T.Fog(ST.fog,50,110);
 // lumières : ciel + soleil qui fait des ombres douces
 S.add(new T.HemisphereLight("#ffffff",style==="savane"?"#c99a5a":"#6fb45a",1.35));
 const sun=new T.DirectionalLight(style==="savane"?"#fff0d0":"#ffffff",2.1);sun.position.set(14,26,18);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun);
 // ---------- boîte à outils dessin animé ----------
 const grad=(()=>{const t=new T.DataTexture(new Uint8Array([110,185,255]),3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
 const MC={},mat=c=>MC[c]||(MC[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
 const OLM=new T.MeshBasicMaterial({color:"#3a2a3f",side:T.BackSide});
 const GC={};const geo=(k,f)=>GC[k]||(GC[k]=f());
 const rbox=(w,h,d,r)=>geo("rb"+[w,h,d,r],()=>{r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const b=r*.6,iw=w-2*b,ih=h-2*b,rr=Math.max(.001,r-b),s=new T.Shape();const x=-iw/2,y=-ih/2;
   s.moveTo(x+rr,y);s.lineTo(x+iw-rr,y);s.quadraticCurveTo(x+iw,y,x+iw,y+rr);s.lineTo(x+iw,y+ih-rr);s.quadraticCurveTo(x+iw,y+ih,x+iw-rr,y+ih);s.lineTo(x+rr,y+ih);s.quadraticCurveTo(x,y+ih,x,y+ih-rr);s.lineTo(x,y+rr);s.quadraticCurveTo(x,y,x+rr,y);
   const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:4});g.center();return g});
 const sph=(r,d)=>geo("s"+r+d,()=>new T.SphereGeometry(r,d||18,Math.round((d||18)*.7)));
 const cylG=(r1,r2,hh,n)=>geo("c"+[r1,r2,hh,n],()=>new T.CylinderGeometry(r1,r2,hh,n||16));
 const coneG=(r,hh,n)=>geo("k"+[r,hh,n],()=>new T.ConeGeometry(r,hh,n||16));
 const pick=[];
 function mesh(g,c,x,y,z,par,o){o=o||{};const m=new T.Mesh(g,typeof c==="string"?mat(c):c);m.position.set(x,y,z);m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;
   if(o.ol){if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,sx=bb.max.x-bb.min.x,sy=bb.max.y-bb.min.y,sz=bb.max.z-bb.min.z;const l=new T.Mesh(g,OLM);l.scale.set(1+o.ol/Math.max(sx,.01),1+o.ol/Math.max(sy,.01),1+o.ol/Math.max(sz,.01));l.castShadow=false;l.receiveShadow=false;l.userData.ol=1;m.add(l)}
   if(o.room){m.userData.room=o.room;pick.push(m)}(par||S).add(m);return m}
 const OL=.06;
 const B=(w,h,d,x,y,z,c,par,o)=>mesh(rbox(w,h,d,(o&&o.r)??Math.min(.08,w/4,h/4,d/4)),c,x,y+h/2,z,par,Object.assign({ol:OL},o));// boîte posée sur y
 const Ball=(r,x,y,z,c,par,o)=>mesh(sph(r),c,x,y,z,par,Object.assign({ol:OL},o));
 const Cyl=(r1,r2,hh,x,y,z,c,par,o)=>mesh(cylG(r1,r2,hh,o&&o.n),c,x,y+hh/2,z,par,Object.assign({ol:OL},o));
 const Cone=(r,hh,x,y,z,c,par,o)=>mesh(coneG(r,hh,o&&o.n),c,x,y+hh/2,z,par,Object.assign({ol:OL},o));
 const anim=[];
 const beam=(x1,y1,z1,x2,y2,z2,r,c,par)=>{const a=new T.Vector3(x1,y1,z1),b=new T.Vector3(x2,y2,z2),d=b.clone().sub(a),L=d.length();const m=mesh(cylG(r,r,L,10),c,0,0,0,par,{ol:.04});m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
 // ---------- décor : arbres, fleurs, nuages, animaux ----------
 const tree=(x,z,s,kind,par)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);(par||S).add(g);
  if(kind==="sapin"){Cyl(.18,.26,1,0,0,0,"#7a4a2a",g);[[1.5,1.6,.8],[1.2,1.4,1.7],[.85,1.2,2.5]].forEach(([r,hh,y],i)=>Cone(r,hh,0,y,0,["#2e9e55","#38b263","#45c46f"][i],g))}
  else if(kind==="baobab"){Cyl(.55,.95,3.2,0,0,0,"#a98466",g,{n:10});[[-.7,3.4,0,.5],[.8,3.6,.2,.5],[0,3.9,-.6,.45],[.1,3.6,.7,.45]].forEach(([a,b,c,r])=>{const br=Cyl(.12,.22,1.2,a*.5,3,c*.5,"#a98466",g,{n:8});br.rotation.z=-a*.6;br.rotation.x=c*.6;Ball(r+.35,a,b+.5,c,"#6fa83c",g)})}
  else if(kind==="palmier"){for(let i=0;i<6;i++){const sgm=Cyl(.16-.012*i,.18-.012*i,.6,Math.sin(i*.3)*.25,i*.58,0,"#b8864e",g,{n:8});sgm.rotation.z=.08}const top=new T.Group();top.position.set(.5,3.6,0);g.add(top);for(let i=0;i<7;i++){const l=B(2.2,.06,.45,1.1,0,0,i%2?"#3fb35a":"#2f9e4c",top,{r:.03});const p=new T.Group();p.add(l);p.rotation.y=i/7*Math.PI*2;p.rotation.z=-.35;top.add(p)}Ball(.18,.6,3.45,.15,"#7a4a2a",g);Ball(.18,.4,3.45,-.15,"#7a4a2a",g)}
  else if(kind==="manguier"){Cyl(.3,.45,2,0,0,0,"#7a4a2a",g,{n:10});[[0,3,0,1.7],[1.1,2.7,.4,1.2],[-1.1,2.6,-.3,1.25],[.3,3.3,-1,1.1],[-.4,3.4,.9,1.1]].forEach(([a,b,c,r],i)=>Ball(r,a,b,c,["#2f8f3e","#3aa548","#2f8f3e","#46b552","#3aa548"][i],g));for(let i=0;i<9;i++){const a=i*2.3;Ball(.16,Math.cos(a)*1.7,2.2+(i%3)*.5,Math.sin(a)*1.7,i%2?"#ffb02e":"#f2d03b",g,{ol:.03})}}
  else{Cyl(.2,.3,1.6,0,0,0,"#8a5631",g,{n:10});const cs=kind==="cerisier"?["#ffb3cf","#ff9cc2","#ffc6dc"]:["#4cbf56","#5ccf63","#3fae4c"];[[0,2.4,0,1.25],[.7,2.1,.3,.8],[-.65,2.15,-.2,.85],[.1,2.9,-.3,.8]].forEach(([a,b,c,r],i)=>Ball(r,a,b,c,cs[i%3],g));if(kind==="pommier")for(let i=0;i<6;i++){const a=i*1.1;Ball(.14,Math.cos(a)*1.15,2.1+(i%2)*.5,Math.sin(a)*1.15,"#ef3d3d",g,{ol:.03})}}
  g.rotation.y=x*1.7+z;return g};
 const bush=(x,z,s,c,par,flowers)=>{const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);(par||S).add(g);[[0,.45,0,.55],[.45,.35,.1,.4],[-.45,.35,-.05,.42]].forEach(([a,b,cc,r])=>Ball(r,a,b,cc,c,g));if(flowers)for(let i=0;i<6;i++){const a=i*1.05;Ball(.09,Math.cos(a)*.5,.5+(i%2)*.25,Math.sin(a)*.5+.1,flowers,g,{ol:.02})}return g};
 const flowerBed=(cx,cz,wd,dp,n,cols,par)=>{const stem=new T.InstancedMesh(cylG(.02,.02,.35,5),mat("#3c9a3c"),n),head=cols.map(c=>new T.InstancedMesh(sph(.09,8),mat(c),n)),ctr=new T.InstancedMesh(sph(.045,6),mat("#ffd23f"),n);const o=new T.Object3D();const cnt=cols.map(()=>0);
   for(let i=0;i<n;i++){const x=cx+(Math.random()-.5)*wd,z=cz+(Math.random()-.5)*dp,k=i%cols.length;o.position.set(x,.17,z);o.scale.setScalar(1);o.updateMatrix();stem.setMatrixAt(i,o.matrix);o.position.set(x,.38,z);o.scale.set(1,.6,1);o.updateMatrix();head[k].setMatrixAt(cnt[k]++,o.matrix);o.position.set(x,.43,z);o.updateMatrix();ctr.setMatrixAt(i,o.matrix)}
   head.forEach((m,k)=>{m.count=cnt[k];m.castShadow=true;(par||S).add(m)});stem.castShadow=true;(par||S).add(stem);(par||S).add(ctr)};
 const grass=(n,rad,inner,col,ok)=>{const m=new T.InstancedMesh(coneG(.07,.35,4),mat(col),n*3);const o=new T.Object3D();let k=0;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=inner+Math.random()*(rad-inner),x=Math.cos(a)*r,z=Math.sin(a)*r;if(ok&&!ok(x,z))continue;for(let j=0;j<3;j++){o.position.set(x+(j-1)*.07,.15,z+(j%2)*.05);o.rotation.set((j-1)*.35,0,(j-1)*.3);o.scale.setScalar(.7+Math.random()*.6);o.updateMatrix();m.setMatrixAt(k++,o.matrix)}}m.count=k;S.add(m)};
 const cloud=(x,y,z,s)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);[[0,0,0,1.3],[1.3,-.2,0,1],[-1.3,-.25,.1,.95],[.5,.6,-.2,.9],[-.6,.5,.2,.8]].forEach(([a,b,c,r])=>mesh(sph(r,14),"#ffffff",a,b,c,g,{cast:false,recv:false}));S.add(g);anim.push(t=>{g.position.x=x+Math.sin(t*.05+z)*6});return g};
 const duck=(x,z,c,par)=>{const g=new T.Group();g.position.set(x,.12,z);Ball(.32,0,.15,0,c||"#ffffff",g);Ball(.2,.25,.48,0,c||"#ffffff",g);Cone(.07,.18,.48,.42,0,"#ff9a1f",g,{ol:.02}).rotation.z=-Math.PI/2;Ball(.035,.36,.55,.11,"#222",g,{ol:0});Ball(.035,.36,.55,-.11,"#222",g,{ol:0});(par||S).add(g);const ph=Math.random()*6;anim.push(t=>{g.position.y=.1+Math.sin(t*2+ph)*.04;g.rotation.y=Math.sin(t*.3+ph)*1.2;g.position.x=x+Math.sin(t*.25+ph)*.8;g.position.z=z+Math.cos(t*.25+ph)*.5});return g};
 const butterfly=(cx,cz,col)=>{const g=new T.Group(),wl=new T.Group(),wr=new T.Group();const wg=geo("wing",()=>{const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.25,.35,.55,.25,.45,0);s.bezierCurveTo(.55,-.2,.25,-.3,0,0);return new T.ExtrudeGeometry(s,{depth:.01,bevelEnabled:false})});
   const a=mesh(wg,col,0,0,0,wl,{cast:false});a.rotation.x=-Math.PI/2;const b=mesh(wg,col,0,0,0,wr,{cast:false});b.rotation.x=-Math.PI/2;b.scale.x=-1;g.add(wl,wr);mesh(cylG(.025,.025,.3,6),"#333",0,0,0,g,{cast:false}).rotation.x=Math.PI/2;S.add(g);const ph=Math.random()*9;
   anim.push(t=>{const f=Math.sin(t*14+ph)*.9;wl.rotation.z=f;wr.rotation.z=-f;g.position.set(cx+Math.sin(t*.4+ph)*3,1.3+Math.sin(t*1.3+ph)*.5,cz+Math.sin(t*.27+ph*2)*3);g.rotation.y=t*.4+ph});return g};
 const kid=(x,z,par,o)=>{o=o||{};const g=new T.Group();g.position.set(x,0,z);const skin=o.skin||"#7a4a2c",sh=o.shirt||"#2b2b2b",ph=o.ph||0;
   Cyl(.09,.09,.55,-.13,0,0,o.pants||"#9aa3ad",g);Cyl(.09,.09,.55,.13,0,0,o.pants||"#9aa3ad",g);B(.22,.1,.32,-.13,0,.04,"#ffffff",g);B(.22,.1,.32,.13,0,.04,"#ffffff",g);
   mesh(geo("torso",()=>new T.CapsuleGeometry(.27,.35,6,14)),sh,0,.95,0,g,{ol:OL});const head=new T.Group();head.position.set(0,1.66,0);g.add(head);
   const FC=o.face||(o.hair==="tresses"||o.tresses?"sara":"youssouf"),HC=o.hairC||"#1a110c",SK=skin,SKD="#"+new T.Color(SK).multiplyScalar(.8).getHexString(),SKL="#"+new T.Color(SK).lerp(new T.Color("#ffd2a6"),.18).getHexString();
   const hb=Ball(.4,0,0,0,SK,head);hb.scale.set(...({sara:[.94,1.06,.95],kassim:[.97,1.08,.96],ousmane:[1.05,.96,1]}[FC]||[1,1,1]));
   Ball(.2,0,-.2,.2,SK,head,{ol:0}).scale.set(1.25,.8,.9);
   const ear=FC==="ousmane"?.12:.09;[-1,1].forEach(sd=>{Ball(ear,sd*.39,-.03,0,SK,head,{ol:.025}).scale.set(.6,1,.8);Ball(ear*.5,sd*.42,-.03,.02,SKD,head,{ol:0}).scale.set(.5,1,.6)});
   if(!o.helmet){
    if(FC==="ousmane"){const cp=mesh(geo("haircap2",()=>new T.SphereGeometry(.412,28,16,0,Math.PI*2,0,1.12)),"#2a1e17",0,.01,-.01,head,{ol:.03});cp.rotation.x=-.28;B(.16,.025,.03,.3,.25,.1,SK,head,{ol:0,r:.01}).rotation.z=-.5}
    else if(FC==="kassim"){const bn=mesh(geo("bonnet",()=>new T.SphereGeometry(.44,28,16,0,Math.PI*2,0,1.45)),"#23262d",0,.06,-.02,head,{ol:.04});bn.rotation.x=-.18;bn.scale.set(1,1.12,1);
      const cu=mesh(geo("bcuff",()=>new T.CylinderGeometry(.445,.45,.17,28)),"#7f9472",0,.13,0,head,{ol:.03});cu.rotation.x=-.18;
      for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const rb=B(.02,.17,.02,Math.sin(a)*.452,.13,Math.cos(a)*.452,"#6c8060",head,{ol:0,r:.005});rb.rotation.y=a;rb.rotation.x=-.18}
      for(let i=0;i<9;i++){const a=i*2.4,r=.04+(i%3)*.05;Ball(.09,Math.cos(a)*r,.6+Math.sin(i)*.03,-.08+Math.sin(a)*r,"#1b1d22",head,{ol:0})}Ball(.13,0,.62,-.08,"#23262d",head,{ol:.03})}
    else{const cap=mesh(geo("haircap",()=>new T.SphereGeometry(.42,28,16,0,Math.PI*2,0,1.25)),HC,0,.02,-.01,head,{ol:.035});cap.rotation.x=-.36;
     if(FC==="youssouf")for(let i=0;i<26;i++){const a=i*2.4,r=.08+((i*37)%10)/38;Ball(.06,Math.cos(a)*r,.4-r*.42,-.05+Math.sin(a)*r*.85,HC,head,{ol:0})}
     if(FC==="sara"){Ball(.18,0,.18,-.36,HC,head,{ol:.03});let px=.0,py=.05,pz=-.48;for(let i=0;i<9;i++){const t=i/8,x=.22+t*.18,y=-.08-t*.95,z=-.32+Math.min(1,t*1.6)*.78,r=.11-t*.04;Ball(r,x,y,z,HC,head,{ol:.02}).scale.set(1,.85,1)}
      const tie=mesh(geo("scr",()=>new T.TorusGeometry(.07,.025,6,16)),o.noeud||"#e7c26a",.4,-.98,.45,head,{ol:.01});tie.rotation.x=1.3;
      [-1,1].forEach(sd=>{const hp=mesh(geo("hoop",()=>new T.TorusGeometry(.05,.012,6,18)),"#e0b04a",sd*.4,-.15,.03,head,{ol:0});hp.rotation.y=Math.PI/2})}}}
   else{const hm=Ball(.46,0,.1,0,o.helmet,head);hm.scale.set(1,.85,1);B(.55,.08,.2,0,.14,.36,"#bfe9ff",head,{r:.03,ol:0})}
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
   B(.15*LW,.012,.012,0,-.19,.405,"#2a120c",head,{ol:0,r:.005});[-1,1].forEach(sd=>{const c=B(.035,.012,.012,sd*.085*LW,-.18,.4,"#2a120c",head,{ol:0,r:.005});c.rotation.z=sd*.5});
   const armL=new T.Group();armL.position.set(-.3,1.18,0);g.add(armL);mesh(geo("arm",()=>new T.CapsuleGeometry(.08,.35,4,8)),sh,0,-.25,0,armL,{ol:.03});Ball(.09,0,-.5,0,skin,armL);
   const armR=new T.Group();armR.position.set(.3,1.18,0);g.add(armR);mesh(geo("arm",()=>0),sh,0,-.25,0,armR,{ol:.03});Ball(.09,0,-.5,0,skin,armR);armR.rotation.z=2.6;
   (par||S).add(g);anim.push(t=>{armR.rotation.z=(Math.sin(t*.7+ph)>-.2?2.5+Math.sin(t*6+ph)*.35:.1);head.rotation.z=Math.sin(t*2+ph)*.08;g.position.y=Math.abs(Math.sin(t*3+ph))*.04});if(o.id){g.traverse(m=>{if(m.isMesh&&!m.userData.ol){m.userData.room="ami:"+o.id;pick.push(m)}})}return g};
 // ---------- sol ----------
 const ground=style==="ile"?null:mesh(geo("gr",()=>new T.CircleGeometry(160,64)),ST.ground,0,0,0,S,{cast:false});if(ground)ground.rotation.x=-Math.PI/2;
 let island=null;
 if(style==="ile"){island=new T.Group();S.add(island);
   const top=mesh(geo("itop",()=>new T.CylinderGeometry(19,18,1.2,40)),"#78d66a",0,-.6,0,island,{ol:.1});
   const dirt=mesh(geo("idirt",()=>new T.CylinderGeometry(18,13,3,40)),"#b5814f",0,-2.7,0,island,{ol:.1});
   const rock=mesh(geo("irock",()=>new T.ConeGeometry(13,12,24)),"#8d6748",0,-10.2,0,island,{ol:.1});rock.rotation.x=Math.PI;
   for(let i=0;i<10;i++){const a=i*.63;Ball(1.4+(i%3)*.5,Math.cos(a)*(10-i%3),-5-(i%4)*1.3,Math.sin(a)*(10-i%3),i%2?"#9b7553":"#7f5c40",island)}
   // cascade
   const wf=new T.Group();wf.position.set(-12,0,13);wf.rotation.y=-.75;island.add(wf);const cvw=document.createElement("canvas");cvw.width=64;cvw.height=256;const gw=cvw.getContext("2d");gw.fillStyle="#6fd1ff";gw.fillRect(0,0,64,256);for(let i=0;i<40;i++){gw.fillStyle="rgba(255,255,255,.75)";gw.fillRect(Math.random()*60,Math.random()*256,3,20+Math.random()*30)}const wt=new T.CanvasTexture(cvw);wt.wrapT=1000;wt.repeat.set(1,2);
   const fall=new T.Mesh(new T.PlaneGeometry(2.4,14),new T.MeshBasicMaterial({map:wt,transparent:true,opacity:.92}));fall.position.set(0,-7,.3);wf.add(fall);anim.push(t=>{wt.offset.y=t*.9});
   for(let i=0;i<5;i++){const p=Ball(.6,(Math.random()-.5)*2,-14+Math.random(),.5,"#ffffff",wf,{ol:0});anim.push(t=>{const s=.7+.3*Math.sin(t*3+i);p.scale.setScalar(s)})}
   const river=mesh(geo("riv",()=>new T.PlaneGeometry(2.4,7)),new T.MeshPhongMaterial({color:"#5cc8ff",shininess:80}),-10,.03,10.5,island,{cast:false});river.rotation.x=-Math.PI/2;river.rotation.z=-.75;
   // nuages sous l'île
   cloud(-14,-9,6,1.6);cloud(12,-12,-4,2);cloud(4,-15,12,1.8);
   // arc-en-ciel
   const rb=new T.Group();rb.position.set(4,0,-26);S.add(rb);["#ff5a5a","#ffa53a","#ffe14a","#5ad46a","#4aa8ff","#8a6bff"].forEach((c,i)=>{const m=new T.Mesh(new T.TorusGeometry(16-i*.7,.38,8,60,Math.PI),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.85}));rb.add(m)});
   // montgolfière
   const bal=new T.Group();S.add(bal);Ball(2,0,3,0,"#ff6b8b",bal).scale.set(1,1.15,1);[0,1,2,3].forEach(i=>{const s=mesh(sph(2.02,18),"#ffd23f",0,3,0,bal,{cast:false});s.scale.set(.25,1.16,1.01);s.rotation.y=i*Math.PI/4});B(.9,.6,.9,0,0,0,"#a86b3c",bal);anim.push(t=>{bal.position.set(Math.cos(t*.06)*30,14+Math.sin(t*.4)*1.2,Math.sin(t*.06)*30)});
 }
 // ---------- maison ----------
 const HSE=new T.Group();S.add(HSE);
 const H=2.8,X0=-6,X1=6,Z0=-4,Z1=4,Y1=H+.3,FL=.3;
 const up=new T.Group(),front=new T.Group(),roof=new T.Group(),inside=new T.Group();HSE.add(up,front,roof,inside);
 const floorCol=style==="savane"?"#d9a86c":"#e2b27a",floorCol2=style==="savane"?"#cf9b5d":"#d7a46a";
 // soubassement + planchers (lattes)
 B(12.6,.3,8.6,0,0,0,style==="savane"?"#a0522d":"#b9a690",HSE,{r:.08});
 const planks=(y,par,rooms)=>rooms.forEach(([id,a,b,c])=>{B(b-a-.08,.06,7.7,(a+b)/2,y,-.1,c,par,{room:id,ol:.02,r:.02})});
 planks(FL,inside,[["hall",-6,-3.5,"#e7d2b0"],["salon",-3.5,.5,floorCol],["cuisine",.5,3,"#f1ece4"],["sdb",3,6,"#cdeef9"]]);
 B(12.4,.28,8.4,0,Y1-.02,0,"#f1e6d6",up,{r:.05});
 planks(Y1+.26,up,[["jeux",-6,-2,"#ffd9ea"],["detente",-2,1,"#e6dcff"],["apprendre",1,3.5,"#d6f3e1"],["dessin",3.5,6,"#fff0bf"]]);
 const Fy0=FL+.06,Fy1=Y1+.32;
 // murs (fond + côtés), cloisons basses
 const wallsFor=(y,par,col,col2)=>{B(12.2,H-.3,.25,0,y,Z0,col,par,{r:.06});B(.25,H-.3,8.2,X0,y,0,col2,par,{r:.06});B(.25,H-.3,8.2,X1,y,0,col2,par,{r:.06})};
 wallsFor(Fy0,inside,ST.wall,ST.wall2);wallsFor(Fy1,up,ST.wall,ST.wall2);
 [[-3.5,Fy0,inside],[.5,Fy0,inside],[3,Fy0,inside],[-2,Fy1,up],[1,Fy1,up],[3.5,Fy1,up]].forEach(([x,y,p])=>B(.14,1.1,6.4,x,y,-.8,ST.wall2,p,{r:.05}));
 // fenêtres du fond (vues de l'intérieur)
 const winMat=new T.MeshPhongMaterial({color:"#9fe0ff",emissive:"#3a7fa8",emissiveIntensity:.25,shininess:90});
 const win=(x,y,z,par,ry,wd,ht,shape)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;par.add(g);wd=wd||1.1;ht=ht||1.1;
   if(shape==="arche"){const s=new T.Shape();s.moveTo(-wd/2,-ht/2);s.lineTo(wd/2,-ht/2);s.lineTo(wd/2,ht/2-wd/2);s.absarc(0,ht/2-wd/2,wd/2,0,Math.PI,false);s.lineTo(-wd/2,-ht/2);const gg=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.06,bevelThickness:.04,bevelSegments:1});mesh(gg,ST.trim,0,0,-.03,g,{ol:.04});mesh(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),winMat,0,0,.02,g,{cast:false}).scale.set(.85,.88,1)}
   else{B(wd+.16,ht+.16,.08,0,-ht/2-.08,0,ST.trim,g,{r:.03});const gl=mesh(geo("wg"+wd+ht,()=>new T.PlaneGeometry(wd,ht)),winMat,0,0,.05,g,{cast:false});B(.06,ht,.05,0,-ht/2,.07,ST.trim,g,{ol:.02,r:.02});B(wd,.06,.05,0,-.03,.07,ST.trim,g,{ol:.02,r:.02})}
   return g};
 [-1.5,1.7,4.5].forEach(x=>win(x,Fy0+1.6,Z0+.14,inside,0,1.1,1.1,style==="savane"?"arche":0));[-4,-.5,2.3].forEach(x=>win(x,Fy1+1.6,Z0+.14,up,0,1.1,1.1,style==="savane"?"arche":0));
 // ---------- meubles des pièces ----------
 const y0=Fy0,y1=Fy1;
 // hall : porte-manteau, banc, escalier, plante
 for(let i=0;i<9;i++)B(1.1,.3,.62,-5.3,y0+i*.3,2.6-i*.62,i%2?"#c98b52":"#b97a45",inside,{room:"hall",r:.04});
 B(1.2,.45,.45,-4.6,y0,-3.5,"#8b5a33",inside,{room:"hall"});[-5,-4.6,-4.2].forEach((x,i)=>Ball(.16,x,y0+1.9,-3.75,["#ff6b6b","#4dabf7","#ffd43b"][i],inside,{room:"hall"}));B(1.4,.08,.08,-4.6,y0+2,-3.8,"#6b4423",inside,{room:"hall"});
 Cyl(.25,.2,.45,-3.9,y0,2.9,"#e07a3f",inside,{room:"hall"});Ball(.38,-3.9,y0+.75,2.9,"#3fae4c",inside,{room:"hall"});
 // salon : canapé moelleux, coussins, tapis rond, télé, lampe, bibliothèque basse
 B(2.6,.45,1,-1.5,y0,-3.2,"#5b8def",inside,{room:"salon",r:.18});B(2.6,.7,.35,-1.5,y0+.3,-3.65,"#4a76cc",inside,{room:"salon",r:.15});[-2.6,-.4].forEach(x=>B(.35,.65,1,x,y0,-3.2,"#4a76cc",inside,{room:"salon",r:.15}));
 [["#ffd43b",-2.1],["#ff8fab",-.9]].forEach(([c,x])=>B(.5,.5,.18,x,y0+.45,-3.35,c,inside,{room:"salon",r:.15}));
 mesh(geo("tapis",()=>new T.CylinderGeometry(1.2,1.2,.04,32)),"#ff9ec7",-1.5,y0+.03,-1,inside,{room:"salon",ol:.03});mesh(geo("tapis2",()=>new T.CylinderGeometry(.8,.8,.045,32)),"#ffc2dc",-1.5,y0+.035,-1,inside,{room:"salon",ol:0});
 Cyl(.45,.45,.35,-1.5,y0,-1,"#c98b52",inside,{room:"salon"});B(1.8,.5,.45,-1.5,y0,1.7,"#8b5a33",inside,{room:"salon"});B(1.5,.85,.08,-1.5,y0+.6,1.85,"#22263a",inside,{room:"salon",r:.04});
 mesh(geo("tvs",()=>new T.PlaneGeometry(1.32,.7)),new T.MeshBasicMaterial({color:"#5fd0ff"}),-1.5,y0+1.03,1.8,inside,{cast:false}).rotation.y=Math.PI;
 Cyl(.04,.04,1.5,-3,y0,-2.9,"#555",inside,{room:"salon"});Cone(.3,.4,-3,y0+1.45,-2.9,"#ffe066",inside,{room:"salon"});
 // cuisine : plan de travail, frigo arrondi, plaques, comptoir + tabourets, fruits
 B(2.3,.95,.65,1.75,y0,-3.55,"#ffffff",inside,{room:"cuisine"});B(2.4,.08,.72,1.75,y0+.95,-3.55,"#f4a259",inside,{room:"cuisine",r:.03});[1.1,1.5].forEach(x=>mesh(geo("plaq",()=>new T.CylinderGeometry(.14,.14,.02,20)),"#333",x,y0+1.05,-3.55,inside,{room:"cuisine",ol:0}));
 B(.7,.5,.05,2.3,y0+.25,-3.2,"#444",inside,{room:"cuisine",r:.03});B(.8,2.1,.75,.95,y0,-2.55,"#dfe9f3",inside,{room:"cuisine",r:.2});B(.05,.5,.05,1.32,y0+1.3,-2.2,"#999",inside,{room:"cuisine",ol:0});
 B(2,.95,.7,1.75,y0,.3,"#7fc8a9",inside,{room:"cuisine",r:.1});B(2.2,.1,.85,1.75,y0+.95,.3,"#f4a259",inside,{room:"cuisine",r:.04});[1.05,1.75,2.45].forEach(x=>{Cyl(.05,.05,.65,x,y0,1.2,"#555",inside,{room:"cuisine"});Cyl(.22,.22,.1,x,y0+.65,1.2,"#ff6b6b",inside,{room:"cuisine"})});
 Cyl(.3,.2,.12,1.9,y0+1.05,.3,"#ffffff",inside,{room:"cuisine"});[["#ff4d4d",1.8],["#ffd43b",2],["#51cf66",1.9]].forEach(([c,x],i)=>Ball(.1,x,y0+1.22+(i===2?.1:0),.3+(i-1)*.06,c,inside,{room:"cuisine",ol:.02}));
 // salle de bain : baignoire arrondie + mousse, lavabo, miroir rond, canard
 B(1.8,.65,.9,4.5,y0,-3.35,"#ffffff",inside,{room:"sdb",r:.3});B(1.5,.08,.62,4.5,y0+.6,-3.35,"#7fd3ff",inside,{room:"sdb",ol:0,r:.03});[[4.1,-3.3],[4.4,-3.5],[4.8,-3.25],[4.25,-3.2]].forEach(([x,z],i)=>Ball(.14+i%2*.05,x,y0+.72,z,"#ffffff",inside,{room:"sdb",ol:.02}));
 duck(4.9,-3.4,"#ffd43b",inside).position.y=y0+.68;
 Cyl(.22,.15,.85,4.6,y0,1.6,"#ffffff",inside,{room:"sdb"});Cyl(.36,.3,.18,4.6,y0+.85,1.6,"#ffffff",inside,{room:"sdb"});const mir=mesh(geo("mir",()=>new T.CylinderGeometry(.42,.42,.05,28)),"#cfefff",4.6,y0+1.75,1.9,inside,{room:"sdb",ol:.05});mir.rotation.x=Math.PI/2;
 B(.55,.45,.6,5.4,y0,-1.2,"#f2f2f2",inside,{room:"sdb",r:.15});B(.55,.35,.12,5.4,y0+.45,-1.45,"#f2f2f2",inside,{room:"sdb",r:.05});
 // étage — jeux : ballons, toboggan, cubes, tipi
 [["#e8463b",-5,-2.2],["#2a9df4",-4.3,-1.5],["#ffd23f",-3.4,-2.5]].forEach(([c,x,z])=>Ball(.33,x,y1+.33,z,c,up,{room:"jeux"}));
 B(.5,1.2,.5,-2.9,y1,1.4,"#2bb673",up,{room:"jeux",r:.1});const sl=B(.6,.08,1.9,-2.9,y1+.55,2.35,"#ffb020",up,{room:"jeux",r:.03});sl.rotation.x=.58;
 [["#ff6fa8",-5.2,1.4],["#8e5cf7",-4.6,2],["#2bb673",-5.2,2.5],["#ffd23f",-5.2,1.95]].forEach(([c,x,z],i)=>B(.45,.45,.45,x,y1+(i===3?.45:0),z,c,up,{room:"jeux",r:.08}));
 const tipi=Cone(.9,1.9,-4.2,y1,-.1,"#ffe8a3",up,{room:"jeux",n:6});Cone(.92,.6,-4.2,y1+1.3,-.1,"#ff6b6b",up,{room:"jeux",n:6,ol:0});
 // détente : gros poufs, tapis, lampe, coussins
 mesh(geo("tap2",()=>new T.CylinderGeometry(1.3,1.3,.04,32)),"#b9a7ff",-.5,y1+.02,-.3,up,{room:"detente",ol:.03});
 [["#ff9ec7",-1.2,-.9],["#7fd3ff",.2,.4],["#ffd43b",-1,.6]].forEach(([c,x,z])=>{const p=Ball(.55,x,y1+.4,z,c,up,{room:"detente"});p.scale.set(1,.72,1)});
 Cyl(.04,.04,1.5,.5,y1,-3.1,"#555",up,{room:"detente"});Cone(.32,.4,.5,y1+1.45,-3.1,"#ffd23f",up,{room:"detente"});B(1.6,.4,.8,-.5,y1,-3.4,"#a58cff",up,{room:"detente",r:.15});
 const moon=mesh(geo("moon",()=>new T.TorusGeometry(.3,.12,10,24,Math.PI*1.3)),"#ffe066",-.5,y1+1.9,-3.75,up,{room:"detente",ol:.03});moon.rotation.z=.8;
 // apprendre : bureau, chaise, étagère de livres, tableau vert, globe
 B(1.4,.08,.7,2.2,y1+.7,-2.9,"#c98a4b",up,{room:"apprendre",r:.03});[[1.6,-3.15],[2.8,-3.15],[1.6,-2.65],[2.8,-2.65]].forEach(([x,z])=>Cyl(.04,.04,.7,x,y1,z,"#8b5a33",up,{room:"apprendre"}));
 B(.5,.45,.5,2.2,y1,-2.1,"#2a6fd6",up,{room:"apprendre",r:.1});B(.5,.5,.1,2.2,y1+.45,-1.9,"#2a6fd6",up,{room:"apprendre",r:.05});
 B(.4,1.8,1.6,1.3,y1,-.3,"#8b5a33",up,{room:"apprendre"});[0,1,2].forEach(i=>[0,1,2,3].forEach(j=>B(.28,.38,.11,1.38,y1+.2+i*.55,-.85+j*.36,["#e8463b","#2bb673","#ffd23f","#2a9df4"][(i+j)%4],up,{room:"apprendre",ol:.02,r:.02})));
 B(1.6,1,.06,2.3,y1+1.05,-3.82,"#2f6d45",up,{room:"apprendre",r:.03});const chalk=label2("A B C  1 2 3");chalk.position.set(2.3,y1+1.55,-3.77);up.add(chalk);
 Cyl(.03,.05,.25,2.75,y1+.78,-3,"#8b5a33",up,{room:"apprendre"});Ball(.17,2.75,y1+1.15,-3,"#4dabf7",up,{room:"apprendre"});
 // dessin : chevalet + tableau coloré, table, pots de peinture
 const ev=new T.Group();ev.position.set(4.7,y1,-2.4);ev.rotation.x=-.15;up.add(ev);[[-.4,0],[.4,0]].forEach(([x])=>Cyl(.04,.04,1.8,x,0,0,"#8b5a33",ev,{room:"dessin"}));B(1,1,.05,0,.7,.05,"#ffffff",ev,{room:"dessin",r:.02});
 {const cv=document.createElement("canvas");cv.width=128;cv.height=128;const g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,128,128);g.fillStyle="#ffd43b";g.beginPath();g.arc(96,30,18,0,7);g.fill();g.fillStyle="#51cf66";g.fillRect(0,90,128,38);g.fillStyle="#ff6b6b";g.fillRect(30,55,40,35);g.fillStyle="#845ef7";g.beginPath();g.moveTo(24,57);g.lineTo(50,30);g.lineTo(76,57);g.fill();const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(.86,.86),new T.MeshBasicMaterial({map:t}));p.position.set(0,1.2,.09);ev.add(p)}
 B(1.4,.08,.8,4.7,y1+.6,.7,"#ffffff",up,{room:"dessin",r:.03});[[4.1,.4],[5.3,.4],[4.1,1],[5.3,1]].forEach(([x,z])=>Cyl(.04,.04,.6,x,y1,z,"#ff6b6b",up,{room:"dessin"}));
 [["#e8463b",4.3],["#2a9df4",4.6],["#ffd23f",4.9],["#2bb673",5.2]].forEach(([c,x])=>Cyl(.1,.1,.25,x,y1+.68,.7,c,up,{room:"dessin",ol:.02}));
 // ---------- façade (s'ouvre comme une maison de poupée) ----------
 const fa=new T.Group();fa.position.set(X0-.1,0,Z1);front.add(fa);
 const fw=(y,col)=>{B(6.18,H-.3,.25,3.1,y,0,col,fa,{r:.06});B(6.18,H-.3,.25,9.3,y,0,col,fa,{r:.06})};
 fw(Fy0,ST.wall);if(style==="savane"){B(6.2,.25,.3,3.1,Fy0+H-.45,.03,ST.trim,fa,{r:.04});B(6.2,.25,.3,9.3,Fy0+H-.45,.03,ST.trim,fa,{r:.04});}
 const doorG=new T.Group();doorG.position.set(1.3,Fy0,.16);fa.add(doorG);
 if(style==="savane"){const s=new T.Shape();s.moveTo(-.65,0);s.lineTo(.65,0);s.lineTo(.65,1.55);s.absarc(0,1.55,.65,0,Math.PI,false);s.lineTo(-.65,0);mesh(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.03,bevelSegments:1}),ST.door,0,0,0,doorG,{ol:.04});for(let i=0;i<4;i++)B(.06,.06,.04,-.35+i*.23,.9,.12,"#ffd43b",doorG,{ol:0,r:.02})}
 else{B(1.2,2.1,.12,0,0,0,ST.door,doorG,{r:.1});Ball(.07,.4,1,.1,"#ffd43b",doorG,{ol:.02});B(.9,.6,.04,0,1.2,.06,"#bfe9ff",doorG,{ol:.02,r:.05})}
 if(style!=="savane"){B(1.7,.12,.8,1.3,Fy0+2.3,.4,ST.roof,fa);}// petit auvent
 [3.8,8.4,10.9].forEach((x,i)=>{const g=win(x,Fy0+1.6,.15,fa,0,1.1,1.1,style==="savane"?"arche":0);if(style!=="savane"){B(.38,1.25,.08,-.78,-1.2,0,ST.shut,g,{r:.04});B(.38,1.25,.08,.78,-1.2,0,ST.shut,g,{r:.04});B(1.3,.25,.3,0,-1.45,.15,"#b9774a",g,{r:.05});for(let k=0;k<5;k++)Ball(.1,-.5+k*.25,-1.1,.18,["#ff6b6b","#ffd43b","#ff8fab","#ffffff","#ff6b6b"][k],g,{ol:.02})}});
  // façade de l'étage
 const fa2=new T.Group();fa2.position.set(X0-.1,0,Z1);front.add(fa2);B(6.18,H-.3,.25,3.1,Fy1,0,ST.wall,fa2,{r:.06});B(6.18,H-.3,.25,9.3,Fy1,0,ST.wall,fa2,{r:.06});
 [1.5,4,9.3,11].forEach(x=>{const g=win(x,Fy1+1.6,.15,fa2,0,1.1,1.1,style==="savane"?"arche":0);if(style!=="savane"){B(.38,1.25,.08,-.78,-1.2,0,ST.shut,g,{r:.04});B(.38,1.25,.08,.78,-1.2,0,ST.shut,g,{r:.04})}});
 // porte-fenêtre du balcon
 B(1.4,2.1,.1,7.4,Fy1,.14,"#bfe9ff",fa2,{r:.05});B(.08,2.1,.12,7.4,Fy1,.16,ST.trim,fa2,{ol:.02,r:.02});
 const split=g=>{const r=new T.Group();r.position.set(X1+.1,0,Z1);front.add(r);[...g.children].forEach(c=>{if(c.position.x>6.2){g.remove(c);c.position.x-=12.4;r.add(c)}});return r};const faR=split(fa),fa2R=split(fa2);
 // balcon
 const bal=new T.Group();bal.position.set(.6,Y1-.05,Z1+.95);up.add(bal);B(4.2,.22,1.7,0,0,0,style==="savane"?"#c9773f":"#d8cfc0",bal,{room:"balcon",r:.06});
 const railC=style==="savane"?"#2a9d8f":style==="ile"?"#ff7a59":"#ffffff";B(4.2,.1,.1,0,1,.8,railC,bal,{room:"balcon",r:.04});[-2.05,2.05].forEach(x=>B(.1,.1,1.7,x,1,0,railC,bal,{room:"balcon",r:.04}));for(let i=0;i<11;i++)B(.07,1,.07,-2+i*.4,.12,.8,railC,bal,{room:"balcon",ol:.02,r:.02});
 Cyl(.22,.17,.35,1.6,.2,0,"#e07a3f",bal,{room:"balcon"});Ball(.3,1.6,.75,0,"#ff6b6b",bal,{room:"balcon"});Ball(.25,-1.5,.45,.2,"#4dabf7",bal,{room:"balcon"});
 // ---------- toit ----------
 const rTop=Fy1+H-.3;
 if(style==="savane"){// toit-terrasse avec acrotère crénelé
   B(12.8,.3,8.8,0,rTop,0,ST.wall2,roof,{r:.06});for(let i=0;i<14;i++)B(.55,.45,.3,-6.15+i*.95,rTop+.3,Z1+.25,ST.wall,roof,{r:.06});for(let i=0;i<14;i++)B(.55,.45,.3,-6.15+i*.95,rTop+.3,Z0-.25,ST.wall,roof,{r:.06});[-6.25,6.25].forEach(x=>{for(let i=0;i<9;i++)B(.3,.45,.55,x,rTop+.3,-3.9+i*.98,ST.wall,roof,{r:.06})});
   for(let i=0;i<12;i++)B(.5,.12,.1,-5.5+i*1,rTop-.6,Z1+.18,i%2?"#ffffff":"#2a9d8f",roof,{ol:.02,r:.03});
   B(2.4,1.8,2,3.8,rTop+.3,-1.8,ST.wall,roof,{r:.08});B(.9,1.4,.08,3.8,rTop+.3,-.78,ST.door,roof,{r:.05});// cage d'escalier
   const tent=new T.Group();tent.position.set(-2.5,rTop+.3,0);roof.add(tent);[[-1.5,-1.2],[1.5,-1.2],[-1.5,1.2],[1.5,1.2]].forEach(([x,z])=>Cyl(.06,.06,2.1,x,0,z,"#8b5a33",tent));const toile=B(3.4,.08,2.8,0,2.1,0,"#ffd23f",tent,{r:.03});const tb=B(3.4,.25,.05,0,1.85,1.4,"#e8463b",tent,{r:.02});
   [[-3,.8],[-2,.8],[-1,.8]].forEach(([x,z],i)=>Ball(.25,x,rTop+.55,z,["#ff6b6b","#4dabf7","#51cf66"][i],roof));
   // pots de bougainvillier
   [[-5.4,-3.3],[5.4,3.2]].forEach(([x,z])=>{Cyl(.3,.24,.5,x,rTop+.3,z,"#c0582d",roof);bush(x,z,.8,"#2f8f3e",roof,"#ff4fa3").position.y=rTop+.75});
 }else{
   const rw=13.4,rd=9.6,rh=style==="ile"?3.6:3.2;
   const sh=new T.Shape();sh.moveTo(-rd/2,0);sh.lineTo(rd/2,0);sh.lineTo(0,rh);sh.lineTo(-rd/2,0);
   const rg=new T.ExtrudeGeometry(sh,{depth:rw,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2});rg.center();
   const rm=mesh(rg,ST.roof,0,rTop+rh/2,0,roof,{ol:.1});rm.rotation.y=Math.PI/2;
   // tuiles : bandes
   for(let i=1;i<6;i++){const f=i/6;[1,-1].forEach(sd=>{const b=B(rw+.3,.1,.16,0,0,0,ST.roof2,roof,{ol:0,r:.04});b.position.set(0,rTop+rh*f+.02,sd*(rd/2)*(1-f)+sd*.07);b.rotation.x=sd*Math.atan2(rh,rd/2)})}
   // pignons
   [X0-.1,X1+.1].forEach(x=>{const pg=new T.ExtrudeGeometry((()=>{const s=new T.Shape();s.moveTo(-4.3,0);s.lineTo(4.3,0);s.lineTo(0,rh*.92);s.lineTo(-4.3,0);return s})(),{depth:.2,bevelEnabled:false});const p=mesh(pg,ST.wall2,x,rTop,0,roof,{ol:.05});p.rotation.y=Math.PI/2;p.position.x=x+(x<0?-.1:.1);
     const r=mesh(geo("oeil",()=>new T.CylinderGeometry(.42,.42,.1,24)),ST.trim,x+(x<0?-.22:.22),rTop+1.2,0,roof,{ol:.04});r.rotation.z=Math.PI/2;const r2=mesh(geo("oeil2",()=>new T.CylinderGeometry(.32,.32,.12,24)),winMat,x+(x<0?-.24:.24),rTop+1.2,0,roof,{cast:false});r2.rotation.z=Math.PI/2});
   // cheminée + fumée
   B(.9,2.2,.9,3.5,rTop+1,-2,style==="ile"?"#ffb3cf":"#c0533b",roof,{r:.06});B(1.1,.25,1.1,3.5,rTop+3.2,-2,"#8a3a2a",roof,{r:.06});
   for(let i=0;i<4;i++){const p=mesh(sph(.35,12),"#ffffff",3.5,0,-2,roof,{cast:false});anim.push(t=>{const f=((t*.35+i/4)%1);p.position.set(3.5+f*1.2,rTop+3.6+f*2.6,-2-f*.6);p.scale.setScalar(.4+f*1.2);p.material.transparent=false})}
   if(style==="ile"){// petite tour ronde
     const tw=new T.Group();tw.position.set(X1+1.2,0,Z0+1.3);HSE.add(tw);Cyl(1.3,1.3,7.2,0,FL,0,ST.wall2,tw,{n:24});mesh(geo("tcone",()=>new T.ConeGeometry(1.75,2.8,24)),ST.roof,0,FL+7.2+1.4,0,tw,{ol:.1});win(0,FL+5.5,1.3,tw,0,.6,.8);win(0,FL+2.8,1.3,tw,0,.6,.8);
     const fl=new T.Group();fl.position.set(0,FL+10.3,0);tw.add(fl);Cyl(.03,.03,1,0,0,0,"#666",fl);const fg=B(.6,.35,.03,.32,.6,0,"#ffd23f",fl,{r:.02});anim.push(t=>{fg.rotation.y=Math.sin(t*3)*.4})}
 }
 // ---------- jardin ----------
 const G=new T.Group();S.add(G);
 const gx=10.5;
 if(style==="savane"){
   // mur d'enceinte bas avec portail bleu, cour de sable
   const wallC="#e9a15f";for(let i=0;i<2;i++){B(12,1.2,.4,i?10:-10,0,11,wallC,G,{r:.12});}B(.4,1.2,22,-16,0,0,wallC,G,{r:.12});B(.4,1.2,22,16,0,0,wallC,G,{r:.12});B(32.4,1.2,.4,0,0,-11,wallC,G,{r:.12});
   for(let i=0;i<22;i++)B(.3,.15,.1,-15.5+i*1.45,.85,11.22,i%2?"#ffffff":"#2a9d8f",G,{ol:0,r:.03});
   [[-3.5],[3.5]].forEach(([x])=>B(.7,1.9,.7,x,0,11,ST.trim,G,{r:.1}));const gate=B(6.2,1.5,.12,0,.1,11.2,"#1f6fb2",G,{r:.06});
   tree(-11,-6,1.25,"manguier",G);tree(12,-6.5,1.15,"baobab",G);tree(-12,6,1,"palmier",G);tree(13,7,.9,"palmier",G);
   bush(-6,-5.3,.9,"#2f8f3e",G,"#ff4fa3");bush(7,-5.2,.8,"#2f8f3e",G,"#ff4fa3");bush(-7.5,5.5,.9,"#2f8f3e",G,"#ff7ac0");
   // potager en planches
   for(let r=0;r<3;r++){B(4,.35,1.3,gx,0,-1.8+r*2.2,"#8b5a2b",G,{room:"jardin"});const z=-1.8+r*2.2;for(let k=0;k<5;k++){const px=gx-1.6+k*.8;if(r===0){Cyl(.04,.04,.5,px,.35,z,"#3a8f3a",G,{room:"jardin",ol:.02});Ball(.14,px,.9,z,"#e8463b",G,{room:"jardin",ol:.02})}else if(r===1){Cone(.09,.35,px,.2,z,"#ff8c1a",G,{room:"jardin",ol:.02}).rotation.x=Math.PI;Cone(.12,.3,px,.4,z,"#2f9e44",G,{room:"jardin",ol:.02})}else{const s=Ball(.26,px,.55,z,"#62c46b",G,{room:"jardin",ol:.03});s.scale.y=.75}}}
   // poules + canari + natte
   const hen=(x,z)=>{const g=new T.Group();g.position.set(x,0,z);Ball(.28,0,.35,0,"#ffffff",g);Ball(.16,.22,.6,0,"#ffffff",g);Ball(.07,.3,.78,0,"#e8463b",g,{ol:.02});Cone(.05,.12,.38,.6,0,"#ffb020",g,{ol:.02}).rotation.z=-Math.PI/2;Cyl(.02,.02,.2,0,0,0,"#ffb020",g,{ol:0});G.add(g);const ph=Math.random()*5;anim.push(t=>{g.rotation.y=Math.sin(t*.4+ph)*2;g.position.x=x+Math.sin(t*.3+ph)*1.2;g.children[1].position.y=.6-Math.max(0,Math.sin(t*3+ph))*.15})};
   hen(-4,7.5);hen(-2.8,8.3);hen(5,8);
   Cyl(.45,.3,.8,-9.5,0,1.5,"#b5651d",G,{n:20});Ball(.47,-9.5,.85,1.5,"#b5651d",G).scale.y=.6;B(2.6,.05,1.8,-6.5,0,7.5,"#f2c94c",G,{r:.03});for(let i=0;i<6;i++)B(2.6,.06,.12,-6.5,0,6.8+i*.28,i%2?"#e8463b":"#2a9d8f",G,{ol:0,r:.02});
   // puits, chèvre, carreaux de la cour
   Cyl(.9,.9,.8,-11.5,0,-1.5,"#c9a27a",G,{n:20,room:"jardin"});Cyl(.65,.65,.82,-11.5,0,-1.5,"#3d6e8f",G,{n:20,ol:0});[-1,1].forEach(z=>Cyl(.06,.06,1.6,-11.5,.8,-1.5+z*.75,"#8b5a33",G));const pb=Cyl(.06,.06,1.6,-11.5,2.35,-1.5,"#8b5a33",G);pb.rotation.x=Math.PI/2;pb.position.y=2.4;B(.3,.3,.3,-11.5,1.6,-1.5,"#b5651d",G,{r:.08});
   {const g=new T.Group();g.position.set(6.5,0,6.5);G.add(g);B(.9,.5,.45,0,.45,0,"#f5f0e6",g,{r:.2});[[-.3,-.15],[.3,-.15],[-.3,.15],[.3,.15]].forEach(([x,z])=>Cyl(.05,.05,.45,x,0,z,"#d8cfc0",g));B(.32,.32,.3,.55,.85,0,"#f5f0e6",g,{r:.12});Cone(.04,.2,.55,1.15,.08,"#8b6b4a",g,{ol:.02});Cone(.04,.2,.55,1.15,-.08,"#8b6b4a",g,{ol:.02});Ball(.04,.72,.95,.1,"#222",g,{ol:0});Ball(.04,.72,.95,-.1,"#222",g,{ol:0});Cone(.06,.18,.68,.6,0,"#f5f0e6",g,{ol:.02}).rotation.x=Math.PI;const ph=1.3;anim.push(t=>{g.rotation.y=Math.sin(t*.25)*1.5;g.children[5]&&(g.children[5].rotation.z=Math.sin(t*4)*.1)})}
   for(let i=0;i<9;i++)for(let j=0;j<3;j++){const p=B(1.1,.04,1.1,-4.8+i*1.2-4,0,5.4+j*1.2,(i+j)%2?"#d98e5b":"#e8a873",G,{ol:.02,r:.03,cast:false});if(Math.abs(-8.8+i*1.2+4.8+4)<0)p.visible=false}
   kid(-3,5.5,G,{id:"youssouf"});kid(-6.8,6.6,G,{id:"sara",face:"sara",skin:"#8d5a3b",shirt:"#ff8fab",pants:"#9b5de5",tresses:1,ph:1.3}).rotation.y=.4;kid(7.8,3.6,G,{id:"kassim",face:"kassim",skin:"#6b3f24",shirt:"#51cf66",pants:"#2d4f9e",ph:2.4}).rotation.y=-.6;kid(-7.6,1.2,G,{id:"ousmane",face:"ousmane",skin:"#5a3520",shirt:"#4dabf7",pants:"#343a40",ph:3.1}).rotation.y=.9;
   flowerBed(0,-7,10,2,60,["#ff4fa3","#ffd23f","#ff7a2f"],G);
   grass(500,15,0,"#7fbf4d",(x,z)=>Math.hypot(x,z)>9);
   cloud(-20,22,-30,2.2);cloud(18,25,-34,2.6);cloud(30,20,-10,1.8);
 }else{
   const fenceC=style==="ile"?"#ffe3f1":"#ffffff";
   // chemin de pierres
   for(let i=0;i<8;i++){const p=mesh(geo("pav",()=>new T.CylinderGeometry(.55,.6,.12,10)),"#e9dcc3",-4.8+Math.sin(i*.9)*.4,0,5+i*1.3,G,{ol:.04});p.scale.set(1,1,.8);p.rotation.y=i}
   // barrière
   const R0=style==="ile"?15:16;for(let i=0;i<64;i++){const a=i/64*Math.PI*2,x=Math.cos(a)*R0,z=Math.sin(a)*R0;if(Math.abs(x+4.8)<1.4&&z>0)continue;const p=B(.22,1.1,.12,x,0,z,fenceC,G,{r:.05});p.rotation.y=-a+Math.PI/2;Cone(.13,.22,x,1.1,z,fenceC,G,{n:4,ol:.03}).rotation.y=-a}
   // potager
   for(let r=0;r<3;r++){B(4,.35,1.4,gx,0,-2.4+r*2.4,"#8b5a2b",G,{room:"jardin"});B(3.7,.1,1.1,gx,.3,-2.4+r*2.4,"#6b4423",G,{room:"jardin",ol:0});const z=-2.4+r*2.4;for(let k=0;k<5;k++){const px=gx-1.6+k*.8;if(r===0){Cyl(.04,.04,.55,px,.35,z,"#3a8f3a",G,{room:"jardin",ol:.02});Ball(.15,px,.95,z,"#e8463b",G,{room:"jardin",ol:.02});Ball(.11,px+.12,.75,z+.08,"#ff6b5b",G,{room:"jardin",ol:.02})}else if(r===1){Cone(.1,.35,px,.25,z,"#ff8c1a",G,{room:"jardin",ol:.02}).rotation.x=Math.PI;for(let j=0;j<3;j++){const l=Cone(.05,.35,px+(j-1)*.06,.45,z,"#2f9e44",G,{room:"jardin",ol:.015});l.rotation.z=(j-1)*.4}}else{const s=Ball(.28,px,.58,z,"#62c46b",G,{room:"jardin",ol:.03});s.scale.y=.75;Ball(.2,px,.66,z,"#8fe08f",G,{room:"jardin",ol:0}).scale.y=.7}}}
   // arrosoir
   Cyl(.25,.25,.45,gx-2.8,0,2.6,"#4dabf7",G,{room:"jardin"});const bec=Cyl(.04,.07,.6,gx-2.4,.25,2.6,"#4dabf7",G,{room:"jardin"});bec.rotation.z=-.9;
   // mare + canards (pas sur l'île : rivière)
   if(style==="poupee"){const pond=mesh(geo("pond",()=>new T.CircleGeometry(3,40)),new T.MeshPhongMaterial({color:"#4fc3f7",shininess:100,emissive:"#1b6fa0",emissiveIntensity:.2}),-10,.03,-6,G,{cast:false});pond.rotation.x=-Math.PI/2;pond.scale.set(1.3,1,1);const rim=mesh(geo("rim",()=>new T.TorusGeometry(3,.25,8,40)),"#cfc6b5",-10,.06,-6,G,{ol:.03});rim.rotation.x=-Math.PI/2;rim.scale.set(1.3,1,1);
     for(let i=0;i<3;i++){const rg=mesh(geo("rip",()=>new T.RingGeometry(.3,.38,24)),new T.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.6}),-10,.06,-6,G,{cast:false});rg.rotation.x=-Math.PI/2;anim.push(t=>{const f=(t*.4+i/3)%1;rg.scale.setScalar(1+f*6);rg.material.opacity=.6*(1-f)})}
     duck(-10.5,-6.3);duck(-9,-5.4,"#ffffff");duck(-11,-5,"#ffd43b");
     for(let i=0;i<3;i++){const lp=mesh(geo("lily",()=>new T.CylinderGeometry(.35,.35,.03,16)),"#3fae4c",-8.6-i*.9,.05,-7.6+i*.5,G,{ol:.02})}}
   // balançoire
   const sw=new T.Group();sw.position.set(9,0,8.5);sw.rotation.y=-.5;G.add(sw);[-1.3,1.3].forEach(x=>[-.9,.9].forEach(z=>beam(x,0,z,x,2.8,0,.08,"#c96b3c",sw)));beam(-1.45,2.75,0,1.45,2.75,0,.09,"#c96b3c",sw);
   const seat=new T.Group();seat.position.set(0,2.75,0);sw.add(seat);[-.4,.4].forEach(x=>Cyl(.02,.02,2.1,x,-2.1,0,"#666",seat,{ol:0}));B(1,.08,.4,0,-2.15,0,"#ff6b6b",seat,{r:.03});anim.push(t=>{seat.rotation.x=Math.sin(t*1.6)*.45});
   // boîte aux lettres
   Cyl(.06,.06,1,-6.6,0,11,"#8b5a33",G);B(.5,.4,.7,-6.6,1,11,"#e8463b",G,{r:.18});
   // arbres et buissons
   if(style==="ile"){tree(-11,-5,1.1,"cerisier",G);tree(-6,-10,.95,"pommier",G);tree(12,-8,1,"cerisier",G);tree(-12,5,.9,"sapin",G);tree(5,-11,1,"sapin",G);}
   else{tree(-13,-3,1.15,"pommier",G);tree(13,-7,1.2,"rond",G);tree(-5,-11,1,"sapin",G);tree(4,-12,1.1,"sapin",G);tree(14,4,1,"cerisier",G);tree(-14,-2,.9,"rond",G);}
   bush(-7.4,4.8,.8,"#4cbf56",G,"#ff6b6b");bush(-2.2,5.2,.7,"#4cbf56",G,"#ffd43b");bush(7,5,.85,"#4cbf56",G,"#ff8fab");bush(-7,-4.7,.7,"#4cbf56",G);
   flowerBed(1.5,5.4,6,.9,70,["#ff6b6b","#ffd43b","#ff8fab","#ffffff","#a78bfa"],G);flowerBed(-9.5,9,4,3,60,["#ff6b6b","#ffd43b","#ff8fab","#a78bfa"],G);
   kid(-2.6,7.4,G,{id:"youssouf"});kid(-5,9,G,{id:"sara",face:"sara",skin:"#8d5a3b",shirt:"#ff8fab",pants:"#9b5de5",tresses:1,ph:1.3}).rotation.y=.5;kid(5,7.5,G,{id:"kassim",face:"kassim",skin:"#6b3f24",shirt:"#51cf66",pants:"#2d4f9e",ph:2.4}).rotation.y=-.5;kid(1,9,G,{id:"ousmane",face:"ousmane",skin:"#5a3520",shirt:"#4dabf7",pants:"#343a40",ph:3.1});
   grass(700,R0+(style==="ile"?2.5:20),0,style==="ile"?"#5cc457":"#5fc24a",(x,z)=>!(Math.abs(x)<7&&Math.abs(z)<5)&&!(Math.abs(x-gx)<2.6&&Math.abs(z)<4.2));
   if(style==="poupee"){cloud(-18,20,-30,2.2);cloud(16,24,-36,2.8);cloud(30,18,-12,1.8);cloud(-32,22,-6,2);
     // collines au loin
     [[-30,-40,14,"#6cc94e"],[10,-48,18,"#62bf47"],[40,-30,12,"#74d154"]].forEach(([x,z,r,c])=>{const hl=mesh(sph(r,24),c,x,-r*.55,z,S,{cast:false});hl.scale.y=.5})}
   if(style==="ile")cloud(-24,14,-20,2);
 }
 butterfly(2,7,"#ff8fab");butterfly(9,2,"#ffd43b");butterfly(-8,2,"#a78bfa");
 // soleil
 const sunM=mesh(sph(2.4,20),new T.MeshBasicMaterial({color:"#fff27a"}),-30,34,-60,S,{cast:false});
 // ---------- étiquettes ----------
 function label2(txt){const cv=document.createElement("canvas");cv.width=256;cv.height=64;const g=cv.getContext("2d");g.fillStyle="#ffffff";g.font="bold 34px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,128,34);const t=new T.CanvasTexture(cv);return new T.Mesh(new T.PlaneGeometry(1.4,.35),new T.MeshBasicMaterial({map:t,transparent:true}))}
 const labels=[];
 const label=(txt,x,y,z,par,id)=>{const cv=document.createElement("canvas");cv.width=512;cv.height=140;const g=cv.getContext("2d");g.fillStyle="rgba(58,42,63,.25)";g.beginPath();g.roundRect(10,22,496,108,54);g.fill();g.fillStyle="#ffffff";g.strokeStyle="#3a2a3f";g.lineWidth=7;g.beginPath();g.roundRect(6,12,496,108,54);g.fill();g.stroke();g.fillStyle="#3a2a3f";g.font="bold 54px 'Baloo 2',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,254,68);
   const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false}));s.scale.set(2.6,.71,1);s.position.set(x,y,z);s.renderOrder=20;s.userData.room=id;(par||S).add(s);labels.push(s);return s};
 [["hall","🚪 Hall",-4.8,2.5,1.5],["salon","🛋️ Salon",-1.5,2.4,-1],["cuisine","🍳 Cuisine",1.75,2.4,-1],["sdb","🛁 Bain",4.5,2.4,-.5]].forEach(a=>label(a[1],a[2],a[3],a[4],inside,a[0]));
 [["jeux","🎮 Jeux",-4,y1+2.2,0],["detente","🌙 Détente",-.5,y1+2.2,0],["apprendre","📚 Apprendre",2.3,y1+2.2,-.5],["dessin","🎨 Dessin",4.8,y1+2.2,-.5]].forEach(a=>label(a[1],a[2],a[3],a[4],up,a[0]));
 label("🌙 Balcon",.6,Y1+1.7,Z1+1.3,up,"balcon").userData.k="b";label("🥕 Potager",gx,1.9,0,G,"jardin").userData.k="g";labels.forEach(l=>{if(!l.userData.k)l.userData.k=l.parent===inside?"d":"u"});
 labels.forEach(l=>l.visible=false);
 // ---------- caméra : orbite douce avec inertie ----------
 const cam={th:.62,ph:1.12,rad:style==="ile"?44:36,tgt:new T.Vector3(1,2.6,0)},goal={th:.62,ph:1.12,rad:cam.rad,tgt:cam.tgt.clone()};let vth=0,autoSpin=!opts.shot,openF=0,openGoal=0,showUp=1,upGoal=1,roofF=1,roofGoal=1;
 const place=()=>{C.position.set(cam.tgt.x+cam.rad*Math.sin(cam.ph)*Math.sin(cam.th),cam.tgt.y+cam.rad*Math.cos(cam.ph),cam.tgt.z+cam.rad*Math.sin(cam.ph)*Math.cos(cam.th));C.lookAt(cam.tgt)};
 const el=R.domElement,pts=new Map();let moved=0,lastT=0;
 el.style.touchAction="none";
 el.addEventListener("pointerdown",e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;autoSpin=false;vth=0});
 el.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];
   if(pts.size===2){const [a,b]=[...pts.values()],d0=Math.hypot(a[0]-b[0],a[1]-b[1]);pts.set(e.pointerId,[e.clientX,e.clientY]);const [c,d]=[...pts.values()],d1=Math.hypot(c[0]-d[0],c[1]-d[1]);goal.rad=Math.max(10,Math.min(60,goal.rad*d0/d1))}
   else{goal.th-=dx*.007;vth=-dx*.007;goal.ph=Math.max(.45,Math.min(1.42,goal.ph-dy*.005));pts.set(e.pointerId,[e.clientX,e.clientY])}moved+=Math.abs(dx)+Math.abs(dy)});
 const ray=new T.Raycaster(),v2=new T.Vector2();
 const pickAt=(cx,cy)=>{const r=el.getBoundingClientRect();v2.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(v2,C);const vis=pick.filter(m=>{let o=m;while(o){if(!o.visible)return false;o=o.parent}return true});const hit=ray.intersectObjects(vis.concat(labels.filter(l=>l.visible)),false)[0];return hit&&hit.object.userData.room};
 el.addEventListener("pointerup",e=>{pts.delete(e.pointerId);if(moved>8)return;const id=pickAt(e.clientX,e.clientY);if(id&&opts.onRoom)opts.onRoom(id)});
 el.addEventListener("wheel",e=>{e.preventDefault();goal.rad=Math.max(10,Math.min(60,goal.rad*(e.deltaY>0?1.1:.9)))},{passive:false});
 const FOC={hall:[-4.8,1.2,1],salon:[-1.5,1.2,-1],cuisine:[1.75,1.2,-1],sdb:[4.5,1.2,-.5],jardin:[gx,.6,0],balcon:[.6,Y1+.6,Z1+1],jeux:[-4,y1+.8,0],detente:[-.5,y1+.8,0],apprendre:[2.3,y1+.8,-1],dessin:[4.8,y1+.8,-1]};
 const api={
  open(v){openGoal=v?1:0;if(v){roofGoal=0;autoSpin=false;goal.th=Math.round((goal.th-.35)/(Math.PI*2))*Math.PI*2+.35;goal.rad=Math.min(goal.rad,28);goal.ph=1.08}else{roofGoal=1;upGoal=1}},
  floor(n){upGoal=n?1:0;openGoal=1;roofGoal=0},
  focus(id){const f=FOC[id];if(!f)return;autoSpin=false;if(id!=="jardin"){openGoal=1;roofGoal=0;if(["hall","salon","cuisine","sdb"].includes(id))upGoal=0;else upGoal=1}goal.tgt.set(...f);goal.rad=13;goal.ph=1.15;goal.th=Math.round((goal.th-.35)/(Math.PI*2))*Math.PI*2+.35},
  home(){goal.tgt.set(1,2.6,0);goal.rad=style==="ile"?44:36;goal.ph=1.12},
  spin(v){autoSpin=v},
  view(th,ph,rad,tx,ty,tz){Object.assign(cam,{th,ph,rad});Object.assign(goal,{th,ph,rad});if(tx!=null){cam.tgt.set(tx,ty,tz);goal.tgt.set(tx,ty,tz)}},
  set(o){if(o.open!=null)openF=openGoal=o.open;if(o.up!=null)showUp=upGoal=o.up;if(o.roof!=null)roofF=roofGoal=o.roof},
  render(t){step(t,true)},
  pickAt,isOpen:()=>openGoal>.5,isUp:()=>upGoal>.5,
  dispose(){dead=true;try{R.dispose()}catch(e){}}};
 let dead=false;
 function step(t,force){const dt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;const k=1-Math.pow(.0015,dt);
   if(autoSpin)goal.th+=dt*.12;else if(!pts.size&&Math.abs(vth)>1e-4){goal.th+=vth;vth*=.9}
   cam.th+=(goal.th-cam.th)*k;cam.ph+=(goal.ph-cam.ph)*k;cam.rad+=(goal.rad-cam.rad)*k;cam.tgt.lerp(goal.tgt,k);
   openF+=(openGoal-openF)*k*.9;roofF+=(roofGoal-roofF)*k;showUp+=(upGoal-showUp)*k;
   const oa=openF*2.15;fa.rotation.y=fa2.rotation.y=-oa;faR.rotation.y=fa2R.rotation.y=oa;fa2.visible=fa2R.visible=showUp>.05;
   roof.position.y=(1-roofF)*14;roof.visible=roofF>.02;roof.traverse(o=>{if(o.material&&o.material.opacity!==undefined&&!o.userData.ol){}});
   up.position.y=(1-showUp)*12;up.visible=showUp>.03;
   labels.forEach(l=>{const k=l.userData.k;l.visible=k==="g"?true:k==="b"?showUp>.5:openF>.6&&(k==="d"?showUp<.5:showUp>.5)});
   const s=t/1000;anim.forEach(f=>f(s));if(island){island.position.y=Math.sin(s*.5)*.25;HSE.position.y=G.position.y=island.position.y}
   place();R.render(S,C)}
 const loop=t=>{if(dead||!document.body.contains(el)){try{R.dispose()}catch(e){}return}step(t);requestAnimationFrame(loop)};
 if(opts.shot){place();}else requestAnimationFrame(loop);
 if(style==="ile"){/* l'île flotte : la maison et le jardin posés dessus */}
 const ro=()=>{if(dead||!document.body.contains(el))return;const w2=W.clientWidth,h2=W.clientHeight;R.setSize(w2,h2);C.aspect=w2/h2;C.updateProjectionMatrix()};addEventListener("resize",ro);
 return api}

function maisonRun(){
  const MS=(()=>{try{return localStorage.getItem("uy_maison_style")||"savane"}catch(e){return "savane"}})();
  const AMIS={youssouf:["youssouf","Coucou ! C’est moi, Youssouf ! Bienvenue dans ma maison !"],sara:["sara","Salut ! C’est Sara ! J’adore jouer dans ta cour !"],kassim:["kassim","Salut Youssouf ! C’est Kassim. On va voir le potager ?"],ousmane:["ousmane","Bonjour ! C’est Ousmane. Ta maison est trop belle !"]};
  const A=maison3D(T3,$("#mw"),MS,{onRoom:id=>{if(/^ami:/.test(id)){const a=AMIS[id.slice(4)];if(a){try{parcSay(a[0],a[1])}catch(e){say(a[1])}}return}openRoom(id)}});
  const sync=()=>{$("#mtoit").textContent=A.isOpen()?"🏠 Fermer":"🚪 Ouvrir la maison";$("#metg").textContent=A.isUp()?"⬇️ Rez-de-chaussée":"⬆️ Étage"};
  const openRoom=id=>{const r=MROOMS.find(x=>x.id===id);if(!r)return;A.focus(id);sync();$("#mc").hidden=false;$("#mce").textContent=r.e;$("#mcn").textContent=r.n;$("#mcx").textContent=r.t;$("#mgo").textContent=r.b;$("#mgo").onclick=r.go;say(r.n+". "+r.t)};
  $("#mclose").onclick=()=>{$("#mc").hidden=true};
  $("#mtoit").onclick=()=>{const o=!A.isOpen();A.open(o);sync();say(o?"La maison s’ouvre comme une maison de poupée ! Touche une pièce pour la visiter.":"On referme la maison.")};
  $("#metg").onclick=()=>{const u=!A.isUp();A.floor(u?1:0);sync();say(u?"Voici le premier étage : les jeux, la détente, l’espace pour apprendre et le dessin.":"Voici le rez-de-chaussée : le hall, le salon, la cuisine et la salle de bain.")};
  $("#mvue").onclick=()=>{A.home();A.open(false);$("#mc").hidden=true;sync();say("Voici la maison et son jardin.")};
  sync();
}
/*MAISON-END*/