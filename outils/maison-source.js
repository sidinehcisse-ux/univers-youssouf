/*MAISON-START*/
/* ===== La maison de Youssouf en 3D : deux étages, jardin potager, balcon ===== */
const MROOMS=[
 {id:"hall",n:"Le hall d’entrée",e:"🚪",t:"Le hall, c’est l’entrée de la maison. On enlève ses chaussures et on accroche son manteau. L’escalier monte au premier étage.",go:()=>go(home),b:"🏠 Retour à l’accueil"},
 {id:"salon",n:"Le salon ouvert",e:"🛋️",t:"Le salon est ouvert sur la cuisine : c’est là qu’on se retrouve en famille, on discute et on regarde de belles vidéos.",go:()=>go(videos),b:"🎥 Regarder une vidéo"},
 {id:"cuisine",n:"La cuisine américaine",e:"🍳",t:"Une cuisine américaine, c’est une cuisine ouverte sur le salon, avec un comptoir. On y prépare de bons petits plats !",go:()=>go(cuisine),b:"👩‍🍳 Cuisiner une recette"},
 {id:"sdb",n:"La salle de bain",e:"🛁",t:"Dans la salle de bain, on se lave les mains, on prend son bain et on se brosse les dents matin et soir.",go:()=>go(corps),b:"🧍 Découvrir mon corps"},
 {id:"jardin",n:"Le jardin potager",e:"🥕",t:"Dans le potager, on plante des graines. On arrose, et ça pousse : des tomates, des carottes, des salades !",go:()=>go(aliments),b:"🍎 Les fruits et légumes"},
 {id:"balcon",n:"Le balcon",e:"🌙",t:"Du balcon, on regarde le ciel. Le soir, on voit la Lune et les étoiles !",go:()=>go(espace),b:"🚀 Voyager dans l’espace"},
 {id:"jeux",n:"L’espace de jeux",e:"🎮",t:"Au premier étage, voici l’espace de jeux, avec les ballons, le petit toboggan et les jouets.",go:()=>go(jeux),b:"🎮 Jouer"},
 {id:"detente",n:"L’espace détente",e:"🌙",t:"L’espace détente, pour se reposer sur les gros coussins et écouter une histoire tout doucement.",go:()=>go(contes),b:"📖 Écouter une histoire"},
 {id:"apprendre",n:"L’espace pour apprendre",e:"📚",t:"Ici, il y a un bureau, des livres et un tableau. C’est l’endroit pour apprendre et réfléchir.",go:()=>go(ecole),b:"🏫 Aller à l’école"},
 {id:"dessin",n:"L’espace de dessin",e:"🎨",t:"L’espace de dessin, avec le chevalet, les crayons et la peinture. Laisse parler ton imagination !",go:()=>go(dessin),b:"🖍️ Dessiner"}];
function maison(){title("La maison de Youssouf");document.body.classList.add("nodock");
  view.innerHTML=`<div class="mwrap" id="mw"><div class="mload" id="ml">🏠 La maison se construit…</div>
   <div class="mtop"><button class="btn alt" id="mtoit">🏠 Toit</button><button class="btn alt" id="metg">⬆️ Étage 1</button><button class="btn alt" id="mvue">🔄 Tourner</button></div>
   <div class="mcard" id="mc" hidden><div class="mct"><span class="em" id="mce"></span><b id="mcn"></b></div><p id="mcx"></p><div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn" id="mgo"></button><button class="btn alt" id="mclose">✖</button></div></div></div>
   <p class="lead" style="text-align:center;margin-top:8px">👆 Fais glisser pour tourner autour de la maison · touche une pièce pour y entrer</p>`;
  say("Bienvenue dans la maison de Youssouf ! Fais tourner la maison avec ton doigt, et touche une pièce pour la visiter.");
  loadScript("three-lite.js").then(()=>{if(!$("#mw"))return;$("#ml").remove();maisonRun()}).catch(()=>{$("#ml").textContent="😕 La maison 3D ne peut pas s’afficher sur cet appareil."})}
