/*METIERS-START*/
/* ===== Les métiers : 16 fiches avec outils et petite mission, jeu des outils, devinettes ===== */
/* k clé, e emoji, n nom, l [emoji, lieu], bg ciel/sol, t texte, o outils [emoji, nom, à quoi ça sert] (le 1er sert au jeu), d devinette,
   m mission : c consigne, a → b (l'image change au toucher), f phrase de fin */
const METIERS=[
 {k:"pompier",e:"👨🏾‍🚒",n:"le pompier",l:["🏢","Dans la caserne"],bg:["#ffd9b0","#c98a5a"],t:"Le pompier éteint les incendies et aide les gens en danger. Quand l’alarme sonne, il part très vite dans son camion rouge !",
  o:[["🚒","le camion de pompiers","Il transporte l’eau, les tuyaux et toute l’équipe."],["🧯","l’extincteur","Il sert à éteindre un petit feu."],["🪜","l’échelle","Elle sert à monter jusqu’aux fenêtres."]],
  d:"J’éteins le feu et je conduis un grand camion rouge.",m:{c:"Vite ! Touche les flammes pour les éteindre !",a:"🔥",b:"💧",f:"Le feu est éteint ! Tout le monde est sauvé !"}},
 {k:"docteur",e:"👩🏾‍⚕️",n:"la docteure",l:["🏥","À l’hôpital ou dans son cabinet"],bg:["#d7f3ff","#9bd3e6"],t:"La docteure soigne les malades. Elle écoute le cœur, regarde la gorge et choisit les bons médicaments.",
  o:[["🩺","le stéthoscope","Il sert à écouter le cœur et les poumons."],["🌡️","le thermomètre","Il dit si on a de la fièvre."],["🩹","le pansement","Il protège les petits bobos."]],
  d:"J’écoute ton cœur et je te soigne quand tu es malade.",m:{c:"Les nounours ont un bobo. Touche-les pour mettre un pansement !",a:"🧸",b:"🩹",f:"Tous les nounours sont soignés !"}},
 {k:"maitresse",e:"👩🏽‍🏫",n:"la maîtresse",l:["🏫","À l’école"],bg:["#fff0c2","#d8b46a"],t:"La maîtresse apprend aux enfants à lire, à écrire et à compter. Elle raconte aussi de belles histoires.",
  o:[["🖍️","les crayons de couleur","Ils servent à dessiner et à colorier."],["📚","les livres","Ils servent à lire et à apprendre."],["📏","la règle","Elle sert à mesurer et à tracer des traits droits."]],
  d:"J’apprends aux enfants à lire, à écrire et à compter.",m:{c:"C’est l’heure de lire ! Touche les livres pour les ouvrir !",a:"📕",b:"📖",f:"Les livres sont ouverts. Bonne lecture !"}},
 {k:"boulanger",e:"👨🏼‍🍳",n:"le boulanger",l:["🥖","À la boulangerie"],bg:["#ffe6bf","#d9a15c"],t:"Le boulanger se lève très tôt, quand il fait encore nuit. Il pétrit la pâte et la met au four pour faire le pain.",
  o:[["🥖","la baguette","Il la fait avec de la farine, de l’eau, du sel et de la levure."],["🌾","le blé","On écrase les grains de blé pour faire la farine."],["🧺","le panier","Il sert à ranger les pains bien chauds."]],
  d:"Je me lève la nuit pour faire du pain et des croissants.",m:{c:"Touche les grains de blé pour faire du pain !",a:"🌾",b:"🍞",f:"Mmm ! Le pain est chaud et doré !"}},
 {k:"agricultrice",e:"👩🏻‍🌾",n:"l’agricultrice",l:["🌻","À la ferme, dans les champs"],bg:["#c9efff","#7fbf5a"],t:"L’agricultrice cultive la terre et s’occupe des animaux. Grâce à elle, on mange des légumes, des fruits et du lait.",
  o:[["🚜","le tracteur","Il sert à travailler la terre des grands champs."],["🌱","la petite plante","Elle a besoin d’eau et de soleil pour grandir."],["🐄","la vache","Elle donne du lait tous les jours."]],
  d:"Je cultive des légumes et je conduis un tracteur dans les champs.",m:{c:"Touche les petites plantes pour faire pousser les carottes !",a:"🌱",b:"🥕",f:"Quelle belle récolte de carottes !"}},
 {k:"macon",e:"👷🏿‍♂️",n:"le maçon",l:["🏗️","Sur le chantier"],bg:["#e6ecf5","#b9a58c"],t:"Le maçon construit les maisons et les écoles. Il pose les briques une par une, avec du ciment, pour faire des murs solides.",
  o:[["🧱","les briques","Elles servent à construire les murs."],["🏗️","la grue","Elle soulève les choses très lourdes."],["🪣","le seau","Il sert à porter le ciment."]],
  d:"Je pose des briques pour construire des maisons.",m:{c:"Touche les briques pour construire des maisons !",a:"🧱",b:"🏠",f:"Bravo ! Tout un village est construit !"}},
 {k:"mecanicienne",e:"👩🏽‍🔧",n:"la mécanicienne",l:["🚗","Au garage"],bg:["#dfe7f2","#8f9bb0"],t:"La mécanicienne répare les voitures. Elle regarde le moteur, change les roues et serre bien les écrous.",
  o:[["🔧","la clé","Elle sert à serrer et à desserrer les écrous."],["🪛","le tournevis","Il sert à tourner les vis."],["🛞","la roue","Elle tourne pour faire avancer la voiture."]],
  d:"Je répare les voitures et je change les roues.",m:{c:"Il manque les roues ! Touche chaque roue pour réparer une voiture !",a:"🛞",b:"🚗",f:"Toutes les voitures roulent ! Vroum !"}},
 {k:"pilote",e:"👨🏾‍✈️",n:"le pilote",l:["✈️","Dans la cabine de l’avion"],bg:["#9bdcff","#e9f7ff"],t:"Le pilote conduit l’avion dans le ciel. Il emmène les gens très loin, par-dessus les nuages, jusqu’à Dakar, Nouakchott ou Paris !",
  o:[["✈️","l’avion","Il vole grâce à ses ailes et à ses moteurs."],["🧭","la boussole","Elle montre où est le nord."],["🗺️","la carte","Elle sert à trouver son chemin."]],
  d:"Je conduis un avion au-dessus des nuages.",m:{c:"Touche les nuages pour les traverser et retrouver le soleil !",a:"☁️",b:"☀️",f:"Le ciel est tout bleu. Bon voyage !"}},
 {k:"astronaute",e:"👩🏿‍🚀",n:"l’astronaute",l:["🛰️","Dans la station spatiale"],bg:["#1c1f5c","#4a3f8f"],t:"L’astronaute voyage dans l’espace avec une fusée. Là-haut, elle flotte comme une plume et elle fait des expériences.",
  o:[["🚀","la fusée","Elle monte très vite pour quitter la Terre."],["🛰️","le satellite","Il tourne autour de la Terre."],["🌍","la Terre","De l’espace, elle ressemble à une bille bleue."]],
  d:"Je voyage en fusée et je flotte dans l’espace.",m:{c:"Touche les lunes pour allumer les étoiles !",a:"🌑",b:"⭐",f:"Le ciel est rempli d’étoiles !"}},
 {k:"veterinaire",e:"👨🏽‍⚕️",n:"le vétérinaire",l:["🐾","À la clinique des animaux"],bg:["#e2f7d8","#9ccf8a"],t:"Le vétérinaire est le docteur des animaux. Il soigne les chiens, les chats, les vaches et même les lions du zoo !",
  o:[["🐶","le chien","Il vient chez le vétérinaire pour ses vaccins."],["💉","la seringue","Elle sert à faire les vaccins. Ça pique un tout petit peu !"],["🐱","le chat","Il doit aussi voir son docteur pour rester en forme."]],
  d:"Je soigne les chiens, les chats et tous les animaux.",m:{c:"Les chiots ont besoin de soins. Touche-les pour les soigner !",a:"🐶",b:"❤️",f:"Les chiots vont bien. Ouaf, merci !"}},
 {k:"policiere",e:"👮🏽‍♀️",n:"la policière",l:["🚦","Dans la ville"],bg:["#d5e3ff","#9aa7bd"],t:"La policière protège les gens et fait respecter les règles. Si tu es perdu, tu peux lui demander de l’aide.",
  o:[["🚓","la voiture de police","Elle a une sirène pour passer plus vite."],["🚦","le feu","Rouge, on s’arrête. Vert, les voitures passent."],["🛑","le panneau stop","Il dit aux voitures de s’arrêter."]],
  d:"Je protège les gens et ma voiture a une sirène.",m:{c:"Touche les feux rouges pour les faire passer au vert !",a:"🔴",b:"🟢",f:"Les feux sont verts. Les voitures passent !"}},
 {k:"peintre",e:"👨🏻‍🎨",n:"le peintre",l:["🖼️","Dans son atelier"],bg:["#ffe1ee","#d6b3e6"],t:"Le peintre est un artiste. Avec des couleurs et des pinceaux, il fait de beaux tableaux que l’on regarde au musée.",
  o:[["🎨","la palette","Elle sert à mélanger les couleurs."],["🖌️","le pinceau","Il sert à étaler la peinture."],["🖼️","le tableau","C’est la peinture terminée, dans son cadre."]],
  d:"Je mélange les couleurs pour faire de beaux tableaux.",m:{c:"Tout est blanc ! Touche les ronds pour mettre de la couleur !",a:"⚪",b:"🌈",f:"Que c’est beau, toutes ces couleurs !"}},
 {k:"scientifique",e:"👩🏾‍🔬",n:"la scientifique",l:["🧪","Au laboratoire"],bg:["#d9fbf4","#8fcfc4"],t:"La scientifique se pose des questions et fait des expériences pour comprendre le monde. Elle regarde des choses minuscules.",
  o:[["🔬","le microscope","Il sert à voir des choses minuscules."],["🧪","le tube à essai","Il sert à mélanger des liquides."],["🧲","l’aimant","Il attire les objets en fer."]],
  d:"Je fais des expériences et je regarde dans un microscope.",m:{c:"Touche les tubes pour faire des bulles !",a:"🧪",b:"🫧",f:"L’expérience est réussie !"}},
 {k:"cuisiniere",e:"👩🏿‍🍳",n:"la cuisinière",l:["🍽️","Au restaurant"],bg:["#fff3d6","#f0b27a"],t:"La cuisinière prépare de bons plats pour tout le monde. Elle lave, coupe, mélange, fait cuire… et elle goûte !",
  o:[["🍳","la poêle","Elle sert à faire cuire les œufs."],["🥄","la cuillère","Elle sert à mélanger et à goûter."],["🧂","le sel","Une petite pincée suffit pour donner du goût."]],
  d:"Je prépare de bons plats au restaurant.",m:{c:"Touche les œufs pour les faire cuire !",a:"🥚",b:"🍳",f:"À table ! C’est délicieux !"}},
 {k:"chanteur",e:"👨🏿‍🎤",n:"le chanteur",l:["🎭","Sur la scène"],bg:["#5b2a86","#a2439b"],t:"Le chanteur chante devant les gens. Il s’entraîne tous les jours pour avoir une belle voix et apprendre ses chansons.",
  o:[["🎤","le micro","Il rend la voix plus forte."],["🎸","la guitare","On pince ses cordes pour faire de la musique."],["🥁","le tambour","On tape dessus pour donner le rythme."]],
  d:"Je chante dans un micro devant beaucoup de gens.",m:{c:"Touche les micros pour lancer la musique !",a:"🎤",b:"🎵",f:"Quel beau concert ! Tout le monde applaudit !"}},
 {k:"informaticienne",e:"👩🏼‍💻",n:"l’informaticienne",l:["🏢","Au bureau"],bg:["#dfe4ff","#9ca6dd"],t:"L’informaticienne écrit des programmes pour les ordinateurs. C’est comme ça qu’on fabrique les jeux, les robots et les applis !",
  o:[["💻","l’ordinateur","Il suit les ordres qu’on lui écrit."],["🤖","le robot","Il bouge grâce à un programme."],["💡","l’idée","Avant de programmer, il faut une bonne idée !"]],
  d:"J’écris des programmes pour les ordinateurs et les robots.",m:{c:"Touche les ampoules pour réveiller les robots !",a:"💡",b:"🤖",f:"Tous les robots sont réveillés ! Bip bip !"}}];
