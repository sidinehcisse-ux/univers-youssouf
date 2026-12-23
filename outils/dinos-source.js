/*DINOS-START*/
/* ===== Les dinosaures : 12 fiches dessinées (SVG), fouilles au doigt, « Qui mange quoi ? », œufs à compter ===== */
/* k clé, n nom, a article (pour la voix), p plan du dessin, c couleurs [corps, détail], m mange (plantes/viande/poissons),
   z taille [emoji, nombre, phrase], q quand, t histoire, sv le savais-tu, cous : pas un vrai dinosaure (cousin) */
const DINOS=[
 {k:"trex",n:"Le T-Rex",p:"thero",c:["#74c27a","#3f8a4a"],m:"viande",z:["🚌",1,"Il était aussi long qu’un bus."],q:"Il y a 68 millions d’années",
  t:"Le T-Rex était le roi des chasseurs. Ses dents étaient grandes comme des bananes ! Mais ses bras étaient tout petits : il ne pouvait même pas se gratter le nez.",
  sv:"Quand une dent du T-Rex tombait, une nouvelle dent repoussait à sa place."},
 {k:"tricera",n:"Le Tricératops",p:"tricera",c:["#f2a650","#c4692b"],m:"plantes",z:["🚗",2,"Il était long comme deux voitures."],q:"Il y a 67 millions d’années",
  t:"Le Tricératops avait trois cornes sur la tête et une grande collerette, comme un bouclier. Il mangeait des plantes, mais gare à celui qui voulait l’attaquer !",
  sv:"Son nom veut dire « tête à trois cornes »."},
 {k:"diplo",n:"Le Diplodocus",p:"diplo",c:["#86b9e6","#4a7fb3"],m:"plantes",z:["🚌",3,"Il était aussi long que trois bus !"],q:"Il y a 150 millions d’années",
  t:"Le Diplodocus avait un cou très long et une queue encore plus longue. Il avançait doucement en mangeant les feuilles. Sa queue claquait comme un fouet !",
  sv:"Il avalait des petits cailloux pour l’aider à écraser les feuilles dans son ventre."},
 {k:"brachio",n:"Le Brachiosaure",p:"brachio",c:["#ad94de","#7458b5"],m:"plantes",z:["🦒",2,"Il était plus haut que deux girafes."],q:"Il y a 150 millions d’années",
  t:"Le Brachiosaure tenait sa tête très haut, comme une girafe géante. Il mangeait les feuilles tout en haut des arbres, là où les autres n’arrivaient pas.",
  sv:"Ses pattes de devant étaient plus longues que ses pattes de derrière."},
 {k:"stego",n:"Le Stégosaure",p:"stego",c:["#e9c84f","#e0674a"],m:"plantes",z:["🚗",2,"Il était long comme deux voitures."],q:"Il y a 150 millions d’années",
  t:"Le Stégosaure avait de grandes plaques sur le dos et des piques au bout de la queue. Pour se défendre, il balançait sa queue de toutes ses forces !",
  sv:"Sa tête était toute petite, et son cerveau aussi !"},
 {k:"raptor",n:"Le Vélociraptor",p:"raptor",c:["#e08b52","#a95225"],m:"viande",z:["🐕",1,"Il était grand comme un chien."],q:"Il y a 75 millions d’années",
  t:"Le Vélociraptor était petit, rapide et malin. Il avait des plumes, comme un oiseau, et une grande griffe à chaque pied.",
  sv:"Il ne savait pas voler, même avec ses plumes."},
 {k:"spino",n:"Le Spinosaure",p:"spino",c:["#55b7ad","#f07b6a"],m:"poissons",z:["🚌",1,"Il était plus long qu’un bus."],q:"Il y a 95 millions d’années",
  t:"Le Spinosaure avait une grande voile sur le dos. Il aimait l’eau et attrapait des poissons avec son long museau, comme un crocodile.",
  sv:"On a trouvé ses os en Afrique, au Maroc et en Égypte !"},
 {k:"ankylo",n:"L’Ankylosaure",p:"ankylo",c:["#bf9466","#f3dfb4"],m:"plantes",z:["🚗",2,"Il était long comme deux voitures."],q:"Il y a 67 millions d’années",
  t:"L’Ankylosaure avait le dos couvert d’une armure très dure, comme une tortue. Au bout de sa queue, il avait une grosse massue.",
  sv:"Même son ventre était bien protégé quand il se couchait par terre."},
 {k:"para",n:"Le Parasaurolophus",p:"para",c:["#ea94b8","#8a5bd6"],m:"plantes",z:["🚌",1,"Il était long comme un bus."],q:"Il y a 76 millions d’années",
  t:"Le Parasaurolophus avait une longue crête sur la tête. En soufflant dedans, il faisait un son de trompette pour appeler ses amis !",
  sv:"Sa bouche ressemblait au bec d’un canard."},
 {k:"compso",n:"Le Compsognathus",p:"compso",c:["#a9d35c","#5f9a2a"],m:"viande",z:["🐔",1,"Il était gros comme une poule."],q:"Il y a 150 millions d’années",
  t:"Le Compsognathus était un tout petit dinosaure, pas plus gros qu’une poule. Il courait très vite pour attraper des lézards et des insectes.",
  sv:"C’est l’un des plus petits dinosaures que l’on connaisse."},
 {k:"ptero",n:"Le Ptéranodon",p:"ptero",c:["#f3bb52","#d1702e"],m:"poissons",z:["🚗",1,"Ses ailes ouvertes étaient plus grandes qu’une voiture."],q:"Il y a 85 millions d’années",cous:1,
  t:"Le Ptéranodon volait au-dessus de la mer et plongeait pour attraper des poissons. Ce n’était pas un dinosaure, mais un cousin qui volait !",
  sv:"Il n’avait pas de dents : il avalait les poissons tout entiers."},
 {k:"plesio",n:"Le Plésiosaure",p:"plesio",c:["#4f97c9","#2f6a96"],m:"poissons",z:["🚗",1,"Il était long comme une voiture."],q:"Il y a 190 millions d’années",cous:1,
  t:"Le Plésiosaure nageait dans la mer avec ses quatre grandes nageoires. Ce n’était pas un dinosaure, mais un cousin qui vivait dans l’eau.",
  sv:"Il remontait à la surface pour respirer, comme les baleines."}];
