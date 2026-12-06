/*EXPLORER-START*/
/* ===================== EXPLORATEUR (comme Google Earth) — carte du monde jusqu'aux rues ===================== */
/* Données : OpenFreeMap / OpenMapTiles / OpenStreetMap (routes, bâtiments, noms), Esri World Imagery (satellite),
   relief AWS Terrain Tiles, Wikipédia (histoires des lieux), Nominatim (recherche d'adresses). Tout est gratuit et sans publicité. */
let EXP_CSS=false;
const EXP_SAT={type:"raster",tiles:["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],tileSize:256,maxzoom:19,attribution:"Images satellite © Esri, Maxar, Earthstar Geographics"};
const EXP_DEM={type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:13,attribution:"Relief : AWS Terrain Tiles"};
const TYPE_FR={museum:"Musée",place_of_worship:"Lieu de prière",monument:"Monument",castle:"Château",attraction:"À visiter",park:"Parc",zoo:"Zoo",aquarium:"Aquarium",theatre:"Théâtre",cinema:"Cinéma",library:"Bibliothèque",school:"École",college:"École",university:"Université",hospital:"Hôpital",stadium:"Stade",railway:"Gare",bus:"Arrêt de bus",airport:"Aéroport",harbor:"Port",town_hall:"Mairie",city:"Ville",town:"Ville",village:"Village",suburb:"Quartier",quarter:"Quartier",neighbourhood:"Quartier",country:"Pays",state:"Région",island:"Île",playground:"Aire de jeux",art_gallery:"Galerie d’art",monastery:"Monastère",fountain:"Fontaine",viewpoint:"Point de vue",mountain_peak:"Sommet",peak:"Sommet",water:"Eau",bakery:"Boulangerie",restaurant:"Restaurant"};
function cssOnce(href){if(document.querySelector(`link[href="${href}"]`))return;const l=document.createElement("link");l.rel="stylesheet";l.href=href;document.head.appendChild(l)}
async function wikiNear(lat,lon,r=10000,n=40){const u=`https://fr.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${lat}%7C${lon}&gsradius=${r}&gslimit=${n}&format=json&origin=*`;const j=await (await fetch(u)).json();return (j.query&&j.query.geosearch)||[]}
async function wikiSum(title){const j=await (await fetch("https://fr.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title.replace(/ /g,"_")))).json();return j&&j.extract?j:null}
async function wikiFind(name,lat,lon){const n=gnorm(name);let L=[];try{L=await wikiNear(lat,lon,5000,20);const a=L.find(x=>gnorm(x.title)===n);if(a)return a.title}catch(e){}
  try{const j=await (await fetch(`https://fr.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name)}&srlimit=3&format=json&origin=*`)).json();const s=(j.query&&j.query.search)||[];const ex=s.find(x=>gnorm(x.title)===n)||s.find(x=>gnorm(x.title).startsWith(n));if(ex)return ex.title}catch(e){}
  const a=L.find(x=>gnorm(x.title).includes(n));return a?a.title:null}
async function whereAmI(lat,lon,z=17){const r=await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=${z}&accept-language=fr`)).json(),a=r.address||{};
  return [[a.road,"La rue"],[a.suburb||a.city_district||a.quarter||a.neighbourhood,"Le quartier"],[a.city||a.town||a.village||a.municipality,"La ville"],[a.state,"La région"],[a.country,"Le pays"]].filter(p=>p[0])}
const firstSent=(t,n=3)=>{const s=(t||"").replace(/\s*\([^)]*\)/g,"").match(/[^.!?]+[.!?]+/g)||[t];return s.slice(0,n).join(" ").trim()};
function explorer(arg){
  title("Explorer la Terre");cssOnce("carte/maplibre-gl.css");
  const start=arg||{lon:2.35,lat:30,z:1.6};
  view.innerHTML=`<div class="glwrap exwrap" id="exw"><div id="exmap"></div>
   <div class="glsearch"><span class="em">🔍</span><input id="exs" type="search" placeholder="Une ville, une rue, un monument…" autocomplete="off"><div id="exr" class="glres"></div></div>
   <div class="glzoom"><button id="ezin" aria-label="Zoomer">＋</button><button id="ezout" aria-label="Dézoomer">－</button><button id="enord" aria-label="Remettre le nord en haut">🧭</button></div>
   <div class="glcard" id="exk" hidden></div><div class="exmsg" id="exm">🌍 La Terre arrive…</div></div>
   <div class="glbar"><button class="glchip on" id="emode"><span class="em">🛰️</span>Satellite</button><button class="glchip" id="e3d"><span class="em">🏙️</span>Vue 3D</button><button class="glchip" id="erel"><span class="em">⛰️</span>Relief</button><button class="glchip on" id="emon"><span class="em">🏛️</span>Merveilles</button><button class="glchip on" id="ewik"><span class="em">📖</span>Histoires autour</button></div>
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="etour">🎒 Visite des merveilles</button><button class="btn alt" id="esur">🎲 Merveille surprise</button><button class="btn alt" id="eglobe">🌐 Le globe sans internet</button></div>
   <p class="excred">Cartes © OpenStreetMap · OpenFreeMap · Esri · Wikipédia — gratuit et sans publicité</p>`;
  $("#eglobe").onclick=()=>go(globe);
  if(!navigator.onLine){$("#exm").innerHTML="📶 Pour zoomer jusqu’aux maisons et aux rues, la tablette doit être connectée à internet.<br><br>Sans internet, tu peux utiliser le globe 3D.";say("Pour explorer de près, il faut internet. Tu peux utiliser le globe 3D en attendant.");return}
  say("Bienvenue dans l’explorateur ! Zoome avec deux doigts pour voir les villes, les rues et même les maisons. Touche un monument pour écouter son histoire.");
  loadScript("carte/maplibre-gl.js").then(()=>fetch("https://tiles.openfreemap.org/styles/liberty").then(r=>r.json())).then(st=>expRun(st,start)).catch(e=>{console.error(e);const m=$("#exm");if(m)m.innerHTML="😕 La carte n’a pas pu se charger. Vérifie internet et réessaie."});
}
function expRun(st,start){
  const ML=maplibregl,el=$("#exmap");if(!el)return;
  // noms en français partout
  for(const l of st.layers){if(l.layout&&l.layout["text-field"])l.layout["text-field"]=["coalesce",["get","name:fr"],["get","name:latin"],["get","name"]]}
  st.sources.sat=EXP_SAT;st.sources.dem=EXP_DEM;
  const bgIdx=st.layers.findIndex(l=>l.type!=="background");
  st.layers.splice(bgIdx,0,{id:"sat",type:"raster",source:"sat",paint:{"raster-fade-duration":200}});
  st.projection={type:"globe"};
  st.sky={"sky-color":"#0b1d4a","horizon-color":"#7cc4ff","fog-color":"#cfe8ff","sky-horizon-blend":.6,"horizon-fog-blend":.6,"fog-ground-blend":.3,"atmosphere-blend":["interpolate",["linear"],["zoom"],0,1,5,1,8,0]};
  const map=new ML.Map({container:el,style:st,center:[start.lon,start.lat],zoom:start.z,maxPitch:75,attributionControl:{compact:true},renderWorldCopies:false,dragRotate:true,touchPitch:true});
  let sat=true,wik=true,mon=true,tour=null,wmk=[],wseq=0,mmk=[];
  const fills=()=>map.getStyle().layers.filter(l=>l.type==="fill"&&l.id!=="sat").map(l=>l.id);
  const applyMode=()=>{map.setLayoutProperty("sat","visibility",sat?"visible":"none");for(const id of fills())map.setLayoutProperty(id,"visibility",sat?"none":"visible");
    const b=map.getStyle().layers.find(l=>l.type==="fill-extrusion");if(b)map.setLayoutProperty(b.id,"visibility",(!sat||map.getPitch()>20)?"visible":"none")};
  map.on("load",()=>{$("#exm").hidden=true;applyMode();addMonu();if(start.z>=12)wikiLoad()});
  map.on("error",e=>console.warn("carte",e&&e.error&&e.error.message));
  // ---- Merveilles (monuments racontés) ----
  function addMonu(){mmk.forEach(m=>m.remove());mmk=[];if(!mon)return;
    MONU.forEach((m,i)=>{const d=document.createElement("button");d.className="exmk";d.innerHTML=`<span class="em">${m[0]}</span><b>${esc(m[1])}</b>`;d.onclick=e=>{e.stopPropagation();showMonu(i)};
      mmk.push(new ML.Marker({element:d,anchor:"bottom"}).setLngLat([m[2],m[3]]).addTo(map))});lbl()}
  const lbl=()=>{el.classList.toggle("exlab",map.getZoom()>=5);el.classList.toggle("exsmall",map.getZoom()<2.6)};map.on("zoom",lbl);
  function card(html,txt){const k=$("#exk");k.hidden=false;k.innerHTML=`<button class="glx" aria-label="Fermer">✕</button>`+html;k.querySelector(".glx").onclick=()=>{k.hidden=true;tour=null};if(txt){const b=k.querySelector("#esay");if(b)b.onclick=()=>say(txt)}}
  function showMonu(i,fly=true){const m=MONU[i];if(fly)map.flyTo({center:[m[2],m[3]],zoom:16.2,pitch:55,bearing:-20,duration:4500,essential:true});
    const nx=tour?`<button class="btn" id="enx">Merveille suivante ➡️</button>`:"";
    card(`<div class="glkh"><span class="em">${m[0]}</span><b>${esc(m[1])}</b></div><p><small style="color:#5a6690;font-weight:800">${esc(m[5])} · ${esc((MONDE&&Object.values(MONDE).length)?CONTN[m[4]]||"":"")}</small><br>${esc(m[6])}</p><div id="ewk"></div><div class="row"><button class="btn alt" id="esay">🔊 Écouter</button>${nx}</div>`,m[1]+". "+m[6]);
    say(m[1]+". "+m[6]);if($("#enx"))$("#enx").onclick=()=>{tour.i=(tour.i+1)%tour.l.length;showMonu(tour.l[tour.i])};
    if(!pass2.has(m[1])){pass2.add(m[1]);addStar()}
    wikiSum(m[1].replace(/^(Le |La |Les |L’)/,"")).then(w=>{if(w&&w.thumbnail&&$("#ewk")&&w.type!=="disambiguation")$("#ewk").innerHTML=`<img class="exthumb" src="${w.thumbnail.source}" alt="">`}).catch(()=>{})}
  const pass2=new Set();
  // ---- Histoires autour (Wikipédia) ----
  async function wikiLoad(){wmk.forEach(m=>m.remove());wmk=[];if(!wik||map.getZoom()<12.5)return;const seq=++wseq,c=map.getCenter();
    try{const L=await wikiNear(c.lat,c.lng,map.getZoom()>15?2000:6000,map.getZoom()>15?30:20);if(seq!==wseq)return;
      L.forEach(a=>{if(MONU.some(m=>Math.abs(m[3]-a.lat)<.002&&Math.abs(m[2]-a.lon)<.002))return;const d=document.createElement("button");d.className="exwk";d.innerHTML=`<span class="em">📖</span><b>${esc(a.title)}</b>`;
        d.onclick=e=>{e.stopPropagation();showWiki(a.title,a.lat,a.lon)};wmk.push(new ML.Marker({element:d,anchor:"bottom"}).setLngLat([a.lon,a.lat]).addTo(map))})}catch(e){}}
  let wt=0;map.on("moveend",()=>{clearTimeout(wt);wt=setTimeout(wikiLoad,600)});
  async function showWiki(t,lat,lon,label){card(`<div class="glkh"><span class="em">📖</span><b>${esc(label||t)}</b></div><p>Je cherche son histoire…</p>`);
    try{const w=await wikiSum(t);if(!w)throw 0;const ex=firstSent(w.extract,3);
      card(`<div class="glkh"><span class="em">📖</span><b>${esc(label||w.title)}</b></div>${w.thumbnail?`<img class="exthumb" src="${w.thumbnail.source}" alt="">`:""}<p>${esc(ex)}</p><div class="row"><button class="btn alt" id="esay">🔊 Écouter</button></div><small class="excred">Texte : Wikipédia</small>`,(label||w.title)+". "+ex);say((label||w.title)+". "+ex)}
    catch(e){placeCard(label||t,lat,lon)}}
  async function placeCard(nm,lat,lon){try{const parts=await whereAmI(lat,lon,14);const t=nm+". "+parts.map(p=>p[1]+" : "+p[0]).join(". ");
      card(`<div class="glkh"><span class="em">📍</span><b>${esc(nm)}</b></div><div class="facts" style="margin:6px 0 10px">${parts.map(p=>`<div class="fact"><div><b>${p[1]}</b><span>${esc(p[0])}</span></div></div>`).join("")}</div><div class="row"><button class="btn alt" id="esay">🔊 Écouter</button></div>`,t);say(t)}
    catch(e){card(`<div class="glkh"><span class="em">📍</span><b>${esc(nm)}</b></div><p>Je n’ai pas trouvé d’histoire pour cet endroit.</p>`)}}
  // ---- Toucher la carte : nom du lieu, quartier, ville ----
  map.on("click",async e=>{if(tour)tour=null;const fs=map.queryRenderedFeatures(e.point).filter(f=>f.properties&&(f.properties["name:fr"]||f.properties.name));
    const f=fs.find(f=>f.layer.type==="symbol")||fs[0];
    if(f){const nm=f.properties["name:fr"]||f.properties.name,cl=TYPE_FR[f.properties.subclass]||TYPE_FR[f.properties.class]||"";
      const isPlace=f.sourceLayer==="place";card(`<div class="glkh"><span class="em">📍</span><b>${esc(nm)}</b></div><p>${cl?`<small style="color:#5a6690;font-weight:800">${cl}</small><br>`:""}Je cherche son histoire…</p>`);say(nm+(cl?". "+cl:""));
      try{const L=await wikiNear(e.lngLat.lat,e.lngLat.lng,isPlace?10000:500,8),n=gnorm(nm);const a=L.find(x=>gnorm(x.title).includes(n)||n.includes(gnorm(x.title)))||(!isPlace&&L[0]&&L[0].dist<120?L[0]:null);
        if(a)return showWiki(a.title,a.lat,a.lon,nm);placeCard(nm,e.lngLat.lat,e.lngLat.lng)}catch(err){}
      return}
    // pas de nom : on dit où l'on est
    card(`<div class="glkh"><span class="em">📍</span><b>Où suis-je ?</b></div><p>Je regarde…</p>`);
    try{const parts=await whereAmI(e.lngLat.lat,e.lngLat.lng,map.getZoom()>14?17:map.getZoom()>9?12:8);
      if(!parts.length){card(`<div class="glkh"><span class="em">🌊</span><b>Ici, c’est l’eau !</b></div><p>Il n’y a pas de ville ici : c’est la mer ou un lac.</p>`);say("Ici, c’est l’eau ! Il n’y a pas de ville.");return}
      const t=parts.map(p=>p[1]+" : "+p[0]).join(". ");card(`<div class="glkh"><span class="em">📍</span><b>Tu es ici</b></div><div class="facts" style="margin:6px 0 10px">${parts.map(p=>`<div class="fact"><div><b>${p[1]}</b><span>${esc(p[0])}</span></div></div>`).join("")}</div><div class="row"><button class="btn alt" id="esay">🔊 Écouter</button></div>`,t);say(t)}
    catch(err){card(`<div class="glkh"><span class="em">📍</span><b>Où suis-je ?</b></div><p>Je n’ai pas réussi à trouver le nom de cet endroit.</p>`)}});
  // ---- Recherche ----
  const inp=$("#exs"),res=$("#exr");let st2=0;
  inp.oninput=()=>{clearTimeout(st2);const q=inp.value.trim();if(q.length<2){res.innerHTML="";return}
    const qn=gnorm(q),loc=MONU.map((m,i)=>({m,i})).filter(x=>gnorm(x.m[1]).includes(qn)).slice(0,3);
    const draw=(ext)=>{res.innerHTML=loc.map(x=>`<button data-m="${x.i}"><span class="em">${x.m[0]}</span><b>${esc(x.m[1])}</b><small>merveille</small></button>`).join("")+ext.map((r,i)=>`<button data-r="${i}"><span class="em">📍</span><b>${esc(r.name||r.display_name.split(",")[0])}</b><small>${esc(r.display_name.split(",").slice(1,3).join(","))}</small></button>`).join("")||"<p>Je cherche…</p>";
      res.querySelectorAll("button").forEach(b=>b.onclick=()=>{res.innerHTML="";inp.value="";inp.blur();if(b.dataset.m)return showMonu(+b.dataset.m);const r=ext[+b.dataset.r],bb=r.boundingbox.map(Number);
        map.fitBounds([[bb[2],bb[0]],[bb[3],bb[1]]],{padding:40,maxZoom:17,duration:4000});const nm=r.name||r.display_name.split(",")[0];say("On part à "+nm+" !");setTimeout(async()=>{const t=await wikiFind(nm,+r.lat,+r.lon);if(t)showWiki(t,+r.lat,+r.lon,nm);else placeCard(nm,+r.lat,+r.lon)},4200)})};
    draw([]);st2=setTimeout(async()=>{try{const L=await (await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=jsonv2&limit=6&accept-language=fr`)).json();if(inp.value.trim()===q)draw(L)}catch(e){}},700)};
  // ---- Boutons ----
  $("#ezin").onclick=()=>map.zoomIn();$("#ezout").onclick=()=>map.zoomOut();$("#enord").onclick=()=>map.easeTo({bearing:0,pitch:0});
  $("#emode").onclick=e=>{sat=!sat;e.currentTarget.innerHTML=sat?'<span class="em">🛰️</span>Satellite':'<span class="em">🗺️</span>Plan';applyMode();say(sat?"Vue satellite : les vraies photos de la Terre.":"Vue plan : les rues et les bâtiments dessinés.")};
  $("#e3d").onclick=e=>{const on=map.getPitch()<20;map.easeTo({pitch:on?60:0,duration:1200});e.currentTarget.classList.toggle("on",on);setTimeout(applyMode,1300);if(on)say("Vue en 3D : penche la tête et regarde les bâtiments !")};
  $("#erel").onclick=e=>{const on=!map.getTerrain();try{map.setTerrain(on?{source:"dem",exaggeration:1.4}:null)}catch(x){}e.currentTarget.classList.toggle("on",on);if(on){map.easeTo({pitch:60,duration:1200});say("Le relief est allumé : regarde les montagnes en 3D !")}};
  $("#emon").onclick=e=>{mon=!mon;e.currentTarget.classList.toggle("on",mon);addMonu()};
  $("#ewik").onclick=e=>{wik=!wik;e.currentTarget.classList.toggle("on",wik);wikiLoad();if(wik&&map.getZoom()<12.5)say("Zoome sur une ville pour voir les histoires autour de toi.")};
  $("#esur").onclick=()=>{const i=Math.floor(Math.random()*MONU.length);map.flyTo({center:[MONU[i][2],MONU[i][3]],zoom:3,duration:1500});setTimeout(()=>showMonu(i),1600)};
  $("#etour").onclick=()=>{const k=$("#exk");k.hidden=false;
    k.innerHTML=`<button class="glx">✕</button><div class="glkh"><span class="em">🎒</span><b>Visite des merveilles</b></div><p>Choisis où partir :</p><div class="row">${Object.entries({af:"🌍 Afrique",eu:"🏰 Europe",as:"🕌 Asie",na:"🗽 Amérique du Nord",sa:"🏔️ Amérique du Sud",oc:"🐨 Océanie",fr:"🗼 Paris"}).map(([c,n])=>`<button class="btn alt" data-c="${c}">${n}</button>`).join("")}</div>`;
    k.querySelector(".glx").onclick=()=>{k.hidden=true};
    k.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const c=b.dataset.c,l=MONU.map((m,i)=>({m,i})).filter(x=>c==="fr"?Math.abs(x.m[2]-2.33)<.25&&Math.abs(x.m[3]-48.86)<.15:x.m[4]===c).map(x=>x.i);tour={l,i:0};say("C’est parti pour la visite !");showMonu(l[0])})};
  map.addControl(new ML.ScaleControl({unit:"metric"}),"bottom-left");
}
/* ===================== PLANÈTES EN 3D ===================== */
const PLA_TEX={"Le Soleil":"soleil","Mercure":"mercure","Vénus":"venus","La Terre":null,"Mars":"mars","Jupiter":"jupiter","Saturne":"saturne","Uranus":"uranus","Neptune":"neptune","La Lune":"lune"};
function planet3D(box,tex,opt={}){
  return loadScript("three-lite.js").then(()=>{const T=T3;if(!box.isConnected)return;
    const W=box.clientWidth,H=box.clientHeight,ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.setSize(W,H);box.appendChild(ren.domElement);
    const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,W/H,.1,100);cam.position.z=opt.rings?6.2:4.2;
    const tl=new T.TextureLoader(),map=tl.load(tex);map.colorSpace=T.SRGBColorSpace;
    const sun=opt.sun,mat=sun?new T.MeshBasicMaterial({map}):new T.MeshPhongMaterial({map,shininess:6});
    const g=new T.Group(),ball=new T.Mesh(new T.SphereGeometry(1,96,64),mat);g.add(ball);
    if(opt.rings){const rg=new T.RingGeometry(1.25,2.3,128,1),pos=rg.attributes.position,uv=rg.attributes.uv,v=new T.Vector3();
      for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);uv.setXY(i,(v.length()-1.25)/1.05,.5)}
      const rt=tl.load("planetes/anneaux.png"),ring=new T.Mesh(rg,new T.MeshBasicMaterial({map:rt,side:T.DoubleSide,transparent:true}));ring.rotation.x=-Math.PI/2+.0;g.add(ring)}
    if(sun){const glow=new T.Mesh(new T.SphereGeometry(1.18,64,48),new T.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:.25,side:T.BackSide,blending:T.AdditiveBlending}));g.add(glow)}
    g.rotation.x=opt.tilt||.35;sc.add(g);sc.add(new T.AmbientLight(0xffffff,sun?1:.35));const L=new T.DirectionalLight(0xffffff,2.6);L.position.set(-4,2,4);sc.add(L);
    let rx=0,ry=0,drag=null,spin=.004,alive=true,z0=cam.position.z;
    const c=ren.domElement;c.style.touchAction="none";
    c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];spin=0};
    c.onpointermove=e=>{if(!drag)return;ball.rotation.y+=(e.clientX-drag[0])*.01;g.rotation.x=Math.max(-1.2,Math.min(1.2,g.rotation.x+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY]};
    c.onpointerup=c.onpointercancel=()=>{drag=null;spin=.004};
    c.onwheel=e=>{e.preventDefault();cam.position.z=Math.max(z0*.55,Math.min(z0*1.6,cam.position.z*Math.pow(1.001,e.deltaY)))};
    const loop=()=>{if(!box.isConnected){ren.dispose();return}ball.rotation.y+=spin;ren.render(sc,cam);requestAnimationFrame(loop)};loop()}).catch(()=>{});
}

/*EXPLORER-END*/
