/*JEUX2-START*/
/* ===== Nouveaux jeux : tri des déchets, marchande, cris d'animaux, petit-moyen-grand, pêche aux nombres, habille-toi, morpion ===== */
function jeuTour(opts){/* petit moteur : opts={titre,total,make(n)->{q,choix:[{h,ok}],say},fin} */
  let n=0,score=0;const box=()=>$("#jzone");
  const next=()=>{if(n&&!box())return;n++;if(n>opts.total){box().innerHTML=`<div class="jfin"><span class="em">🏆</span><b>${score} sur ${opts.total} !</b><button class="btn" id="jre">🔁 Rejouer</button></div>`;say(opts.fin(score));$("#jre").onclick=()=>{cur.fn(cur.arg)};return}
    const T=opts.make(n);box().innerHTML=`<p class="q">${T.q}</p>${T.html||""}<div class="opts">${T.choix.map((c,i)=>`<button class="opt" data-i="${i}">${c.h}</button>`).join("")}</div><p class="jsc">⭐ ${score} · ${n}/${opts.total}</p>`;say(T.say||T.q.replace(/<[^>]+>/g,""));
    let done=false;box().querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(done)return;const c=T.choix[+b.dataset.i];if(c.ok){done=true;b.classList.add("ok");score++;addStar();say(T.bravo||"Bravo !",()=>setTimeout(next,300))}else{b.classList.add("no");say(c.non||"Non, essaie encore !")}})};
  view.innerHTML=`<h1>${opts.titre}</h1><div class="panel" id="jzone" style="text-align:center"></div>`;n=0;next()}
const DECHETS=[["🍾","la bouteille en verre","verre"],["🫙","le pot de confiture en verre","verre"],["📰","le journal","jaune"],["📦","le carton","jaune"],["🥫","la boîte de conserve","jaune"],["🧃","la brique de jus","jaune"],["🧴","la bouteille en plastique","jaune"],["🍌","la peau de banane","compost"],["🍎","le trognon de pomme","compost"],["🥚","la coquille d’œuf","compost"],["🍂","les feuilles mortes","compost"],["🧻","le mouchoir sale","gris"],["🧸","le vieux jouet cassé","gris"],["🔋","la pile","magasin"]];
const BACS={verre:["🟢","la poubelle verte, pour le verre"],jaune:["🟡","la poubelle jaune, pour les emballages et le papier"],compost:["🟤","le compost, pour les épluchures"],gris:["⚫","la poubelle grise, pour le reste"],magasin:["🔋","la boîte spéciale du magasin"]};
function triDechets(){title("Le tri des déchets");jeuTour({titre:"♻️ Le tri des déchets",total:8,
  make:()=>{const d=DECHETS[rnd(0,DECHETS.length-1)];const k=["verre","jaune","compost","gris"].concat(d[2]==="magasin"?["magasin"]:[]);
    return{q:`Où jette-t-on <b>${d[1]}</b> ?`,html:`<div class="jbig"><span class="em">${d[0]}</span></div>`,say:"Où jette-t-on "+d[1]+" ?",
      choix:k.map(b=>({h:`<span class="em">${BACS[b][0]}</span><small>${BACS[b][1]}</small>`,ok:b===d[2],non:"Non. Réfléchis : de quoi est-ce fait ?"})),bravo:"Bravo ! "+d[1]+" va dans "+BACS[d[2]][1]+". On protège la planète !"}},
  fin:s=>"Bravo, petit écolo ! Tu as bien trié "+nomFr(s)+" déchets !"})}
