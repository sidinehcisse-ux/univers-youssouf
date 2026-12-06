/*PARC-START*/
/* ===== Le parc des copains : Youssouf, Tibile Sara, Kassim et Ousmane jouent au parc ===== */
const PARC={who:"youssouf",busy:false,home:{youssouf:[470,505],sara:[530,505],kassim:[590,505],ousmane:[650,505]},pos:{},raf:0};
function parcSay(k,t,cb){const p=PERSOS[k]||{};say(t,cb,"fr-FR",.95,p.pitch||1.3)}
function parc(){
  title("Le parc des copains");
  const P=PARC;P.busy=false;P.pos={};for(const k in P.home)P.pos[k]=[...P.home[k]];
  const duck=(i,x,y,s)=>`<g class="pduck" data-i="${i}" transform="translate(${x},${y}) scale(${s})"><g class="pdb"><ellipse cx="0" cy="0" rx="26" ry="15" fill="${i===2?"#8b5a2b":"#ffd23f"}"/><path d="M-26,-4 Q-36,-14 -30,4Z" fill="${i===2?"#6b4220":"#f2b705"}"/><circle cx="18" cy="-16" r="12" fill="${i===2?"#2f7d3a":"#ffd23f"}"/><circle cx="22" cy="-19" r="2.6" fill="#222"/><path d="M28,-16 L40,-13 L28,-10Z" fill="#ff8c1a"/><path d="M-10,-4 Q4,-14 12,-2" fill="none" stroke="${i===2?"#6b4220":"#f2b705"}" stroke-width="3"/></g></g>`;
  const bird=(i,y,d,c)=>`<g class="pbird" data-i="${i}" style="--d:${d}s;--y:${y}px"><g class="pbw"><ellipse cx="0" cy="0" rx="13" ry="9" fill="${c}"/><circle cx="11" cy="-6" r="7" fill="${c}"/><circle cx="13" cy="-7" r="1.6" fill="#222"/><path d="M17,-6 L24,-4 L17,-2Z" fill="#ff9f1a"/><path class="pwing" d="M-4,-2 Q-10,-20 6,-8Z" fill="#fff" opacity=".85"/></g></g>`;
  const kid=k=>`<g class="pkid" id="pk_${k}" transform="translate(${P.home[k][0]},${P.home[k][1]})">${persoSVG(k).replace("<svg ",`<svg x="-35" y="-99" width="70" height="99" `)}</g>`;
  view.innerHTML=`<div class="pchoose">${["youssouf","sara","kassim","ousmane"].map(k=>`<button class="pch ${k===P.who?"on":""}" data-k="${k}">${persoSVG(k)}<b>${PERSOS[k].court}</b></button>`).join("")}</div>
  <p class="lead" style="text-align:center">Choisis un enfant, puis touche un jeu du parc !</p>
  <div class="pwrap"><svg id="parc" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet">
   <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec6ff"/><stop offset="1" stop-color="#d4f1ff"/></linearGradient>
    <linearGradient id="pgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdc5e"/><stop offset="1" stop-color="#4fae3b"/></linearGradient>
    <radialGradient id="plk" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#7fd8ff"/><stop offset="1" stop-color="#2a8fd6"/></radialGradient></defs>
   <rect width="1000" height="620" fill="url(#psky)"/>
   <g class="pk" data-a="soleil"><circle cx="900" cy="80" r="48" fill="#ffd93b"/><circle cx="900" cy="80" r="62" fill="#ffd93b" opacity=".25" class="psun"/></g>
   <g class="pcloud" style="--d:60s"><ellipse cx="0" cy="70" rx="60" ry="22" fill="#fff"/><ellipse cx="35" cy="56" rx="38" ry="22" fill="#fff"/></g>
   <g class="pcloud" style="--d:85s;animation-delay:-40s"><ellipse cx="0" cy="130" rx="70" ry="22" fill="#fff" opacity=".9"/><ellipse cx="-30" cy="116" rx="36" ry="20" fill="#fff" opacity=".9"/></g>
   <path d="M0,300 Q180,220 380,290 Q560,230 760,285 Q900,245 1000,280 L1000,620 L0,620Z" fill="#a8e27a"/>
   <path d="M0,340 Q250,300 500,330 Q760,300 1000,330 L1000,620 L0,620Z" fill="url(#pgr)"/>
   ${[[30,300,1],[960,310,1.1],[400,250,.7],[700,255,.75]].map(([x,y,s])=>`<g class="pk" data-a="arbre" transform="translate(${x},${y}) scale(${s})"><rect x="-9" y="-10" width="18" height="70" rx="6" fill="#8b5a2b"/><circle cx="0" cy="-40" r="44" fill="#3fa34d"/><circle cx="-26" cy="-20" r="28" fill="#4cb85a"/><circle cx="26" cy="-22" r="28" fill="#36923f"/><circle cx="-10" cy="-50" r="5" fill="#ff5a5a"/><circle cx="18" cy="-30" r="5" fill="#ff5a5a"/></g>`).join("")}
   <!-- grand toboggan -->
   <g class="pk" data-a="tobo1"><rect x="78" y="230" width="10" height="210" fill="#e8463b"/><rect x="122" y="230" width="10" height="210" fill="#e8463b"/>${[0,1,2,3,4,5].map(i=>`<rect x="86" y="${260+i*30}" width="38" height="6" fill="#ffd23f"/>`).join("")}
    <rect x="72" y="222" width="100" height="14" rx="5" fill="#2a9df4"/><path d="M78,222 L105,190 L132,222" fill="#ff6fa8"/>
    <path id="ps1" d="M165,232 Q210,240 240,330 Q262,420 330,440" fill="none" stroke="#ffb020" stroke-width="26" stroke-linecap="round"/><path d="M165,232 Q210,240 240,330 Q262,420 330,440" fill="none" stroke="#ffd96a" stroke-width="12" stroke-linecap="round"/>
    <rect x="160" y="236" width="8" height="204" fill="#e8463b"/><text x="105" y="180" class="plbl">Grand toboggan</text></g>
   <!-- balançoire -->
   <g class="pk" data-a="balancoire"><path d="M345,445 L385,250 L425,445 M455,445 L495,250 L535,445" stroke="#8e5cf7" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="375" y="243" width="130" height="14" rx="6" fill="#6a3fd0"/>
    <g id="pswing"><line x1="425" y1="255" x2="425" y2="400" stroke="#555" stroke-width="3"/><line x1="465" y1="255" x2="465" y2="400" stroke="#555" stroke-width="3"/><rect x="415" y="398" width="60" height="12" rx="5" fill="#ff6fa8"/></g><text x="440" y="236" class="plbl">Balançoire</text></g>
   <!-- toboggan vague -->
   <g class="pk" data-a="tobo2"><rect x="562" y="300" width="9" height="140" fill="#2a9df4"/><rect x="598" y="300" width="9" height="140" fill="#2a9df4"/>${[0,1,2,3].map(i=>`<rect x="569" y="${325+i*28}" width="32" height="6" fill="#fff"/>`).join("")}
    <rect x="556" y="292" width="70" height="12" rx="5" fill="#ffb020"/>
    <path id="ps2" d="M626,300 Q660,330 680,360 Q700,330 720,380 Q740,420 790,440" fill="none" stroke="#3fc1a5" stroke-width="22" stroke-linecap="round"/><path d="M626,300 Q660,330 680,360 Q700,330 720,380 Q740,420 790,440" fill="none" stroke="#8ff0d8" stroke-width="9" stroke-linecap="round"/><text x="660" y="282" class="plbl">Toboggan vague</text></g>
   <!-- tourniquet -->
   <g class="pk" data-a="tourniquet"><rect x="875" y="380" width="10" height="60" fill="#777"/><ellipse cx="880" cy="440" rx="70" ry="18" fill="#ffd23f" stroke="#e8463b" stroke-width="6"/><g id="ptour"><line x1="820" y1="440" x2="940" y2="440" stroke="#e8463b" stroke-width="5"/><line x1="880" y1="425" x2="880" y2="455" stroke="#e8463b" stroke-width="5"/></g><path d="M830,410 L930,410" stroke="#2a9df4" stroke-width="8" stroke-linecap="round"/><text x="880" y="372" class="plbl">Tourniquet</text></g>
   <!-- bac à sable -->
   <g class="pk" data-a="sable"><rect x="40" y="480" width="210" height="100" rx="18" fill="#c98a3d"/><rect x="52" y="490" width="186" height="80" rx="14" fill="#f5d48a"/><g id="pcastle" transform="translate(145,560) scale(0)"><rect x="-30" y="-40" width="60" height="40" fill="#e0b25c"/><rect x="-40" y="-55" width="18" height="55" fill="#d9a84f"/><rect x="22" y="-55" width="18" height="55" fill="#d9a84f"/><path d="M-6,-40 L0,-62 L6,-40" fill="#e0b25c"/><path d="M0,-62 L0,-80 L16,-74 L0,-70" fill="#e8463b" stroke="#555" stroke-width="2"/></g><circle cx="80" cy="540" r="10" fill="#ff6fa8"/><rect x="200" y="510" width="16" height="22" rx="3" fill="#2a9df4"/><text x="145" y="600" class="plbl">Bac à sable</text></g>
   <!-- bascule -->
   <g class="pk" data-a="bascule"><path d="M410,580 L430,545 L450,580Z" fill="#8e5cf7"/><g id="pplank"><rect x="310" y="538" width="240" height="12" rx="6" fill="#ff8c1a"/><rect x="318" y="522" width="8" height="18" fill="#555"/><rect x="534" y="522" width="8" height="18" fill="#555"/></g><text x="430" y="605" class="plbl">Bascule</text></g>
   <!-- lac -->
   <g class="pk" data-a="lac"><ellipse cx="820" cy="545" rx="175" ry="62" fill="#6b4f2a" opacity=".35"/><ellipse id="plake" cx="820" cy="540" rx="165" ry="55" fill="url(#plk)"/><path d="M700,535 q15,-6 30,0 M860,560 q15,-6 30,0 M780,520 q12,-5 24,0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>
    <g fill="#3a8f3a"><path d="M655,545 q-6,-40 4,-60 q4,30 2,60z"/><path d="M665,548 q2,-46 14,-58 q-4,32 -8,58z"/><path d="M980,540 q-6,-40 4,-60 q4,30 2,60z"/></g><text x="820" y="612" class="plbl">Le lac</text></g>
   <g id="pducks">${duck(0,760,535,1)}${duck(1,840,555,.8)}${duck(2,900,530,1)}${duck(3,720,560,.6)}${duck(4,950,555,.6)}</g>
   <g id="pbread"></g>
   <g id="pbirds">${bird(0,120,16,"#ff6f61")}${bird(1,170,22,"#ffd23f")}${bird(2,95,28,"#5b8def")}</g>
   ${["youssouf","sara","kassim","ousmane"].map(kid).join("")}
  </svg></div>
  <div class="vbar"><button class="btn" id="pq1">🦆 Compte les canards</button><button class="btn" id="pq2">🎨 Les couleurs du parc</button><button class="btn" id="pq3">🍞 Nourris les canards</button></div>
  <div id="pquiz"></div>`;
  const svg=$("#parc");
  view.querySelectorAll(".pch").forEach(b=>b.onclick=()=>{P.who=b.dataset.k;view.querySelectorAll(".pch").forEach(x=>x.classList.toggle("on",x===b));parcSay(P.who,{youssouf:"C’est moi, Youssouf ! On va jouer !",sara:"Coucou, c’est Sara ! Viens jouer avec moi !",kassim:"Salut, c’est Kassim ! Allez, au parc !",ousmane:"C’est Ousmane ! On fait la course jusqu’au toboggan ?"}[P.who])});
  svg.querySelectorAll(".pk").forEach(g=>g.onclick=e=>{e.stopPropagation();parcAct(g.dataset.a,e)});
  svg.querySelectorAll(".pduck").forEach(g=>g.onclick=e=>{e.stopPropagation();const b=g.querySelector(".pdb");b.classList.remove("pjump");void b.getBBox();b.classList.add("pjump");say(g.dataset.i==="2"?"Coin coin ! Je suis le canard colvert, j’ai la tête verte !":["Coin coin !","Coin coin, bonjour !","Coin ! Tu as du pain ?","Coin coin coin !"][rnd(0,3)])});
  svg.querySelectorAll(".pbird").forEach(g=>g.onclick=e=>{e.stopPropagation();g.classList.add("pfast");setTimeout(()=>g.classList.remove("pfast"),2500);say(["Cui cui ! Les oiseaux chantent le matin.","Cui cui ! Les oiseaux construisent leur nid dans les arbres.","Cui cui ! Les oiseaux ont des plumes et un bec."][g.dataset.i])});
  $("#pq1").onclick=()=>parcQuiz(1);$("#pq2").onclick=()=>parcQuiz(2);$("#pq3").onclick=()=>parcAct("lac",null,true);
  parcSay("youssouf","Bienvenue au parc ! Il y a des toboggans, une balançoire, un tourniquet, une bascule, un bac à sable et un petit lac avec des canards.");
  parcDucks();
}
function parcKid(k){return document.getElementById("pk_"+k)}
function parcMove(k,to,ms=700){return new Promise(res=>{const el=parcKid(k);if(!el)return res();const from=[...PARC.pos[k]],t0=performance.now();
  const st=t=>{if(!document.getElementById("parc"))return res();let f=Math.min(1,(t-t0)/ms);const e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;const x=from[0]+(to[0]-from[0])*e,y=from[1]+(to[1]-from[1])*e-Math.abs(Math.sin(f*Math.PI*4))*8*(1-f);
   PARC.pos[k]=[x,y];el.setAttribute("transform",`translate(${x},${y})`);f<1?requestAnimationFrame(st):res()};requestAnimationFrame(st)})}
