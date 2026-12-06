/*ECOLE-START*/
/* ===================== L'ÉCOLE VIRTUELLE : maîtresse Christel, Tibile Sara, Kassim ===================== */
const PERSOS={
 christel:{n:"Maîtresse Christel",court:"Christel",rate:.9,pitch:1.0},
 sara:{n:"Tibile Sara",court:"Sara",rate:1.0,pitch:1.45},
 kassim:{n:"Kassim",court:"Kassim",rate:1.0,pitch:1.3},
 ousmane:{n:"Ousmane",court:"Ousmane",rate:.95,pitch:1.15},
 youssouf:{n:"Youssouf",court:"Youssouf",rate:1.0,pitch:1.3}
};
function persoSVG(k){
  const skin={christel:"#f1c7a3",sara:"#8d5a3b",kassim:"#c68a5c",youssouf:"#a96d45",ousmane:"#6e4428"}[k];
  const shirt={christel:"#8e5cf7",sara:"#ff6fa8",kassim:"#2a9df4",youssouf:"#ffb020",ousmane:"#2bb673"}[k];
  const hair={christel:"#7a4a22",sara:"#2b1a12",kassim:"#2b1a12",youssouf:"#1d120c",ousmane:"#140c08"}[k];
  const hairSvg={
   christel:`<path d="M22,52 Q20,14 60,12 Q100,14 98,52 L98,92 Q90,70 88,46 Q60,40 32,46 Q30,70 22,92Z" fill="${hair}"/>`,
   sara:`<path d="M26,50 Q26,16 60,16 Q94,16 94,50 Q84,30 60,30 Q36,30 26,50Z" fill="${hair}"/><circle cx="22" cy="60" r="11" fill="${hair}"/><circle cx="98" cy="60" r="11" fill="${hair}"/><circle cx="22" cy="60" r="4" fill="#ff6fa8"/><circle cx="98" cy="60" r="4" fill="#ff6fa8"/>`,
   kassim:`<path d="M24,46 Q26,18 60,16 Q94,18 96,46 Q80,32 60,32 Q40,32 24,46Z" fill="${hair}"/><path d="M20,40 Q60,4 100,40 L108,44 Q60,22 26,44Z" fill="#e8463b"/>`,
   youssouf:`<path d="M26,48 Q28,18 60,17 Q92,18 94,48 Q80,34 60,34 Q40,34 26,48Z" fill="${hair}"/>`,
   ousmane:`<path d="M22,52 Q20,12 60,11 Q100,12 98,52 Q88,30 60,30 Q32,30 22,52Z" fill="${hair}"/>${[30,42,54,66,78,90].map((x,i)=>`<circle cx="${x}" cy="${i%2?20:24}" r="9" fill="${hair}"/>`).join("")}`}[k];
  const extra=k==="ousmane"?`<path d="M30,118 Q60,140 90,118" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`:k==="christel"?`<circle cx="46" cy="62" r="11" fill="none" stroke="#333" stroke-width="3"/><circle cx="74" cy="62" r="11" fill="none" stroke="#333" stroke-width="3"/><line x1="57" y1="62" x2="63" y2="62" stroke="#333" stroke-width="3"/>`:"";
  return `<svg viewBox="0 0 120 170" class="pso"><path d="M18,170 Q20,112 60,108 Q100,112 102,170Z" fill="${shirt}"/>${k==="christel"?`<path d="M44,112 L60,132 L76,112" fill="#fff"/>`:""}<rect x="51" y="96" width="18" height="16" fill="${skin}"/><circle cx="60" cy="60" r="38" fill="${skin}"/>${hairSvg}<circle cx="46" cy="62" r="5" fill="#2b1a12"/><circle cx="74" cy="62" r="5" fill="#2b1a12"/><circle cx="47.5" cy="60.5" r="1.6" fill="#fff"/><circle cx="75.5" cy="60.5" r="1.6" fill="#fff"/>${extra}<path d="M46,80 Q60,92 74,80" fill="none" stroke="#7a2e1e" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="76" r="6" fill="#ff8a8a" opacity=".45"/><circle cx="82" cy="76" r="6" fill="#ff8a8a" opacity=".45"/></svg>`;
}
let ECOLE={bp:0,jours:0};try{ECOLE=Object.assign(ECOLE,JSON.parse(localStorage.getItem("uy_ecole")||"{}"))}catch(e){}
const ecoleSave=()=>{try{localStorage.setItem("uy_ecole",JSON.stringify(ECOLE))}catch(e){}};
function ecole(){
  title("Mon école");
  view.innerHTML=`<h1>🏫 Mon école</h1><p class="lead">La maîtresse Christel, Tibile Sara, Kassim et Ousmane t’attendent en classe !</p>
   <div class="panel"><div class="ecfriends">${["christel","sara","kassim","ousmane"].map(k=>`<div class="ecf">${persoSVG(k)}<b>${PERSOS[k].n}</b></div>`).join("")}</div>
   <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="ecgo">🔔 Aller en classe</button></div>
   <p style="text-align:center;font-weight:800;margin:12px 0 0">🏅 Mes bons points : ${ECOLE.bp} · 📅 Journées d’école : ${ECOLE.jours}</p></div>`;
  $("#ecgo").onclick=()=>go(classe);
  say("Bienvenue à l’école ! La maîtresse Christel, Tibile Sara, Kassim et Ousmane t’attendent. Touche la cloche pour aller en classe !");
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
     intro:[["christel","Maintenant, les mathématiques ! Regardez bien le tableau."],["ousmane","Oh, il y en a beaucoup !"]],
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
     q:`Quel jour vient après ${j} ?`,opts:opts.map(o=>`<b style="font-size:26px">${o}</b>`),ok:opts.indexOf(n),bravo:`Oui ! Après ${j}, c’est ${n}.`,faux:["ousmane","Récite les jours dans ta tête !"]}});
  L.push(()=>{const s=SONS[rnd(0,SONS.length-1)],w=s[3][rnd(0,3)],oth=SONS.filter(x=>x!==s).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[3][rnd(0,3)]),opts=[w,...oth].sort(()=>Math.random()-.5);
    return {mat:"👂 Les sons",board:`<div class="bbig" style="color:${s[2]}">${s[0]}</div>`,
     intro:[["christel",`Écoutez bien le son ${s[1]}. ${s[3].map(x=>x[1]).slice(0,2).join(", ")}.`],["sara",`${s[1]}, ${s[1]} !`]],
     q:`Dans quel mot entends-tu le son ${s[1]} ?`,opts:opts.map(o=>`<span class="em" style="font-size:52px">${o[0]}</span>`),ok:opts.indexOf(w),bravo:`Bravo ! Dans ${w[1]}, on entend ${s[1]}.`,faux:["kassim","Dis le mot tout doucement pour bien écouter !"]}});
  L.push(()=>{const C=COULEURS.slice(0,6),c=C[rnd(0,5)],ems={rouge:"🍓",bleu:"🌊",vert:"🥦",jaune:"🍌",orange:"🥕",violet:"🍇"},oth=C.filter(x=>x!==c).sort(()=>Math.random()-.5).slice(0,2),opts=[c,...oth].sort(()=>Math.random()-.5);
    return {mat:"🎨 Les couleurs",board:`<div class="em" style="font-size:100px;line-height:1">${ems[c[1]]}</div>`,
     intro:[["christel","Un peu d’art plastique ! Regardez cette image."],["ousmane","Je connais cette couleur !"]],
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
   <div class="cpeople"><div class="cp" id="p_christel">${persoSVG("christel")}<b>Christel</b></div><div class="cp" id="p_sara">${persoSVG("sara")}<b>Sara</b></div><div class="cp" id="p_kassim">${persoSVG("kassim")}<b>Kassim</b></div><div class="cp" id="p_ousmane">${persoSVG("ousmane")}<b>Ousmane</b></div><div class="cp me" id="p_youssouf">${persoSVG("youssouf")}<b>Youssouf</b></div></div>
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
        talk([["christel",L.bravo+" Tu gagnes un bon point !"],[["sara","kassim","ousmane"][rnd(0,2)],["Bravo Youssouf !","Trop fort, Youssouf !","Super, Youssouf !","Waouh, bien joué Youssouf !"][rnd(0,3)]]],()=>{ans.innerHTML="";next()})}
      else{b.classList.add("no");tries++;talk([tries===1?L.faux:["christel","Ce n’est pas grave, réfléchis encore un peu."]],()=>{})}})};
  const run=()=>{step++;if(!alive)return;
    if(step<plan.length){const L=plan[step]();board(L.mat,L.board);talk(L.intro,()=>ask(L,run));if(step===1)return;return}
    if(step===plan.length){const d2=DEVINETTES[rnd(0,DEVINETTES.length-1)],opts=d2[2].slice().sort(()=>Math.random()-.5);
      board("🛝 La récréation",`<div class="em" style="font-size:80px">🛝</div>`);
      talk([["christel","Dring ! C’est l’heure de la récréation !"],["kassim","Youssouf, j’ai une devinette pour toi ! "+d2[0]]],()=>{
        ans.innerHTML=opts.map((o,i)=>`<button class="opt cop" data-i="${i}"><span class="em" style="font-size:56px">${o}</span></button>`).join("");
        ans.querySelectorAll(".cop").forEach(b=>b.onclick=()=>{if(opts[+b.dataset.i]===d2[1]){b.classList.add("ok");ans.querySelectorAll(".cop").forEach(x=>x.onclick=null);addStar();talk([["kassim","Bravo ! Tu as trouvé !"],["sara","À moi ! On joue à chat ? Attrape-moi !"],["christel","La récréation est finie, on rentre en classe !"]],()=>{ans.innerHTML="";run()})}else{b.classList.add("no");talk([["sara","Non ! Écoute encore la devinette."]],()=>{})}})});return}
    ECOLE.jours++;ecoleSave();board("👋 À demain !",`<div class="bmed">🏅 ${bp} bon${bp>1?"s":""} point${bp>1?"s":""} aujourd’hui !</div>`);
    talk([["christel",`La journée d’école est finie ! Tu as gagné ${nomFr(bp)} bon${bp>1?"s":""} point${bp>1?"s":""} aujourd’hui. Je suis très fière de toi, Youssouf !`],["sara","Au revoir Youssouf ! À demain !"],["kassim","Salut Youssouf ! Demain, on joue au ballon !"],["ousmane","À demain, mon ami !"]],()=>{
      ans.innerHTML=`<button class="btn" id="crep">🔁 Une autre journée</button><button class="btn alt" id="cbye">🏠 Rentrer à la maison</button>`;$("#crep").onclick=()=>{cur.arg=null;classe();heroize()};$("#cbye").onclick=()=>go(home)})};
  talk([["christel","Bonjour les enfants ! Asseyez-vous."],["sara","Bonjour maîtresse Christel !"],["kassim","Bonjour maîtresse !"],["ousmane","Bonjour maîtresse ! Bonjour Youssouf !"],["christel",`Aujourd’hui, nous sommes ${jour} ${d.getDate()} ${mois}. Je fais l’appel. Tibile Sara ?`],["sara","Présente !"],["christel","Kassim ?"],["kassim","Présent !"],["christel","Ousmane ?"],["ousmane","Présent, maîtresse !"],["christel","Et Youssouf ?"]],()=>{
    ans.innerHTML=`<button class="btn" id="cpres" style="font-size:26px">✋ Présent !</button>`;$("#cpres").onclick=()=>{ans.innerHTML="";talk([["youssouf","Présent !"],["christel","Très bien, tout le monde est là ! On commence."]],run)}});
  const obs=new MutationObserver(()=>{if(!bub.isConnected){alive=false;obs.disconnect()}});obs.observe(view,{childList:true});
}
/* ===================== L'ATELIER DE CUISINE ===================== */
const RCATS=[["tout","🍽️","Tout"],["sucre","🍰","Sucré"],["sale","🥪","Salé"],["monde","🌍","Afrique et monde"],["boisson","🥤","Boissons"]];
let RCAT="tout";
function cuisine(){title("L’atelier de cuisine");
  const L=RECETTES.map((r,i)=>[r,i]).filter(([r])=>RCAT==="tout"||r.c===RCAT);
  let done={};try{done=JSON.parse(localStorage.getItem("uy_cuisine")||"{}")}catch(e){}
  view.innerHTML=`<h1>👩‍🍳 L’atelier de cuisine</h1><p class="lead">${RECETTES.length} recettes à cuisiner étape par étape : on mélange, on verse, on pétrit, on enfourne ! Pour le couteau, le feu et le four, on demande toujours à un adulte.</p>
   <button class="btn" id="kplats" style="margin:4px 0 6px">📸 Les vrais plats : France, Sénégal, Mauritanie</button>
   <div class="hchips">${RCATS.map(([k,e,n])=>`<button class="hchip ${k===RCAT?"on":""}" data-k="${k}"><span class="em">${e}</span>${n}</button>`).join("")}</div>
   <div class="grid">${L.map(([r,i],j)=>`<button class="tile c${(i%8)+1}" data-i="${i}"><span class="em">${r.e}</span><b>${r.n}</b>${done[r.n]?`<small>⭐ déjà cuisiné</small>`:""}</button>`).join("")}</div>`;
  say("Bienvenue dans l’atelier de cuisine ! Qu’est-ce qu’on prépare aujourd’hui ?");
  view.querySelectorAll(".hchip").forEach(b=>b.onclick=()=>{RCAT=b.dataset.k;cuisine()});$("#kplats").onclick=()=>go(plats,"sn");
  view.querySelectorAll(".tile").forEach(b=>b.onclick=()=>go(recette,+b.dataset.i))}
