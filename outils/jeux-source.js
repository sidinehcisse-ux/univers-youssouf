/*JEUX-START*/
/* ===================== L'ESPACE DE JEUX ===================== */
const JEUX=[
 {e:"🎨",n:"Coloriage magique",s:"Touche une couleur, puis une partie du dessin",c:"c4",go:()=>go(colorMenu)},
 {e:"🖍️",n:"Dessin libre",s:"Dessine ce que tu veux",c:"c7",go:()=>go(dessin)},
 {e:"✨",n:"Relie les points",s:"1, 2, 3… un dessin apparaît !",c:"c5",go:()=>go(pointsMenu)},
 {e:"🃏",n:"Memory",s:"Retrouve les paires",c:"c2",go:()=>go(memory,0)},
 {e:"🧩",n:"Puzzle",s:"Remets les morceaux en place",c:"c8",go:()=>go(puzzleMenu)},
 {e:"🎈",n:"Éclate les ballons",s:"Trouve le bon ballon",c:"c3",go:()=>go(ballons)},
 {e:"🏃",n:"La course de Youssouf",s:"Saute par-dessus les cailloux !",c:"c1",go:()=>go(courseJeu)},
 {e:"🗺️",n:"La chasse au trésor",s:"Une grande aventure autour du monde",c:"c6",go:()=>go(tresor)},
 {e:"🌑",n:"Le jeu des ombres",s:"À qui est cette ombre ?",c:"c2",go:()=>go(ombres)},
 {e:"🔍",n:"Trouve l’intrus",s:"Lequel n’est pas pareil ?",c:"c4",go:()=>go(intrus)},
 {e:"🐭",n:"Le labyrinthe",s:"10 niveaux à réfléchir",c:"c7",go:()=>go(labyrinthe,0)},
 {e:"🎵",n:"Le jeu de Simon",s:"Répète les couleurs",c:"c5",go:()=>go(simon)},
 {e:"♻️",n:"Le tri des déchets",s:"Chaque déchet dans la bonne poubelle",c:"c2",go:()=>go(triDechets)},
 {e:"🛒",n:"La marchande",s:"Paie avec les bonnes pièces",c:"c6",go:()=>go(marchande)},
 {e:"🔊",n:"Qui fait ce bruit ?",s:"Meuh, cocorico, coin coin…",c:"c1",go:()=>go(crisAnimaux)},
 {e:"📏",n:"Du plus petit au plus grand",s:"Range dans l’ordre",c:"c8",go:()=>go(petitGrand)},
 {e:"🎣",n:"La pêche aux nombres",s:"Attrape le bon numéro",c:"c3",go:()=>go(pecheNombres)},
 {e:"👕",n:"Habille-toi selon la météo",s:"Soleil, pluie ou neige ?",c:"c4",go:()=>go(habille)},
 {e:"❌",n:"Le morpion",s:"Aligne trois croix",c:"c7",go:()=>go(morpion)}
];
function jeux(){
  title("Les jeux");
  view.innerHTML=`<h1>🎮 L’espace de jeux</h1><p class="lead">Dessine, colorie, réfléchis et pars à l’aventure !</p>`+tiles(JEUX,"grid big");
  say("Bienvenue dans l’espace de jeux ! À quoi veux-tu jouer ?");bindTiles(JEUX,t=>t.go());
}
/* ---------- Coloriage ---------- */
const COLO=[
 {n:"La maison",e:"🏠",s:`<rect class="rg" x="0" y="0" width="300" height="270" data-k="ciel"/><circle class="rg" cx="255" cy="45" r="26"/><rect class="rg" x="190" y="72" width="22" height="50"/><polygon class="rg" points="45,150 150,62 255,150"/><rect class="rg" x="60" y="148" width="180" height="122"/><rect class="rg" x="130" y="200" width="40" height="70"/><rect class="rg" x="78" y="168" width="38" height="36"/><rect class="rg" x="184" y="168" width="38" height="36"/><rect class="rg" x="0" y="270" width="300" height="30"/><circle class="rg" cx="40" cy="250" r="18"/><rect class="rg" x="36" y="252" width="8" height="18"/>`},
 {n:"Le poisson",e:"🐟",s:`<rect class="rg" x="0" y="0" width="300" height="300"/><polygon class="rg" points="215,150 285,95 285,205"/><ellipse class="rg" cx="140" cy="150" rx="95" ry="62"/><polygon class="rg" points="120,92 165,50 185,98"/><polygon class="rg" points="130,208 160,245 175,205"/><path class="rg" d="M150,92 Q170,150 150,208 L175,206 Q195,150 175,94Z"/><circle class="rg" cx="90" cy="135" r="13"/><circle class="rg" cx="40" cy="70" r="12"/><circle class="rg" cx="62" cy="38" r="8"/><path class="rg" d="M0,300 Q40,250 80,300Z"/><path class="rg" d="M220,300 Q250,240 290,300Z"/>`},
 {n:"La fleur",e:"🌸",s:`<rect class="rg" x="0" y="0" width="300" height="300"/><rect class="rg" x="144" y="140" width="12" height="110"/><ellipse class="rg" cx="115" cy="205" rx="30" ry="12" transform="rotate(-25 115 205)"/><ellipse class="rg" cx="185" cy="190" rx="30" ry="12" transform="rotate(25 185 190)"/>${[0,60,120,180,240,300].map(a=>`<ellipse class="rg" cx="150" cy="80" rx="22" ry="40" transform="rotate(${a} 150 120)"/>`).join("")}<circle class="rg" cx="150" cy="120" r="26"/><polygon class="rg" points="105,245 195,245 180,295 120,295"/>`},
 {n:"La fusée",e:"🚀",s:`<rect class="rg" x="0" y="0" width="300" height="300"/><polygon class="rg" points="40,40 46,55 62,55 49,64 54,80 40,70 26,80 31,64 18,55 34,55"/><polygon class="rg" points="250,70 254,80 265,80 256,87 260,98 250,91 240,98 244,87 235,80 246,80"/><polygon class="rg" points="122,215 95,250 122,245"/><polygon class="rg" points="178,215 205,250 178,245"/><rect class="rg" x="120" y="70" width="60" height="175" rx="18"/><polygon class="rg" points="120,78 150,15 180,78"/><circle class="rg" cx="150" cy="120" r="18"/><circle class="rg" cx="150" cy="170" r="12"/><polygon class="rg" points="130,245 150,295 170,245"/>`},
 {n:"Le papillon",e:"🦋",s:`<rect class="rg" x="0" y="0" width="300" height="300"/><ellipse class="rg" cx="95" cy="105" rx="60" ry="55"/><ellipse class="rg" cx="205" cy="105" rx="60" ry="55"/><ellipse class="rg" cx="105" cy="200" rx="45" ry="45"/><ellipse class="rg" cx="195" cy="200" rx="45" ry="45"/><circle class="rg" cx="90" cy="100" r="20"/><circle class="rg" cx="210" cy="100" r="20"/><circle class="rg" cx="105" cy="200" r="16"/><circle class="rg" cx="195" cy="200" r="16"/><ellipse class="rg" cx="150" cy="150" rx="13" ry="85"/><path d="M145,70 Q125,30 110,25 M155,70 Q175,30 190,25" fill="none" stroke="#24304f" stroke-width="4"/>`},
 {n:"La voiture",e:"🚗",s:`<rect class="rg" x="0" y="0" width="300" height="230"/><rect class="rg" x="0" y="230" width="300" height="70"/><polygon class="rg" points="85,140 110,90 195,90 225,140"/><polygon class="rg" points="100,138 117,102 148,102 148,138"/><polygon class="rg" points="156,138 156,102 190,102 210,138"/><rect class="rg" x="30" y="138" width="240" height="60" rx="18"/><rect class="rg" x="245" y="150" width="22" height="14" rx="5"/><circle class="rg" cx="85" cy="200" r="28"/><circle class="rg" cx="215" cy="200" r="28"/><circle class="rg" cx="85" cy="200" r="11"/><circle class="rg" cx="215" cy="200" r="11"/>`},
 {n:"Le chat",e:"🐱",s:`<rect class="rg" x="0" y="0" width="300" height="300"/><path class="rg" d="M215,230 Q290,220 270,140 Q262,180 225,200Z"/><ellipse class="rg" cx="150" cy="215" rx="75" ry="65"/><polygon class="rg" points="88,80 100,20 130,62"/><polygon class="rg" points="212,80 200,20 170,62"/><circle class="rg" cx="150" cy="110" r="65"/><ellipse class="rg" cx="125" cy="100" rx="11" ry="15"/><ellipse class="rg" cx="175" cy="100" rx="11" ry="15"/><polygon class="rg" points="140,125 160,125 150,137"/><path d="M150,137 Q140,150 128,145 M150,137 Q160,150 172,145 M100,128 L60,120 M100,136 L60,140 M200,128 L240,120 M200,136 L240,140" fill="none" stroke="#24304f" stroke-width="3"/>`}
];
const PAL=[["#ff4d4d","rouge"],["#ff922b","orange"],["#ffd43b","jaune"],["#51cf66","vert"],["#2f9e44","vert foncé"],["#4dabf7","bleu ciel"],["#1c7ed6","bleu"],["#845ef7","violet"],["#f783ac","rose"],["#a0522d","marron"],["#868e96","gris"],["#212529","noir"],["#ffffff","blanc"]];
function colorMenu(){title("Coloriage magique");
  view.innerHTML=`<h1>🎨 Coloriage magique</h1><p class="lead">Choisis un dessin à colorier.</p><div class="grid">${COLO.map((c,i)=>`<button class="tile c${(i%8)+1}" data-i="${i}"><span class="em">${c.e}</span><b>${c.n}</b></button>`).join("")}</div>`;
  say("Choisis un dessin à colorier !");view.querySelectorAll(".tile").forEach(b=>b.onclick=()=>go(coloriage,+b.dataset.i))}