function parcPath(k,id,ms){return new Promise(res=>{const p=document.getElementById(id),el=parcKid(k);if(!p||!el)return res();const L=p.getTotalLength(),t0=performance.now();
  const st=t=>{if(!document.getElementById("parc"))return res();const f=Math.min(1,(t-t0)/ms),e=f*f*(1.6-.6*f),pt=p.getPointAtLength(L*Math.min(1,e));PARC.pos[k]=[pt.x,pt.y+12];el.setAttribute("transform",`translate(${pt.x},${pt.y+12})`);f<1?requestAnimationFrame(st):res()};requestAnimationFrame(st)})}
function parcAnim(ms,fn){return new Promise(res=>{const t0=performance.now();const st=t=>{if(!document.getElementById("parc"))return res();const f=Math.min(1,(t-t0)/ms);fn(f,(t-t0)/1000);f<1?requestAnimationFrame(st):res()};requestAnimationFrame(st)})}
const PARC_TXT={
 tobo1:["Je monte l’échelle… un, deux, trois… et je glisse ! Wouhou !","Le grand toboggan va très vite ! On glisse parce que la pente descend.","Encore une fois ! J’adore le grand toboggan !"],
 tobo2:["Le toboggan vague fait des bosses ! Hop, hop, hop !","Ça chatouille le ventre quand on passe sur les bosses !"],
 balancoire:["Je me balance ! En avant, en arrière, de plus en plus haut !","Pour aller plus haut, je tends les jambes en avant !"],
 tourniquet:["Le tourniquet tourne, tourne, tourne ! J’ai la tête qui tourne !","On se tient bien fort aux barres quand ça tourne."],
 bascule:["Quand je monte, mon copain descend ! C’est la bascule !","Monte, descend ! Le plus lourd descend, le plus léger monte."],
 sable:["Je fais un château de sable avec mon seau et ma pelle !","Regarde mon beau château ! Il a deux tours et un drapeau."],
 soleil:["Le soleil nous chauffe et nous éclaire. Il ne faut jamais le regarder en face !"],
 arbre:["Les arbres nous donnent de l’ombre et de l’air pur. Les oiseaux y font leur nid."]};