const PRODUITS=[["🍎","une pomme"],["🥖","une baguette"],["🍌","une banane"],["🥛","du lait"],["🧃","un jus"],["🍪","un biscuit"],["🎈","un ballon"],["✏️","un crayon"],["🧸","un nounours"],["🍦","une glace"]];
function marchande(){title("La marchande");jeuTour({titre:"🛒 Le jeu de la marchande",total:8,
  make:n=>{const p=PRODUITS[rnd(0,PRODUITS.length-1)],prix=rnd(1,n<4?5:10);const piece=k=>`<span class="jcoin">${k}€</span>`;
    const pay=x=>{const a=[];let r=x;while(r>=2){a.push(2);r-=2}if(r)a.push(1);return a.map(piece).join("")};
    const set=new Set([prix]);while(set.size<3)set.add(Math.max(1,Math.min(12,prix+rnd(-3,3))));
    return{q:`${p[1][0].toUpperCase()+p[1].slice(1)} coûte <b>${prix} euro${prix>1?"s":""}</b>. Avec quelles pièces paies-tu ?`,html:`<div class="jbig"><span class="em">${p[0]}</span><b class="jprix">${prix} €</b></div>`,
      say:p[1]+" coûte "+nomFr(prix)+" euro"+(prix>1?"s":"")+". Quelles pièces donnes-tu ?",
      choix:[...set].sort(()=>Math.random()-.5).map(v=>({h:`<div class="jcoins">${pay(v)}</div>`,ok:v===prix,non:"Compte bien les pièces : ça fait "+nomFr(v)+" euros."})),bravo:"Merci ! Le compte est bon !"}},
  fin:s=>"Super marchand ! Tu as bien payé "+nomFr(s)+" fois !"})}
const CRIS=[["🐄","la vache","meuh"],["🐑","le mouton","bêê"],["🐶","le chien","ouaf ouaf"],["🐱","le chat","miaou"],["🐓","le coq","cocorico"],["🦆","le canard","coin coin"],["🐷","le cochon","groin groin"],["🐴","le cheval","hiii"],["🦁","le lion","il rugit : roarrr"],["🐸","la grenouille","croâ croâ"],["🐝","l’abeille","bzzz"],["🦉","la chouette","hou hou"],["🐐","la chèvre","mêêê"],["🐭","la souris","couic couic"]];
function crisAnimaux(){title("Qui fait ce bruit ?");jeuTour({titre:"🔊 Qui fait ce bruit ?",total:8,
  make:()=>{const a=CRIS[rnd(0,CRIS.length-1)];const o=[a];while(o.length<3){const x=CRIS[rnd(0,CRIS.length-1)];if(!o.includes(x))o.push(x)}o.sort(()=>Math.random()-.5);
    return{q:`Qui fait <b>« ${a[2]} »</b> ?`,html:`<button class="btn alt" id="jrej" onclick="">🔊 Réécouter</button>`,say:"Écoute bien ! Qui fait : "+a[2]+" ?",choix:o.map(x=>({h:`<span class="em">${x[0]}</span><small>${x[1]}</small>`,ok:x===a,non:"Non, "+x[1]+" fait : "+x[2]+" !"})),bravo:"Oui ! C’est "+a[1]+" qui fait "+a[2]+" !"}},
  fin:s=>"Bravo ! Tu as reconnu "+nomFr(s)+" animaux !"});
  view.addEventListener("click",e=>{if(e.target.closest("#jrej")){const t=$("#jzone .q");t&&say(t.textContent)}})}