function coloriage(i){const c=COLO[i];title(c.n);let col=PAL[0][0];
  view.innerHTML=`<div class="panel" style="text-align:center"><svg viewBox="0 0 300 300" class="colsvg" id="cs">${c.s}</svg>
   <div class="pal">${PAL.map((p,k)=>`<button class="pc${k?"":" on"}" data-k="${k}" style="background:${p[0]}" aria-label="${p[1]}"></button>`).join("")}</div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn alt" id="cfill">🪄 Colorie tout au hasard</button><button class="btn alt" id="cclr">🧽 Tout effacer</button></div></div>`;
  const R=[...view.querySelectorAll(".rg")];let done=false;
  R.forEach(r=>{r.setAttribute("fill","#fff");r.onclick=()=>{r.setAttribute("fill",col);r.dataset.c=1;if(!done&&R.every(x=>x.dataset.c)){done=true;addStar();say("Bravo ! Ton dessin est magnifique !")}}});
  view.querySelectorAll(".pc").forEach(b=>b.onclick=()=>{view.querySelectorAll(".pc").forEach(x=>x.classList.remove("on"));b.classList.add("on");col=PAL[+b.dataset.k][0];say(PAL[+b.dataset.k][1],null,"fr-FR",.9)});
  $("#cclr").onclick=()=>{R.forEach(r=>{r.setAttribute("fill","#fff");delete r.dataset.c});done=false};
  $("#cfill").onclick=()=>{R.forEach(r=>{r.setAttribute("fill",PAL[rnd(0,9)][0]);r.dataset.c=1})};
  say("Choisis une couleur en bas, puis touche une partie du dessin.")}
