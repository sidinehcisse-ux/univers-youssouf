/*CORPS-START*/
/* ===== Mon corps : l'anatomie pour les petits (dehors et dedans) ===== */
const CORPS_EXT=[
 ["la tête","tete","La tête porte le visage. À l’intérieur, il y a le cerveau qui commande tout le corps."],
 ["les cheveux","cheveux","Les cheveux poussent tout le temps, environ un centimètre par mois. Ils protègent la tête du soleil et du froid."],
 ["les yeux","yeux","Avec les yeux, on voit les couleurs et les formes. Les cils et les paupières les protègent de la poussière."],
 ["les oreilles","oreilles","Avec les oreilles, on entend. Elles nous aident aussi à garder l’équilibre !"],
 ["le nez","nez","Avec le nez, on sent les odeurs et on respire. Les petits poils du nez filtrent la poussière."],
 ["la bouche","bouche","Avec la bouche, on mange, on parle et on sourit. Dedans, il y a la langue qui goûte, et les dents qui croquent. On se brosse les dents matin et soir !"],
 ["le cou","cou","Le cou tient la tête et la fait tourner. Dedans passent l’air, la nourriture et le sang."],
 ["les épaules","epaules","Les épaules attachent les bras au corps. Elles bougent dans tous les sens !"],
 ["les bras","bras","Avec les bras, on porte, on lance, on fait des câlins."],
 ["le coude","coude","Le coude, c’est l’articulation au milieu du bras. Il permet de plier le bras."],
 ["les mains","mains","Avec les mains, on attrape, on dessine, on dit bonjour. Avant de manger, on les lave avec du savon !"],
 ["les doigts","doigts","On a cinq doigts à chaque main : le pouce, l’index, le majeur, l’annulaire et l’auriculaire, le petit doigt."],
 ["le ventre","ventre","Dans le ventre, il y a l’estomac et les intestins qui digèrent ce qu’on mange."],
 ["le nombril","nombril","Le nombril, c’est l’endroit où le bébé était relié à sa maman quand il était dans son ventre."],
 ["les jambes","jambes","Avec les jambes, on marche, on court, on saute. Ce sont les os les plus longs du corps."],
 ["le genou","genou","Le genou, c’est l’articulation au milieu de la jambe. Il permet de plier la jambe pour s’asseoir ou sauter."],
 ["les pieds","pieds","Les pieds nous portent toute la journée. Ils nous aident à tenir debout sans tomber."],
 ["les orteils","orteils","Au bout des pieds, il y a cinq orteils. Le plus gros s’appelle le gros orteil."]];
const CORPS_INT=[
 ["le cerveau","cerveau","#ff9ec7","Le cerveau est dans la tête. C’est le chef du corps : il pense, il se souvient, il commande chaque mouvement. Il a besoin de beaucoup de sommeil !"],
 ["les poumons","poumons","#ff8a8a","Les deux poumons sont dans la poitrine. Quand on respire, ils se gonflent d’air comme des ballons, puis se dégonflent."],
 ["le cœur","coeur","#e8463b","Le cœur est un muscle gros comme ton poing. Boum boum : il pompe le sang dans tout le corps, jour et nuit, sans jamais s’arrêter."],
 ["le foie","foie","#a0522d","Le foie est un grand organe qui nettoie le sang et aide à digérer."],
 ["l’estomac","estomac","#ffb36b","L’estomac est comme une petite poche. Il écrase et mélange la nourriture qu’on avale."],
 ["les intestins","intestins","#f7c873","Les intestins sont des tuyaux très, très longs, tout enroulés dans le ventre. Ils prennent le bon de la nourriture pour donner de l’énergie au corps."],
 ["les os","os","#ffffff","Les os forment le squelette. Ils sont solides et tiennent le corps debout. Un adulte a 206 os ! Le lait et le fromage aident les os à être forts."],
 ["les muscles","muscles","#d9534f","Les muscles tirent sur les os pour faire bouger le corps. Quand on fait du sport, ils deviennent plus forts."],
 ["le sang","sang","#c0392b","Le sang voyage dans des tuyaux qu’on appelle les veines et les artères. Il apporte l’air et la nourriture à tout le corps."]];