const metMaj=s=>s[0].toUpperCase()+s.slice(1);
const metFaits=()=>{try{const v=JSON.parse(localStorage.getItem("uy_metiers")||"[]");return Array.isArray(v)?v:[]}catch(e){return[]}};
const metMel=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function metiers(){
  title("Les métiers");const F=metFaits(),nb=METIERS.filter(m=>F.includes(m.k)).length;
  view.innerHTML=`<h1>Les métiers 👷</h1><p class="lead">Touche une personne pour découvrir son métier et l’aider !</p>
   <div class="hchips"><button class="hchip" id="mj1"><span class="em">🧰</span>À qui est cet outil ?</button><button class="hchip" id="mj2"><span class="em">🕵️</span>Qui suis-je ?</button></div>
   ${tiles(METIERS.map(m=>({e:m.e,n:metMaj(m.n),s:F.includes(m.k)?"⭐ Mission réussie":m.l[1]})),"grid big")}
   <p class="lead" style="text-align:center;margin-top:22px">⭐ ${nb} mission${nb>1?"s":""} réussie${nb>1?"s":""} sur ${METIERS.length}</p>`;
  bindTiles(METIERS,(m,i)=>go(metier,i));
  $("#mj1").onclick=()=>go(metierOutils);$("#mj2").onclick=()=>go(metierDevine);
  say("Voici les métiers. Touche une personne pour découvrir ce qu’elle fait !");
}
const METPOS=[[38,8],[60,4],[80,20],[46,48],[70,50]];
function metier(i){
  const m=METIERS[i],nom=metMaj(m.n);title(nom);
  /* pas de <h1> : le grand bandeau pousserait la mission sous la barre du bas */
  view.innerHTML=`<div class="metcons"><b>${nom}</b><span id="mcons">${m.m.c}</span></div>
   <div class="metsc" id="msc" style="background:linear-gradient(${m.bg[0]} 62%,${m.bg[1]} 62%)"><span class="metwho"><span class="em">${m.e}</span></span>
    ${METPOS.map(([x,y],j)=>`<button class="metc" data-j="${j}" aria-label="${nomFr(j+1)}" style="left:${x}%;top:${y}%"><span class="em">${m.m.a}</span></button>`).join("")}</div>
   <div class="panel" style="margin-top:14px"><p class="mettxt">${m.t}</p>
    <div class="row" style="justify-content:center"><button class="btn" id="mlis">🔊 Écouter</button><button class="btn alt" id="mre">🔁 Refaire la mission</button><button class="btn alt" id="msv">▶️ Métier suivant</button></div></div>
   <div class="facts" style="margin-top:14px">${[[m.l[0],"Où ?",m.l[1]+"."],...m.o.map(o=>[o[0],metMaj(o[1]),o[2]])].map(f=>`<div class="fact" data-t="${esc(f[1]+" "+f[2])}"><span class="em">${f[0]}</span><div><b>${f[1]}</b><span>${f[2]}</span></div></div>`).join("")}</div>`;
  const lire=()=>say(nom+". "+m.t+" "+m.m.c);bindFacts();
  let n=0;view.querySelectorAll(".metc").forEach(b=>b.onclick=()=>{if(b.classList.contains("done"))return;b.classList.add("done");b.querySelector(".em").textContent=m.m.b;n++;
    if(n<METPOS.length){say(nomFr(n)+" !");return}
    const F=metFaits();if(!F.includes(m.k)){F.push(m.k);try{localStorage.setItem("uy_metiers",JSON.stringify(F))}catch(e){}}
    $("#msc").classList.add("win");$("#mcons").textContent="🎉 "+m.m.f;addStar();say(nomFr(n)+" ! "+m.m.f)});
  $("#mlis").onclick=lire;$("#mre").onclick=()=>go(metier,i,false);$("#msv").onclick=()=>go(metier,(i+1)%METIERS.length,false);
  lire();
}
/* métiers trop proches : jamais proposés ensemble, pour qu'il n'y ait qu'une seule bonne réponse */
const METPROCHE=[["docteur","veterinaire"],["boulanger","cuisiniere"],["maitresse","peintre"],["policiere","veterinaire"],["policiere","pompier"],["agricultrice","veterinaire"]];
const metChoix=m=>metMel([m,...metMel(METIERS.filter(x=>x!==m&&!METPROCHE.some(p=>p.includes(m.k)&&p.includes(x.k)))).slice(0,2)]);
function metierOutils(){title("À qui est cet outil ?");const L=metMel(METIERS);
  jeuTour({titre:"🧰 À qui est cet outil ?",total:8,
  make:n=>{const m=L[n-1],o=m.o[0];
    return{q:`Qui travaille avec <b>${o[1]}</b> ?`,html:`<div class="jbig"><span class="em">${o[0]}</span></div>`,
      choix:metChoix(m).map(x=>({h:`<span class="em">${x.e}</span><small>${metMaj(x.n)}</small>`,ok:x===m,non:"Non, "+x.n+" travaille avec "+x.o[0][1]+". Essaie encore !"})),bravo:"Oui ! C’est "+m.n+" !"}},
  fin:()=>"Bravo ! Tu as rendu tous les outils !"})}
function metierDevine(){title("Qui suis-je ?");const L=metMel(METIERS);
  jeuTour({titre:"🕵️ Qui suis-je ?",total:8,
  make:n=>{const m=L[n-1];
    return{q:`« ${m.d} » Qui suis-je ?`,html:`<div class="row" style="justify-content:center;margin-bottom:12px"><button class="btn alt" data-mre>🔊 Réécouter</button></div>`,say:m.d+" Qui suis-je ?",
      choix:metChoix(m).map(x=>({h:`<span class="em">${x.e}</span><small>${metMaj(x.n)}</small>`,ok:x===m,non:"Non, ce n’est pas "+x.n+". Écoute bien ! "+m.d})),bravo:"Bravo ! Je suis "+m.n+" !"}},
  fin:()=>"Bravo ! Tu connais très bien les métiers !"});
  $("#jzone").onclick=e=>{if(e.target.closest("[data-mre]"))say($("#jzone .q").textContent)}}
/*METIERS-END*/