/* ---------- Relie les points ---------- */
const DOTS=[
 {n:"L’étoile",e:"⭐",col:"#ffd43b",p:[[50,5],[62,38],[97,38],[69,59],[80,93],[50,72],[20,93],[31,59],[3,38],[38,38]]},
 {n:"La maison",e:"🏠",col:"#ff8787",p:[[15,90],[15,45],[50,12],[85,45],[85,90],[60,90],[60,65],[40,65],[40,90]]},
 {n:"Le cœur",e:"❤️",col:"#ff4d6d",p:[[50,92],[12,55],[6,32],[16,14],[34,10],[50,25],[66,10],[84,14],[94,32],[88,55]]},
 {n:"Le poisson",e:"🐟",col:"#4dabf7",p:[[8,50],[30,28],[60,24],[78,40],[95,22],[95,78],[78,60],[60,76],[30,72]]},
 {n:"Le bateau",e:"⛵",col:"#ffa94d",p:[[10,68],[90,68],[78,88],[22,88],[10,68],[48,68],[48,8],[82,58],[52,58]]},
 {n:"La fusée",e:"🚀",col:"#748ffc",p:[[50,4],[66,26],[66,70],[80,88],[60,80],[40,80],[20,88],[34,70],[34,26]]}
];
function pointsMenu(){title("Relie les points");
  view.innerHTML=`<h1>✨ Relie les points</h1><p class="lead">Touche les points dans l’ordre : 1, 2, 3… Que va-t-il apparaître ?</p><div class="grid">${DOTS.map((d,i)=>`<button class="tile c${(i%8)+1}" data-i="${i}"><span class="em">❓</span><b>Dessin ${i+1}</b></button>`).join("")}</div>`;
  say("Relie les points dans l’ordre pour découvrir le dessin !");view.querySelectorAll(".tile").forEach(b=>b.onclick=()=>go(points,+b.dataset.i))}