function plats(k){k=k||"sn";const P=PLATS[k];title("Les plats du monde");
  view.innerHTML=`<h1>📸 Les plats du monde</h1><p class="lead">De vraies photos des bons plats de chez nous. Touche une photo pour écouter son histoire !</p>
   <div class="hchips">${Object.entries(PLATS).map(([c,v])=>`<button class="hchip ${c===k?"on":""}" data-c="${c}">${flag(v.f,"flag")} ${v.n}</button>`).join("")}</div>
   <div class="pgrid">${P.l.map((d,i)=>`<button class="pcard" data-i="${i}"><img loading="lazy" alt="" src="${d[1]}" onerror="this.style.display='none'"><b>${d[0]}</b><small>${d[4]}</small><i>Photo : ${esc(d[2])} — ${d[3]}, Wikimedia Commons</i></button>`).join("")}</div>`;
  say("Les plats de "+P.n.replace(/^L[ae] /,"")+" ! Touche une photo.");
  view.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{cur.arg=b.dataset.c;plats(b.dataset.c)});
  view.querySelectorAll(".pcard").forEach(b=>b.onclick=()=>{const d=P.l[+b.dataset.i];say(d[0]+". "+d[4])})}
function recette(i){const r=RECETTES[i];title(r.n);let s=-1;const ST=[["wash","D’abord, on se lave les mains avec du savon !"],...r.st];
  view.innerHTML=`<div class="panel kit"><h1 style="color:var(--ink);margin:0">${r.e} ${r.n}</h1><p class="q" id="kst"></p>
   <div class="kingr" id="king">${r.ing.map((g,k)=>`<button class="king" data-k="${k}" disabled><span class="em">${g[0]}</span><small>${esc(g[1])}</small></button>`).join("")}</div>
   <div class="kzone" id="kzone"></div>
   <div class="kbar"><span id="kbar"></span></div><div class="row" style="justify-content:center;flex-wrap:wrap" id="kact"></div></div>`;
  const st=$("#kst"),act=$("#kact"),bar=$("#kbar"),zone=$("#kzone");let inBowl=[];
  const alive=()=>st.isConnected;
  const prog=f=>{bar.style.width=Math.round((s+f)/ST.length*100)+"%"};
  const bowl=()=>{zone.innerHTML=`<div class="kbowl" id="kbowl"><svg viewBox="0 0 240 170" class="kbsvg"><ellipse cx="120" cy="58" rx="108" ry="26" fill="#d8e6f7"/><path d="M12,58 Q20,165 120,165 Q220,165 228,58Z" fill="#9cc3ef"/><ellipse cx="120" cy="58" rx="100" ry="21" fill="#f6e7c8" id="kpaste"/></svg><div class="kin" id="kin">${inBowl.map(e=>`<span class="em kdrop">${e}</span>`).join("")}</div><span class="em kspoon" id="kspoon">🥄</span></div>`};
  const doneStep=(t,cb)=>{act.innerHTML="";say(t||"Bravo !",()=>{if(alive())(cb||next)()})};
  const timer=(icon,sec,label,end)=>{let t=sec;act.innerHTML=`<div class="kcook"><span class="em" style="font-size:60px">${icon}</span><b id="kt">${t}</b><small>${label}</small></div>`;const tick=()=>{if(!$("#kt"))return;t--;$("#kt").textContent=t;prog(1-t/sec);if(t<=0){end();return}setTimeout(tick,1000)};setTimeout(tick,1000)};
  const next=()=>{s++;if(!alive())return;prog(0);
    if(s>=ST.length){zone.innerHTML=`<div class="kfin"><span class="em">${r.e}</span></div>`;st.textContent="🎉 "+r.fin;act.innerHTML=`<button class="btn" id="kre">🔁 Recommencer</button><button class="btn alt" id="kmn">📖 Autres recettes</button>`;addStar();try{const d=JSON.parse(localStorage.getItem("uy_cuisine")||"{}");d[r.n]=1;localStorage.setItem("uy_cuisine",JSON.stringify(d))}catch(e){};say(r.fin+" Bravo petit chef !");$("#kre").onclick=()=>{cur.arg=i;recette(i)};$("#kmn").onclick=()=>go(cuisine);return}
    const[type,txt,data]=ST[s];st.textContent=`Étape ${s+1} sur ${ST.length} : ${txt}`;say(txt);act.innerHTML="";
    view.querySelectorAll(".king").forEach(b=>{b.disabled=true;b.classList.remove("glow")});
    if(type==="wash"){zone.innerHTML=`<div class="kwash" id="kw"><span class="em">🧼</span><div class="kbub" id="kbub"></div></div><p>Frotte tes mains : touche le savon 6 fois !</p>`;let n=0;$("#kw").onclick=()=>{n++;const b=document.createElement("i");b.style.left=rnd(5,85)+"%";b.style.top=rnd(5,70)+"%";$("#kbub").appendChild(b);prog(n/6);if(n===6)doneStep("Les mains sont toutes propres ! On peut cuisiner.",()=>{bowl();next()})}}
    else if(type==="add"){if(!$("#kbowl"))bowl();let left=new Set(data);view.querySelectorAll(".king").forEach(b=>{const k=+b.dataset.k;b.disabled=!left.has(k);b.classList.toggle("glow",left.has(k));
      b.onclick=()=>{if(!left.has(k))return;left.delete(k);b.disabled=true;b.classList.remove("glow");b.classList.add("used");inBowl.push(r.ing[k][0]);const e=document.createElement("span");e.className="em kdrop";e.textContent=r.ing[k][0];$("#kin").appendChild(e);say(r.ing[k][1],null,"fr-FR",1);prog(1-left.size/data.length);if(!left.size)setTimeout(next,900)}})}
    else if(type==="mix"||type==="whisk"){bowl();const fast=type==="whisk";const need=fast?6:4;let ang=0,last=null;const kb=$("#kbowl"),sp=$("#kspoon"),kin=$("#kin");sp.textContent=fast?"🥄":"🥄";
      act.innerHTML=`<p class="khelp">${fast?"Fouette vite : fais des ronds avec ton doigt sur le saladier !":"Fais tourner ton doigt en rond sur le saladier !"}</p><button class="btn alt" id="kmixb">🔄 Tourner (ou touche ici)</button>`;
      const add=a=>{ang+=a;const turns=ang/(Math.PI*2);kin.style.transform=`rotate(${ang*57.3}deg)`;prog(Math.min(1,turns/need));$("#kpaste").setAttribute("fill",`hsl(40,${70-Math.min(40,turns*8)}%,${88-Math.min(10,turns*2)}%)`);if(turns>=need){kb.onpointermove=null;kb.onpointerdown=null;kin.style.transform="";doneStep(fast?"C’est bien fouetté, c’est tout mousseux !":"C’est bien mélangé !")}};
      kb.onpointerdown=e=>{kb.setPointerCapture?.(e.pointerId);last=null};
      kb.onpointermove=e=>{if(e.buttons===0&&e.pointerType==="mouse")return;const rc=kb.getBoundingClientRect(),x=e.clientX-rc.left-rc.width/2,y=e.clientY-rc.top-rc.height*.45,a=Math.atan2(y,x);sp.style.left=(e.clientX-rc.left)+"px";sp.style.top=(e.clientY-rc.top)+"px";if(last!==null){let d=a-last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;add(Math.abs(d))}last=a};
      kb.onpointerup=()=>{last=null};$("#kmixb").onclick=()=>add(Math.PI/2)}
    else if(type==="pour"){if(!$("#kbowl"))bowl();const g=r.ing[data]||["💧","le liquide"];let lv=0,iv=null;
      act.innerHTML=`<div class="kpour"><span class="em kjug" id="kjug">${g[0]}</span><div class="kmeter"><i id="kmeter"></i><b class="kline"></b></div></div><button class="btn" id="kpb">👇 Appuie longtemps pour verser</button>`;
      const stop=()=>{clearInterval(iv);iv=null;$("#kjug")&&$("#kjug").classList.remove("tilt")};
      const start=e=>{e.preventDefault();if(iv)return;$("#kjug").classList.add("tilt");iv=setInterval(()=>{if(!alive())return stop();lv+=3;$("#kmeter").style.height=Math.min(100,lv)+"%";prog(Math.min(1,lv/75));if(lv>=75){stop();$("#kpb").disabled=true;const e2=document.createElement("span");e2.className="em kdrop";e2.textContent=g[0];$("#kin")&&$("#kin").appendChild(e2);doneStep("Stop ! Juste ce qu’il faut.")}},90)};
      const b=$("#kpb");b.onpointerdown=start;b.onpointerup=stop;b.onpointerleave=stop;b.oncontextmenu=e=>e.preventDefault()}
    else if(type==="knead"){let n=0;zone.innerHTML=`<div class="kdough" id="kd"></div><p>Appuie sur la pâte 10 fois !</p>`;const d=$("#kd");d.onclick=()=>{n++;d.style.borderRadius=`${40+rnd(0,20)}% ${40+rnd(0,20)}% ${40+rnd(0,20)}% ${40+rnd(0,20)}%`;d.classList.remove("squish");void d.offsetWidth;d.classList.add("squish");prog(n/10);if(n===10){d.style.borderRadius="50%";doneStep("Bravo, la pâte est toute lisse !")}}}
    else if(type==="spread"){zone.innerHTML=`<canvas id="ksp" width="300" height="300" class="kspread"></canvas><p>Frotte avec ton doigt pour étaler partout !</p>`;const c=$("#ksp"),x=c.getContext("2d");x.fillStyle="#f2d39b";x.beginPath();x.arc(150,150,140,0,7);x.fill();
      const col=data||"#e8553e";let fin=false;const paint=e=>{if(fin)return;const rc=c.getBoundingClientRect(),px=(e.clientX-rc.left)/rc.width*300,py=(e.clientY-rc.top)/rc.height*300;if((px-150)**2+(py-150)**2>140*140)return;x.fillStyle=col;x.beginPath();x.arc(px,py,26,0,7);x.fill();
        const d=x.getImageData(0,0,300,300).data;let tot=0,ok=0;for(let k=0;k<d.length;k+=4*37){const p=k/4,X=p%300,Y=Math.floor(p/300);if((X-150)**2+(Y-150)**2<130*130){tot++;const h=col.replace("#","");if(Math.abs(d[k]-parseInt(h.slice(0,2),16))<12&&Math.abs(d[k+1]-parseInt(h.slice(2,4),16))<12)ok++}}
        prog(Math.min(1,ok/tot/.8));if(ok/tot>.8){fin=true;doneStep("C’est bien étalé partout !")}};
      c.onpointerdown=e=>{c.setPointerCapture?.(e.pointerId);paint(e)};c.onpointermove=e=>{if(e.buttons||e.pointerType!=="mouse")paint(e)}}
    else if(type==="shape"){const[em,nb]=data;let n=0;zone.innerHTML=`<div class="ktray" id="ktr">${Array.from({length:nb},(_,k)=>`<button class="kslot" data-k="${k}"></button>`).join("")}</div><p>Touche chaque place pour la remplir !</p>`;
      zone.querySelectorAll(".kslot").forEach(b=>b.onclick=()=>{if(b.textContent)return;b.innerHTML=`<span class="em">${em}</span>`;n++;prog(n/nb);say(nomFr(n),null,"fr-FR",1.1);if(n===nb)setTimeout(()=>doneStep("Parfait ! Tu en as fait "+nomFr(nb)+"."),700)})}
    else if(type==="oven"){const[tp,mn]=data;let phase=0,temp=0;
      zone.innerHTML=`<svg viewBox="0 0 260 230" class="koven" id="kov"><rect x="10" y="10" width="240" height="210" rx="18" fill="#dfe6ee" stroke="#9aa7b6" stroke-width="4"/><rect x="10" y="10" width="240" height="44" rx="18" fill="#c3ccd8"/>
        <g id="kknob" style="cursor:pointer"><circle cx="210" cy="32" r="16" fill="#fff" stroke="#556" stroke-width="3"/><line id="kkl" x1="210" y1="32" x2="210" y2="18" stroke="#e8463b" stroke-width="4" stroke-linecap="round"/></g>
        <rect x="30" y="20" width="90" height="26" rx="6" fill="#1d2433"/><text id="ktemp" x="75" y="39" fill="#7dff9b" font-size="18" font-family="monospace" text-anchor="middle">0°C</text>
        <rect x="32" y="70" width="196" height="132" rx="10" fill="#2b2f3a"/><rect id="kglow" x="40" y="78" width="180" height="116" rx="8" fill="#ff9a3c" opacity="0"/>
        <g id="kdish" opacity="0"><ellipse cx="130" cy="170" rx="62" ry="10" fill="#8a5a2b"/><text x="130" y="165" font-size="58" text-anchor="middle">${r.e}</text></g>
        <g id="kdoor" style="cursor:pointer;transition:transform .5s;transform-origin:130px 205px"><rect x="32" y="70" width="196" height="132" rx="10" fill="#7d8aa0" opacity=".55" stroke="#556" stroke-width="3"/><rect x="60" y="80" width="140" height="8" rx="4" fill="#556"/></g></svg>
        <p id="kovh" class="khelp">1. Tourne le bouton pour allumer le four !</p>`;
      const h=$("#kovh");$("#kknob").onclick=()=>{if(phase!==0)return;phase=1;let t=0;const up=setInterval(()=>{if(!alive())return clearInterval(up);t+=10;temp=Math.min(tp,t);$("#ktemp").textContent=temp+"°C";$("#kkl").setAttribute("transform",`rotate(${temp/tp*220} 210 32)`);prog(temp/tp*.3);if(temp>=tp){clearInterval(up);phase=2;h.textContent="2. Le four est chaud ! Touche la porte pour l’ouvrir.";say("Le four est chaud : "+nomFr(tp)+" degrés ! Ouvre la porte.")}},60)};
      $("#kdoor").onclick=()=>{if(phase===2){phase=3;$("#kdoor").style.transform="scaleY(.12)";h.textContent="3. Touche le plat pour le mettre dans le four.";say("Touche le plat pour l’enfourner. Attention, c’est un adulte qui le pose !");act.innerHTML=`<button class="king glow" id="kdb"><span class="em">${r.e}</span><small>le plat</small></button>`;$("#kdb").onclick=()=>{phase=4;act.innerHTML="";$("#kdish").setAttribute("opacity",1);h.textContent="4. Ferme la porte !";say("Maintenant, ferme la porte.")}}
        else if(phase===4){phase=5;$("#kdoor").style.transform="";$("#kglow").style.transition="opacity 1s";$("#kglow").setAttribute("opacity",.45);h.textContent=`5. Ça cuit ! (${mn} minutes en vrai)`;say("Ça cuit ! En vrai, ça dure "+nomFr(mn)+" minutes. On regarde par la vitre.");
          timer("⏲️",6,`${mn} min en vrai`,()=>{if(!alive())return;$("#kglow").setAttribute("opacity",0);h.textContent="Ding ! C’est cuit !";act.innerHTML=`<button class="btn" id="kgl">🧤 Un adulte sort le plat avec les gants</button>`;say("Ding ! C’est cuit ! C’est très chaud : c’est un adulte qui sort le plat, avec les gants.");$("#kgl").onclick=()=>doneStep("Ça sent bon !")})}}}
    else if(type==="pan"){const[em,flips]=data;let n=0,ready=false;zone.innerHTML=`<div class="kpan"><span class="em kfire">🔥</span><div class="kpanb"><span class="em kpfood" id="kpf">${em}</span></div><div class="kpanh"></div></div><p id="kph" class="khelp">Attends que ça dore…</p>`;
      const cycle=()=>{if(!alive())return;ready=false;$("#kph").textContent="Attends que ça dore…";setTimeout(()=>{if(!alive())return;ready=true;$("#kph").textContent="C’est doré ! Touche la poêle pour retourner !";say("C’est doré ! Retourne !");$("#kpf").classList.add("gold")},2600)};
      zone.querySelector(".kpan").onclick=()=>{if(!ready){say("Pas encore, attends un peu !");return}ready=false;n++;const f=$("#kpf");f.classList.remove("flip","gold");void f.offsetWidth;f.classList.add("flip");prog(n/flips);if(n>=flips)setTimeout(()=>doneStep("Parfait, c’est bien cuit !"),900);else setTimeout(cycle,900)};cycle()}
    else if(type==="boil"){zone.innerHTML=`<div class="kpot"><div class="kbubbles">${"<i></i>".repeat(8)}</div><div class="kpotb"></div><span class="em kfire">🔥</span></div>`;timer("⏲️",5,`${data} min en vrai`,()=>doneStep("C’est cuit !"))}
    else if(type==="mixer"){zone.innerHTML=`<div class="kblend" id="kbl"><div class="kjar"><div class="kliq" id="kliq"></div></div><div class="kbase"></div></div>`;let p=0,iv=null;act.innerHTML=`<button class="btn" id="kbb">👇 Appuie longtemps : vrrrr !</button>`;
      const stop=()=>{clearInterval(iv);iv=null;$("#kbl")&&$("#kbl").classList.remove("shake")};
      $("#kbb").onpointerdown=e=>{e.preventDefault();if(iv)return;$("#kbl").classList.add("shake");iv=setInterval(()=>{if(!alive())return stop();p+=4;$("#kliq").style.filter=`hue-rotate(${p*2}deg)`;prog(Math.min(1,p/100));if(p>=100){stop();$("#kbb").disabled=true;doneStep("C’est tout lisse !")}},100)};$("#kbb").onpointerup=stop;$("#kbb").onpointerleave=stop}
    else if(type==="cold"){const cg=data==="congel";zone.innerHTML=`<div class="kfridge"><span class="em">${cg?"🧊":"❄️"}</span><b>${cg?"Congélateur":"Frigo"}</b></div>`;timer(cg?"🧊":"❄️",5,cg?"quelques heures en vrai":"un moment en vrai",()=>doneStep(cg?"C’est tout glacé !":"C’est bien frais !"))}
    else if(type==="wait"){zone.innerHTML=`<div class="kfridge"><span class="em">⏳</span><b>On attend…</b></div>`;timer("⏳",5,`${data} min en vrai`,()=>doneStep("C’est prêt pour la suite !"))}
    else if(type==="cut"){let left=data.slice();act.innerHTML=`<div class="row">${data.map((e,k)=>`<button class="kcut" data-k="${k}"><span class="em">${e}</span><small>🔪 × 3</small></button>`).join("")}</div>`;
      act.querySelectorAll(".kcut").forEach(b=>{let c=0;b.onclick=()=>{c++;b.style.clipPath=`inset(0 ${c*20}% 0 0)`;say("tchac",null,"fr-FR",1.2);if(c>=3){b.disabled=true;b.style.opacity=.3;left.pop();prog(1-left.length/data.length);if(!left.length)setTimeout(next,700)}}})}
    else setTimeout(next,1500);
  };
  say("Voici les ingrédients : "+r.ing.map(g=>g[1]).join(", ")+".",()=>next());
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
/* ===== Le labyrinthe : 10 niveaux de plus en plus difficiles ===== */
const LABLV=[
 {n:5,a:"dfs",t:"Aide la souris à trouver le fromage."},
 {n:6,a:"dfs",t:"Le labyrinthe grandit !"},
 {n:7,a:"prim",far:1,t:"Plus de chemins qui ne mènent nulle part. Réfléchis avant d’avancer !"},
 {n:8,a:"prim",far:1,key:1,t:"Le fromage est enfermé : trouve d’abord la clé 🔑 !"},
 {n:9,a:"prim",far:1,key:1,t:"Clé d’abord, fromage ensuite. Le chemin est plus long !"},
 {n:9,a:"prim",far:1,fr:3,t:"Ramasse les 3 fraises 🍓, puis va au fromage."},
 {n:10,a:"prim",far:1,key:1,fr:2,t:"La clé 🔑 et 2 fraises 🍓 avant le fromage !"},
 {n:9,a:"prim",far:1,fog:2,t:"Il fait nuit ! Tu ne vois qu’autour de la souris. Souviens-toi du chemin."},
 {n:11,a:"prim",far:1,fog:2,key:1,t:"La nuit, avec une clé à trouver. Courage !"},
 {n:12,a:"prim",far:1,fog:2,key:1,fr:2,t:"Le grand défi : la nuit, la clé et 2 fraises !"}];
function labMax(){try{return Math.max(1,Math.min(10,+localStorage.getItem("uy_labniv")||1))}catch(e){return 1}}
function labyrinthe(lv){
  if(!lv){title("Le labyrinthe");const mx=labMax();
    view.innerHTML=`<h1>Le labyrinthe 🐭</h1><p class="lead">10 niveaux, du plus facile au plus difficile. Réussis un niveau pour ouvrir le suivant !</p><div class="labniv">${LABLV.map((L,i)=>`<button class="lbn ${i+1<=mx?"":"lock"}" data-l="${i+1}"><b>${i+1}</b><small>${i+1<=mx?(L.fog?"🌙":L.key?"🔑":L.fr?"🍓":"🧀"):"🔒"}</small></button>`).join("")}</div>`;
    say("Le labyrinthe ! Choisis un niveau. Plus le numéro est grand, plus c’est difficile.");
    view.querySelectorAll(".lbn").forEach(b=>b.onclick=()=>{const l=+b.dataset.l;if(l>labMax())return say("Ce niveau est encore fermé. Réussis d’abord le niveau "+nomFr(labMax())+" !");go(labyrinthe,l)});return}
  const L=LABLV[lv-1],N=L.n;title("Labyrinthe – niveau "+lv);
  // ---- fabrication du labyrinthe ----
  const W=[];for(let i=0;i<N*N;i++)W.push([1,1,1,1]);
  const nbrs=c=>{const x=c%N,y=Math.floor(c/N),r=[];if(y>0)r.push([c-N,0,2]);if(x<N-1)r.push([c+1,1,3]);if(y<N-1)r.push([c+N,2,0]);if(x>0)r.push([c-1,3,1]);return r};
  const seen=new Set([0]);
  if(L.a==="dfs"){const st=[0];while(st.length){const c=st[st.length-1],nb=nbrs(c).filter(n=>!seen.has(n[0]));if(!nb.length){st.pop();continue}const[n,d,o]=nb[rnd(0,nb.length-1)];W[c][d]=0;W[n][o]=0;seen.add(n);st.push(n)}}
  else{const fr=[];const addF=c=>nbrs(c).forEach(n=>{if(!seen.has(n[0]))fr.push([c,...n])});addF(0);
    while(fr.length){const k=rnd(0,fr.length-1),[c,n,d,o]=fr.splice(k,1)[0];if(seen.has(n))continue;W[c][d]=0;W[n][o]=0;seen.add(n);addF(n)}}
  const open=c=>nbrs(c).filter(([n,d])=>!W[c][d]);
  const bfs=s=>{const D=new Array(N*N).fill(-1),P=new Array(N*N).fill(-1);D[s]=0;const q=[s];while(q.length){const c=q.shift();for(const[n]of open(c))if(D[n]<0){D[n]=D[c]+1;P[n]=c;q.push(n)}}return{D,P}};
  // départ et arrivée
  let start=0,goal=N*N-1;
  if(L.far){start=[0,N-1,N*(N-1),N*N-1][rnd(0,3)];let D=bfs(start).D;goal=D.indexOf(Math.max(...D));D=bfs(goal).D;start=D.indexOf(Math.max(...D));goal=bfs(start).D.reduce((b,v,i,a)=>v>a[b]?i:b,0)}
  // objets : clé et fraises dans des impasses loin du chemin direct
  const Ds=bfs(start).D,Dg=bfs(goal).D,dead=[];for(let c=0;c<N*N;c++)if(c!==start&&c!==goal&&open(c).length===1)dead.push(c);
  dead.sort((a,b)=>(Ds[b]+Dg[b])-(Ds[a]+Dg[a]));
  const pick=()=>{const c=dead.splice(rnd(0,Math.min(3,dead.length-1)),1)[0];return c===undefined?rnd(1,N*N-2):c};
  const key=L.key?pick():-1,fraises=new Set();for(let i=0;i<(L.fr||0);i++)fraises.add(pick());
  let pos=start,hasKey=!L.key,pas=0,done=false,hint=null;const vu=new Set();
  const reveal=()=>{if(!L.fog)return;const x=pos%N,y=Math.floor(pos/N);for(let dy=-L.fog;dy<=L.fog;dy++)for(let dx=-L.fog;dx<=L.fog;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<N&&Y<N)vu.add(Y*N+X)}};
  const S=300/N,cx=c=>(c%N)*S+S/2,cy=c=>Math.floor(c/N)*S+S/2,ic=(e,c,k=.78)=>`<text x="${cx(c)}" y="${cy(c)+S*.3}" text-anchor="middle" font-size="${S*k}">${e}</text>`;
  const draw=()=>{let s="";for(let c=0;c<N*N;c++){const x=(c%N)*S,y=Math.floor(c/N)*S,w=W[c];if(w[0])s+=`M${x},${y}h${S}`;if(w[1])s+=`M${x+S},${y}v${S}`;if(w[2])s+=`M${x},${y+S}h${S}`;if(w[3])s+=`M${x},${y}v${S}`}
    let fog="";if(L.fog){for(let c=0;c<N*N;c++)if(!vu.has(c))fog+=`<rect x="${(c%N)*S-.5}" y="${Math.floor(c/N)*S-.5}" width="${S+1}" height="${S+1}" fill="#1b2350"/>`}
    let hp="";if(hint)hp=`<polyline points="${hint.map(c=>cx(c)+","+cy(c)).join(" ")}" fill="none" stroke="#ff9f1a" stroke-width="${S*.22}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${S*.1} ${S*.35}" opacity=".9"/>`;
    $("#lab").innerHTML=`<rect width="300" height="300" fill="#fff8e1"/>${hp}<path d="${s}" stroke="#7a5326" stroke-width="${Math.max(2.2,4-N*.12)}" stroke-linecap="round"/>`+
     (key>=0&&!hasKey?ic("🔑",key):"")+[...fraises].map(f=>ic("🍓",f,.7)).join("")+ic("🧀",goal)+(L.key&&!hasKey?ic("🔒",goal,.42).replace(`y="${cy(goal)+S*.3}"`,`y="${cy(goal)+S*.45}"`):"")+fog+ic("🐭",pos)};
  const besoin=()=>{const m=[];if(!hasKey)m.push("la clé");if(fraises.size)m.push(fraises.size===1?"une fraise":nomFr(fraises.size)+" fraises");return m};
  const statut=()=>{const b=$("#labst");if(b)b.innerHTML=`👣 ${pas} pas${L.key?` · ${hasKey?"🔑 ✅":"🔑 à trouver"}`:""}${L.fr?` · 🍓 ${(L.fr-fraises.size)}/${L.fr}`:""}`};
  const arrive=()=>{
    if(pos===key&&!hasKey){hasKey=true;say("Super ! Tu as la clé ! Maintenant, va ouvrir le fromage.");return false}
    if(fraises.has(pos)){fraises.delete(pos);say(fraises.size?"Miam, une fraise ! Encore "+nomFr(fraises.size)+".":"Toutes les fraises sont ramassées !");return false}
    if(pos===goal){const m=besoin();if(m.length){say("Le fromage est fermé ! Il te manque encore "+m.join(" et ")+".");return false}
      done=true;addStar();if(lv>=8)addStar();const nx=Math.min(10,lv+1);try{if(labMax()<nx&&lv<10)localStorage.setItem("uy_labniv",nx)}catch(e){}
      $("#fb").innerHTML=`🎉 Bravo ! Niveau ${lv} réussi en ${pas} pas !`+(lv<10?` <button class="btn" id="labnx">Niveau ${lv+1} ➡️</button>`:` 🏆 Tu es le champion du labyrinthe !`);
      if($("#labnx"))$("#labnx").onclick=()=>go(labyrinthe,lv+1);
      say(lv<10?"Bravo ! La souris a trouvé le fromage ! Le niveau "+nomFr(lv+1)+" est ouvert !":"Incroyable ! Tu as réussi le dixième niveau ! Tu es le champion du labyrinthe !");return false}
    return true};
  // glisse : la souris avance tout droit jusqu’au prochain carrefour
  const mv=d=>{if(done)return;if(W[pos][d]){say("Boum, un mur !",null,"fr-FR",1.1);return}
    hint=null;let guard=0;do{pos+=[-N,1,N,-1][d];pas++;reveal();if(!arrive())break;const o=open(pos);if(o.length!==2||W[pos][d])break}while(++guard<N*N);
    statut();draw()};
  view.innerHTML=`<div class="panel" style="text-align:center"><p class="q">Niveau ${lv} : ${L.t}</p><p id="labst" class="labst"></p><svg id="lab" viewBox="-3 -3 306 306" class="colsvg"></svg>
   <div class="labpad"><button data-d="0">⬆️</button><div><button data-d="3">⬅️</button><button data-d="1">➡️</button></div><button data-d="2">⬇️</button></div>
   <div class="row" style="justify-content:center;flex-wrap:wrap;gap:10px"><button class="btn alt" id="labh">💡 Un indice</button><button class="btn alt" id="labr">🔁 Nouveau labyrinthe</button><button class="btn alt" id="labm">🗺️ Les niveaux</button></div><div class="fb" id="fb"></div></div>`;
  view.querySelectorAll(".labpad button").forEach(b=>b.onclick=()=>mv(+b.dataset.d));
  $("#lab").onclick=e=>{const r=$("#lab").getBoundingClientRect(),X=(e.clientX-r.left)/r.width*N,Y=(e.clientY-r.top)/r.height*N,px=pos%N+.5,py=Math.floor(pos/N)+.5,dx=X-px,dy=Y-py;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))};
  const kd=e=>{if(!document.getElementById("lab")||window.__labkd!==kd){document.removeEventListener("keydown",kd);return}const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(d!==undefined){e.preventDefault();mv(d)}};
  if(window.__labkd)document.removeEventListener("keydown",window.__labkd);window.__labkd=kd;document.addEventListener("keydown",kd);
  let nbH=0;$("#labh").onclick=()=>{if(done)return;nbH++;const tgt=!hasKey?key:fraises.size?[...fraises][0]:goal,P=bfs(pos).P,path=[];let c=tgt;while(c!==-1&&c!==pos){path.unshift(c);c=P[c]}path.unshift(pos);
    hint=path.slice(0,Math.min(path.length,lv<=3?path.length:Math.max(4,Math.ceil(path.length/3))));draw();say(lv<=3?"Voici le chemin !":"Voici le début du chemin. À toi de trouver la suite !");
    setTimeout(()=>{if(document.getElementById("lab")){hint=null;draw()}},lv<=3?3500:2500)};
  $("#labr").onclick=()=>labyrinthe(lv);$("#labm").onclick=()=>go(labyrinthe,0);
  reveal();statut();draw();
  say("Niveau "+nomFr(lv)+". "+L.t.replace(/[🔑🍓]/gu,"")+" Touche les flèches : la souris avance jusqu’au prochain croisement.");
}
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
