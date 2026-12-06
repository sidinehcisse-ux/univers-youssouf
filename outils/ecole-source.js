/*ECOLE-START*/
/* ===================== L'ÉCOLE VIRTUELLE : maîtresse Christel, Tibile Sara, Kassim ===================== */
const PERSOS={
 christel:{n:"Maîtresse Christel",court:"Christel",rate:.9,pitch:1.0},
 sara:{n:"Tibile Sara",court:"Sara",rate:1.0,pitch:1.45},
 kassim:{n:"Kassim",court:"Kassim",rate:1.0,pitch:1.3},
 youssouf:{n:"Youssouf",court:"Youssouf",rate:1.0,pitch:1.3}
};
function persoSVG(k){
  const skin={christel:"#f1c7a3",sara:"#8d5a3b",kassim:"#c68a5c",youssouf:"#a96d45"}[k];
  const shirt={christel:"#8e5cf7",sara:"#ff6fa8",kassim:"#2a9df4",youssouf:"#ffb020"}[k];
  const hair={christel:"#7a4a22",sara:"#2b1a12",kassim:"#2b1a12",youssouf:"#1d120c"}[k];
  const hairSvg={
   christel:`<path d="M22,52 Q20,14 60,12 Q100,14 98,52 L98,92 Q90,70 88,46 Q60,40 32,46 Q30,70 22,92Z" fill="${hair}"/>`,
   sara:`<path d="M26,50 Q26,16 60,16 Q94,16 94,50 Q84,30 60,30 Q36,30 26,50Z" fill="${hair}"/><circle cx="22" cy="60" r="11" fill="${hair}"/><circle cx="98" cy="60" r="11" fill="${hair}"/><circle cx="22" cy="60" r="4" fill="#ff6fa8"/><circle cx="98" cy="60" r="4" fill="#ff6fa8"/>`,
   kassim:`<path d="M24,46 Q26,18 60,16 Q94,18 96,46 Q80,32 60,32 Q40,32 24,46Z" fill="${hair}"/><path d="M20,40 Q60,4 100,40 L108,44 Q60,22 26,44Z" fill="#e8463b"/>`,
   youssouf:`<path d="M26,48 Q28,18 60,17 Q92,18 94,48 Q80,34 60,34 Q40,34 26,48Z" fill="${hair}"/>`}[k];
  const extra=k==="christel"?`<circle cx="46" cy="62" r="11" fill="none" stroke="#333" stroke-width="3"/><circle cx="74" cy="62" r="11" fill="none" stroke="#333" stroke-width="3"/><line x1="57" y1="62" x2="63" y2="62" stroke="#333" stroke-width="3"/>`:"";
  return `<svg viewBox="0 0 120 170" class="pso"><path d="M18,170 Q20,112 60,108 Q100,112 102,170Z" fill="${shirt}"/>${k==="christel"?`<path d="M44,112 L60,132 L76,112" fill="#fff"/>`:""}<rect x="51" y="96" width="18" height="16" fill="${skin}"/><circle cx="60" cy="60" r="38" fill="${skin}"/>${hairSvg}<circle cx="46" cy="62" r="5" fill="#2b1a12"/><circle cx="74" cy="62" r="5" fill="#2b1a12"/><circle cx="47.5" cy="60.5" r="1.6" fill="#fff"/><circle cx="75.5" cy="60.5" r="1.6" fill="#fff"/>${extra}<path d="M46,80 Q60,92 74,80" fill="none" stroke="#7a2e1e" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="76" r="6" fill="#ff8a8a" opacity=".45"/><circle cx="82" cy="76" r="6" fill="#ff8a8a" opacity=".45"/></svg>`;
}
let ECOLE={bp:0,jours:0};try{ECOLE=Object.assign(ECOLE,JSON.parse(localStorage.getItem("uy_ecole")||"{}"))}catch(e){}
const ecoleSave=()=>{try{localStorage.setItem("uy_ecole",JSON.stringify(ECOLE))}catch(e){}};
function ecole(){
  title("Mon école");
  view.innerHTML=`<h1>🏫 Mon école</h1><p class="lead">La maîtresse Christel, Tibile Sara et Kassim t’attendent en classe !</p>
   <div class="panel"><div class="ecfriends">${["christel","sara","kassim"].map(k=>`<div class="ecf">${persoSVG(k)}<b>${PERSOS[k].n}</b></div>`).join("")}</div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="ecgo">🔔 Aller en classe</button></div>
   <p style="text-align:center;font-weight:800;margin:12px 0 0">🏅 Mes bons points : ${ECOLE.bp} · 📅 Journées d’école : ${ECOLE.jours}</p></div>`;
  $("#ecgo").onclick=()=>go(classe);
  say("Bienvenue à l’école ! La maîtresse Christel, Tibile Sara et Kassim t’attendent. Touche la cloche pour aller en classe !");
}
/* --- les activités de la classe --- */
function ecLecons(){
  const L=[];
  L.push(()=>{const x=LETTRES.filter(l=>!"HKQWXYZ".includes(l[0]))[rnd(0,18)],oth=LETTRES.filter(l=>l[0]!==x[0]&&!"HKQWXYZ".includes(l[0])).sort(()=>Math.random()-.5).slice(0,2),opts=[x,...oth].sort(()=>Math.random()-.5);
    return {mat:"📖 Lecture",board:`<div class="bbig">${x[0]} ${x[0].toLowerCase()}</div>`,
     intro:[["christel",`C’est l’heure de la lecture ! La lettre du jour, c’est la lettre ${x[0]}. Elle fait le son ${x[1]}.`],["sara",`${x[1]}… comme dans ${x[2]} !`]],
     q:`Youssouf, quelle image commence par la lettre ${x[0]} ?`,opts:opts.map(o=>`<span class="em" style="font-size:56px">${o[3]}</span>`),ok:opts.indexOf(x),bravo:`Oui ! ${x[2]} commence par ${x[0]}.`,faux:["kassim",`Hmm… moi je pensais à ${oth[0][2]}, mais ça commence par ${oth[0][0]} !`]}});
  L.push(()=>{const ems=["🍎","🐟","⭐","🎈","🐞","🚗","🌸","🍌"],e=ems[rnd(0,7)],n=rnd(3,10);
    return {mat:"🔢 Mathématiques",board:`<div class="bobj">${e.repeat(n)}</div>`,
     intro:[["christel","Maintenant, les mathématiques ! Regardez bien le tableau."],["kassim","Oh, il y en a beaucoup !"]],
     q:"Youssouf, combien y en a-t-il ?",opts:choices(n,12).map(v=>`<b style="font-size:46px">${v}</b>`),okv:n,vals:null,bravo:`Bravo ! Il y en a ${nomFr(n)}.`,faux:["sara","Compte avec ton doigt, un par un !"]}});
  L.push(()=>{const a=rnd(1,6),b=rnd(1,5);
    return {mat:"➕ Calcul",board:`<div class="bbig">${a} + ${b} = ?</div>`,
     intro:[["christel",`On fait un petit calcul. ${nomFr(a)} plus ${nomFr(b)}.`],["kassim","Moi, je compte sur mes doigts !"]],
     q:`Combien font ${nomFr(a)} plus ${nomFr(b)} ?`,opts:choices(a+b,12).map(v=>`<b style="font-size:46px">${v}</b>`),okv:a+b,bravo:`Exact ! ${nomFr(a)} plus ${nomFr(b)}, ça fait ${nomFr(a+b)}.`,faux:["sara","Essaie encore, tu vas trouver !"]}});
  L.push(()=>{const K=Object.keys(MONDE).filter(k=>MONDE[k].pop>5),k=K[rnd(0,K.length-1)],m=MONDE[k],oth=K.filter(x=>x!==k).sort(()=>Math.random()-.5).slice(0,2),opts=[k,...oth].sort(()=>Math.random()-.5);
    return {mat:"🌍 Découverte du monde",board:`<div style="display:flex;gap:16px;align-items:center;justify-content:center">${flag(k,"flagbig")}<b style="font-size:30px">${esc(m.n)}</b></div>`,
     intro:[["christel",`Partons en voyage ! Aujourd’hui, on découvre le pays ${m.n}. ${m.f}`],["sara","Waouh, je voudrais bien y aller !"]],
     q:`Youssouf, quelle est la capitale du pays ${m.n} ?`,opts:opts.map(o=>`<b style="font-size:24px">${esc(MONDE[o].cap)}</b>`),ok:opts.indexOf(k),bravo:`Oui ! La capitale du pays ${m.n}, c’est ${m.cap}.`,faux:["kassim","Ce n’est pas celle-là, on cherche encore !"]}});
  L.push(()=>{const A=HAB.flatMap(h=>h.a).filter(a=>AFI[a[1]]&&AFI[a[1]][2]&&AFI[a[1]][2]!=="—"&&!/fossile|fin des/i.test(a[1])),a=A[rnd(0,A.length-1)],oth=A.filter(x=>x!==a).sort(()=>Math.random()-.5).slice(0,2),opts=[a,...oth].sort(()=>Math.random()-.5);
    return {mat:"🐾 Les animaux",board:`<div class="em" style="font-size:110px;line-height:1">${a[0]}</div>`,
     intro:[["christel",`Voici ${a[1].toLowerCase()} ! ${a[2]}`],["kassim",AFI[a[1]][6]||"J’adore cet animal !"]],
     q:`Comment s’appelle le bébé de ${a[1].toLowerCase()} ?`,opts:opts.map(o=>`<b style="font-size:22px">${esc(AFI[o[1]][2])}</b>`),ok:opts.indexOf(a),bravo:`Bravo ! Le bébé s’appelle ${AFI[a[1]][2]}.`,faux:["sara","Non, ça c’est le bébé d’un autre animal !"]}});
  L.push(()=>{const i=rnd(0,6),j=JOURS[i][0],n=JOURS[(i+1)%7][0],oth=JOURS.map(x=>x[0]).filter(x=>x!==n).sort(()=>Math.random()-.5).slice(0,2),opts=[n,...oth].sort(()=>Math.random()-.5);
    return {mat:"📅 Les jours",board:`<div class="bmed">${JOURS.map(x=>x[0]).join(" · ")}</div>`,
     intro:[["christel","Récitons les jours de la semaine tous ensemble : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche !"],["sara","Mon jour préféré, c’est mercredi !"]],
     q:`Quel jour vient après ${j} ?`,opts:opts.map(o=>`<b style="font-size:26px">${o}</b>`),ok:opts.indexOf(n),bravo:`Oui ! Après ${j}, c’est ${n}.`,faux:["kassim","Récite les jours dans ta tête !"]}});
  L.push(()=>{const s=SONS[rnd(0,SONS.length-1)],w=s[3][rnd(0,3)],oth=SONS.filter(x=>x!==s).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[3][rnd(0,3)]),opts=[w,...oth].sort(()=>Math.random()-.5);
    return {mat:"👂 Les sons",board:`<div class="bbig" style="color:${s[2]}">${s[0]}</div>`,
     intro:[["christel",`Écoutez bien le son ${s[1]}. ${s[3].map(x=>x[1]).slice(0,2).join(", ")}.`],["sara",`${s[1]}, ${s[1]} !`]],
     q:`Dans quel mot entends-tu le son ${s[1]} ?`,opts:opts.map(o=>`<span class="em" style="font-size:52px">${o[0]}</span>`),ok:opts.indexOf(w),bravo:`Bravo ! Dans ${w[1]}, on entend ${s[1]}.`,faux:["kassim","Dis le mot tout doucement pour bien écouter !"]}});
  L.push(()=>{const C=COULEURS.slice(0,6),c=C[rnd(0,5)],ems={rouge:"🍓",bleu:"🌊",vert:"🥦",jaune:"🍌",orange:"🥕",violet:"🍇"},oth=C.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,2),opts=[c,...oth].sort(()=>Math.random()-.5);
    return {mat:"🎨 Les couleurs",board:`<div class="em" style="font-size:100px;line-height:1">${ems[c[1]]}</div>`,
     intro:[["christel","Un peu d’art plastique ! Regardez cette image."],["kassim","Je connais cette couleur !"]],
     q:"De quelle couleur est-ce ?",opts:opts.map(o=>`<span class="cdot" style="background:${o[0]}"></span>`),ok:opts.indexOf(c),bravo:`Oui ! C’est ${c[1]}.`,faux:["sara","Regarde bien l’image !"]}});
  L.push(()=>{const F=["🫁 On respire avec les poumons.","❤️ Le cœur fait circuler le sang.","🦷 On se brosse les dents matin et soir.","🧼 On se lave les mains avant de manger."],G=[["Avec quoi respire-t-on ?","🫁","Les poumons",["Les poumons","Les oreilles","Les genoux"]],["Que fait-on avant de manger ?","🧼","Se laver les mains",["Se laver les mains","Dormir","Chanter"]],["Combien de fois se brosse-t-on les dents ?","🪥","Matin et soir",["Matin et soir","Jamais","Une fois par mois"]]],g=G[rnd(0,2)],opts=g[3].slice().sort(()=>Math.random()-.5);
    return {mat:"🧬 Le corps",board:`<div class="em" style="font-size:100px;line-height:1">${g[1]}</div>`,intro:[["christel","Parlons de notre corps et de la santé."],["sara",F[rnd(0,3)].slice(2)]],
     q:g[0],opts:opts.map(o=>`<b style="font-size:20px">${o}</b>`),ok:opts.indexOf(g[2]),bravo:`Très bien ! ${g[2]}.`,faux:["kassim","Hmm, je ne crois pas !"]}});
  return L.sort(()=>Math.random()-.5).slice(0,4);
}
const DEVINETTES=[["Je suis jaune, je brille dans le ciel et je réchauffe la Terre. Qui suis-je ?","☀️",["☀️","🌙","⭐"]],["J’ai une trompe et de grandes oreilles. Qui suis-je ?","🐘",["🐘","🦒","🐒"]],["On me mange, je suis orange et les lapins m’adorent. Qui suis-je ?","🥕",["🥕","🍎","🍌"]],["J’ai quatre roues et je roule sur la route. Qui suis-je ?","🚗",["🚗","✈️","🚢"]],["Je tombe du ciel quand il fait froid et je suis toute blanche. Qui suis-je ?","❄️",["❄️","🌧️","🌈"]],["Je vis dans l’eau, j’ai des nageoires et je fais des bulles. Qui suis-je ?","🐟",["🐟","🐦","🐱"]],["Je suis la nuit dans le ciel, parfois ronde, parfois en croissant. Qui suis-je ?","🌙",["🌙","☀️","☁️"]]];
function classe(){
  title("En classe");const plan=ecLecons(),d=new Date(),jour=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"][d.getDay()],mois=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][d.getMonth()];
  let bp=0,step=-1,alive=true;
  view.innerHTML=`<div class="classroom"><div class="cwall"><div class="cboard"><div class="cmat" id="cmat">🏫 L’école</div><div id="cbd" class="cbd"><div class="bmed">${jour} ${d.getDate()} ${mois}</div></div></div><div class="cclock">⏰</div></div>
   <div class="cpeople"><div class="cp" id="p_christel">${persoSVG("christel")}<b>Christel</b></div><div class="cp" id="p_sara">${persoSVG("sara")}<b>Sara</b></div><div class="cp" id="p_kassim">${persoSVG("kassim")}<b>Kassim</b></div><div class="cp me" id="p_youssouf">${persoSVG("youssouf")}<b>Youssouf</b></div></div>
   <div class="cbubble" id="cbub"></div><div id="cans" class="cans"></div><div class="cbp" id="cbp">🏅 0</div></div>`;
  const bub=$("#cbub"),ans=$("#cans");
  const talk=(lines,done)=>{let i=0;const nx=()=>{if(!alive||!bub.isConnected)return;if(i>=lines.length){done&&done();return}const[w,t]=lines[i++],P=PERSOS[w];
    view.querySelectorAll(".cp").forEach(c=>c.classList.toggle("talk",c.id==="p_"+w));bub.innerHTML=`<b>${P.court} :</b> ${esc(t)}`;say(t,()=>setTimeout(nx,250),"fr-FR",P.rate,P.pitch)};nx()};
  const board=(m,h)=>{$("#cmat").textContent=m;$("#cbd").innerHTML=h};
  const ask=(L,next)=>{talk([["christel",L.q]],()=>{});
    ans.innerHTML=L.opts.map((o,i)=>`<button class="opt cop" data-i="${i}">${o}</button>`).join("");let tries=0;
    const okIdx=L.ok!=null?L.ok:null;
    ans.querySelectorAll(".cop").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,txt=b.textContent.trim(),good=okIdx!=null?i===okIdx:+txt===L.okv;
      if(good){b.classList.add("ok");ans.querySelectorAll(".cop").forEach(x=>x.onclick=null);bp++;ECOLE.bp++;ecoleSave();addStar();$("#cbp").textContent="🏅 "+bp;$("#p_youssouf").classList.add("hop");setTimeout(()=>$("#p_youssouf")&&$("#p_youssouf").classList.remove("hop"),800);
        talk([["christel",L.bravo+" Tu gagnes un bon point !"],[rnd(0,1)?"sara":"kassim",["Bravo Youssouf !","Trop fort, Youssouf !","Super, Youssouf !"][rnd(0,2)]]],()=>{ans.innerHTML="";next()})}
      else{b.classList.add("no");tries++;talk([tries===1?L.faux:["christel","Ce n’est pas grave, réfléchis encore un peu."]],()=>{})}})};
  const run=()=>{step++;if(!alive)return;
    if(step<plan.length){const L=plan[step]();board(L.mat,L.board);talk(L.intro,()=>ask(L,run));if(step===1)return;return}
    if(step===plan.length){const d2=DEVINETTES[rnd(0,DEVINETTES.length-1)],opts=d2[2].slice().sort(()=>Math.random()-.5);
      board("🛝 La récréation",`<div class="em" style="font-size:80px">🛝</div>`);
      talk([["christel","Dring ! C’est l’heure de la récréation !"],["kassim","Youssouf, j’ai une devinette pour toi ! "+d2[0]]],()=>{
        ans.innerHTML=opts.map((o,i)=>`<button class="opt cop" data-i="${i}"><span class="em" style="font-size:56px">${o}</span></button>`).join("");
        ans.querySelectorAll(".cop").forEach(b=>b.onclick=()=>{if(opts[+b.dataset.i]===d2[1]){b.classList.add("ok");ans.querySelectorAll(".cop").forEach(x=>x.onclick=null);addStar();talk([["kassim","Bravo ! Tu as trouvé !"],["sara","À moi ! On joue à chat ? Attrape-moi !"],["christel","La récréation est finie, on rentre en classe !"]],()=>{ans.innerHTML="";run()})}else{b.classList.add("no");talk([["sara","Non ! Écoute encore la devinette."]],()=>{})}})});return}
    ECOLE.jours++;ecoleSave();board("👋 À demain !",`<div class="bmed">🏅 ${bp} bon${bp>1?"s":""} point${bp>1?"s":""} aujourd’hui !</div>`);
    talk([["christel",`La journée d’école est finie ! Tu as gagné ${nomFr(bp)} bon${bp>1?"s":""} point${bp>1?"s":""} aujourd’hui. Je suis très fière de toi, Youssouf !`],["sara","Au revoir Youssouf ! À demain !"],["kassim","Salut Youssouf ! Demain, on joue au ballon !"]],()=>{
      ans.innerHTML=`<button class="btn" id="crep">🔁 Une autre journée</button><button class="btn alt" id="cbye">🏠 Rentrer à la maison</button>`;$("#crep").onclick=()=>{cur.arg=null;classe();heroize()};$("#cbye").onclick=()=>go(home)})};
  talk([["christel","Bonjour les enfants ! Asseyez-vous."],["sara","Bonjour maîtresse Christel !"],["kassim","Bonjour maîtresse !"],["christel",`Aujourd’hui, nous sommes ${jour} ${d.getDate()} ${mois}. Je fais l’appel. Tibile Sara ?`],["sara","Présente !"],["christel","Kassim ?"],["kassim","Présent !"],["christel","Et Youssouf ?"]],()=>{
    ans.innerHTML=`<button class="btn" id="cpres" style="font-size:26px">✋ Présent !</button>`;$("#cpres").onclick=()=>{ans.innerHTML="";talk([["youssouf","Présent !"],["christel","Très bien, tout le monde est là ! On commence."]],run)}});
  const obs=new MutationObserver(()=>{if(!bub.isConnected){alive=false;obs.disconnect()}});obs.observe(view,{childList:true});
}
/* ===================== L'ATELIER DE CUISINE ===================== */
const RECETTES=[
 {e:"🥗",n:"La salade de fruits",ing:[["🍎","une pomme"],["🍌","une banane"],["🍓","des fraises"],["🍊","une orange"],["🍯","un peu de miel"]],st:[["cut","Avec un adulte, on coupe les fruits en petits morceaux.",["🍎","🍌","🍓"]],["add","Mets tous les fruits dans le saladier.",[0,1,2,3]],["add","Ajoute un peu de miel.",[4]],["mix","Mélange doucement avec la cuillère !"],["cold","On met au frais 10 minutes."]],fin:"La salade de fruits est prête ! Pleine de vitamines !"},
 {e:"🥞",n:"Les crêpes",ing:[["🌾","la farine"],["🥚","les œufs"],["🥛","le lait"],["🧈","un peu de beurre fondu"],["🍬","un peu de sucre"]],st:[["add","Mets la farine et le sucre dans le saladier.",[0,4]],["add","Ajoute les œufs.",[1]],["mix","Mélange bien !"],["add","Verse le lait petit à petit, et le beurre fondu.",[2,3]],["mix","Mélange encore pour qu’il n’y ait pas de grumeaux !"],["cook","Un adulte fait cuire les crêpes dans la poêle chaude."]],fin:"Les crêpes sont prêtes ! Avec de la confiture ou du chocolat, miam !"},
 {e:"🥤",n:"Le smoothie banane-fraise",ing:[["🍌","une banane"],["🍓","des fraises"],["🥛","du lait"],["🍦","un yaourt"]],st:[["cut","Avec un adulte, coupe la banane en rondelles.",["🍌"]],["add","Mets la banane, les fraises, le yaourt et le lait dans le mixeur.",[0,1,3,2]],["mix","Un adulte allume le mixeur : vrrrr !"]],fin:"Le smoothie est prêt ! Tout rose et tout doux !"},
 {e:"🍕",n:"La pizza maison",ing:[["🫓","la pâte à pizza"],["🍅","la sauce tomate"],["🧀","le fromage"],["🍄","les champignons"],["🫒","les olives"]],st:[["add","Étale la pâte, puis la sauce tomate.",[0,1]],["add","Ajoute le fromage, les champignons et les olives.",[2,3,4]],["cook","Un adulte met la pizza au four chaud pendant 15 minutes."]],fin:"La pizza est prête ! Attention, c’est chaud !"},
 {e:"🍰",n:"Le gâteau au yaourt",ing:[["🍦","un pot de yaourt"],["🥚","trois œufs"],["🍬","deux pots de sucre"],["🌾","trois pots de farine"],["🫒","un demi-pot d’huile"]],st:[["add","Verse le yaourt dans le saladier. Garde le pot : il sert à mesurer !",[0]],["add","Ajoute les œufs et le sucre.",[1,2]],["mix","Mélange bien !"],["add","Ajoute la farine et l’huile.",[3,4]],["mix","Mélange encore jusqu’à ce que ce soit tout lisse."],["cook","Un adulte met le gâteau au four pendant 30 minutes."]],fin:"Le gâteau au yaourt est prêt ! C’est le premier gâteau que les enfants apprennent à faire."},
 {e:"🍹",n:"Le jus de bissap",ing:[["🌺","les fleurs de bissap"],["💧","de l’eau"],["🍬","du sucre"],["🌿","de la menthe"]],st:[["add","Mets les fleurs de bissap dans l’eau.",[0,1]],["cook","Un adulte fait chauffer, puis on laisse infuser : l’eau devient toute rouge !"],["add","Ajoute le sucre et la menthe.",[2,3]],["mix","Mélange !"],["cold","On met au frais."]],fin:"Le jus de bissap est prêt ! C’est une boisson du Sénégal, rouge et parfumée."},
 {e:"🍮",n:"Le thiakry",ing:[["🌾","le couscous de mil"],["🥛","le lait caillé"],["🍬","du sucre"],["🍇","des raisins secs"],["🥥","un peu de noix de coco"]],st:[["add","Mets le couscous de mil dans le saladier.",[0]],["add","Ajoute le lait caillé et le sucre.",[1,2]],["mix","Mélange bien !"],["add","Ajoute les raisins secs et la noix de coco.",[3,4]],["cold","On met au frais."]],fin:"Le thiakry est prêt ! C’est un dessert du Sénégal, frais et crémeux."},
 {e:"🥪",n:"Le sandwich",ing:[["🍞","le pain"],["🥬","la salade"],["🍅","la tomate"],["🧀","le fromage"],["🥚","un œuf dur"]],st:[["cut","Avec un adulte, coupe la tomate et l’œuf en rondelles.",["🍅","🥚"]],["add","Pose la salade, la tomate, le fromage et l’œuf sur le pain.",[0,1,2,3,4]]],fin:"Le sandwich est prêt ! Parfait pour un pique-nique."}
];
function cuisine(){title("L’atelier de cuisine");
  view.innerHTML=`<h1>👩‍🍳 L’atelier de cuisine</h1><p class="lead">Choisis une recette et cuisine étape par étape ! Pour le couteau et le four, on demande toujours à un adulte.</p><div class="grid">${RECETTES.map((r,i)=>`<button class="tile c${(i%8)+1}" data-i="${i}"><span class="em">${r.e}</span><b>${r.n}</b></button>`).join("")}</div>`;
  say("Bienvenue dans l’atelier de cuisine ! Qu’est-ce qu’on prépare aujourd’hui ?");view.querySelectorAll(".tile").forEach(b=>b.onclick=()=>go(recette,+b.dataset.i))}