function points(i){const d=DOTS[i];title("Relie les points");let n=0;
  const P=d.p.map(q=>[q[0]*3,q[1]*3]);
  view.innerHTML=`<div class="panel" style="text-align:center"><svg viewBox="-10 -10 320 320" class="colsvg" id="ds"><polygon id="dfill" points="${P.map(q=>q.join(",")).join(" ")}" fill="${d.col}" opacity="0"/><polyline id="dl" points="" fill="none" stroke="#1c7ed6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${P.map((q,k)=>`<g class="dot" data-k="${k}"><circle cx="${q[0]}" cy="${q[1]}" r="17" fill="#fff" stroke="#24304f" stroke-width="3"/><text x="${q[0]}" y="${q[1]+7}" text-anchor="middle" font-size="20" font-weight="800" fill="#24304f">${k+1}</text></g>`).join("")}</svg><div class="fb" id="fb"></div></div>`;
  const pts=[];const upd=()=>$("#dl").setAttribute("points",pts.map(q=>q.join(",")).join(" "));
  view.querySelectorAll(".dot").forEach(g=>g.onclick=()=>{const k=+g.dataset.k;if(k!==n){say("Cherche le numéro "+nomFr(n+1)+" !");return}
    pts.push(P[k]);upd();g.querySelector("circle").setAttribute("fill","#ffd84d");say(nomFr(k+1),null,"fr-FR",1);n++;
    if(n===P.length){pts.push(P[0]);upd();$("#dfill").style.transition="opacity 1s";$("#dfill").setAttribute("opacity",".85");addStar();$("#fb").innerHTML=`<span class="em" style="font-size:60px">${d.e}</span> C’est ${d.n.toLowerCase()} !`;setTimeout(()=>say("Bravo ! C’est "+d.n.toLowerCase()+" !"),600)}});
  say("Commence par le numéro un.")}
/* ---------- Memory ---------- */
function memory(lv){const SETS=["🦁🐘🦒🐼🐸🐧🦋🐢","🍎🍌🍓🍉🍇🥕🌽🍍","🚀🚗✈️🚂⛵🚲🚁🚌"];const nb=lv===0?6:8;
  const set=[...new Intl.Segmenter().segment(SETS[rnd(0,2)])].map(s=>s.segment).slice(0,nb);
  const cards=set.concat(set).sort(()=>Math.random()-.5);title("Memory");let open=[],found=0,coups=0,lock=false;
  view.innerHTML=`<div class="panel"><div class="row" style="justify-content:space-between"><b id="mc">Coups : 0</b><div class="row"><button class="btn alt" id="m1">😊 Facile</button><button class="btn alt" id="m2">🤓 Plus dur</button></div></div><div class="memg" style="grid-template-columns:repeat(4,1fr)">${cards.map((c,k)=>`<button class="memc" data-k="${k}"><span class="back">❓</span><span class="front em">${c}</span></button>`).join("")}</div><div class="fb" id="fb"></div></div>`;
  $("#m1").onclick=()=>{cur.arg=0;memory(0)};$("#m2").onclick=()=>{cur.arg=1;memory(1)};
  view.querySelectorAll(".memc").forEach(b=>b.onclick=()=>{if(lock||b.classList.contains("on")||b.classList.contains("ok"))return;b.classList.add("on");open.push(b);
    if(open.length===2){coups++;$("#mc").textContent="Coups : "+coups;const[a,c]=open;if(cards[+a.dataset.k]===cards[+c.dataset.k]){a.classList.add("ok");c.classList.add("ok");open=[];found++;say(["Bravo !","Une paire !","Super !"][rnd(0,2)]);
      if(found===nb){addStar();$("#fb").textContent="🎉 Tu as trouvé toutes les paires en "+coups+" coups !";say("Bravo ! Tu as trouvé toutes les paires !")}}
     else{lock=true;setTimeout(()=>{a.classList.remove("on");c.classList.remove("on");open=[];lock=false},900)}}});
  say("Retourne deux cartes pour trouver les paires pareilles !")}