const TAILLES=[[["🐭","la souris"],["🐱","le chat"],["🐕","le chien"],["🐘","l’éléphant"]],[["🐜","la fourmi"],["🐇","le lapin"],["🐎","le cheval"],["🐋","la baleine"]],[["🫐","la myrtille"],["🍓","la fraise"],["🍎","la pomme"],["🍉","la pastèque"]],[["🚲","le vélo"],["🚗","la voiture"],["🚌","le bus"],["✈️","l’avion"]],[["🏠","la maison"],["🏢","l’immeuble"],["🗼","la tour Eiffel"],["🏔️","la montagne"]],[["🐣","le poussin"],["🐔","la poule"],["🦢","le cygne"],["🦒","la girafe"]]];
function petitGrand(){title("Du plus petit au plus grand");let lv=0,score=0;
  const play=()=>{if(lv&&!document.getElementById("jl"))return;const T=TAILLES[rnd(0,TAILLES.length-1)],mel=T.slice().sort(()=>Math.random()-.5);let k=0;
    view.innerHTML=`<h1>📏 Du plus petit au plus grand</h1><div class="panel" style="text-align:center"><p class="q">Touche-les dans l’ordre, du plus <b>petit</b> au plus <b>grand</b> !</p><div class="jline" id="jl">${T.map(()=>`<span class="jslot"></span>`).join("")}</div><div class="opts">${mel.map((x,i)=>`<button class="opt" data-i="${i}"><span class="em">${x[0]}</span><small>${x[1]}</small></button>`).join("")}</div><p class="jsc">⭐ ${score} · manche ${lv+1}/5</p></div>`;
    say("Range-les du plus petit au plus grand !");
    view.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const x=mel[+b.dataset.i];if(x===T[k]){b.disabled=true;b.style.opacity=.3;view.querySelectorAll(".jslot")[k].innerHTML=`<span class="em" style="font-size:${30+k*14}px">${x[0]}</span>`;k++;say(x[1],null,"fr-FR",1.05);
      if(k===T.length){score++;addStar();lv++;say("Bravo ! Du plus petit au plus grand : "+T.map(t=>t[1]).join(", ")+" !",()=>{if(lv<5)setTimeout(play,500);else{view.querySelector(".panel").innerHTML=`<div class="jfin"><span class="em">🏆</span><b>${score} sur 5 !</b><button class="btn" id="jre">🔁 Rejouer</button></div>`;$("#jre").onclick=()=>petitGrand()}})}}
      else{b.classList.add("no");setTimeout(()=>b.classList.remove("no"),500);say("Non, cherche un plus petit !")}})};play()}
function pecheNombres(){title("La pêche aux nombres");let score=0,tour=0,cible=0,max=10,anim=0;
  view.innerHTML=`<h1>🎣 La pêche aux nombres</h1><div class="panel" style="text-align:center"><p class="q" id="pq"></p><div class="pmer" id="pm"></div><div class="row" style="justify-content:center"><button class="btn alt" id="p10">Jusqu’à 10</button><button class="btn alt" id="p20">Jusqu’à 20</button><button class="btn alt" id="p100">Jusqu’à 100</button></div><p class="jsc" id="psc"></p></div>`;
  const fish=["🐟","🐠","🐡","🦈","🐙","🦀"];let F=[];
  const draw=()=>{const m=$("#pm");if(!m)return;m.innerHTML=F.map((f,i)=>`<button class="pfish" data-i="${i}" style="left:${f.x}%;top:${f.y}%;transform:scaleX(${f.v>0?-1:1})"><span class="em">${f.e}</span><b style="transform:scaleX(${f.v>0?-1:1})">${f.n}</b></button>`).join("");
    m.querySelectorAll(".pfish").forEach(b=>b.onclick=()=>{const f=F[+b.dataset.i];if(f.n===cible){score++;addStar();say("Bravo ! Tu as pêché le "+nomFr(cible)+" !",()=>setTimeout(()=>{if($("#pq"))round()},300));cible=-1}else say("Non, ça c’est le "+nomFr(f.n)+". Cherche le "+nomFr(cible)+" !")})};
  const round=()=>{tour++;if(tour>10){$("#pq").textContent=`🏆 ${score} poissons sur 10 !`;F=[];draw();say("Bravo pêcheur ! Tu as attrapé "+nomFr(score)+" poissons !");return}if(!$("#pq"))return;
    cible=rnd(0,max);const set=new Set([cible]);while(set.size<6)set.add(rnd(0,max));F=[...set].map(n=>({n,e:fish[rnd(0,fish.length-1)],x:rnd(2,80),y:rnd(5,75),v:Math.random()<.5?-.25:.25}));
    $("#pq").innerHTML=`Pêche le poisson <b style="font-size:40px">${cible}</b> !`;$("#psc").textContent=`⭐ ${score} · ${tour}/10`;draw();say("Pêche le poisson numéro "+nomFr(cible)+" !")};
  clearInterval(anim);anim=setInterval(()=>{if(!$("#pm")){clearInterval(anim);return}F.forEach(f=>{f.x+=f.v;if(f.x>84||f.x<0)f.v=-f.v});view.querySelectorAll(".pfish").forEach((b,i)=>{const f=F[i];if(f){b.style.left=f.x+"%";b.style.transform=`scaleX(${f.v>0?-1:1})`;b.querySelector("b").style.transform=`scaleX(${f.v>0?-1:1})`}})},60);
  [[10,"p10"],[20,"p20"],[100,"p100"]].forEach(([m,id])=>$("#"+id).onclick=()=>{max=m;tour=0;score=0;round()});round()}