async function parcAct(a,ev,bread){
  const P=PARC;if(P.busy)return;const k=P.who,txt=PARC_TXT[a],line=txt?txt[rnd(0,txt.length-1)]:"";
  if(a==="soleil"||a==="arbre"){parcSay(k,line);return}
  P.busy=true;try{
  if(a==="tobo1"){parcSay(k,line);await parcMove(k,[105,440]);await parcMove(k,[105,232],1300);await parcMove(k,[168,232],300);await parcPath(k,"ps1",1400);await parcMove(k,[350,470],300)}
  else if(a==="tobo2"){parcSay(k,line);await parcMove(k,[585,440]);await parcMove(k,[585,302],1000);await parcMove(k,[628,302],300);await parcPath(k,"ps2",1800);await parcMove(k,[800,470],300)}
  else if(a==="balancoire"){parcSay(k,line);await parcMove(k,[445,410]);const sw=document.getElementById("pswing");
   await parcAnim(5000,(f,s)=>{const ang=Math.sin(s*2.4)*Math.min(32,8+s*8)*(f>.85?(1-f)/.15:1),r=ang*Math.PI/180;sw.setAttribute("transform",`rotate(${ang} 445 255)`);const x=445+Math.sin(r)*150,y=255+Math.cos(r)*150+8;P.pos[k]=[x,y];parcKid(k).setAttribute("transform",`translate(${x},${y})`)});sw.removeAttribute("transform")}
  else if(a==="tourniquet"){parcSay(k,line);await parcMove(k,[880,438]);const tr=document.getElementById("ptour");
   await parcAnim(4000,(f,s)=>{const x=880+Math.sin(s*5)*48;tr.setAttribute("transform",`translate(880,440) scale(${Math.cos(s*5)},1) translate(-880,-440)`);P.pos[k]=[x,438];parcKid(k).setAttribute("transform",`translate(${x},438)`)})}
  else if(a==="bascule"){const o=k==="sara"?"kassim":"sara";parcSay(k,line);await Promise.all([parcMove(k,[322,536]),parcMove(o,[538,536])]);const pl=document.getElementById("pplank");
   await parcAnim(5000,(f,s)=>{const ang=Math.sin(s*2.2)*12,r=ang*Math.PI/180;pl.setAttribute("transform",`rotate(${ang} 430 544)`);const a1=[430-108*Math.cos(r),536-108*Math.sin(r)],a2=[430+108*Math.cos(r),536+108*Math.sin(r)];P.pos[k]=a1;P.pos[o]=a2;parcKid(k).setAttribute("transform",`translate(${a1})`);parcKid(o).setAttribute("transform",`translate(${a2})`)});
   pl.removeAttribute("transform");await parcMove(o,P.home[o],600)}
  else if(a==="sable"){parcSay(k,line);await parcMove(k,[100,560]);const c=document.getElementById("pcastle");await parcAnim(2500,f=>{const s=Math.min(1,f*1.2);c.setAttribute("transform",`translate(145,560) scale(${s})`)});if(Math.random()<.5)addStar()}
  else if(a==="lac"){
   let pt=[760+rnd(0,120),535+rnd(-10,15)];if(ev&&!bread){const s=$("#parc"),m=s.getScreenCTM();if(m){const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(m.inverse());if(q.x>660)pt=[q.x,Math.max(505,Math.min(575,q.y))]}}
   parcSay(k,bread?"Je donne des petits morceaux de pain aux canards. Pas trop, sinon ils ont mal au ventre !":"Regarde le lac ! Les canards nagent avec leurs pattes palmées.");
   await parcMove(k,[650,505]);const g=document.getElementById("pbread");g.innerHTML=[0,1,2].map(i=>`<circle cx="${pt[0]+i*12-12}" cy="${pt[1]+(i%2)*6}" r="5" fill="#d9a05b"/>`).join("");
   view.querySelectorAll(".pduck").forEach((d,i)=>{d.dataset.tx=pt[0]+(i-2)*30;d.dataset.ty=pt[1]+((i%2)?14:-6)});
   await parcAnim(3500,()=>{});g.innerHTML="";view.querySelectorAll(".pduck").forEach(d=>{delete d.dataset.tx});if(bread)addStar()}
  await parcMove(k,P.home[k],900);
  }finally{P.busy=false}
}
function parcDucks(){const ds=[...view.querySelectorAll(".pduck")].map((d,i)=>({d,x:+d.getAttribute("transform").match(/translate\(([\d.]+),([\d.]+)\)/)[1],y:+d.getAttribute("transform").match(/translate\(([\d.]+),([\d.]+)\)/)[2],s:+d.getAttribute("transform").match(/scale\(([\d.]+)\)/)[1],dir:i%2?1:-1,ph:i}));
  const st=t=>{if(!document.getElementById("parc"))return;ds.forEach(o=>{if(o.d.dataset.tx){o.x+=(+o.d.dataset.tx-o.x)*.03;o.y+=(+o.d.dataset.ty-o.y)*.03;o.dir=(+o.d.dataset.tx>o.x)?1:-1}else{o.x+=o.dir*.35*o.s;if(o.x>950)o.dir=-1;if(o.x<700)o.dir=1;
    const dx=(o.x-820)/165;o.y=Math.max(510,Math.min(570,o.y+Math.sin(t/900+o.ph)*.08));if(dx*dx>.9)o.dir=dx>0?-1:1}
   o.d.setAttribute("transform",`translate(${o.x},${o.y+Math.sin(t/400+o.ph)*1.5}) scale(${o.s*o.dir},${o.s})`)});requestAnimationFrame(st)};requestAnimationFrame(st)}