/* ---------- Puzzle ---------- */
const PUZ=["🦁","🐘","🚀","🏰","🐼","🦋","🌍","🦖"];
function puzzleMenu(){title("Puzzle");view.innerHTML=`<h1>🧩 Puzzle</h1><p class="lead">Choisis une image.</p><div class="grid">${PUZ.map((p,i)=>`<button class="tile c${(i%8)+1}" data-i="${i}"><span class="em">${p}</span></button>`).join("")}</div>`;
  say("Choisis l’image de ton puzzle !");view.querySelectorAll(".tile").forEach(b=>b.onclick=()=>go(puzzle,+b.dataset.i))}
function puzzle(i){title("Puzzle");const ch=PUZ[i],e=EMO[ch]||EMO[ch+"️"];const N=3;
  const url="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e[1]} ${e[2]}">${e[0]}</svg>`);
  let ord=[...Array(N*N).keys()];do{ord.sort(()=>Math.random()-.5)}while(ord.every((v,k)=>v===k));let sel=null;
  const draw=()=>{$("#pz").innerHTML=ord.map((v,k)=>`<button class="pzc${sel===k?" sel":""}" data-k="${k}" style="background-image:url('${url}'),linear-gradient(#fff,#eef4ff);background-size:${N*100}% ${N*100}%,100%;background-position:${(v%N)*50}% ${Math.floor(v/N)*50}%,0 0"></button>`).join("");
    view.querySelectorAll(".pzc").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(sel===null){sel=k;draw();return}[ord[sel],ord[k]]=[ord[k],ord[sel]];sel=null;draw();
      if(ord.every((v,j)=>v===j)){addStar();$("#fb").textContent="🎉 Bravo, le puzzle est fini !";say("Bravo ! Tu as fini le puzzle !")}})};
  view.innerHTML=`<div class="panel" style="text-align:center"><p class="q">Touche deux morceaux pour les échanger</p><div class="row" style="justify-content:center;gap:20px;align-items:flex-start"><div class="pz" id="pz"></div><div><small>Le modèle</small><br><img src="${url}" style="width:110px;opacity:.6"></div></div><div class="fb" id="fb"></div></div>`;
  draw();say("Touche deux morceaux pour les échanger, et reconstruis l’image !")}
/* ---------- Ballons ---------- */
function ballons(){title("Éclate les ballons");let score=0,target=null,alive=true,bs=[];
  const COLS=[["#ff4d4d","rouge"],["#1c7ed6","bleu"],["#51cf66","vert"],["#ffd43b","jaune"],["#845ef7","violet"],["#ff922b","orange"]];
  view.innerHTML=`<div class="panel"><p class="q" id="bq" style="text-align:center"></p><div class="bzone" id="bz"></div><p style="text-align:center;font-weight:800">Score : <span id="bsc">0</span> ⭐</p></div>`;
  const z=$("#bz");
  const newT=()=>{const m=rnd(0,2);if(m===0){const c=COLS[rnd(0,5)];target={t:"c",v:c[0],s:"le ballon "+c[1]}}else if(m===1){const l="ABCDEFGHILMNOPRSTU"[rnd(0,17)];target={t:"l",v:l,s:"la lettre "+l}}else{const n=rnd(1,20);target={t:"n",v:String(n),s:"le nombre "+nomFr(n)}}$("#bq").textContent="Éclate "+target.s+" !";say("Éclate "+target.s+" !")};
  const spawn=()=>{if(!alive||!z.isConnected)return;const c=COLS[rnd(0,5)],good=Math.random()<.35;let lab="";
    if(target.t==="l")lab=good?target.v:"ABCDEFGHILMNOPRSTU"[rnd(0,17)];if(target.t==="n")lab=good?target.v:String(rnd(1,20));
    const col=target.t==="c"&&good?target.v:c[0];const b=document.createElement("button");b.className="bal";b.style.left=rnd(2,82)+"%";b.style.background=`radial-gradient(circle at 35% 30%,#fff8,${col} 45%)`;b.textContent=lab;b.dataset.col=col;b.dataset.lab=lab;z.appendChild(b);
    const o={b,y:z.clientHeight,v:.6+Math.random()*.6+score*.03};bs.push(o);
    b.onclick=()=>{const ok=target.t==="c"?b.dataset.col===target.v:b.dataset.lab===target.v;if(ok){score++;$("#bsc").textContent=score;b.classList.add("pop");setTimeout(()=>b.remove(),300);bs=bs.filter(x=>x!==o);addStar();say("Bravo !");setTimeout(newT,900)}else{b.classList.add("no");say("Non, pas celui-là !")}};
    setTimeout(spawn,900+rnd(0,700))};
  const loop=()=>{if(!z.isConnected){alive=false;return}for(const o of bs){o.y-=o.v*2;o.b.style.top=o.y+"px";if(o.y<-90){o.b.remove();o.dead=1}}bs=bs.filter(o=>!o.dead);requestAnimationFrame(loop)};
  newT();spawn();loop()}