function recette(i){const r=RECETTES[i];title(r.n);let s=-1;
  view.innerHTML=`<div class="panel kit"><h1 style="color:var(--ink);margin:0">${r.e} ${r.n}</h1><p class="q" id="kst"></p>
   <div class="kingr" id="king">${r.ing.map((g,k)=>`<button class="king" data-k="${k}" disabled><span class="em">${g[0]}</span><small>${esc(g[1])}</small></button>`).join("")}</div>
   <div class="kzone"><div class="kbowl" id="kbowl"><span class="em kb">🥣</span><div class="kin" id="kin"></div></div></div>
   <div class="kbar"><span id="kbar"></span></div><div class="row" style="justify-content:center" id="kact"></div></div>`;
  say("Voici les ingrédients : "+r.ing.map(g=>g[1]).join(", ")+".",()=>next());
  const st=$("#kst"),act=$("#kact"),bar=$("#kbar");
  const next=()=>{s++;if(!st.isConnected)return;bar.style.width=Math.round(s/r.st.length*100)+"%";
    if(s>=r.st.length){$("#kbowl").innerHTML=`<span class="em" style="font-size:130px">${r.e}</span>`;st.textContent="🎉 "+r.fin;act.innerHTML=`<button class="btn" id="kre">🔁 Recommencer</button><button class="btn alt" id="kmn">📖 Autres recettes</button>`;addStar();burst&&burst();say(r.fin+" Bravo petit chef !");$("#kre").onclick=()=>{cur.arg=i;recette(i)};$("#kmn").onclick=()=>go(cuisine);return}
    const[type,txt,data]=r.st[s];st.textContent=`Étape ${s+1} : ${txt}`;say(txt);act.innerHTML="";
    if(type==="add"){let left=new Set(data);view.querySelectorAll(".king").forEach(b=>{const k=+b.dataset.k;b.disabled=!left.has(k);b.classList.toggle("glow",left.has(k));
      b.onclick=()=>{if(!left.has(k))return;left.delete(k);b.disabled=true;b.classList.remove("glow");b.classList.add("used");const e=document.createElement("span");e.className="em kdrop";e.textContent=r.ing[k][0];$("#kin").appendChild(e);say(r.ing[k][1],null,"fr-FR",1);if(!left.size)setTimeout(next,900)}})}
    else if(type==="mix"){let n=0;act.innerHTML=`<button class="btn" id="kmix">🥄 Tourne la cuillère !</button>`;const go2=()=>{n++;$("#kbowl").style.transform=`rotate(${n%2?-8:8}deg)`;bar.style.width=Math.round((s+n/8)/r.st.length*100)+"%";if(n>=8){$("#kbowl").style.transform="";act.innerHTML="";say("C’est bien mélangé !",()=>next())}};$("#kmix").onclick=go2;$("#kbowl").onclick=go2}
    else if(type==="cut"){let left=data.slice();act.innerHTML=`<div class="row">${data.map((e,k)=>`<button class="kcut" data-k="${k}"><span class="em">${e}</span><small>🔪 × 3</small></button>`).join("")}</div>`;
      act.querySelectorAll(".kcut").forEach(b=>{let c=0;b.onclick=()=>{c++;b.style.clipPath=`inset(0 ${c*20}% 0 0)`;say("tchac",null,"fr-FR",1.2);if(c>=3){b.disabled=true;b.style.opacity=.3;left.pop();if(!left.length)setTimeout(next,700)}}})}
    else if(type==="cook"||type==="cold"){let t=5;act.innerHTML=`<div class="kcook"><span class="em" style="font-size:60px">${type==="cook"?"🔥":"🧊"}</span><b id="kt">${t}</b></div>`;const tick=()=>{if(!$("#kt"))return;t--;$("#kt").textContent=t;if(t<=0){say(type==="cook"?"Ding ! C’est cuit !":"C’est bien frais !",()=>next());return}setTimeout(tick,1000)};setTimeout(tick,1000)}
  };
}
/* ===================== NOUVEAUX JEUX ===================== */
function ombres(){title("Le jeu des ombres");let score=0;
  const P=["🐘","🦒","🐇","🚀","🦋","🐢","🦖","✈️","🐟","🌵","🎸","🚲","🐎","🦀","⛵","🐧"];
  const q=()=>{const pick=P.slice().sort(()=>Math.random()-.5).slice(0,3),ok=rnd(0,2);
    view.innerHTML=`<div class="panel" style="text-align:center"><p class="q">À qui est cette ombre ?</p><div class="em shadow">${pick[ok]}</div><div class="opts">${pick.map((p,i)=>`<button class="opt" data-i="${i}"><span class="em" style="font-size:64px">${p}</span></button>`).join("")}</div><p>Score : ${score} ⭐</p></div>`;
    say("À qui est cette ombre ?");view.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(+b.dataset.i===ok){b.classList.add("ok");score++;addStar();view.querySelector(".shadow").classList.add("lit");say("Bravo !",()=>{if(cur&&cur.fn===ombres)setTimeout(q,500)})}else{b.classList.add("no");say("Non, regarde bien la forme !")}})};q()}