const DMANGE={plantes:["🌿","des plantes"],viande:["🥩","de la viande"],poissons:["🐟","des poissons"]};
const dNom=d=>d.n.replace(/^(Le |L’)/,"");
/* dessin vectoriel d'un dinosaure (viewBox 200×140, sol à y=131) ; fos=true : fossile dans la pierre */
function dinoSVG(k,fos){
  const d=DINOS.find(x=>x.k===k)||DINOS[0];
  const S=fos?"#7a5a34":"#3b2a20",F=fos?"#f6ecd2":d.c[0],A=fos?"#eadbb6":d.c[1],D=fos?"#e4d2a8":"rgba(0,0,0,.18)";
  const P=(p,f=F,x="")=>`<path d="${p}" fill="${f}" ${x}/>`;
  const dark=p=>P(p,F)+P(p,D,'stroke="none"');
  const eye=(x,y,r=6)=>fos?`<circle cx="${x}" cy="${y}" r="${r*.7}" fill="#d9c391"/>`:`<g class="deye"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+1.6}" cy="${y}" r="${r*.55}" fill="#1d1410"/><circle cx="${x+2.6}" cy="${y-1.6}" r="${r*.2}" fill="#fff" stroke="none"/></g>`;
  const leg=(x,y,w,h,far)=>{return far?dark(`M${x} ${y} h${w} v${h} h-${w} Z`):P(`M${x} ${y} h${w} v${h} h-${w} Z`)};
  const toes=(x,y,w)=>fos?"":`<path d="M${x+w*.3} ${y-5} v5 M${x+w*.65} ${y-5} v5" fill="none" stroke-width="2"/>`;
  let s="";
  const thero=o=>{let r="";
    if(o.sail)r+=P("M58 58 Q62 10 92 6 Q120 4 128 44 Z",A)+`<path d="M74 50 L80 14 M92 46 L94 8 M108 44 L110 10" fill="none" stroke-width="2"/>`;
    if(o.crest)r+=P("M152 24 Q140 2 108 0 Q102 8 112 12 Q136 14 146 30 Z",A);
    r+=dark("M100 80 Q114 84 110 100 L104 124 L118 126 L118 131 L96 131 L96 122 L98 100 Z");
    if(o.arm2)r+=dark("M128 66 Q138 74 140 84 L136 86 Q132 78 126 72 Z");
    r+=P(o.snout?"M6 70 Q40 58 76 54 Q104 48 124 40 Q132 22 150 22 L194 30 Q198 36 192 40 L168 44 Q150 50 146 54 Q140 64 128 72 Q112 90 86 88 Q56 84 6 76 Z"
      :"M6 70 Q40 58 76 54 Q104 48 124 40 Q132 22 152 20 L184 24 Q192 30 186 38 L170 40 L182 44 Q182 51 172 51 L150 52 Q140 64 128 72 Q112 90 86 88 Q56 84 6 76 Z");
    if(o.stripes&&!fos)r+=`<path d="M88 56 q5 8 0 16 M102 52 q5 8 0 16 M116 46 q5 8 0 14 M62 60 q4 6 0 12" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round"/>`;
    if(o.feath&&!fos)r+=P("M6 70 L-2 62 L8 66 L0 74 L6 76 Z",A)+P("M132 64 L146 82 L140 70 L150 78 L138 62 Z",A);
    r+=P("M76 76 Q98 78 96 100 L90 124 L104 126 L104 131 L82 131 L82 122 L84 100 Q70 96 76 76 Z");
    if(o.claw)r+=P("M84 126 q-6 -2 -6 -10 q4 4 8 4 Z",fos?F:"#fff7e6");
    r+=P(o.arm2?"M130 64 Q142 72 146 82 L141 84 Q136 76 128 70 Z":"M132 64 Q142 66 146 72 L142 75 Q138 70 132 70 Z");
    if(o.teeth&&!fos)r+=`<path d="M156 40 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5" fill="#fff" stroke-width="1.6"/>`;
    if(o.snout&&!fos)r+=`<path d="M160 45 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4" fill="#fff" stroke-width="1.4"/>`;
    r+=`<circle cx="${o.snout?188:182}" cy="${o.snout?32:30}" r="1.8" fill="${S}"/>`+eye(160,31);return r};
  const sauro=br=>{let r="";
    r+=leg(70,84,14,47,1)+leg(122,84,14,47,1);
    r+=P(br?"M10 100 Q34 92 50 80 Q80 60 118 62 Q130 40 134 20 Q138 4 156 4 Q172 4 174 12 Q174 22 160 22 Q152 24 150 36 Q148 60 146 76 Q138 100 104 102 Q66 106 50 96 Q32 98 10 100 Z"
      :"M4 98 Q30 84 52 70 Q86 50 120 58 Q148 40 170 30 Q186 24 192 32 Q192 42 178 42 Q158 48 140 72 Q132 98 100 102 Q64 106 48 94 Q28 94 4 98 Z");
    if(!fos)r+=`<g fill="${A}" stroke="none" opacity=".7"><circle cx="80" cy="70" r="5"/><circle cx="98" cy="64" r="4"/><circle cx="96" cy="80" r="3.5"/><circle cx="114" cy="74" r="4"/></g>`;
    r+=leg(56,88,15,43)+leg(108,86,15,45)+toes(56,131,15)+toes(108,131,15);
    r+=br?eye(162,11,5):eye(180,33,5);return r};
  if(d.p==="thero")s=thero({teeth:1,stripes:1});
  else if(d.p==="raptor")s=`<g transform="translate(100 131) scale(.82) translate(-100 -131)">${thero({feath:1,claw:1,stripes:1})}</g>`;
  else if(d.p==="spino")s=thero({sail:1,snout:1});
  else if(d.p==="para")s=thero({crest:1,arm2:1,stripes:1});
  else if(d.p==="compso")s=`<g transform="translate(110 131) scale(.55) translate(-100 -131)">${thero({stripes:1,feath:1})}</g>`;
  else if(d.p==="diplo")s=sauro(0);
  else if(d.p==="brachio")s=sauro(1);
  else if(d.p==="tricera"){
    s=leg(70,94,16,37,1)+leg(124,94,16,37,1);
    s+=P("M126 76 Q116 38 144 32 Q172 30 170 66 Z",A);
    if(!fos)s+=`<g fill="#fff" opacity=".5" stroke="none"><circle cx="140" cy="44" r="3"/><circle cx="154" cy="40" r="3"/><circle cx="164" cy="50" r="3"/></g>`;
    s+=P("M6 90 Q34 76 66 66 Q104 56 134 66 Q146 72 148 86 Q140 106 110 106 L62 106 Q36 104 6 90 Z");
    s+=leg(50,96,17,35)+leg(108,96,17,35)+toes(50,131,17)+toes(108,131,17);
    s+=P("M140 64 Q158 52 174 64 L194 84 Q192 93 180 93 Q160 95 146 86 Z");
    s+=P("M154 58 L174 30 L162 62 Z",fos?F:"#fff7e2")+P("M164 60 L190 40 L170 66 Z",fos?F:"#fff7e2")+P("M184 78 L192 66 L190 82 Z",fos?F:"#fff7e2");
    s+=eye(162,70,5)}
  else if(d.p==="stego"){
    const pl=[[50,80,12],[68,64,16],[88,54,18],[108,54,18],[126,62,15],[142,74,11]];
    s=leg(70,92,15,39,1)+leg(124,92,15,39,1);
    s+=pl.map(([x,y,h])=>P(`M${x-h*.55} ${y+8} Q${x} ${y-h*1.5} ${x+h*.55} ${y+8} Z`,A)).join("");
    s+=P("M8 98 L0 80 L16 92 Z",fos?F:"#fff7e2")+P("M18 94 L12 74 L26 90 Z",fos?F:"#fff7e2");
    s+=P("M4 100 Q30 92 50 78 Q86 46 120 60 Q140 70 150 86 Q160 92 172 90 Q188 90 188 99 Q186 107 170 106 Q150 108 136 104 L64 106 Q36 104 4 100 Z");
    s+=leg(54,96,15,35)+leg(108,96,15,35)+toes(54,131,15)+toes(108,131,15);
    s+=eye(176,96,4)}
  else if(d.p==="ankylo"){
    s=leg(70,96,16,35,1)+leg(126,96,16,35,1);
    s+=P("M30 96 Q14 98 8 100 L10 106 Q22 104 34 102 Z")+P("M10 103 m-11 0 a11 9 0 1 0 22 0 a11 9 0 1 0 -22 0",A);
    s+=P("M24 98 Q40 68 92 64 Q144 62 160 86 L176 88 Q192 92 190 101 Q186 109 172 107 L150 108 L48 108 Q30 106 24 98 Z");
    s+=[[46,80],[66,70],[88,66],[110,66],[132,70],[150,80],[60,88],[84,84],[108,84],[130,88]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${A}"/>`).join("");
    s+=P("M36 92 L26 86 L38 88 Z M156 90 L166 84 L160 94 Z",A);
    s+=leg(52,100,17,31)+leg(110,100,17,31)+toes(52,131,17)+toes(110,131,17);
    s+=eye(176,96,4)}
  else if(d.p==="ptero"){
    s=`<g class="dwing">${P("M96 70 Q62 38 6 26 Q28 50 30 80 Q64 70 96 80 Z")}${P("M104 70 Q138 38 194 26 Q172 50 170 80 Q136 70 104 80 Z")}</g>`;
    if(!fos)s+=`<path d="M40 44 Q52 60 46 76 M160 44 Q148 60 154 76" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round"/>`;
    s+=`<path d="M94 102 l-6 12 M106 102 l6 12" fill="none" stroke-width="3.2"/>`;
    s+=P("M88 72 Q100 58 112 72 Q110 98 100 104 Q90 98 88 72 Z");
    s+=P("M108 46 L76 30 L114 44 Z",A)+P("M96 66 Q98 46 116 44 L168 52 L118 58 Q108 62 104 70 Z");
    s+=eye(112,51,4)}
  else if(d.p==="plesio"){
    s=fos?"":`<path d="M0 92 Q25 84 50 92 T100 92 T150 92 T200 92 V140 H0 Z" fill="#9fd8f5" stroke="none"/>`;
    s+=P("M64 108 L40 130 L78 114 Z",A)+P("M112 106 L130 128 L120 104 Z",A);
    s+=P("M118 86 Q138 60 148 34 Q154 20 168 20 Q184 20 186 28 Q184 36 170 36 Q164 38 160 48 Q148 80 134 98 Z");
    s+=P("M14 100 Q4 96 2 102 Q10 104 18 104 Z")+P("M16 100 Q56 76 110 82 Q132 86 134 100 Q122 118 80 116 Q38 114 16 100 Z");
    s+=P("M70 110 L52 128 L86 114 Z",A)+P("M118 108 L140 124 L126 104 Z",A);
    s+=eye(172,27,4);
    if(!fos)s+=`<path d="M0 104 Q25 96 50 104 T100 104 T150 104 T200 104 V140 H0 Z" fill="#7cc7ef" opacity=".55" stroke="none"/>`}
  return `<svg class="dsvg${fos?" dfos":""}" viewBox="-6 -6 212 146" aria-hidden="true"><g class="dbody" stroke="${S}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
}
const dMel=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function dinosaures(){
  title("Les dinosaures");
  view.innerHTML=`<h1>Les dinosaures 🦖</h1><p class="lead">Touche un dinosaure pour écouter son histoire !</p>
   <div class="hchips"><button class="hchip" id="dj1"><span class="em">🦴</span>Les fouilles</button><button class="hchip" id="dj2"><span class="em">🍽️</span>Qui mange quoi ?</button><button class="hchip" id="dj3"><span class="em">🥚</span>Compte les œufs</button></div>
   <div class="facts dintro">${[["🦖","Il y a très longtemps","Les dinosaures vivaient sur Terre bien avant les premiers hommes."],["☄️","Une grosse météorite","Un jour, une énorme pierre est tombée du ciel. Les dinosaures ont disparu."],["🦴","Les fossiles","On retrouve leurs os dans la pierre. C’est comme ça qu’on les connaît."],["🐦","Les oiseaux","Les oiseaux sont les petits-enfants des dinosaures !"]].map(f=>`<div class="fact" data-t="${esc(f[1]+". "+f[2])}"><span class="em">${f[0]}</span><div><b>${f[1]}</b><span>${f[2]}</span></div></div>`).join("")}</div>
   <div class="grid big dgrid">${DINOS.map((d,i)=>`<button class="tile dtile" data-d="${i}"><span class="dthumb">${dinoSVG(d.k)}</span><b>${d.n}</b><small>${DMANGE[d.m][0]} ${d.cous?"Un cousin des dinos":"Il mange "+DMANGE[d.m][1]}</small></button>`).join("")}</div>`;
  bindFacts();
  view.querySelectorAll(".dtile").forEach(b=>b.onclick=()=>go(dino,+b.dataset.d));
  $("#dj1").onclick=()=>go(dinoFouille,0);$("#dj2").onclick=()=>go(dinoMange);$("#dj3").onclick=()=>go(dinoOeufs);
  say("Bienvenue chez les dinosaures ! Touche un dinosaure pour écouter son histoire. Tu peux aussi faire des fouilles !");
}
function dino(i){
  const d=DINOS[i];title(d.n);
  view.innerHTML=`<div class="metcons"><b>${d.n}</b><span>Touche-le pour l’entendre !</span></div>
   <div class="dsc ${d.p==="plesio"?"mer":""}" id="dsc"><span class="ddeco l">🌴</span><span class="ddeco r">${d.p==="ptero"||d.p==="plesio"?"🌊":"🌋"}</span><button class="dbig" id="dbig" aria-label="${esc(d.n)}">${dinoSVG(d.k)}</button><span class="dbulle" id="dbul"></span></div>
   <div class="panel" style="margin-top:14px"><p class="mettxt">${d.t}</p>
    <div class="row" style="justify-content:center"><button class="btn" id="dlis">🔊 Écouter</button><button class="btn alt" id="dprev">◀️ Avant</button><button class="btn alt" id="dsv">▶️ Dinosaure suivant</button></div></div>
   <div class="facts" style="margin-top:14px">${[[DMANGE[d.m][0],"Il mange…",metMaj(DMANGE[d.m][1])+"."],[d.z[0],"Sa taille",d.z[2],d.z[1]],["⏳","Quand ?",d.q+"."],["✨","Le savais-tu ?",d.sv]].map(f=>`<div class="fact" data-t="${esc(f[1]+" "+f[2])}"><span class="em">${f[0]}</span><div><b>${f[1]}</b><span>${f[2]}</span>${f[3]?`<span class="dzx">${Array(f[3]).fill(f[0]).join(" ")}</span>`:""}</div></div>`).join("")}</div>`;
  bindFacts();
  const lire=()=>say(d.n+". "+d.t);
  const cris={viande:"Grrraaaou !",plantes:"Hmmmmm, miam les feuilles !",poissons:"Splash ! Un poisson !"};
  $("#dbig").onclick=()=>{const b=$("#dbig");b.classList.remove("roar");void b.offsetWidth;b.classList.add("roar");
    const c=d.p==="para"?"Tuuut tuuut !":d.p==="ptero"?"Kraaa kraaa !":cris[d.m];$("#dbul").textContent=c;$("#dbul").classList.add("on");
    say(c+" "+d.sv,()=>{const u=$("#dbul");if(u)u.classList.remove("on")})};
  $("#dlis").onclick=lire;
  $("#dsv").onclick=()=>go(dino,(i+1)%DINOS.length,false);$("#dprev").onclick=()=>go(dino,(i+DINOS.length-1)%DINOS.length,false);
  lire();
}
/* Les fouilles : on gratte le sable au doigt pour découvrir un fossile, puis on devine qui c'est (5 fouilles) */
let DFOU=[];
function dinoFouille(r){
  if(!r||!DFOU.length)DFOU=dMel(DINOS).slice(0,5);r=r||0;
  const d=DFOU[r];title("Les fouilles");
  view.innerHTML=`<div class="metcons"><b>🦴 Fouille ${r+1} sur ${DFOU.length}</b><span id="dfc">Frotte le sable avec ton doigt pour trouver le fossile !</span></div>
   <div class="dfou" id="dfou"><div class="dfrock">${dinoSVG(d.k,1)}</div><canvas id="dfcv"></canvas><span class="dbrush">🖌️</span></div>
   <div class="panel" id="dfq" style="margin-top:14px;text-align:center"><p class="q" style="margin:0">Quand tu as trouvé le fossile, dis-moi qui c’est !</p></div>`;
  say("Frotte le sable avec ton doigt pour trouver le fossile !");
  const box=$("#dfou"),cv=$("#dfcv"),g=cv.getContext("2d");
  let W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1),fini=false,cnt=0;
  const sable=()=>{const R=box.getBoundingClientRect();W=Math.max(1,R.width);H=Math.max(1,R.height);cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
    const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#efcf8c");gr.addColorStop(1,"#d6a85e");g.fillStyle=gr;g.fillRect(0,0,W,H);
    for(let i=0;i<W*H/90;i++){g.fillStyle=["#c79650","#f6dca4","#b98545","#e6bd74"][i%4];g.globalAlpha=.55;g.beginPath();g.arc(Math.random()*W,Math.random()*H,1+Math.random()*2.2,0,7);g.fill()}
    g.globalAlpha=1;for(let i=0;i<14;i++){g.fillStyle=i%2?"#a57c4a":"#c2a074";g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,6+Math.random()*10,4+Math.random()*6,Math.random()*3,0,7);g.fill()}};
  sable();
  const vide=()=>{try{const im=g.getImageData(0,0,cv.width,cv.height).data;let t=0,v=0;for(let i=3;i<im.length;i+=4*37){t++;if(im[i]<40)v++}return v/t}catch(e){return 1}};
  const gratte=(x,y)=>{g.globalCompositeOperation="destination-out";g.beginPath();g.arc(x,y,Math.max(26,W/16),0,7);g.fill();g.globalCompositeOperation="source-over"};
  let down=false,lx=0,ly=0;
  const pos=e=>{const R=cv.getBoundingClientRect();return[(e.clientX-R.left)*W/R.width,(e.clientY-R.top)*H/R.height]};
  const move=e=>{if(!down||fini)return;const[x,y]=pos(e);const n=Math.ceil(Math.hypot(x-lx,y-ly)/10)||1;for(let i=1;i<=n;i++)gratte(lx+(x-lx)*i/n,ly+(y-ly)*i/n);
    lx=x;ly=y;const br=box.querySelector(".dbrush");br.style.left=x+"px";br.style.top=y+"px";
    if(++cnt%12===0&&vide()>.5)trouve()};
  cv.addEventListener("pointerdown",e=>{if(fini)return;down=true;try{cv.setPointerCapture(e.pointerId)}catch(x){};[lx,ly]=pos(e);gratte(lx,ly);box.classList.add("brosse")});
  cv.addEventListener("pointermove",move);
  const up=()=>{down=false;box.classList.remove("brosse");if(!fini&&vide()>.5)trouve()};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  function trouve(){if(fini)return;fini=true;cv.classList.add("parti");box.classList.add("trouve");$("#dfc").textContent="🎉 Un fossile ! Qui est-ce ?";
    const fam=x=>({raptor:"thero",compso:"thero",brachio:"diplo"})[x.p]||x.p;
    const ch=dMel([d,...dMel(DINOS.filter(x=>x!==d&&fam(x)!==fam(d))).slice(0,2)]);
    $("#dfq").innerHTML=`<p class="q">Bravo, tu as trouvé un fossile ! Qui est-ce ?</p><div class="opts">${ch.map((x,j)=>`<button class="opt dopt" data-j="${j}"><span class="dthumb">${dinoSVG(x.k)}</span><small>${x.n}</small></button>`).join("")}</div>`;
    say("Bravo, tu as trouvé un fossile ! Qui est-ce ?");
    let ok=false;$("#dfq").querySelectorAll(".dopt").forEach(b=>b.onclick=()=>{if(ok)return;const x=ch[+b.dataset.j];
      if(x!==d){b.classList.add("no");say("Non, ce n’est pas "+x.n.replace(/^Le /,"le ").replace(/^L’/,"l’")+". Regarde bien sa forme !");return}
      ok=true;b.classList.add("ok");addStar();box.classList.add("vivant");box.querySelector(".dfrock").innerHTML=dinoSVG(d.k);
      const der=r+1>=DFOU.length;
      $("#dfq").insertAdjacentHTML("beforeend",`<div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="dfn">${der?"🏆 Terminer":"🦴 Fouille suivante"}</button></div>`);
      $("#dfn").onclick=()=>der?(DFOU=[],go(dinosaures,null,false)):go(dinoFouille,r+1,false);
      say("Oui ! C’est "+x.n.replace(/^Le /,"le ").replace(/^L’/,"l’")+" ! "+(der?"Bravo, grand paléontologue ! Tu as fini toutes les fouilles !":"Allez, on creuse encore !"))})}
}
function dinoMange(){title("Qui mange quoi ?");const L=dMel(DINOS);
  jeuTour({titre:"🍽️ Qui mange quoi ?",total:8,
  make:n=>{const d=L[n-1];
    return{q:`Que mange <b>${d.n.replace(/^Le /,"le ").replace(/^L’/,"l’")}</b> ?`,html:`<div class="dbig dsmall">${dinoSVG(d.k)}</div>`,say:"Que mange "+d.n+" ?",
      choix:["plantes","viande","poissons"].map(m=>({h:`<span class="em">${DMANGE[m][0]}</span><small>${metMaj(DMANGE[m][1])}</small>`,ok:m===d.m,non:"Non, essaie encore ! Regarde bien ses dents."})),
      bravo:"Bravo ! "+d.n+" mange "+DMANGE[d.m][1]+" !"}},
  fin:()=>"Bravo ! Tu sais ce que mangent les dinosaures !"})}
/* Compte les œufs : d'abord compter (1 à 10), puis additionner deux nids */
function dinoOeufs(){title("Compte les œufs");
  const oeufs=n=>`<span class="doeufs">${Array.from({length:n},(_,i)=>`<span class="em" style="animation-delay:${i*.08}s">🥚</span>`).join("")}</span>`;
  jeuTour({titre:"🥚 Compte les œufs",total:8,
  make:n=>{let a,b=0;if(n<=4)a=rnd(2,n<3?6:10);else{a=rnd(1,5);b=rnd(1,5)}const t=a+b;
    const cs=new Set([t]);while(cs.size<3){const v=t+rnd(-3,3);if(v>0&&v<=12)cs.add(v)}
    const html=b?`<div class="dnid">${oeufs(a)}<b class="dplus">+</b>${oeufs(b)}</div>`:`<div class="dnid">${oeufs(a)}</div>`;
    const q=b?`Maman dinosaure a <b>${a}</b> œuf${a>1?"s":""} et ${b} de plus. Combien en tout ?`:`Combien d’œufs dans le nid ?`;
    return{q,html,say:b?`Maman dinosaure a ${nomFr(a)} œuf${a>1?"s":""}, et ${nomFr(b)} de plus. Combien d’œufs en tout ?`:"Compte les œufs dans le nid. Combien y en a-t-il ?",
      choix:dMel([...cs]).map(v=>({h:`<span class="dnum">${v}</span>`,ok:v===t,non:"Non, recompte bien, avec ton doigt !"})),
      bravo:(b?`Oui ! ${nomFr(a)} plus ${nomFr(b)}, ça fait ${nomFr(t)} !`:`Oui ! Il y a ${nomFr(t)} œufs !`)+" Crac, les bébés dinos sortent !"}},
  fin:s=>"Bravo ! Tu as aidé maman dinosaure à compter ses œufs ! Tu as "+nomFr(s)+" bonnes réponses."})}
/*DINOS-END*/