/* ---------- La course ---------- */
function courseJeu(){title("La course de Youssouf");
  view.innerHTML=`<div class="panel" style="padding:8px"><canvas id="rc" class="runcv"></canvas><div class="row" style="justify-content:center;margin-top:8px"><button class="btn" id="rgo">▶️ Jouer</button></div><p style="text-align:center;margin:4px 0 0">Touche l’écran pour sauter par-dessus les cailloux et attrape les étoiles !</p></div>`;
  const cv=$("#rc"),ctx=cv.getContext("2d");let W=0,H=0,d=1;const fit=()=>{const r=cv.getBoundingClientRect();d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)};fit();
  const img=ch=>{const e=EMO[ch]||EMO[ch+"️"],i=new Image();if(e)i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 ${e[1]} ${e[2]}">${e[0]}</svg>`);return i};
  const I={me:img("🏃"),rock:img("🪨"),cac:img("🌵"),star:img("⭐"),apple:img("🍎"),tree:img("🌳"),sun:img("☀️"),cloud:img("☁️")};
  let run=false,y=0,vy=0,obs=[],items=[],t=0,score=0,speed=4,lives=3,hurt=0,bgx=0,last=0;const G=()=>H*.78,S=()=>Math.min(70,H*.2);
  const jump=()=>{if(!run)return;if(y===0){vy=-(H*.034+4);say("hop",null,"fr-FR",1.2)}};
  cv.onpointerdown=e=>{e.preventDefault();jump()};
  const start=()=>{fit();run=true;y=0;vy=0;obs=[];items=[];score=0;speed=4;lives=3;t=0;last=performance.now();$("#rgo").hidden=true;say("C’est parti ! Touche l’écran pour sauter !");requestAnimationFrame(loop)};
  $("#rgo").onclick=start;
  function draw(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#7cc8ff");g.addColorStop(1,"#d9f0ff");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(I.sun.complete)ctx.drawImage(I.sun,W-90,14,64,64);for(let k=0;k<3;k++){const x=((k*W/2.5-bgx*.3)%(W+150)+W+150)%(W+150)-120;if(I.cloud.complete)ctx.drawImage(I.cloud,x,30+k*22,90,90)}
    ctx.fillStyle="#7bc96f";ctx.beginPath();ctx.moveTo(0,G());for(let x=0;x<=W;x+=20)ctx.lineTo(x,G()-18-14*Math.sin((x+bgx*.6)/90));ctx.lineTo(W,G());ctx.fill();
    for(let k=0;k<4;k++){const x=((k*W/3.2-bgx*.6)%(W+120)+W+120)%(W+120)-80;if(I.tree.complete)ctx.drawImage(I.tree,x,G()-S()*1.5,S()*1.3,S()*1.3)}
    ctx.fillStyle="#c2915a";ctx.fillRect(0,G(),W,H-G());ctx.fillStyle="#8bd16a";ctx.fillRect(0,G(),W,8);
    for(const o of obs)if(I[o.k].complete)ctx.drawImage(I[o.k],o.x,G()-o.s+6,o.s,o.s);
    for(const it of items)if(!it.got&&I[it.k].complete)ctx.drawImage(I[it.k],it.x,it.y,S()*.7,S()*.7);
    const s=S();ctx.globalAlpha=hurt>0&&Math.floor(hurt/6)%2?.35:1;if(I.me.complete){ctx.save();ctx.translate(70+s,G()-s+y);ctx.scale(-1,1);ctx.drawImage(I.me,0,0,s,s);ctx.restore()}ctx.globalAlpha=1;
    ctx.fillStyle="#fff";ctx.font=`800 ${Math.max(18,H*.06)}px "Baloo 2",sans-serif`;ctx.textAlign="left";ctx.fillText("⭐ "+score+"   "+"❤".repeat(lives),14,34)}
  function loop(now){if(!cv.isConnected){run=false;return}const dt=Math.min(2,(now-last)/16.7);last=now;
    if(run){t+=dt;bgx+=speed*dt;speed=4+score*.08;vy+=H*.0016*dt;y=Math.min(0,y+vy*dt);if(y===0)vy=0;
      if(t>70&&Math.random()<.02*dt&&(!obs.length||obs[obs.length-1].x<W-260)){const s=S()*(.6+Math.random()*.3);obs.push({x:W+20,s,k:Math.random()<.5?"rock":"cac"})}
      if(Math.random()<.015*dt)items.push({x:W+20,y:G()-S()*(1.2+Math.random()*1.2),k:Math.random()<.6?"star":"apple"});
      const px=70,pw=S()*.7,py=G()-S()+y;
      for(const o of obs){o.x-=speed*dt;if(hurt<=0&&o.x<px+pw&&o.x+o.s*.8>px+10&&py+S()>G()-o.s+14){lives--;hurt=60;say(lives>0?"Aïe ! Fais attention !":"Oh non !");if(lives<=0){run=false;$("#rgo").hidden=false;$("#rgo").textContent="🔁 Rejouer";say("Bravo, tu as attrapé "+nomFr(score)+" étoiles ! On rejoue ?");if(score>=5)addStar()}}}
      for(const it of items){it.x-=speed*dt;if(!it.got&&it.x<px+pw&&it.x+S()*.7>px&&it.y<py+S()&&it.y+S()*.7>py){it.got=1;score++;if(score%10===0)say(nomFr(score)+" étoiles !")}}
      obs=obs.filter(o=>o.x>-100);items=items.filter(i=>i.x>-80&&!i.got);if(hurt>0)hurt-=dt}
    draw();if(run)requestAnimationFrame(loop)}
  setTimeout(()=>{fit();draw()},100);say("Aide Youssouf à courir ! Touche l’écran pour sauter.")}