function intrus(){title("Trouve l’intrus");let score=0;
  const CAT=[["🍎🍌🍇🍓🍊🍐🍒🥝","fruits"],["🐶🐱🐮🐷🐑🐴🐔🐰","animaux"],["🚗🚌🚲🚂✈️🚁🚢🛵","véhicules"],["👕👖🧦👟🧢🧥👗🧤","vêtements"],["🥕🥦🍅🥒🌽🥔🍆🫑","légumes"],["⚽🏀🎾🏐🏈🎱🏓🥎","ballons"]];
  const seg=s=>[...new Intl.Segmenter().segment(s)].map(x=>x.segment);
  const q=()=>{const a=rnd(0,CAT.length-1);let b=rnd(0,CAT.length-1);while(b===a)b=rnd(0,CAT.length-1);
    const three=seg(CAT[a][0]).sort(()=>Math.random()-.5).slice(0,3),odd=seg(CAT[b][0])[rnd(0,7)],items=[...three,odd].sort(()=>Math.random()-.5);
    view.innerHTML=`<div class="panel" style="text-align:center"><p class="q">Lequel n’est pas comme les autres ?</p><div class="opts" style="grid-template-columns:repeat(2,1fr)">${items.map((p,i)=>`<button class="opt" data-i="${i}"><span class="em" style="font-size:70px">${p}</span></button>`).join("")}</div><p>Score : ${score} ⭐</p></div>`;
    say("Trouve l’intrus ! Lequel n’est pas comme les autres ?");view.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(items[+b.dataset.i]===odd){b.classList.add("ok");score++;addStar();say(`Bravo ! Les autres sont des ${CAT[a][1]}, mais pas lui !`,()=>{if(cur&&cur.fn===intrus)setTimeout(q,400)})}else{b.classList.add("no");say("Non, celui-là va avec les autres !")}})};q()}