const METEO=[["☀️","Il fait très chaud et il y a du soleil.",["🧢","🕶️","🩳"],["🧣","🧤","🧥"]],["🌧️","Il pleut beaucoup.",["☂️","🥾","🧥"],["🩳","🕶️","👙"]],["❄️","Il neige et il fait très froid.",["🧣","🧤","🧥"],["🩳","👙","🧢"]],["🏖️","On va à la plage.",["👙","🕶️","🧴"],["🧣","🧤","🥾"]],["🌙","C’est l’heure d’aller au lit.",["👕","🧸","🪥"],["🥾","🕶️","🧢"]]];
function habille(){title("Habille-toi selon la météo");jeuTour({titre:"👕 Habille-toi selon la météo",total:6,
  make:()=>{const m=METEO[rnd(0,METEO.length-1)],bon=m[2][rnd(0,2)],o=[bon,...m[3].slice().sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);
    return{q:`${m[1]} Que prends-tu ?`,html:`<div class="jbig"><span class="em">${m[0]}</span></div>`,choix:o.map(x=>({h:`<span class="em">${x}</span>`,ok:x===bon,non:"Hmm, ce n’est pas une bonne idée ! Regarde le temps qu’il fait."})),bravo:"Parfait ! Bien choisi !"}},
  fin:s=>"Bravo ! Tu sais bien t’habiller selon la météo !"})}
function morpion(){title("Le morpion");let G=Array(9).fill(""),fin=false,lvl=1;
  const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win=(g,p)=>L.some(l=>l.every(i=>g[i]===p));
  const ia=()=>{const libres=G.map((v,i)=>v?null:i).filter(v=>v!==null);if(!libres.length)return;let pick=null;
    if(lvl>0){for(const p of ["⭕","❌"])for(const i of libres){const g=G.slice();g[i]=p;if(win(g,p)&&pick===null)pick=i}}
    if(pick===null&&lvl>1&&!G[4])pick=4;if(pick===null)pick=libres[rnd(0,libres.length-1)];G[pick]="⭕"};
  const draw=()=>{$("#mg").innerHTML=G.map((v,i)=>`<button class="mc" data-i="${i}">${v?`<span class="em">${v}</span>`:""}</button>`).join("");view.querySelectorAll(".mc").forEach(b=>b.onclick=()=>play(+b.dataset.i))};
  const end=t=>{fin=true;$("#mt").textContent=t;say(t)};
  const play=i=>{if(fin||G[i])return;G[i]="❌";draw();if(win(G,"❌")){addStar();if(lvl===2)addStar();return end("Bravo ! Tu as gagné ! 🎉")}if(!G.includes(""))return end("Égalité ! Personne n’a gagné.");
    setTimeout(()=>{ia();draw();if(win(G,"⭕"))return end("L’ordinateur a gagné. Essaie encore !");if(!G.includes(""))end("Égalité ! Personne n’a gagné.")},450)};
  view.innerHTML=`<h1>❌⭕ Le morpion</h1><div class="panel" style="text-align:center"><p class="q" id="mt">Tu as les ❌. Aligne trois ❌ avant l’ordinateur !</p><div class="mgrid" id="mg"></div>
   <div class="row" style="justify-content:center;flex-wrap:wrap"><button class="btn alt" data-l="0">😊 Facile</button><button class="btn alt" data-l="1">🙂 Moyen</button><button class="btn alt" data-l="2">🤓 Difficile</button><button class="btn" id="mr">🔁 Nouvelle partie</button></div></div>`;
  view.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{lvl=+b.dataset.l;G=Array(9).fill("");fin=false;$("#mt").textContent="Niveau "+b.textContent+" : à toi de jouer !";draw()});
  $("#mr").onclick=()=>{G=Array(9).fill("");fin=false;$("#mt").textContent="À toi de jouer !";draw()};draw();say("Le morpion ! Tu as les croix. Aligne trois croix en ligne, en colonne ou en diagonale !")}
/*JEUX2-END*/