function parcQuiz(n){const box=$("#pquiz");let q,ans,opts;
  if(n===1){ans=view.querySelectorAll(".pduck").length;q="Combien de canards nagent sur le lac ?";opts=[ans-1,ans,ans+1,ans+2].sort(()=>Math.random()-.5).slice(0,3);if(!opts.includes(ans))opts[0]=ans;opts=opts.sort(()=>Math.random()-.5).map(String);ans=String(ans)}
  else{const Q=[["De quelle couleur est la balançoire ?","violette",["rouge","verte"]],["De quelle couleur est le soleil ?","jaune",["bleu","violet"]],["De quelle couleur est l’eau du lac ?","bleue",["rose","noire"]],["De quelle couleur est la tête du canard colvert ?","verte",["rouge","blanche"]],["De quelle couleur sont les feuilles des arbres ?","vertes",["bleues","orange"]]][rnd(0,4)];q=Q[0];ans=Q[1];opts=[Q[1],...Q[2]].sort(()=>Math.random()-.5)}
  box.innerHTML=`<h2>❓ ${q}</h2><div class="opts">${opts.map(o=>`<button class="opt" data-o="${esc(o)}">${o}</button>`).join("")}</div>`;
  parcSay("sara",q);let ok=false;
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(ok)return;if(b.dataset.o===ans){ok=true;b.classList.add("ok");addStar();parcSay("kassim","Bravo ! C’est "+ans+" !")}else{b.classList.add("no");parcSay("kassim","Non, regarde bien le parc !")}});
  box.scrollIntoView({behavior:"smooth",block:"center"})}
/*PARC-END*/