function corpsFig(dedans){
  const sk="#c8875a",st="#9a5e38";
  const out=`<g class="cfig">
   <path d="M118,210 Q200,188 282,210 L300,240 L268,262 L265,400 L135,400 L132,262 L100,240Z" fill="${dedans?"#e8eef7":"#ffb020"}" stroke="${dedans?"#c8d3e6":"#d98c00"}" stroke-width="3"/>
   <g stroke="${dedans?"#e1c4b0":sk}" stroke-width="34" stroke-linecap="round" fill="none"><path d="M118,222 L92,318 L84,402"/><path d="M282,222 L308,318 L316,402"/><path d="M172,470 L168,560 L166,640"/><path d="M228,470 L232,560 L234,640"/></g>
   <circle cx="84" cy="420" r="24" fill="${dedans?"#e1c4b0":sk}"/><circle cx="316" cy="420" r="24" fill="${dedans?"#e1c4b0":sk}"/>
   ${[-14,-6,2,10].map(d=>`<rect x="${78+d}" y="432" width="7" height="22" rx="3.5" fill="${dedans?"#e1c4b0":sk}"/><rect x="${310+d}" y="432" width="7" height="22" rx="3.5" fill="${dedans?"#e1c4b0":sk}"/>`).join("")}
   <rect x="${dedans?132:132}" y="398" width="136" height="76" rx="10" fill="${dedans?"#e8eef7":"#2a6fd6"}"/>
   <ellipse cx="158" cy="664" rx="34" ry="18" fill="${dedans?"#e1c4b0":"#e8463b"}"/><ellipse cx="242" cy="664" rx="34" ry="18" fill="${dedans?"#e1c4b0":"#e8463b"}"/>
   ${dedans?"":[132,141,150,159,168].map(x=>`<circle cx="${x+(x>150?0:0)}" cy="${672}" r="0"/>`).join("")}
   <rect x="184" y="170" width="32" height="34" fill="${dedans?"#e1c4b0":sk}"/>
   <ellipse cx="130" cy="112" rx="14" ry="22" fill="${dedans?"#e1c4b0":sk}"/><ellipse cx="270" cy="112" rx="14" ry="22" fill="${dedans?"#e1c4b0":sk}"/>
   <circle cx="200" cy="110" r="70" fill="${dedans?"#efd9c9":sk}"/>
   ${dedans?"":`<path d="M132,100 Q128,32 200,30 Q272,32 268,100 Q250,62 200,60 Q150,62 132,100Z" fill="#1d120c"/>
   <circle cx="175" cy="108" r="9" fill="#2b1a12"/><circle cx="225" cy="108" r="9" fill="#2b1a12"/><circle cx="178" cy="105" r="3" fill="#fff"/><circle cx="228" cy="105" r="3" fill="#fff"/>
   <path d="M200,115 Q192,135 204,136" fill="none" stroke="${st}" stroke-width="4" stroke-linecap="round"/>
   <path d="M178,152 Q200,172 222,152" fill="#7a2e1e"/><path d="M184,154 L216,154" stroke="#fff" stroke-width="5"/>
   <circle cx="200" cy="350" r="4" fill="#d98c00"/>`}
  </g>`;
  if(!dedans)return out;
  return out+`<g class="corg">
   <g data-o="sang" fill="none" stroke="#c0392b" stroke-width="3" opacity=".8"><path d="M210,290 Q260,330 300,390M190,290 Q140,330 100,390M200,300 L172,470 L168,600M206,300 L228,470 L232,600"/></g>
   <g data-o="os" opacity=".9"><rect x="196" y="205" width="8" height="190" rx="4" fill="#fff" stroke="#bbb"/>${[0,1,2,3,4].map(i=>`<path d="M200,${232+i*22} Q${160-i*2},${226+i*22} ${148+i*3},${246+i*22}M200,${232+i*22} Q${240+i*2},${226+i*22} ${252-i*3},${246+i*22}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}<path d="M172,478 L168,640M228,478 L232,640" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>
   <path data-o="cerveau" d="M150,95 Q150,55 200,52 Q250,55 250,95 Q250,120 200,118 Q150,120 150,95Z" fill="#ff9ec7" stroke="#d66a9a" stroke-width="3"/><path d="M170,80 Q185,70 195,85 Q205,70 220,82 Q232,72 238,92" fill="none" stroke="#d66a9a" stroke-width="3" pointer-events="none"/>
   <path data-o="poumons" d="M192,228 Q150,230 148,290 Q150,320 186,312Z M208,228 Q250,230 252,290 Q250,320 214,312Z" fill="#ff8a8a" stroke="#d65a5a" stroke-width="3"/>
   <path data-o="coeur" d="M212,270 Q212,256 224,256 Q236,256 236,270 Q236,284 214,300 Q192,284 192,270 Q192,256 204,256 Q212,256 212,270Z" fill="#e8463b" stroke="#a82820" stroke-width="2" transform="translate(-6,4)" class="cbeat"/>
   <path data-o="foie" d="M150,322 Q200,312 214,330 Q190,352 152,346Z" fill="#a0522d" stroke="#6e3518" stroke-width="2"/>
   <path data-o="estomac" d="M214,322 Q248,318 248,342 Q246,368 218,364 Q208,352 214,322Z" fill="#ffb36b" stroke="#d98a3c" stroke-width="2"/>
   <path data-o="intestins" d="M160,372 Q200,362 240,372 Q248,390 238,396 Q200,404 162,396 Q152,388 160,372Z" fill="#f7c873" stroke="#d6a84a" stroke-width="2"/><path d="M172,380 Q186,372 200,382 Q214,372 228,382 M176,390 Q200,382 224,390" fill="none" stroke="#d6a84a" stroke-width="3" pointer-events="none"/>
   <g data-o="muscles"><ellipse cx="96" cy="300" rx="16" ry="34" fill="#d9534f" opacity=".85"/><ellipse cx="304" cy="300" rx="16" ry="34" fill="#d9534f" opacity=".85"/><ellipse cx="168" cy="520" rx="15" ry="34" fill="#d9534f" opacity=".85"/><ellipse cx="232" cy="520" rx="15" ry="34" fill="#d9534f" opacity=".85"/></g>

  </g>`;
}
const CORPS_HOT=[["tete",200,110,60],["cheveux",200,52,22],["yeux",200,108,20],["oreilles",130,112,16],["oreilles",270,112,16],["nez",200,128,12],["bouche",200,158,14],["cou",200,188,16],["epaules",122,218,20],["epaules",278,218,20],["bras",102,280,18],["bras",298,280,18],["coude",92,320,15],["coude",308,320,15],["mains",84,415,18],["mains",316,415,18],["doigts",84,448,12],["doigts",316,448,12],["ventre",200,320,40],["nombril",200,352,12],["jambes",170,512,17],["jambes",230,512,17],["genou",168,562,15],["genou",232,562,15],["pieds",158,660,20],["pieds",242,660,20],["orteils",132,672,10],["orteils",268,672,10]];
function corps(mode){
  mode=mode||"dehors";title("Mon corps");const dedans=mode==="dedans";
  view.innerHTML=`<h1>Mon corps 🧍</h1><p class="lead">${dedans?"Regarde à l’intérieur du corps ! Touche un organe pour savoir à quoi il sert.":"Touche une partie du corps pour entendre son nom !"}</p>
  <div class="hchips">${[["dehors","🧍","Le dehors"],["dedans","🫀","Le dedans"],["jeu","🎯","Le jeu : montre-moi"]].map(([k,e,n])=>`<button class="hchip ${k===mode?"on":""}" data-m="${k}"><span class="em">${e}</span>${n}</button>`).join("")}</div>
  <div class="cwrap"><svg id="cbody" viewBox="40 20 320 680" class="csvg">${corpsFig(dedans||mode==="dedans")}${!dedans?`<g class="chot">${CORPS_HOT.map(([k,x,y,r])=>`<circle data-p="${k}" cx="${x}" cy="${y}" r="${r}" fill="transparent"/>`).join("")}</g>`:""}<g id="cmark"></g></svg>
   <div class="cinfo" id="cinfo"><div class="cname" id="cname">${mode==="jeu"?"🎯 Écoute bien…":"👆 Touche le corps"}</div><p id="ctext"></p><div id="cextra"></div></div></div>`;
  view.querySelectorAll(".hchip").forEach(b=>b.onclick=()=>{cur.arg=b.dataset.m;corps(b.dataset.m)});
  const mark=(x,y,r)=>{$("#cmark").innerHTML=`<circle cx="${x}" cy="${y}" r="${Math.max(14,r)}" fill="none" stroke="#ff3d7f" stroke-width="5" class="cring"/>`};
  if(dedans){
    say("Voici l’intérieur du corps. Touche le cœur, les poumons, le cerveau…");
    view.querySelectorAll("[data-o]").forEach(g=>g.onclick=e=>{e.stopPropagation();const o=CORPS_INT.find(x=>x[1]===g.dataset.o);view.querySelectorAll("[data-o]").forEach(x=>x.classList.toggle("csel",x===g));
      $("#cname").innerHTML=`<span class="cdotx" style="background:${o[2]}"></span>${o[0][0].toUpperCase()+o[0].slice(1)}`;$("#ctext").textContent=o[3];say(o[0]+". "+o[3]);
      $("#cextra").innerHTML=o[1]==="coeur"?`<button class="btn alt" id="cbt">💓 Écouter le cœur</button>`:o[1]==="poumons"?`<button class="btn alt" id="cbt">🌬️ Respire avec moi</button>`:"";
      if($("#cbt"))$("#cbt").onclick=()=>{if(o[1]==="coeur"){try{const ac=new (window.AudioContext||window.webkitAudioContext)();for(let i=0;i<8;i++)[0,.18].forEach(d=>{const t=ac.currentTime+i*.8+d,os=ac.createOscillator(),gn=ac.createGain();os.frequency.value=55;gn.gain.setValueAtTime(.6,t);gn.gain.exponentialRampToValueAtTime(.001,t+.15);os.connect(gn);gn.connect(ac.destination);os.start(t);os.stop(t+.16)})}catch(e){}}
        else{say("On inspire par le nez… un, deux, trois. On souffle doucement par la bouche… un, deux, trois.");$("#cbody").classList.add("cbreath");setTimeout(()=>$("#cbody")&&$("#cbody").classList.remove("cbreath"),9000)}}});
    return}
  const hot=[...view.querySelectorAll(".chot circle")];
  if(mode==="dehors"){say("Touche une partie du corps !");
    hot.forEach(c=>c.onclick=e=>{e.stopPropagation();const p=CORPS_EXT.find(x=>x[1]===c.dataset.p);mark(+c.getAttribute("cx"),+c.getAttribute("cy"),+c.getAttribute("r"));$("#cname").textContent=p[0][0].toUpperCase()+p[0].slice(1);$("#ctext").textContent=p[2];say(p[0]+". "+p[2])});return}
  // jeu
  let score=0,tour=0,cible=null;
  const ask=()=>{tour++;if(tour>8){$("#cname").textContent=`🏆 ${score} sur 8 !`;$("#ctext").textContent="Bravo ! Tu connais bien ton corps.";say("Bravo ! Tu as trouvé "+nomFr(score)+" parties du corps sur huit !");$("#cextra").innerHTML=`<button class="btn" id="crj">🔁 Rejouer</button>`;$("#crj").onclick=()=>corps("jeu");return}
    cible=CORPS_EXT[rnd(0,CORPS_EXT.length-1)];$("#cmark").innerHTML="";$("#cname").textContent=`${tour}/8 : Montre-moi ${cible[0]} !`;$("#ctext").textContent="";say("Montre-moi "+cible[0]+" !")};
  hot.forEach(c=>c.onclick=e=>{e.stopPropagation();if(!cible)return;const x=+c.getAttribute("cx"),y=+c.getAttribute("cy");
    if(c.dataset.p===cible[1]){score++;mark(x,y,+c.getAttribute("r"));addStar();cible=null;say("Oui ! C’est "+CORPS_EXT.find(p=>p[1]===c.dataset.p)[0]+" !",()=>setTimeout(ask,300))}
    else{const p=CORPS_EXT.find(q=>q[1]===c.dataset.p);say("Non, ça, c’est "+p[0]+". Cherche encore "+cible[0]+" !")}});
  ask();
}
/*CORPS-END*/