function labyrinthe(lv){title("Le labyrinthe");const N=lv===1?9:6,W=[];for(let i=0;i<N*N;i++)W.push([1,1,1,1]);
  const seen=new Set([0]),stack=[0];while(stack.length){const c=stack[stack.length-1],x=c%N,y=Math.floor(c/N),nb=[];if(y>0&&!seen.has(c-N))nb.push([c-N,0,2]);if(x<N-1&&!seen.has(c+1))nb.push([c+1,1,3]);if(y<N-1&&!seen.has(c+N))nb.push([c+N,2,0]);if(x>0&&!seen.has(c-1))nb.push([c-1,3,1]);
    if(!nb.length){stack.pop();continue}const[n,d,o]=nb[rnd(0,nb.length-1)];W[c][d]=0;W[n][o]=0;seen.add(n);stack.push(n)}
  let pos=0;const S=300/N;
  const draw=()=>{let s="";for(let c=0;c<N*N;c++){const x=(c%N)*S,y=Math.floor(c/N)*S,w=W[c];if(w[0])s+=`M${x},${y}h${S}`;if(w[1])s+=`M${x+S},${y}v${S}`;if(w[2])s+=`M${x},${y+S}h${S}`;if(w[3])s+=`M${x},${y}v${S}`}
    const px=(pos%N)*S,py=Math.floor(pos/N)*S;
    $("#lab").innerHTML=`<rect width="300" height="300" fill="#fff8e1"/><path d="${s}" stroke="#7a5326" stroke-width="4" stroke-linecap="round"/><text x="${300-S/2}" y="${300-S/2+S*.3}" text-anchor="middle" font-size="${S*.75}">🧀</text><text x="${px+S/2}" y="${py+S/2+S*.3}" text-anchor="middle" font-size="${S*.75}">🐭</text>`};
  view.innerHTML=`<div class="panel" style="text-align:center"><p class="q">Aide la souris à trouver le fromage !</p><svg id="lab" viewBox="-3 -3 306 306" class="colsvg"></svg>
   <div class="labpad"><button data-d="0">⬆️</button><div><button data-d="3">⬅️</button><button data-d="1">➡️</button></div><button data-d="2">⬇️</button></div>
   <div class="row" style="justify-content:center"><button class="btn alt" id="lab1">😊 Petit</button><button class="btn alt" id="lab2">🤓 Grand</button></div><div class="fb" id="fb"></div></div>`;
  const mv=d=>{if(W[pos][d])return say("Boum, un mur !",null,"fr-FR",1.1);pos+=[-N,1,N,-1][d];draw();if(pos===N*N-1){addStar();$("#fb").textContent="🎉 La souris a trouvé le fromage !";say("Bravo ! La souris a trouvé le fromage !")}};
  view.querySelectorAll(".labpad button").forEach(b=>b.onclick=()=>mv(+b.dataset.d));
  $("#lab").onclick=e=>{const r=$("#lab").getBoundingClientRect(),cx=(e.clientX-r.left)/r.width*N,cy=(e.clientY-r.top)/r.height*N,px=pos%N+.5,py=Math.floor(pos/N)+.5,dx=cx-px,dy=cy-py;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))};
  $("#lab1").onclick=()=>{cur.arg=0;labyrinthe(0)};$("#lab2").onclick=()=>{cur.arg=1;labyrinthe(1)};draw();say("Aide la petite souris à trouver le fromage ! Touche les flèches, ou touche à côté de la souris.")}