function maisonRun(){
  const T=T3,W=$("#mw"),w=W.clientWidth,h=W.clientHeight;
  const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h);W.prepend(R.domElement);R.domElement.className="mcan";
  const S=new T.Scene();S.background=new T.Color("#8fd3ff");S.fog=new T.Fog("#8fd3ff",40,80);
  const C=new T.PerspectiveCamera(45,w/h,.1,200);
  S.add(new T.HemisphereLight("#ffffff","#7fbf5a",1.1));const sun=new T.DirectionalLight("#fff6e0",1.3);sun.position.set(10,20,12);S.add(sun);
  const pick=[],roofG=new T.Group(),up=new T.Group();S.add(roofG);S.add(up);
  const M=c=>new T.MeshLambertMaterial({color:c});
  const box=(w,h,d,x,y,z,c,room,par)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(c));m.position.set(x,y+h/2,z);(par||S).add(m);if(room){m.userData.room=room;pick.push(m)}return m};
  const cyl=(r,hh,x,y,z,c,room,par,r2)=>{const m=new T.Mesh(new T.CylinderGeometry(r2??r,r,hh,16),M(c));m.position.set(x,y+hh/2,z);(par||S).add(m);if(room){m.userData.room=room;pick.push(m)}return m};
  const ball=(r,x,y,z,c,room,par)=>{const m=new T.Mesh(new T.SphereGeometry(r,16,12),M(c));m.position.set(x,y,z);(par||S).add(m);if(room){m.userData.room=room;pick.push(m)}return m};
  const label=(txt,x,y,z,par)=>{const cv=document.createElement("canvas");cv.width=512;cv.height=128;const g=cv.getContext("2d");g.fillStyle="rgba(255,255,255,.92)";g.beginPath();g.roundRect?g.roundRect(4,14,504,100,50):g.rect(4,14,504,100);g.fill();g.fillStyle="#24304f";g.font="bold 46px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(txt,256,66);
    const m=new T.Mesh(new T.PlaneGeometry(3.2,.8),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthTest:!par}));m.renderOrder=10;m.position.set(x,y,z);(par||S).add(m);labels.push(m);return m};
  const labels=[];
  // sol, jardin
  const g0=new T.Mesh(new T.PlaneGeometry(80,80),M("#7cc95a"));g0.rotation.x=-Math.PI/2;S.add(g0);
  box(16,.05,3,0,0,6.2,"#e9d8b4");// allée
  const gx=9.5;box(5,.1,8,gx,0,0,"#7a5530","jardin");
  for(let r=0;r<3;r++){box(4,.35,1.4,gx,0,-2.6+r*2.6,"#8b5a2b","jardin");for(let k=0;k<5;k++){const px=gx-1.6+k*.8,pz=-2.6+r*2.6;if(r===0){cyl(.06,.35,px,.35,pz,"#3a8f3a","jardin");ball(.13,px,.8,pz,"#e8463b","jardin")}else if(r===1){cyl(.09,.3,px,.35,pz,"#ff8c1a","jardin",null,.02);cyl(.02,.3,px,.6,pz,"#2f9e44","jardin")}else ball(.25,px,.55,pz,"#58c46b","jardin")}}
  [[-12,-6],[-11,6],[13,-7],[14,6]].forEach(([x,z])=>{cyl(.25,1.6,x,0,z,"#8b5a2b");ball(1.3,x,2.4,z,"#3fa34d")});
  // maison : rez-de-chaussée
  const H=2.6,X0=-6,X1=6,Z0=-4,Z1=4;
  box(12,.2,8,0,0,0,"#e9e3d8");
  [["hall",-6,-3.5,"#d9c7a6"],["salon",-3.5,0.5,"#c9a57a"],["cuisine",0.5,3,"#e6e9ef"],["sdb",3,6,"#bfe6f5"]].forEach(([r,a,b,c])=>box(b-a-.05,.04,7.9,(a+b)/2,.2,0,c,r));
  box(12,H,.2,0,.2,Z0,"#fff4e0");box(.2,H,8,X0,.2,0,"#ffe9c7");box(.2,H,8,X1,.2,0,"#ffe9c7");
  box(.12,H,6,-3.5,.2,-1,"#ffe9c7");box(.12,H,8,3,.2,0,"#ffe9c7");
  // hall : porte, porte-manteau, escalier
  box(1.2,2.1,.06,-4.8,.2,Z1-.05,"#8b5a2b","hall");box(.6,.1,.3,-5.6,1.6,-3.7,"#555","hall");
  for(let i=0;i<10;i++)box(1,.28*(i+1),.6,-5.4,.2,3-i*.6,"#b07a45","hall");
  // salon : canapé, tapis, télé
  box(2.6,.5,1,-1.5,.2,-3.2,"#5b8def","salon");box(2.6,.6,.3,-1.5,.7,-3.65,"#4a76cc","salon");box(2.4,.05,1.8,-1.5,.24,-1.2,"#ff9ec7","salon");box(1.6,.9,.08,-1.5,1,1.5,"#222","salon");box(1.8,.4,.4,-1.5,.2,1.6,"#8b5a2b","salon");
  // cuisine américaine : comptoir, frigo, plaques, four
  box(2.2,1,.7,1.7,.2,.4,"#ffffff","cuisine");box(2.3,.08,.8,1.7,1.2,.4,"#8b5a2b","cuisine");[0,1,2].forEach(i=>box(.35,.7,.35,1.0+i*.7,.2,1.3,"#ffb020","cuisine"));
  box(2.4,.95,.6,1.7,.2,-3.6,"#e6e9ef","cuisine");box(.7,.05,.5,1.2,1.15,-3.6,"#222","cuisine");box(.7,.6,.05,2.2,.4,-3.28,"#444","cuisine");box(.7,2,.7,0.95,.2,-2.6,"#dfe6ee","cuisine");
  // salle de bain : baignoire, lavabo, miroir
  box(1.6,.6,.8,4.5,.2,-3.4,"#ffffff","sdb");box(1.4,.1,.6,4.5,.75,-3.4,"#7fd3ff","sdb");cyl(.3,.9,4.6,.2,1.5,"#ffffff","sdb");box(.8,.6,.05,4.6,1.4,3.9,"#cfefff","sdb");box(.5,.8,.5,5.3,.2,1.6,"#f2f2f2","sdb");
  // étage
  const H2=H+.4;box(12,.2,8,0,H+.2,0,"#e9e3d8",null,up);
  [["jeux",-6,-2,"#ffd6e8"],["detente",-2,1,"#e8dcff"],["apprendre",1,3.5,"#d9f2e3"],["dessin",3.5,6,"#fff1c2"]].forEach(([r,a,b,c])=>box(b-a-.05,.04,7.9,(a+b)/2,H2,0,c,r,up));
  box(12,H,.2,0,H2,Z0,"#fff4e0",null,up);box(.2,H,8,X0,H2,0,"#ffe9c7",null,up);box(.2,H,8,X1,H2,0,"#ffe9c7",null,up);box(.12,1.1,8,-2,H2,0,"#ffe9c7",null,up);box(.12,1.1,8,1,H2,0,"#ffe9c7",null,up);box(.12,1.1,8,3.5,H2,0,"#ffe9c7",null,up);
  // jeux : ballons, petit toboggan, cubes
  [["#e8463b",-5,-2],["#2a9df4",-4.2,-1.4],["#ffd23f",-3.4,-2.4]].forEach(([c,x,z])=>ball(.35,x,H2+.35,z,c,"jeux",up));box(.4,1.2,.4,-3,H2,1.5,"#2bb673","jeux",up);const tb=box(.6,.08,1.8,-3.6,H2+.55,1.9,"#ffb020","jeux",up);tb.rotation.x=.55;
  [["#ff6fa8",-5.2,1.6],["#8e5cf7",-4.6,2.2],["#2bb673",-5.2,2.6]].forEach(([c,x,z])=>box(.45,.45,.45,x,H2,z,c,"jeux",up));
  // détente : poufs, tapis, lampe
  box(2.4,.05,2.4,-.5,H2+.04,0,"#b9a7ff","detente",up);ball(.55,-1.2,H2+.45,-.6,"#ff9ec7","detente",up);ball(.55,.2,H2+.45,.7,"#7fd3ff","detente",up);cyl(.05,1.4,.5,H2,-3,"#555","detente",up);cyl(.35,.4,.5,H2+1.4,-3,"#ffd23f","detente",up,.15);
  // apprendre : bureau, chaise, étagère, tableau
  box(1.4,.75,.7,2.2,H2,-2.8,"#c98a4b","apprendre",up);box(.5,.45,.5,2.2,H2,-2,"#2a6fd6","apprendre",up);box(.4,1.8,1.6,1.3,H2,-.5,"#8b5a2b","apprendre",up);
  [0,1,2].forEach(i=>[0,1,2,3].forEach(j=>box(.3,.4,.12,1.3,H2+.2+i*.55,-1.1+j*.35,["#e8463b","#2bb673","#ffd23f","#2a9df4"][j],"apprendre",up)));box(1.6,1,.06,2.3,H2+1,-3.85,"#2f5d3a","apprendre",up);
  // dessin : chevalet, table, pots
  const ch=box(.9,1.2,.06,4.6,H2+.4,-2.5,"#ffffff","dessin",up);ch.rotation.x=-.2;cyl(.04,1.4,4.6,H2,-2.3,"#8b5a2b","dessin",up);box(1.4,.6,.8,4.7,H2,.6,"#ffffff","dessin",up);[["#e8463b",4.3],["#2a9df4",4.6],["#ffd23f",4.9],["#2bb673",5.2]].forEach(([c,x])=>cyl(.1,.3,x,H2+.6,.6,c,"dessin",up));
  // balcon
  box(4,.2,1.6,0,H+.2,Z1+.8,"#d8cfc0","balcon",up);[-2,2].forEach(x=>box(.08,.8,1.6,x,H2,Z1+.8,"#8e5cf7","balcon",up));box(4,.08,.08,0,H2+.8,Z1+1.6,"#8e5cf7","balcon",up);for(let i=0;i<9;i++)box(.05,.8,.05,-1.8+i*.45,H2,Z1+1.6,"#8e5cf7","balcon",up);
  ball(.3,1.5,H2+.3,Z1+.6,"#ff6b2b","balcon",up);
  // toit
  const rf=box(12.8,.25,8.8,0,H2+H,0,"#c0533b",null,roofG);const rf2=new T.Mesh(new T.CylinderGeometry(0,7.2,2.2,4,1),M("#d9633f"));rf2.rotation.y=Math.PI/4;rf2.scale.set(1.25,1,.85);rf2.position.set(0,H2+H+1.35,0);roofG.add(rf2);
  roofG.visible=false;
  // étiquettes
  [["hall","🚪 Hall",-4.8,2.4,2],["salon","🛋️ Salon",-1.5,2.2,-.5],["cuisine","🍳 Cuisine",1.7,2.2,-.8],["sdb","🛁 Salle de bain",4.5,2.2,0],["jardin","🥕 Potager",gx,1.6,0]].forEach(a=>label(a[1],a[2],a[3],a[4]));
  [["jeux","🎮 Jeux",-4,H2+2.1,0],["detente","🌙 Détente",-.5,H2+2.1,0],["apprendre","📚 Apprendre",2.3,H2+2.1,0],["dessin","🎨 Dessin",4.8,H2+2.1,0],["balcon","🌙 Balcon",0,H2+1.6,Z1+1.2]].forEach(a=>label(a[1],a[2],a[3],a[4],up));
  // caméra orbitale
  let th=.55,ph=1.05,rad=24,tgt=new T.Vector3(1.5,2.4,0),auto=true,showUp=true;
  const place=()=>{C.position.set(tgt.x+rad*Math.sin(ph)*Math.sin(th),tgt.y+rad*Math.cos(ph),tgt.z+rad*Math.sin(ph)*Math.cos(th));C.lookAt(tgt);labels.forEach(l=>l.quaternion.copy(C.quaternion))};
  let down=null,moved=0;const el=R.domElement,pts=new Map();
  el.addEventListener("pointerdown",e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);down=[e.clientX,e.clientY];moved=0;auto=false});
  el.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];
    if(pts.size===2){const [a,b]=[...pts.values()],d0=Math.hypot(a[0]-b[0],a[1]-b[1]);pts.set(e.pointerId,[e.clientX,e.clientY]);const [c,d]=[...pts.values()],d1=Math.hypot(c[0]-d[0],c[1]-d[1]);rad=Math.max(9,Math.min(40,rad*d0/d1));}
    else{th-=dx*.008;ph=Math.max(.35,Math.min(1.45,ph-dy*.006));pts.set(e.pointerId,[e.clientX,e.clientY])}moved+=Math.abs(dx)+Math.abs(dy);place()});
  const ray=new T.Raycaster(),v2=new T.Vector2();
  el.addEventListener("pointerup",e=>{pts.delete(e.pointerId);if(moved>8||!down)return;const r=el.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,C);
    const hit=ray.intersectObjects(pick.filter(m=>showUp||!up.children.includes(m)),false)[0];if(hit)openRoom(hit.object.userData.room)});
  el.addEventListener("wheel",e=>{e.preventDefault();rad=Math.max(9,Math.min(40,rad*(e.deltaY>0?1.1:.9)));place()},{passive:false});
  const openRoom=id=>{const r=MROOMS.find(x=>x.id===id);if(!r)return;$("#mc").hidden=false;$("#mce").textContent=r.e;$("#mcn").textContent=r.n;$("#mcx").textContent=r.t;$("#mgo").textContent=r.b;$("#mgo").onclick=r.go;say(r.n+". "+r.t);
    const focus={hall:[-4.8,1,1],salon:[-1.5,1,-1],cuisine:[1.7,1,-1],sdb:[4.5,1,0],jardin:[gx,.6,0],balcon:[0,H2,Z1+1],jeux:[-4,H2+.6,0],detente:[-.5,H2+.6,0],apprendre:[2.3,H2+.6,-1],dessin:[4.8,H2+.6,-1]}[id];
    const from=tgt.clone(),to=new T.Vector3(...focus),r0=rad,r1=12,t0=performance.now();const an=t=>{const f=Math.min(1,(t-t0)/700);tgt.lerpVectors(from,to,f);rad=r0+(r1-r0)*f;place();if(f<1)requestAnimationFrame(an)};requestAnimationFrame(an)};
  $("#mclose").onclick=()=>{$("#mc").hidden=true};
  $("#mtoit").onclick=()=>{roofG.visible=!roofG.visible;if(roofG.visible){up.visible=true;showUp=true}say(roofG.visible?"Voici le toit de la maison !":"On enlève le toit pour voir dedans.")};
  $("#metg").onclick=()=>{showUp=!showUp;up.visible=showUp;roofG.visible=false;$("#metg").textContent=showUp?"⬆️ Étage 1":"⬇️ Rez-de-chaussée";say(showUp?"Voici le premier étage : les jeux, la détente, l’espace pour apprendre et le dessin.":"Voici le rez-de-chaussée : le hall, le salon, la cuisine américaine et la salle de bain.")};
  $("#mvue").onclick=()=>{auto=!auto};
  place();
  const loop=()=>{if(!document.body.contains(el)){try{R.dispose()}catch(e){}return}if(auto){th+=.0025;place()}R.render(S,C);requestAnimationFrame(loop)};loop();
  addEventListener("resize",()=>{if(!document.body.contains(el))return;const w2=W.clientWidth,h2=W.clientHeight;R.setSize(w2,h2);C.aspect=w2/h2;C.updateProjectionMatrix()});
}
/*MAISON-END*/