/* ---------- La chasse au trésor ---------- */
const TRESOR=[
 {e:"🏡",n:"Le village",x:8,y:82,h:"Youssouf trouve une vieille carte au trésor dans le grenier ! Pour commencer le voyage, il faut compter ses chaussures.",q:()=>{const n=rnd(2,6);return {t:"Combien de chaussures ?",v:"👟".repeat(n),a:n,o:choices(n,8)}}},
 {e:"🌴",n:"L’oasis",x:26,y:62,h:"Dans le désert, Youssouf arrive à une oasis. Le chameau ne le laissera passer que s’il trouve l’animal du désert.",q:()=>{const o=["🐪","🐧","🐻‍❄️"].sort(()=>Math.random()-.5);return {t:"Quel animal vit dans le désert ?",v:"",a:o.indexOf("🐪"),o:o,em:1}}},
 {e:"🗼",n:"Paris",x:40,y:30,h:"Le voyage continue jusqu’à Paris ! Sur la tour Eiffel, un pigeon pose une question : quelle lettre commence le mot TOUR ?",q:()=>{const o=["T","M","A"].sort(()=>Math.random()-.5);return {t:"TOUR commence par…",v:"🗼",a:o.indexOf("T"),o:o}}},
 {e:"🌊",n:"La mer",x:55,y:55,h:"Youssouf monte sur un bateau. Des poissons sautent autour de lui. Combien y en a-t-il ?",q:()=>{const n=rnd(3,9);return {t:"Combien de poissons ?",v:"🐟".repeat(n),a:n,o:choices(n,10)}}},
 {e:"🦁",n:"La savane",x:66,y:78,h:"Dans la savane, le lion garde le chemin. Il demande : quel est le plus grand nombre ?",q:()=>{let a=rnd(1,20),b=rnd(1,20);while(a===b)b=rnd(1,20);const o=[a,b,rnd(1,9)].filter((v,i,A)=>A.indexOf(v)===i);return {t:"Quel est le plus grand nombre ?",v:"🦁",a:Math.max(...o),o:o.sort(()=>Math.random()-.5)}}},
 {e:"🏔️",n:"La montagne",x:78,y:35,h:"Il faut grimper la montagne enneigée ! Le yéti demande la bonne addition.",q:()=>{const a=rnd(1,5),b=rnd(1,5);return {t:`${a} + ${b} = ?`,v:"⛄",a:a+b,o:choices(a+b,10)}}},
 {e:"🏝️",n:"L’île au trésor",x:92,y:12,h:"Youssouf arrive enfin sur l’île au trésor ! Pour ouvrir le coffre, trouve la couleur du ciel.",q:()=>{const o=["bleu","rouge","vert"].sort(()=>Math.random()-.5);return {t:"De quelle couleur est le ciel ?",v:"☀️",a:o.indexOf("bleu"),o:o}}}
];
function tresor(){title("La chasse au trésor");let st=0;try{st=+localStorage.getItem("uy_tresor")||0}catch(e){}if(st>=TRESOR.length)st=TRESOR.length;
  const path=TRESOR.map(s=>s.x*6+","+s.y*4).join(" ");
  view.innerHTML=`<div class="panel"><svg viewBox="0 0 600 400" class="tmap"><defs><linearGradient id="tm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e7b8"/><stop offset="1" stop-color="#e8cf8f"/></linearGradient></defs><rect width="600" height="400" rx="26" fill="url(#tm)" stroke="#a87b3a" stroke-width="6"/>
   <polyline points="${path}" fill="none" stroke="#a0522d" stroke-width="6" stroke-dasharray="14 12" stroke-linecap="round"/>
   ${TRESOR.map((s,k)=>`<g class="tst" data-k="${k}"><circle cx="${s.x*6}" cy="${s.y*4}" r="30" fill="${k<st?"#8ce99a":k===st?"#ffd43b":"#fff"}" stroke="#7a5326" stroke-width="4"/><text x="${s.x*6}" y="${s.y*4+12}" text-anchor="middle" font-size="32">${s.e}</text></g>`).join("")}
   ${st>=TRESOR.length?`<text x="${TRESOR[6].x*6}" y="${TRESOR[6].y*4+70}" text-anchor="middle" font-size="44">🎁</text>`:""}
   <text x="${(TRESOR[Math.min(st,6)].x)*6+26}" y="${TRESOR[Math.min(st,6)].y*4-18}" font-size="40">🧒</text></svg>
   <p class="q" style="text-align:center" id="tt">${st>=TRESOR.length?"🏆 Tu as trouvé le trésor ! Tu es un grand aventurier !":`Étape ${st+1} : ${TRESOR[st].n}`}</p>
   <div class="row" style="justify-content:center"><button class="btn" id="tgo">${st>=TRESOR.length?"🔁 Recommencer l’aventure":"▶️ Continuer l’aventure"}</button></div></div>`;
  $("#tgo").onclick=()=>{if(st>=TRESOR.length){try{localStorage.setItem("uy_tresor","0")}catch(e){}cur.arg=null;tresor();return}go(tresorEtape,st)};
  say(st>=TRESOR.length?"Bravo ! Tu as trouvé le trésor ! Tu es un grand aventurier !":st===0?"La chasse au trésor ! Aide Youssouf à traverser le monde pour trouver le trésor caché. Touche continuer !":"On continue l’aventure ! Prochaine étape : "+TRESOR[st].n+".")}
function tresorEtape(k){const s=TRESOR[k],Q=s.q();title(s.n);
  view.innerHTML=`<div class="panel" style="text-align:center"><div style="font-size:90px;line-height:1" class="em">${s.e}</div><h1 style="color:var(--ink);margin:6px 0">${s.n}</h1><p style="font-size:20px;font-weight:600">${s.h}</p>
   <p class="q">${Q.t}</p>${Q.v?`<div class="objs" style="font-size:44px">${Q.v}</div>`:""}<div class="opts">${Q.o.map((v,i)=>`<button class="opt" data-i="${i}"><span style="font-size:${Q.em?60:44}px;font-weight:800" class="${Q.em?"em":""}">${v}</span></button>`).join("")}</div><div class="fb" id="fb"></div></div>`;
  say(s.h+" "+Q.t);
  view.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=(typeof Q.a==="number"&&!Q.em&&typeof Q.o[0]==="number")?Q.o[i]===Q.a:i===Q.a;
    if(ok){b.classList.add("ok");addStar();try{localStorage.setItem("uy_tresor",String(k+1))}catch(e){}view.querySelectorAll(".opt").forEach(x=>x.onclick=null);
      const fin=k===TRESOR.length-1;$("#fb").textContent=fin?"🎁 Le coffre s’ouvre… plein d’or et de pierres précieuses !":"🎉 Bravo ! En route pour l’étape suivante !";
      say(fin?"Bravo ! Le coffre s’ouvre ! Il est plein d’or et de pierres précieuses ! Tu es un grand aventurier !":"Bravo ! En route pour l’étape suivante !",()=>{if(cur&&cur.fn===tresorEtape){cur={fn:tresor,arg:null};tresor();heroize()}})}
    else{b.classList.add("no");say("Essaie encore !")}})}

/*JEUX-END*/