function simon(){title("Le jeu de Simon");const C=[["#ff4d4d",262,"rouge"],["#2a7de1",330,"bleu"],["#2bb673",392,"vert"],["#ffd93c",523,"jaune"]];let seq=[],k=0,lock=true,ac=null;
  view.innerHTML=`<div class="panel" style="text-align:center"><p class="q" id="sq">Regarde et écoute, puis répète !</p><div class="simon">${C.map((c,i)=>`<button class="sp" data-i="${i}" style="background:${c[0]}"></button>`).join("")}</div><p>Niveau : <b id="slv">0</b></p><button class="btn" id="sgo">▶️ Commencer</button></div>`;
  const beep=f=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type="sine";g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.45);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.5)}catch(e){}};
  const flash=i=>{const b=view.querySelectorAll(".sp")[i];if(!b)return;b.classList.add("on");beep(C[i][1]);setTimeout(()=>b.classList.remove("on"),380)};
  const play=()=>{lock=true;$("#sq").textContent="Regarde et écoute…";let j=0;const t=()=>{if(!$("#sq"))return;if(j>=seq.length){lock=false;k=0;$("#sq").textContent="À toi ! Répète la suite.";return}flash(seq[j++]);setTimeout(t,650)};setTimeout(t,600)};
  const more=()=>{seq.push(rnd(0,3));$("#slv").textContent=seq.length;play()};
  $("#sgo").onclick=()=>{seq=[];$("#sgo").hidden=true;more()};
  view.querySelectorAll(".sp").forEach(b=>b.onclick=()=>{if(lock)return;const i=+b.dataset.i;flash(i);if(i!==seq[k]){lock=true;$("#sq").textContent="Oups ! Tu es allé jusqu’au niveau "+seq.length+".";say("Oups ! Tu as retenu "+nomFr(seq.length-1)+" couleurs ! On recommence ?");if(seq.length>3)addStar();$("#sgo").hidden=false;$("#sgo").textContent="🔁 Rejouer";return}k++;if(k===seq.length){lock=true;if(seq.length%3===0){addStar();say("Bravo !")}setTimeout(more,800)}});
  say("Le jeu de Simon ! Regarde les couleurs qui s’allument, puis touche-les dans le même ordre.")}

/*ECOLE-END*/
