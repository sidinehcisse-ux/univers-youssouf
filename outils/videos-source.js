/*VIDEOS-START*/
/* ===== Le cinéma des découvertes : vidéos libres Wikimedia Commons ===== */
const VBASE="https://upload.wikimedia.org/wikipedia/commons/";
const vSrc=v=>VBASE+"transcoded/"+v[2]+"/"+v[3]+"/"+v[3]+"."+(v[8]||"480p")+".vp9.webm";
const vPoster=v=>VBASE+"thumb/"+v[2]+"/"+v[3]+"/480px-"+v[3]+".jpg";
function vSeen(){try{return JSON.parse(localStorage.uy_videos||"[]")}catch(e){return []}}
function vMark(k){const a=vSeen();if(!a.includes(k)){a.push(k);try{localStorage.uy_videos=JSON.stringify(a)}catch(e){}}}
function videos(){
  title("Le cinéma des découvertes");
  const seen=vSeen(),tot=VIDEOS.reduce((n,c)=>n+c.v.length,0);
  const L=VIDEOS.map((c,i)=>({e:c.e,n:c.n,s:c.v.filter((_,j)=>seen.includes(i+"-"+j)).length+" / "+c.v.length+" vues",c:c.c}));
  view.innerHTML=`<h1>Le cinéma des découvertes 🎥</h1><p class="lead">De vraies vidéos pour apprendre le monde. Tu as déjà vu ${seen.length} vidéos sur ${tot}.</p>`+tiles(L);
  say("Bienvenue au cinéma des découvertes ! Choisis un thème.");
  bindTiles(L,(t,i)=>go(vidCat,i));
}
function vidCat(ci){
  const C=VIDEOS[ci],seen=vSeen();title(C.n);
  view.innerHTML=`<h1>${C.n} ${C.e}</h1><p class="lead">Touche une vidéo pour la regarder.</p><div class="vgrid">`+C.v.map((v,j)=>`<button class="vcard" data-j="${j}"><span class="vth"><img loading="lazy" alt="" src="${vPoster(v)}" onerror="this.remove()"><span class="vem">${v[0]}</span>${seen.includes(ci+"-"+j)?'<span class="vok">✅</span>':""}<span class="vplay">▶</span></span><b>${v[1]}</b></button>`).join("")+"</div>";
  say(C.n+". Choisis une vidéo !");
  view.querySelectorAll(".vcard").forEach(b=>b.onclick=()=>go(vidPlay,[ci,+b.dataset.j]));
}
function vidPlay([ci,j]){
  const C=VIDEOS[ci],v=C.v[j];title(v[1]);
  const q=v[5],opts=[q[1],q[2],q[3]].sort(()=>Math.random()-.5);
  view.innerHTML=`<h1>${v[1]} ${v[0]}</h1>
  <div class="vbox"><video id="vv" playsinline autoplay muted preload="auto" poster="${vPoster(v)}" src="${vSrc(v)}"></video>
   <div class="vmsg" id="vmsg" hidden>📶 Il faut internet pour voir cette vidéo.</div></div>
  <div class="vbar"><button class="btn" id="vpl">▶ Regarder</button><button class="btn" id="vsnd">🔇 Son</button><button class="btn" id="vexp">🗣️ Écouter</button></div>
  <div class="fact vfact"><p>${v[4]}</p></div>
  <h2>❓ ${q[0]}</h2><div class="opts">${opts.map(o=>`<button class="opt" data-o="${esc(o)}">${o}</button>`).join("")}</div>
  <div class="vbar"><button class="btn" id="vnext">${j+1<C.v.length?"Vidéo suivante ⏭️":"Autres thèmes 🎥"}</button></div>
  <p class="vcred">Vidéo : ${esc(v[6])} — ${v[7]}, Wikimedia Commons</p>`;
  const V=$("#vv");V.muted=true;let answered=false;
  const playBtn=$("#vpl");
  const upd=()=>{playBtn.textContent=V.paused?"▶ Regarder":"⏸ Pause";$("#vsnd").textContent=V.muted?"🔇 Son":"🔊 Son"};
  playBtn.onclick=()=>{if(V.paused){hush();V.play().catch(()=>{})}else V.pause()};
  V.onclick=()=>playBtn.onclick();
  $("#vsnd").onclick=()=>{V.muted=!V.muted;upd()};
  V.onplay=V.onpause=V.onvolumechange=upd;
  V.onended=()=>{vMark(ci+"-"+j);upd();if(!answered)say("Bravo ! Maintenant, réponds à la question. "+q[0])};
  V.onerror=()=>{$("#vmsg").hidden=false};
  V.ontimeupdate=()=>{if(V.currentTime>8)vMark(ci+"-"+j)};
  $("#vexp").onclick=()=>{V.pause();say(v[4])};
  view.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(answered)return;
    if(b.dataset.o===q[1]){answered=true;b.classList.add("ok");addStar();V.pause();say("Bravo ! C’est "+q[1]+" !")}
    else{b.classList.add("no");say("Non, essaie encore !")}});
  $("#vnext").onclick=()=>{V.pause();j+1<C.v.length?go(vidPlay,[ci,j+1]):go(videos)};
  /* La vidéo démarre toute seule (sans le son, pour laisser parler le narrateur) */
  const go1=()=>{if(document.body.contains(V)&&V.paused&&!V.ended)V.play().then(upd).catch(()=>{})};
  go1();V.addEventListener("loadeddata",go1,{once:true});V.addEventListener("canplay",go1,{once:true});
  say(v[1]+". "+v[4],go1);
}
/*VIDEOS-END*/
