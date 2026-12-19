/*GLOBE-START*/
/* ===================== LE GLOBE 3D — voyage virtuel ===================== */
const GL_OCEANS=[
 ["Océan Atlantique",-35,15,"L’océan Atlantique sépare l’Europe et l’Afrique de l’Amérique. Autrefois, les grands voiliers mettaient des semaines pour le traverser !",1],
 ["Océan Atlantique",-30,-25,"L’océan Atlantique est le deuxième plus grand océan du monde.",1],
 ["Océan Pacifique",-150,5,"Le Pacifique est le plus grand océan de la Terre : tous les continents pourraient y tenir ! On y trouve des milliers d’îles.",1],
 ["Océan Pacifique",165,15,"Dans l’océan Pacifique se trouve l’endroit le plus profond du monde : la fosse des Mariannes, plus de 10 kilomètres de profondeur !",1],
 ["Océan Indien",78,-18,"L’océan Indien est chaud. Il baigne l’Afrique, l’Inde et l’Australie. Les tortues de mer y pondent leurs œufs sur les plages.",1],
 ["Océan Arctique",0,84,"L’océan Arctique, tout en haut de la Terre, est couvert de glace. C’est la maison des ours polaires et des phoques.",1],
 ["Océan Austral",30,-62,"L’océan Austral entoure l’Antarctique. L’eau y est glacée et les manchots y pêchent des poissons.",1],
 ["Mer Méditerranée",18,35,"La Méditerranée est une mer presque fermée entre l’Europe et l’Afrique. Son eau est bleue et salée, et il y fait souvent beau.",0],
 ["Mer Rouge",38,20,"La mer Rouge est très chaude et pleine de coraux de toutes les couleurs et de poissons magnifiques.",0],
 ["Mer Noire",34,43.3,"La mer Noire est entourée par six pays, dont la Turquie et l’Ukraine.",0],
 ["Mer des Caraïbes",-75,14.5,"La mer des Caraïbes a une eau turquoise et des plages de sable blanc. C’était le pays des pirates !",0],
 ["Mer du Nord",3,56,"La mer du Nord est froide et il y a souvent du vent. Beaucoup d’éoliennes y tournent pour faire de l’électricité.",0],
 ["Golfe de Guinée",3,1.5,"Le golfe de Guinée est un grand creux de l’océan Atlantique, le long de la côte de l’Afrique de l’Ouest.",0],
 ["Mer de Chine",114,13,"La mer de Chine du Sud est l’une des mers où passent le plus de bateaux au monde.",0],
 ["La Manche",-1.5,50.1,"La Manche sépare la France de l’Angleterre. Un tunnel passe même sous la mer pour que les trains la traversent !",0],
 ["Mer Baltique",19.5,58,"La mer Baltique est peu salée. L’hiver, elle gèle parfois près des côtes.",0],
 ["Golfe du Mexique",-90,25,"Le golfe du Mexique est une mer chaude où naissent parfois de grosses tempêtes appelées ouragans.",0],
 ["Mer d’Arabie",64,15,"La mer d’Arabie se trouve entre l’Inde et la péninsule Arabique.",0],
 ["Mer de Tasman",160,-38,"La mer de Tasman sépare l’Australie de la Nouvelle-Zélande.",0]
];
const GL_RIVERS=[
 ["Le Nil",[[33,-0.5],[32.6,1.5],[31.6,4.8],[31.7,9.5],[32.5,15.6],[33.9,17.7],[31.3,21.8],[32.9,24.1],[32.6,25.7],[31.2,27.2],[31.2,30],[31,31.5]],"Le Nil est le plus long fleuve d’Afrique : plus de 6 600 kilomètres ! Les anciens Égyptiens ont construit les pyramides tout près de ses rives."],
 ["L’Amazone",[[-73,-15],[-74,-10],[-73.3,-4],[-70,-4.2],[-65,-3.5],[-60,-3.1],[-55,-2.3],[-52,-1.5],[-50,-0.2]],"L’Amazone est le fleuve qui transporte le plus d’eau au monde. Il traverse la grande forêt d’Amazonie, où vivent des dauphins roses !"],
 ["Le Mississippi",[[-95.2,47.2],[-93.2,45],[-91,43],[-91,40],[-90.2,38.6],[-89.5,36.5],[-90.5,34],[-91.2,31.5],[-90.1,29.9],[-89.3,29.1]],"Le Mississippi est le grand fleuve des États-Unis. Autrefois, de grands bateaux à roue le remontaient."],
 ["Le Yangzi Jiang",[[91,33],[97,33],[100,28],[103,26.5],[104.6,28.7],[106.5,29.6],[111.3,30.7],[114.3,30.6],[117,31],[119,32.2],[121.8,31.4]],"Le Yangzi Jiang, aussi appelé fleuve Bleu, est le plus long fleuve d’Asie. Il traverse toute la Chine."],
 ["Le Niger",[[-10.5,9],[-8,12.5],[-4.2,14.5],[-3,16.8],[0,16.3],[2.1,13.5],[4,11],[6,8],[6.4,5]],"Le Niger traverse le Mali, le Niger et le Nigeria. Il fait une grande boucle au bord du désert du Sahara."],
 ["Le fleuve Sénégal",[[-11.4,14.5],[-12.3,15.3],[-13.3,16.1],[-14.5,16.6],[-15.8,16.5],[-16.5,16]],"Le fleuve Sénégal sépare le Sénégal et la Mauritanie. Ses eaux aident les gens à cultiver le riz et à pêcher."],
 ["Le Congo",[[27.5,-11.5],[26,-6],[25.5,0.5],[23,1.5],[19,2],[17.7,0],[16,-2.5],[15.3,-4.3],[13.5,-5.8],[12.3,-6]],"Le fleuve Congo est très profond et traverse une immense forêt tropicale où vivent les gorilles."],
 ["Le Danube",[[8.2,48],[10.9,48.7],[13.4,48.5],[16.4,48.2],[19,47.5],[18.9,45.5],[20.5,44.8],[22.6,44.5],[25,43.7],[27.9,44.2],[28.2,45.4],[29.6,45.2]],"Le Danube traverse dix pays d’Europe, plus que n’importe quel autre fleuve !"],
 ["La Seine",[[4.7,47.7],[4,48.3],[3,48.4],[2.35,48.85],[1.5,49.1],[1,49.4],[0.1,49.45]],"La Seine traverse Paris, sous de très beaux ponts, avant de rejoindre la mer à côté du Havre."],
 ["La Loire",[[4.2,44.8],[4,46],[3.1,47],[2.4,47.6],[1.3,47.4],[0,47.25],[-1.5,47.2],[-2.2,47.3]],"La Loire est le plus long fleuve de France. On y trouve de magnifiques châteaux, comme Chambord."],
 ["La Volga",[[33,57],[37,57.5],[40,57.7],[44,56.3],[48,55.8],[49.1,53.2],[46,51.5],[44.5,48.7],[47,46.8],[48,46.3]],"La Volga est le plus long fleuve d’Europe. Elle coule en Russie jusqu’à la mer Caspienne."],
 ["Le Gange",[[79,31],[78.2,29.9],[80.3,26.4],[82,25.3],[85,25.6],[87.5,25],[88.6,24],[89.5,22.5]],"Le Gange est un fleuve sacré en Inde. Des millions de personnes viennent s’y baigner."],
 ["Le Mékong",[[94,33],[98.5,29],[100,22],[102.5,18],[105.8,15],[105.9,11.5],[106.6,10]],"Le Mékong traverse six pays d’Asie. Sur ses rives, il y a des marchés flottants sur des bateaux !"],
 ["Le Rhin",[[9.5,46.6],[9.5,47.5],[8.2,47.6],[7.6,47.6],[7.8,48.6],[8.4,49.5],[7.6,50.3],[6.9,51],[6.2,51.8],[4.1,51.95]],"Le Rhin sépare la France et l’Allemagne. Beaucoup de péniches y transportent des marchandises."]
];
const GL_ZONES=[
 ["🌳","L’Amazonie","forest",-62,-5,13,"L’Amazonie est la plus grande forêt tropicale du monde. Elle produit beaucoup d’oxygène, c’est le poumon de la Terre ! On y trouve des jaguars, des perroquets et des singes."],
 ["🌳","La forêt du Congo","forest",22,-1,7,"La forêt du bassin du Congo est la deuxième plus grande forêt tropicale. Les gorilles et les éléphants de forêt y vivent."],
 ["🌲","La taïga","forest",100,61,16,"La taïga est une immense forêt de sapins en Russie. L’hiver, il fait très froid et tout est couvert de neige. Les ours et les loups y vivent."],
 ["🌲","La forêt du Canada","forest",-100,55,11,"Le Canada est couvert de grandes forêts de sapins et d’érables. La feuille d’érable est sur son drapeau !"],
 ["🌴","La forêt de Bornéo","forest",114,1,5,"Sur l’île de Bornéo, la forêt tropicale abrite les orangs-outans, de grands singes roux très intelligents."],
 ["🏜️","Le Sahara","desert",8,23,13,"Le Sahara est le plus grand désert chaud du monde. Il y a des dunes de sable immenses, et les chameaux peuvent marcher des jours sans boire."],
 ["🏜️","Le désert de Gobi","desert",105,43,7,"Le désert de Gobi, en Mongolie et en Chine, est très froid l’hiver. On y a trouvé beaucoup d’os de dinosaures !"],
 ["🏜️","Le désert d’Australie","desert",130,-25,9,"Le centre de l’Australie est un grand désert rouge. On y trouve Uluru, un énorme rocher sacré."],
 ["🧊","La banquise","ice",0,90,17,"La banquise, c’est de l’eau de mer gelée. Au pôle Nord, l’ours polaire marche dessus pour chasser."]
];
const GL_PLACES=[
 ["🏔️","Le mont Everest","mountain",86.9,28,"Le mont Everest, dans l’Himalaya, est la plus haute montagne du monde : 8 849 mètres !"],
 ["🏔️","Le mont Blanc","mountain",6.9,45.8,"Le mont Blanc, dans les Alpes, est la plus haute montagne de France. Son sommet est toujours couvert de neige."],
 ["🗻","Le Kilimandjaro","mountain",37.4,-3.1,"Le Kilimandjaro, en Tanzanie, est la plus haute montagne d’Afrique. C’est un ancien volcan avec de la neige au sommet."],
 ["⛰️","La cordillère des Andes","mountain",-69,-20,"Les Andes sont la plus longue chaîne de montagnes du monde. Les lamas et les condors y vivent."],
 ["⛰️","Les montagnes Rocheuses","mountain",-110,45,"Les Rocheuses traversent le Canada et les États-Unis. Les ours bruns et les aigles y vivent."],
 ["🌋","Le volcan Etna","mountain",15,37.75,"L’Etna, en Italie, est un volcan qui crache souvent de la lave rouge."],
 ["🦁","Les lions de la savane","animal",35,-2.5,"Dans la savane d’Afrique de l’Est vivent les lions, les zèbres et les girafes."],
 ["🦒","Les girafes","animal",24,-19,"Les girafes sont les animaux les plus grands du monde. Elles mangent les feuilles en haut des arbres."],
 ["🐘","Les éléphants","animal",20,-12,"L’éléphant d’Afrique est le plus gros animal sur la terre ferme. Il a de grandes oreilles et une trompe."],
 ["🦘","Le kangourou","animal",140,-28,"Le kangourou vit en Australie. Il saute très loin et porte son bébé dans une poche !"],
 ["🐨","Le koala","animal",148,-32,"Le koala vit dans les arbres en Australie et mange des feuilles d’eucalyptus. Il dort presque toute la journée."],
 ["🐼","Le panda","animal",103,31,"Le panda géant vit dans les montagnes de Chine et mange du bambou toute la journée."],
 ["🐅","Le tigre","animal",80,22,"Le tigre vit en Inde. C’est le plus grand des félins, avec de belles rayures."],
 ["🐻‍❄️","L’ours polaire","animal",-45,76,"L’ours polaire vit sur la glace de l’Arctique. Sa fourrure blanche le cache dans la neige."],
 ["🐧","Les manchots","animal",10,-75,"En Antarctique, les manchots empereurs vivent par milliers, serrés les uns contre les autres pour avoir chaud."],
 ["🦜","Les perroquets","animal",-58,-8,"Dans la forêt d’Amazonie vivent des perroquets de toutes les couleurs, comme le ara."],
 ["🐫","Le chameau","animal",3,20,"Dans le Sahara, le dromadaire porte les voyageurs et les marchandises. Il garde des réserves dans sa bosse."],
 ["🦅","L’aigle","animal",-100,42,"Le pygargue à tête blanche est le symbole des États-Unis."],
 ["🐊","Le crocodile","animal",31,8,"Les crocodiles du Nil se cachent dans l’eau, seuls leurs yeux dépassent !"],
 ["🗼","La tour Eiffel","wonder",2.29,48.86,"La tour Eiffel, à Paris, mesure 330 mètres. Elle a été construite en 1889 et brille la nuit !"],
 ["🏛️","Les pyramides d’Égypte","wonder",31.13,29.98,"Les pyramides de Gizeh ont plus de 4 500 ans ! Ce sont les tombeaux des pharaons."],
 ["🏯","La Grande Muraille de Chine","wonder",116.5,40.4,"La Grande Muraille de Chine est si longue qu’il faudrait des mois pour la parcourir à pied."],
 ["🗽","La statue de la Liberté","wonder",-74,40.7,"La statue de la Liberté, à New York, a été offerte par la France aux États-Unis."],
 ["🕌","Le Taj Mahal","wonder",78,27.2,"Le Taj Mahal, en Inde, est un palais de marbre blanc construit par amour."],
 ["🏛️","Le Colisée","wonder",12.49,41.89,"Le Colisée, à Rome, est un immense stade construit il y a 2 000 ans."],
 ["🗿","Les statues de l’île de Pâques","wonder",-109.4,-27.1,"Sur l’île de Pâques, au milieu du Pacifique, des centaines de statues géantes regardent l’horizon."],
 ["🏰","Le château de Chambord","wonder",1.52,47.62,"Chambord est un grand château de la Loire avec un escalier magique à double hélice."],
 ["🕌","La grande mosquée de Djenné","wonder",-4.55,13.9,"La grande mosquée de Djenné, au Mali, est le plus grand bâtiment du monde construit en terre crue."],
 ["🏖️","Le lac Rose","wonder",-17.23,14.84,"Le lac Rose, près de Dakar, au Sénégal, a une eau toute rose grâce à une petite algue."],
 ["🕌","La Kaaba de La Mecque","wonder",39.83,21.42,"La Mecque, en Arabie saoudite, est la ville sainte de l’islam. Des millions de pèlerins y viennent chaque année."],
 ["🏝️","Les îles de Polynésie","wonder",-149.5,-17.6,"En Polynésie, il y a des îles avec des lagons turquoise, au milieu du Pacifique."],
 ["🐋","Les baleines","sea",-30,-40,"Les baleines sont les plus grands animaux du monde. Elles chantent sous l’eau pour se parler !"],
 ["🐬","Les dauphins","sea",-20,30,"Les dauphins sont très intelligents. Ils sautent hors de l’eau et jouent ensemble."],
 ["🐢","Les tortues de mer","sea",60,-10,"Les tortues de mer nagent des milliers de kilomètres et reviennent pondre sur la plage où elles sont nées."],
 ["🦈","Le requin","sea",-140,-20,"Le requin a plusieurs rangées de dents qui repoussent quand il en perd !"],
 ["🐙","La pieuvre","sea",150,20,"La pieuvre a huit bras et peut changer de couleur pour se cacher."],
 ["🐠","Les poissons des coraux","sea",147,-18,"La Grande Barrière de corail, en Australie, est si grande qu’on la voit depuis l’espace !"]
];
const GL_SHIPS=[
 ["🚢",[[-5.5,36],[-20,33],[-45,36],[-72,40.2]],"Ce grand paquebot traverse l’océan Atlantique, de l’Europe jusqu’à New York."],
 ["⛵",[[-0.3,49.6],[-6,47],[-11,40],[-14,28],[-17.7,14.7]],"Ce voilier part du Havre, en France, et descend jusqu’à Dakar, au Sénégal, poussé par le vent."],
 ["🛳️",[[44,12.5],[60,12],[80,6],[95,6],[103.8,1.3]],"Ce bateau traverse l’océan Indien de l’Arabie jusqu’à Singapour."],
 ["🚢",[[139.8,35],[170,38],[-160,35],[-123,37.7]],"Ce porte-conteneurs traverse le Pacifique, du Japon jusqu’en Amérique, avec des milliers de boîtes remplies de jouets et d’objets."],
 ["⛴️",[[5.3,43.3],[6.5,41.5],[8.5,39],[10.2,36.9]],"Ce ferry traverse la Méditerranée de Marseille jusqu’en Tunisie."],
 ["⛵",[[18.4,-34],[10,-20],[0,-5],[-15,5]],"Ce voilier remonte l’Atlantique depuis le cap de Bonne-Espérance, tout au sud de l’Afrique."],
 ["🚤",[[-80,25.5],[-77,23],[-73,19],[-66,18.2]],"Ce bateau rapide fait le tour des îles des Caraïbes."]
];
const GL_CONTCOL={af:"#f7b267",eu:"#7fb7ff",as:"#ff8f8f",na:"#b892ff",sa:"#6fd39b",oc:"#ff9fd6",an:"#f2f7ff","":"#cfd8e3"};
const GL_CONTN={af:"Afrique",eu:"Europe",as:"Asie",na:"Amérique du Nord",sa:"Amérique du Sud",oc:"Océanie",an:"Antarctique"};
const gnorm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g," ").replace(/^(le |la |les |l |mer |ocean |)/,"").trim();
let GLB=null,GL_GOTO=null;
function loadScript(src){return new Promise((ok,ko)=>{if(document.querySelector(`script[data-src="${src}"]`))return ok();const s=document.createElement("script");s.src=src;s.dataset.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
function glPrep(){
  if(GLB)return GLB;
  const f110=G3.feature(GEO110,GEO110.objects.countries).features,f50=G3.feature(GEO50,GEO50.objects.countries).features;
  const meta=f=>{const n=GNAMES[f.id]||GNAMES[f.properties.name]||[f.properties.name,"",""];f.a2=n[1];f.ct=n[2];f.k=n[1]==="gb"?"uk":n[1];f.fr=(MONDE[n[1]]&&MONDE[n[1]].n)||n[0];return f};
  f110.forEach(meta);f50.forEach(meta);
  f50.forEach(f=>{f.ar=G3.geoArea(f);const g=f.geometry;if(g&&g.type==="MultiPolygon"){let best=null,ba=-1;for(const p of g.coordinates){const a=G3.geoArea({type:"Polygon",coordinates:p});if(a>ba){ba=a;best=p}}f.c=G3.geoCentroid({type:"Polygon",coordinates:best})}else f.c=G3.geoCentroid(f)});
  const zones=GL_ZONES.map(z=>({z,g:G3.geoCircle().center([z[3],z[4]]).radius(z[5])()}));
  const idx=[];
  f50.forEach(f=>{if(f.fr)idx.push({n:f.fr,t:"pays",lon:f.c[0],lat:f.c[1],f})});
  GL_OCEANS.forEach(o=>{if(!idx.some(x=>x.n===o[0]))idx.push({n:o[0],t:"mer",lon:o[1],lat:o[2],o})});
  GL_RIVERS.forEach(r=>{const m=r[1][Math.floor(r[1].length/2)];idx.push({n:r[0],t:"fleuve",lon:m[0],lat:m[1],r})});
  GL_ZONES.forEach(z=>idx.push({n:z[1],t:z[2]==="desert"?"désert":z[2]==="ice"?"glace":"forêt",lon:z[3],lat:z[4],p:z}));
  MONU.forEach(m=>idx.push({n:m[1],t:m[5].toLowerCase(),lon:m[2],lat:m[3],m}));
  VILLES.forEach(v=>idx.push({n:v[0],t:v[3]===1?"capitale":"ville",lon:v[1],lat:v[2],v}));
  GL_PLACES.forEach(p=>idx.push({n:p[1],t:{mountain:"montagne",animal:"animal",wonder:"merveille",sea:"mer"}[p[2]],lon:p[3],lat:p[4],p}));
  return GLB={f110,f50,zones,idx,grat:G3.geoGraticule10(),imgs:{}};
}
function glImg(ch){const g=GLB.imgs;if(g[ch])return g[ch];const e=EMO[ch]||EMO[ch.replace(/️/g,"")]||EMO[ch+"️"];const im=new Image();
  if(e)im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 ${e[1]} ${e[2]}">${e[0]}</svg>`);return g[ch]=im}
function getPass(){try{return new Set(JSON.parse(localStorage.getItem("uy_pass")||"[]"))}catch(e){return new Set()}}
function savePass(s){try{localStorage.setItem("uy_pass",JSON.stringify([...s]))}catch(e){}}

function globe(){
  if(window.AndroidApp||window.AndroidTTS){GL_GOTO=null;monde();return}
  title("Le globe terrestre");
  view.innerHTML=`<div class="glwrap" id="glw"><canvas id="glg"></canvas><canvas id="glc" aria-label="Globe terrestre en 3D"></canvas>
   <div class="glsearch"><span class="em">🔍</span><input id="gls" type="search" placeholder="Cherche un pays, une mer, un fleuve…" autocomplete="off"><div id="glr" class="glres"></div></div>
   <div class="glzoom"><button id="zin" aria-label="Zoomer">＋</button><button id="zout" aria-label="Dézoomer">－</button><button id="zrot" aria-label="Tourner tout seul" class="on">🔄</button></div>
   <div class="glcard" id="glk" hidden></div><div class="glhint" id="glh">👆 Fais tourner la Terre avec ton doigt, puis touche un pays !</div></div>
   <div class="glbar"><button class="glchip on mode" id="glmode"><span class="em">🛰️</span>Vue satellite</button><button class="glchip on" data-l="cl"><span class="em">☁️</span>Nuages</button>${[["oc","🌊","Océans"],["ri","🏞️","Fleuves"],["fo","🌳","Forêts et déserts"],["mo","🏔️","Montagnes"],["an","🦁","Animaux"],["wo","🏛️","Merveilles"],["sh","⛵","Bateaux"],["nm","🗺️","Noms des pays"]].map(x=>`<button class="glchip on" data-l="${x[0]}"><span class="em">${x[1]}</span>${x[2]}</button>`).join("")}</div>
   <button class="btn bigx" id="glexp">🔍 Zoomer jusqu’aux rues et aux maisons</button><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="gltour">✈️ Le voyage de Youssouf</button><button class="btn" id="glrand">🎲 Voyage surprise</button><button class="btn alt" id="glgame">🎯 Jeu : trouve le pays</button><button class="btn alt" id="glpass">🛂 Mon passeport (<span id="glpc">0</span>)</button></div>`;
  const fail=e=>{console.error("GLOBE",e&&e.stack||e);view.insertAdjacentHTML("beforeend",`<p class="panel">Le globe n’a pas pu se charger.</p>`)};
  Promise.all([loadScript("geolib.js"),loadScript("globe-data.js"),loadScript("three-lite.js").catch(()=>0)]).then(()=>glRun()).catch(fail);
  say("Voici notre planète, la Terre ! Fais-la tourner avec ton doigt, et touche un pays, une mer ou un animal pour le découvrir.");
}
const GL_TOURS=[
 {e:"🌍",n:"Chez la famille en Afrique",s:[["🗼","Paris",2.35,48.86,"On part de Paris, en France. Attache ta ceinture, l’avion décolle !"],["🌊","Dakar",-17.45,14.69,"Nous voilà à Dakar, la capitale du Sénégal, au bord de l’océan Atlantique. On y parle wolof !"],["🐫","Nouakchott",-15.98,18.08,"Et voici Nouakchott, la capitale de la Mauritanie, au bord du désert du Sahara."]]},
 {e:"🏛️",n:"Les merveilles du monde",s:[["🗼","Paris",2.35,48.86,"Paris et sa tour Eiffel, toute en fer, haute de 330 mètres !"],["🐪","Le Caire",31.24,30.04,"En Égypte, près du Caire, voici les grandes pyramides. Elles ont plus de 4 000 ans !"],["🕌","Agra",78.04,27.17,"En Inde, voici le Taj Mahal, un palais tout blanc construit par amour."],["🐉","Pékin",116.4,40.4,"En Chine, la Grande Muraille serpente sur les montagnes. Elle est immense !"],["🎭","Sydney",151.21,-33.86,"En Australie, l’opéra de Sydney ressemble à des voiles de bateau."],["⛰️","Rio de Janeiro",-43.21,-22.95,"Au Brésil, la statue du Christ regarde la ville de Rio du haut de sa montagne."],["🗽","New York",-74.04,40.69,"Aux États-Unis, la statue de la Liberté tient une torche. Elle a été offerte par la France !"],["🏠","Paris",2.35,48.86,"Et on rentre à la maison. Quel beau voyage autour du monde !"]]},
 {e:"🦁",n:"Le grand tour de l’Afrique",s:[["🌊","Dakar",-17.45,14.69,"On part de Dakar, au Sénégal, tout à l’ouest de l’Afrique."],["🕌","Marrakech",-7.99,31.63,"Marrakech, au Maroc, la ville rouge, avec ses marchés pleins d’épices."],["🐪","Le Caire",31.24,30.04,"Le Caire, en Égypte, au bord du Nil, le fleuve le plus long d’Afrique."],["🦒","Nairobi",36.82,-1.29,"Nairobi, au Kenya : dans la savane, on voit des girafes, des lions et des zèbres !"],["🐧","Le Cap",18.42,-33.92,"Le Cap, tout au sud de l’Afrique : il y a même des pingouins sur la plage !"],["🦍","Kinshasa",15.27,-4.32,"Kinshasa, au Congo, près de la grande forêt où vivent les gorilles."],["🌊","Dakar",-17.45,14.69,"Retour à Dakar. Bravo, tu as fait le tour de l’Afrique !"]]},
 {e:"❄️",n:"Du froid au chaud",s:[["🐻‍❄️","Le pôle Nord",0,85,"Brrr ! Au pôle Nord, tout est glace. Ici vit l’ours blanc."],["🌲","Le Canada",-75.7,45.4,"Le Canada, ses grandes forêts de sapins et ses élans."],["🌴","Les Caraïbes",-66,18,"Les Caraïbes : des îles avec du sable blanc et des palmiers !"],["🦜","L’Amazonie",-60,-3,"L’Amazonie, la plus grande forêt du monde, pleine de perroquets et de singes."],["🐧","L’Antarctique",0,-80,"Et voici l’Antarctique, au pôle Sud : le pays des manchots !"]]}];
function glRun(){
  const D=glPrep(),cv=$("#glc"),wrap=$("#glw"),ctx=cv.getContext("2d");
  const L={oc:1,ri:1,fo:1,mo:1,an:1,wo:1,sh:1,nm:1,cl:1};let sat=false,gl=null;
  let rot=[-10,-20],zoom=1,W=0,H=0,R=0,dpr=1,auto=true,vel=[0,0],sel=null,game=null,lastT=performance.now(),busy=0,fly=null,dirty=true,alive=true,tour=null;
  const pass=getPass();$("#glpc").textContent=pass.size;
  const proj=G3.geoOrthographic().clipAngle(90).precision(.4),path=G3.geoPath(proj,ctx);
  const size=()=>{const r=wrap.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=Math.max(360,Math.min(window.innerHeight*.72,r.width*1.05));cv.style.height=H+"px";cv.width=W*dpr;cv.height=H*dpr;R=Math.min(W,H)*.43;dirty=true};
  size();const ro=new ResizeObserver(size);ro.observe(wrap);
  try{if(window.T3){const T=T3,glc=$("#glg"),ren=new T.WebGLRenderer({canvas:glc,antialias:true,alpha:true});
    const scn=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,10);cam.position.z=5;
    const tl=new T.TextureLoader(),tx=u=>tl.load(u,()=>{dirty=true});const map=tx("globe/terre.jpg");map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy());
    const earth=new T.Mesh(new T.SphereGeometry(1,128,96),new T.MeshPhongMaterial({map,bumpMap:tx("globe/relief.jpg"),bumpScale:5,specularMap:tx("globe/eau.jpg"),specular:new T.Color(0x1c2a3a),shininess:40}));
    const clouds=new T.Mesh(new T.SphereGeometry(1.012,96,64),new T.MeshLambertMaterial({color:0xffffff,alphaMap:tx("globe/nuages.jpg"),transparent:true,opacity:.9,depthWrite:false}));
    scn.add(earth,clouds);scn.add(new T.AmbientLight(0xffffff,.55));const sun=new T.DirectionalLight(0xffffff,2.9);sun.position.set(-3,2.2,4);scn.add(sun);
    gl={ren,scn,cam,earth,clouds,glc};sat=true}}catch(e){gl=null;sat=false}
  if(!gl){$("#glmode").classList.remove("on");$("#glmode").innerHTML='<span class="em">🗺️</span>Vue carte';$("#glg").hidden=true}
  const renderGL=t=>{if(!gl||!sat)return;const{ren,cam,earth,clouds}=gl;ren.setPixelRatio(dpr);ren.setSize(W,H,false);const s=R*zoom;
    cam.left=-W/2/s;cam.right=W/2/s;cam.top=H/2/s;cam.bottom=-H/2/s;cam.updateProjectionMatrix();
    const Lr=-rot[0]*Math.PI/180,Br=-rot[1]*Math.PI/180;earth.rotation.set(Br,-(Lr+Math.PI/2),0,"XYZ");clouds.visible=!!L.cl;clouds.rotation.set(Br,-(Lr+Math.PI/2)+t*.000004,0,"XYZ");ren.render(gl.scn,cam)};
  const vis=(lon,lat)=>G3.geoDistance([lon,lat],[-rot[0],-rot[1]])<Math.PI/2-.06;
  const shrink=(lon,lat)=>Math.max(.35,Math.cos(G3.geoDistance([lon,lat],[-rot[0],-rot[1]])));
  const hits=[];
  function draw(t){
    proj.scale(R*zoom).translate([W/2,H/2]).rotate([rot[0],rot[1]]);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);hits.length=0;
    const r=R*zoom,cx=W/2,cy=H/2;
    let g=ctx.createRadialGradient(cx,cy,r*.99,cx,cy,r*1.12);g.addColorStop(0,"rgba(120,190,255,.6)");g.addColorStop(1,"rgba(120,190,255,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r*1.12,0,7);ctx.arc(cx,cy,r*.995,0,7,true);ctx.fill("evenodd");
    if(!sat){g=ctx.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,"#5ec2ff");g.addColorStop(.6,"#1f7fd8");g.addColorStop(1,"#0b3f8f");
    ctx.fillStyle=g;ctx.beginPath();path({type:"Sphere"});ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,.12)";ctx.lineWidth=1;ctx.beginPath();path(D.grat);ctx.stroke();}
    const feats=(busy||zoom<1.7)?D.f110:D.f50;
    if(sat){if(sel&&sel.f){ctx.beginPath();path(sel.f);ctx.fillStyle="rgba(255,216,77,.5)";ctx.fill()}}
    else for(const f of feats){ctx.beginPath();path(f);ctx.fillStyle=(sel&&sel.f&&sel.f.fr===f.fr)?"#ffd84d":(pass.has(f.fr)?shade(GL_CONTCOL[f.ct]||GL_CONTCOL[""]):(GL_CONTCOL[f.ct]||GL_CONTCOL[""]));ctx.fill()}
    if(L.fo&&!sat)for(const z of D.zones){ctx.beginPath();path(z.g);ctx.fillStyle=z.z[2]==="forest"?"rgba(30,140,60,.42)":z.z[2]==="desert"?"rgba(240,200,110,.55)":"rgba(255,255,255,.75)";ctx.fill()}
    ctx.strokeStyle=sat?"rgba(255,255,255,"+(L.nm?.55:.0)+")":"rgba(255,255,255,.9)";ctx.lineWidth=sat?.8:.7;ctx.beginPath();for(const f of feats)path(f);ctx.stroke();
    if(L.ri){ctx.lineCap="round";ctx.lineJoin="round";for(const rv of GL_RIVERS){ctx.beginPath();path({type:"LineString",coordinates:rv[1]});ctx.strokeStyle="#1565d8";ctx.lineWidth=Math.min(5,2.2*Math.sqrt(zoom));ctx.stroke();ctx.strokeStyle="#7fd0ff";ctx.lineWidth=Math.min(2.5,1*Math.sqrt(zoom));ctx.stroke();
      for(const c of rv[1]){if(!vis(c[0],c[1]))continue;const p=proj(c);hits.push({x:p[0],y:p[1],r:14,o:{t:"fleuve",r:rv}})}
      if(zoom>=1.6){const m=rv[1][Math.floor(rv[1].length/2)];if(vis(m[0],m[1])){const p=proj(m);label(rv[0],p[0]+6,p[1],12,"#0d3c8c","rgba(255,255,255,.85)")}}}}
    if(L.nm&&zoom>=1.25){ctx.textAlign="center";const th=.01/(zoom*zoom);for(const f of D.f50){if(f.ar<th||!f.fr||!vis(f.c[0],f.c[1]))continue;const p=proj(f.c);label(f.fr,p[0],p[1],Math.min(15,9+zoom*1.3),"#24304f","rgba(255,255,255,.7)",true)}}
    if(L.oc)for(const o of GL_OCEANS){if(!vis(o[1],o[2]))continue;if(!o[4]&&zoom<1.5)continue;const p=proj([o[1],o[2]]),fs=(o[4]?16:12)*Math.min(1.5,Math.sqrt(zoom))*shrink(o[1],o[2]);
      ctx.font=`italic 800 ${fs}px "Baloo 2",sans-serif`;ctx.textAlign="center";ctx.fillStyle="rgba(230,245,255,.95)";ctx.shadowColor="rgba(0,40,100,.7)";ctx.shadowBlur=4;ctx.fillText(o[0],p[0],p[1]);ctx.shadowBlur=0;
      const w=ctx.measureText(o[0]).width;hits.push({x:p[0],y:p[1]-fs/3,r:Math.max(18,w/2),o:{t:"mer",o}})}
    const icon=(ch,lon,lat,s,o)=>{if(!vis(lon,lat))return;const p=proj([lon,lat]),k=s*Math.min(1.8,.75+zoom*.25)*shrink(lon,lat);const im=glImg(ch);
      ctx.fillStyle="rgba(0,0,0,.18)";ctx.beginPath();ctx.ellipse(p[0],p[1]+k*.42,k*.38,k*.12,0,0,7);ctx.fill();
      if(im.complete&&im.naturalWidth)ctx.drawImage(im,p[0]-k/2,p[1]-k/2,k,k);hits.push({x:p[0],y:p[1],r:k*.6,o,pri:1})};
    if(L.fo)for(const z of GL_ZONES)icon(z[0],z[3],z[4],34,{t:"lieu",p:z});
    if(zoom>=2.4){for(const v of VILLES){if(v[3]===2&&zoom<3.6)continue;if(!vis(v[1],v[2]))continue;const p=proj([v[1],v[2]]),cap=v[3]===1;
        ctx.fillStyle=cap?"#ffd84d":"#fff";ctx.strokeStyle="#24304f";ctx.lineWidth=2;ctx.beginPath();if(cap){ctx.rect(p[0]-5,p[1]-5,10,10)}else ctx.arc(p[0],p[1],4,0,7);ctx.fill();ctx.stroke();
        ctx.textAlign="left";label(v[0],p[0]+8,p[1]+4,cap?14:12,"#fff","rgba(10,20,50,.85)");hits.push({x:p[0],y:p[1],r:14,o:{t:"ville",v},pri:1})}}
    if(L.wo&&zoom>=2.2)for(const m of MONU)icon(m[0],m[2],m[3],26,{t:"monu",m});
    for(const p of GL_PLACES){const on={mountain:L.mo,animal:L.an,wonder:L.wo&&zoom<2.2,sea:L.an}[p[2]];if(on)icon(p[0],p[3],p[4],p[2]==="wonder"?32:34,{t:"lieu",p})}
    if(L.sh)GL_SHIPS.forEach((s,i)=>{const pts=s[1],n=pts.length-1,per=40000+i*7000,u=((t/per)+i*.37)%2,uu=u>1?2-u:u,seg=Math.min(n-1,Math.floor(uu*n)),lt=uu*n-seg;
      const c=G3.geoInterpolate(pts[seg],pts[seg+1])(lt);icon(s[0],c[0],c[1],30,{t:"bateau",s})});
    if(!sat){g=ctx.createRadialGradient(cx-r*.35,cy-r*.42,r*.05,cx,cy,r*1.02);g.addColorStop(0,"rgba(255,255,255,.28)");g.addColorStop(.35,"rgba(255,255,255,0)");g.addColorStop(.82,"rgba(0,10,40,0)");g.addColorStop(1,"rgba(0,10,40,.42)");
    ctx.fillStyle=g;ctx.beginPath();path({type:"Sphere"});ctx.fill();}
    else{g=ctx.createRadialGradient(cx,cy,r*.86,cx,cy,r);g.addColorStop(0,"rgba(120,190,255,0)");g.addColorStop(1,"rgba(150,210,255,.3)");ctx.fillStyle=g;ctx.beginPath();path({type:"Sphere"});ctx.fill()}
    if(tour){ctx.save();ctx.setLineDash([8,7]);ctx.lineWidth=4;ctx.strokeStyle="#ff4d6d";ctx.lineCap="round";for(let j=0;j<tour.i;j++){ctx.beginPath();path({type:"LineString",coordinates:[tour.T.s[j].slice(2,4),tour.T.s[j+1].slice(2,4)]});ctx.stroke()}
      if(tour.pos){ctx.beginPath();path({type:"LineString",coordinates:[tour.T.s[tour.i].slice(2,4),tour.pos]});ctx.stroke()}ctx.restore();
      tour.T.s.forEach((st,j)=>{if(!vis(st[2],st[3]))return;const p=proj([st[2],st[3]]);ctx.fillStyle=j<=tour.i?"#ff4d6d":"#fff";ctx.strokeStyle="#24304f";ctx.lineWidth=2;ctx.beginPath();ctx.arc(p[0],p[1],7,0,7);ctx.fill();ctx.stroke();label(st[1],p[0],p[1]-14,14,"#24304f","rgba(255,255,255,.9)")});
      if(tour.pos&&vis(tour.pos[0],tour.pos[1])){const p=proj(tour.pos),im=glImg("✈️"),k=54;ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(tour.ang||0);if(im.complete&&im.naturalWidth)ctx.drawImage(im,-k/2,-k/2,k,k);ctx.restore()}}
    if(sel&&sel.lon!=null&&vis(sel.lon,sel.lat)){const p=proj([sel.lon,sel.lat]),pu=6+3*Math.sin(t/200);ctx.strokeStyle="#ffcf2e";ctx.lineWidth=3;ctx.beginPath();ctx.arc(p[0],p[1],10+pu,0,7);ctx.stroke()}
  }
  function label(s,x,y,fs,col,halo,small){ctx.font=`800 ${fs}px "Baloo 2",sans-serif`;ctx.textAlign="center";ctx.lineWidth=3;ctx.strokeStyle=halo;ctx.lineJoin="round";ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y)}
  function shade(h){const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=x=>Math.max(0,Math.round(x*.82));return `rgb(${m(r)},${m(g)},${m(b)})`}
  function loop(t){
    if(!alive)return;if(!cv.isConnected){alive=false;ro.disconnect();return}
    const dt=Math.min(50,t-lastT);lastT=t;
    if(tour&&tour.fly){const F=tour.fly,k=Math.min(1,(t-F.t0)/F.d),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const ip=G3.geoInterpolate(F.a,F.b);const p=ip(e),p2=ip(Math.min(1,e+.01));tour.pos=p;
      const pa=proj(p),pb=proj(p2);if(pa&&pb)tour.ang=Math.atan2(pb[1]-pa[1],pb[0]-pa[0])+Math.PI/4;let tr=[-p[0],clampLat(-p[1])];while(tr[0]-rot[0]>180)tr[0]-=360;while(tr[0]-rot[0]<-180)tr[0]+=360;rot=[rot[0]+(tr[0]-rot[0])*.08,rot[1]+(tr[1]-rot[1])*.08];zoom+=(F.z-zoom)*.04;busy=1;
      if(k>=1){tour.fly=null;tour.i++;tour.pos=null;tourStop()}}
    else if(fly){const k=Math.min(1,(t-fly.t0)/fly.d),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;rot=[fly.a[0]+(fly.b[0]-fly.a[0])*e,fly.a[1]+(fly.b[1]-fly.a[1])*e];zoom=fly.za+(fly.zb-fly.za)*e-Math.sin(e*Math.PI)*.35*Math.max(0,fly.za-.6);if(k>=1){const cb=fly.cb;fly=null;busy=0;cb&&cb()}}
    else if(!drag.on){if(Math.abs(vel[0])+Math.abs(vel[1])>.01){rot[0]+=vel[0]*dt;rot[1]=clampLat(rot[1]+vel[1]*dt);vel=vel.map(v=>v*Math.pow(.94,dt/16));busy=1}
      else{busy=0;if(auto&&!sel)rot[0]+=dt*.006}}
    renderGL(t);draw(t);requestAnimationFrame(loop)}
  const clampLat=v=>Math.max(-85,Math.min(85,v));
  const drag={on:false,pts:new Map(),moved:0,d0:0,z0:1};
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag.pts.set(e.pointerId,[e.clientX,e.clientY]);drag.on=true;drag.moved=0;vel=[0,0];fly=null;$("#glh").hidden=true;
    if(drag.pts.size===2){const[a,b]=[...drag.pts.values()];drag.d0=Math.hypot(a[0]-b[0],a[1]-b[1]);drag.z0=zoom}};
  cv.onpointermove=e=>{if(!drag.pts.has(e.pointerId))return;const pr=drag.pts.get(e.pointerId),dx=e.clientX-pr[0],dy=e.clientY-pr[1];drag.pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(drag.pts.size===2){const[a,b]=[...drag.pts.values()];const zr=drag.z0*Math.hypot(a[0]-b[0],a[1]-b[1])/drag.d0;zoom=Math.max(.8,Math.min(7,zr));drag.moved=99;busy=1;if(zr>7.6)toStreets();return}
    drag.moved+=Math.abs(dx)+Math.abs(dy);const k=.42/zoom*(160/Math.max(120,R));rot[0]+=dx*k;rot[1]=clampLat(rot[1]-dy*k);busy=1;const tt=performance.now();vel=[dx*k/16,-dy*k/16]};
  cv.onpointerup=cv.onpointercancel=e=>{const pr=drag.pts.get(e.pointerId);drag.pts.delete(e.pointerId);if(drag.pts.size)return;drag.on=false;
    if(drag.moved<10&&pr){vel=[0,0];const r=cv.getBoundingClientRect();tap(e.clientX-r.left,e.clientY-r.top)}};
  cv.onwheel=e=>{e.preventDefault();const zr=zoom*Math.pow(.999,e.deltaY);zoom=Math.max(.8,Math.min(7,zr));if(zr>7.6)toStreets()};
  let toS=false;function toStreets(){if(toS)return;if(!navigator.onLine){say("Pour voir les rues et les maisons, il faut internet.");return}toS=true;say("On descend voir les rues de plus près !");go(explorer,{lon:-rot[0],lat:-rot[1],z:6})}
  $("#zin").onclick=()=>{if(zoom>=6.9)return toStreets();zoom=Math.min(7,zoom*1.4)};$("#zout").onclick=()=>{zoom=Math.max(.8,zoom/1.4)};
  $("#zrot").onclick=e=>{auto=!auto;e.currentTarget.classList.toggle("on",auto)};
  $("#glmode").onclick=e=>{if(!gl)return say("La vue satellite n’est pas disponible sur cet appareil.");sat=!sat;const b=e.currentTarget;b.innerHTML=sat?'<span class="em">🛰️</span>Vue satellite':'<span class="em">🗺️</span>Vue carte';$("#glg").hidden=!sat;say(sat?"Vue satellite : la Terre comme la voient les astronautes !":"Vue carte : chaque continent a sa couleur.")};
  view.querySelectorAll(".glchip[data-l]").forEach(b=>b.onclick=()=>{const l=b.dataset.l;L[l]=L[l]?0:1;b.classList.toggle("on",!!L[l])});
  function tap(x,y){
    let best=null;for(const h of hits){const d=Math.hypot(h.x-x,h.y-y);if(d<=h.r&&(!best||(h.pri||0)>(best.h.pri||0)||((h.pri||0)===(best.h.pri||0)&&d<best.d)))best={h,d}}
    if(best&&!game)return show(best.h.o);
    const ll=proj.invert([x,y]);if(!ll||G3.geoDistance(ll,[-rot[0],-rot[1]])>Math.PI/2)return;
    const f=D.f50.find(f=>G3.geoContains(f,ll));
    if(game)return gameTap(f);
    if(f)return show({t:"pays",f});
    let o=null,dm=9;for(const oc of GL_OCEANS){const d=G3.geoDistance(ll,[oc[1],oc[2]]);if(d<dm){dm=d;o=oc}}if(o)show({t:"mer",o});
  }
  function show(o){
    const k=$("#glk");k.hidden=false;$("#glh").hidden=true;let ic="",ti="",tx="",extra="";
    if(o.t==="pays"){const f=o.f,P=PAYS.find(p=>p.k===f.k),M=MONDE[mk(f.k)];sel={f,lon:f.c[0],lat:f.c[1]};ti=M?M.n:f.fr;
      ic=(FLAGS[f.k]||DRAPEAUX[mk(f.k)])?flag(f.k,"glflag"):`<span class="em">🌍</span>`;
      const cn=GL_CONTN[f.ct];tx=M?`Capitale : ${M.cap}. ${popTxt(M.pop).replace(/^./,c=>c.toUpperCase())}. ${M.f}`:P?`Capitale : ${P.cap}. ${P.sv}`:(cn?`Ce pays se trouve en ${cn}.`:"");
      if(P||M)extra=`<button class="btn" id="glgo">📖 Tout savoir sur ${esc(ti)}</button>`;
      if(!pass.has(f.fr)){pass.add(f.fr);savePass(pass);$("#glpc").textContent=pass.size;addStar();tx+=" 🛂 Nouveau tampon dans ton passeport !"}
      say(ti+". "+(M?`La capitale est ${M.cap}. Il y a ${popTxt(M.pop)}. ${M.f}`:P?`La capitale est ${P.cap}. ${P.sv}`:(cn?`Ce pays se trouve en ${cn}.`:"")));
    }else if(o.t==="mer"){sel={lon:o.o[1],lat:o.o[2]};ic=`<span class="em">🌊</span>`;ti=o.o[0];tx=o.o[3];say(ti+". "+tx)}
    else if(o.t==="fleuve"){const m=o.r[1][Math.floor(o.r[1].length/2)];sel={lon:m[0],lat:m[1]};ic=`<span class="em">🏞️</span>`;ti=o.r[0];tx=o.r[2];say(ti+". "+tx)}
    else if(o.t==="bateau"){sel=null;ic=`<span class="em">${o.s[0]}</span>`;ti="Un bateau en voyage";tx=o.s[2];say(tx)}
    else if(o.t==="monu"){const m=o.m;sel={lon:m[2],lat:m[3]};ic=`<span class="em">${m[0]}</span>`;ti=m[1];tx=m[6];say(ti+". "+tx);if(!pass.has(ti)){addStar()}}
    else if(o.t==="ville"){const v=o.v,M=MONDE[v[4]];sel={lon:v[1],lat:v[2]};ic=flag(v[4],"glflag");ti=v[0];tx=M?(v[3]===1?`C’est la capitale du pays ${M.n}.`:`C’est une grande ville du pays ${M.n}.`)+(v[3]===1?` ${M.f}`:""):"";if(M)extra=`<button class="btn" id="glgo">📖 Le pays ${esc(M.n)}</button>`;o.f={k:v[4]==="gb"?"uk":v[4]};say(ti+". "+tx)}
    else{const p=o.p,isZ=p.length===7;sel={lon:isZ?p[3]:p[3],lat:p[4]};ic=`<span class="em">${p[0]}</span>`;ti=p[1];tx=isZ?p[6]:p[5];say(ti+". "+tx)}
    const zz=o.t==="monu"?16:o.t==="ville"?11.5:o.t==="pays"?Math.max(4,Math.min(9,5.5-Math.log10((o.f.ar||.001)*1e4))):o.t==="mer"?4:o.t==="lieu"?(o.p.length===7?5:13):6;
    k.innerHTML=`<button class="glx" aria-label="Fermer">✕</button><div class="glkh">${ic}<b>${esc(ti)}</b></div><p>${esc(tx)}</p><div class="row"><button class="btn alt" id="glsay">🔊 Écouter</button>${extra}${sel&&sel.lon!=null?`<button class="btn alt" id="glnear">🔍 Voir de près</button>`:""}</div>`;
    if($("#glnear")){const s2=sel;$("#glnear").onclick=()=>go(explorer,{lon:s2.lon,lat:s2.lat,z:zz})}
    k.querySelector(".glx").onclick=()=>{k.hidden=true;sel=null};$("#glsay").onclick=()=>say(ti+". "+tx);
    if($("#glgo"))$("#glgo").onclick=()=>goPays(o.f.k);
  }
  function flyTo(lon,lat,z,cb){let a=rot.slice(),b=[-lon,clampLat(-lat)];while(b[0]-a[0]>180)b[0]-=360;while(b[0]-a[0]<-180)b[0]+=360;
    const dist=Math.hypot(b[0]-a[0],b[1]-a[1]);fly={a,b,za:zoom,zb:z,t0:performance.now(),d:Math.max(900,Math.min(2600,dist*14)),cb};busy=1}
  const inp=$("#gls"),res=$("#glr");
  inp.oninput=()=>{const q=gnorm(inp.value);if(!q){res.innerHTML="";return}
    const out=D.idx.filter(x=>gnorm(x.n).includes(q)).sort((a,b)=>gnorm(a.n).indexOf(q)-gnorm(b.n).indexOf(q)).slice(0,7);
    res.innerHTML=out.map((x,i)=>`<button data-i="${D.idx.indexOf(x)}">${x.f&&FLAGS[x.f.k]?flag(x.f.k,"glflag sm"):""}<b>${esc(x.n)}</b><small>${x.t}</small></button>`).join("")||`<p>Rien trouvé… essaie un autre mot !</p>`;
    res.querySelectorAll("button").forEach(b=>b.onclick=()=>{const x=D.idx[+b.dataset.i];inp.value="";res.innerHTML="";inp.blur();
      const z=x.f?Math.max(1.6,Math.min(6,.06/Math.sqrt(x.f.ar||.001))):(x.m||x.v)?5:2.2;
      flyTo(x.lon,x.lat,z,()=>show(x.f?{t:"pays",f:x.f}:x.m?{t:"monu",m:x.m}:x.v?{t:"ville",v:x.v}:x.o?{t:"mer",o:x.o}:x.r?{t:"fleuve",r:x.r}:{t:"lieu",p:x.p}))})};
function tourStop(){if(!tour)return;const st=tour.T.s[tour.i];const k=$("#glk");k.hidden=false;sel={lon:st[2],lat:st[3]};const last=tour.i>=tour.T.s.length-1;
    k.innerHTML=`<button class="glx" aria-label="Fermer">✕</button><div class="glkh"><span class="em">${st[0]}</span><b>${esc(st[1])}</b></div><p>${esc(st[4])}</p><p style="font-weight:800;color:#8e5cf7">Étape ${tour.i+1} sur ${tour.T.s.length}</p><div class="row">${last?`<button class="btn" id="tgo">🏆 Fin du voyage</button>`:`<button class="btn" id="tgo">✈️ On repart !</button>`}<button class="btn alt" id="tsay">🔊 Écouter</button></div>`;
    say(st[4]);if(!pass.has("✈️ "+st[1])){pass.add("✈️ "+st[1]);savePass(pass);$("#glpc").textContent=pass.size}
    k.querySelector(".glx").onclick=()=>{k.hidden=true;tour=null;sel=null};$("#tsay").onclick=()=>say(st[4]);
    $("#tgo").onclick=()=>{if(last){addStar(3);say("Bravo ! Le voyage est fini. Trois étoiles pour toi, grand voyageur !");k.hidden=true;tour=null;sel=null;return}k.hidden=true;sel=null;tourGo()}}
  function tourGo(){const a=tour.T.s[tour.i].slice(2,4),b=tour.T.s[tour.i+1].slice(2,4),d=G3.geoDistance(a,b);tour.fly={a,b,t0:performance.now(),d:Math.max(3500,Math.min(9000,d*4200)),z:d>1.2?1:d>.5?1.4:2.2};say(["Décollage !","En route !","On vole au-dessus des nuages !"][tour.i%3])}
  $("#gltour").onclick=()=>{const k=$("#glk");k.hidden=false;sel=null;auto=false;
    k.innerHTML=`<button class="glx" aria-label="Fermer">✕</button><div class="glkh"><span class="em">✈️</span><b>Le voyage de Youssouf</b></div><p>Choisis ton voyage en avion !</p><div class="row" style="flex-wrap:wrap">${GL_TOURS.map((T,i)=>`<button class="btn alt" data-t="${i}">${T.e} ${esc(T.n)}</button>`).join("")}</div>`;
    say("Le voyage de Youssouf ! Choisis ton voyage en avion.");k.querySelector(".glx").onclick=()=>{k.hidden=true};
    k.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const T=GL_TOURS[+b.dataset.t];tour={T,i:0,pos:null};k.hidden=true;const s0=T.s[0];flyTo(s0[2],s0[3],2,()=>tourStop())})};
    $("#glrand").onclick=()=>{const big=D.f50.filter(f=>f.ar>.0004&&f.fr);const f=big[Math.floor(Math.random()*big.length)];say("Attache ta ceinture, on décolle !");$("#glk").hidden=true;
    zoom=Math.min(zoom,1.6);setTimeout(()=>flyTo(f.c[0],f.c[1],Math.max(1.6,Math.min(5,.06/Math.sqrt(f.ar))),()=>show({t:"pays",f})),300)};
  $("#glpass").onclick=()=>{const k=$("#glk");k.hidden=false;sel=null;const list=[...pass];
    k.innerHTML=`<button class="glx">✕</button><div class="glkh"><span class="em">🛂</span><b>Mon passeport</b></div><p>${list.length?`Tu as visité ${list.length} pays !`:"Touche des pays sur le globe pour avoir des tampons !"}</p><div class="stamps">${list.map(n=>{const f=D.f50.find(x=>x.fr===n);return `<span class="stamp">${f&&FLAGS[f.k]?flag(f.k,"glflag sm"):"🌍"} ${esc(n)}</span>`}).join("")}</div>`;
    k.querySelector(".glx").onclick=()=>{k.hidden=true};say(list.length?`Bravo ! Tu as déjà visité ${list.length} pays !`:"Ton passeport est vide. Touche des pays pour avoir des tampons !")};
  const GAME=["France","Sénégal","Mauritanie","Mali","Maroc","Algérie","Égypte","Espagne","Italie","Allemagne","Royaume-Uni","Chine","Inde","Japon","Australie","Brésil","Canada","États-Unis","Mexique","Russie","Argentine","Madagascar","Arabie saoudite","Afrique du Sud","Nigeria","Turquie","Côte d'Ivoire","Kenya"].map(n=>D.f50.find(f=>f.fr===n)).filter(Boolean);
  function gameNext(){const f=GAME[Math.floor(Math.random()*GAME.length)];game={f,score:game?game.score:0,tries:0};const k=$("#glk");k.hidden=false;sel=null;
    k.innerHTML=`<button class="glx">✕</button><div class="glkh">${FLAGS[f.k]?flag(f.k,"glflag"):"<span class='em'>🎯</span>"}<b>Trouve : ${esc(f.fr)}</b></div><p>Fais tourner la Terre et touche le pays. Score : ${game.score} ⭐</p><div class="row"><button class="btn alt" id="glhelp">💡 Aide-moi</button></div>`;
    k.querySelector(".glx").onclick=()=>{k.hidden=true;game=null};$("#glhelp").onclick=()=>{flyTo(f.c[0]+25,f.c[1],1.3);say(`Cherche du côté de l’${GL_CONTN[f.ct]?GL_CONTN[f.ct]:"écran"} !`.replace("l’Europe","Europe").replace("de l’A","de l’A"))};
    say("Trouve le pays : "+f.fr)}
  function gameTap(f){if(!game)return;const tgt=game.f;
    if(f&&f.fr===tgt.fr){game.score++;sel={f,lon:f.c[0],lat:f.c[1]};addStar();if(!pass.has(f.fr)){pass.add(f.fr);savePass(pass);$("#glpc").textContent=pass.size}
      say("Bravo ! C’est bien "+f.fr+" !",()=>{if(game)gameNext()});$("#glk").querySelector("p").textContent="Bravo ! 🎉 Score : "+game.score+" ⭐"}
    else{game.tries++;say(f?"Non, ça c’est "+f.fr+". Essaie encore !":"Ça c’est la mer ! Essaie encore.");if(game.tries>=3){flyTo(tgt.c[0],tgt.c[1],Math.max(1.5,Math.min(5,.06/Math.sqrt(tgt.ar))));sel={lon:tgt.c[0],lat:tgt.c[1]}}}}
  $("#glgame").onclick=()=>{game=null;gameNext()};
  $("#glexp").onclick=()=>go(explorer,{lon:-rot[0],lat:-rot[1],z:Math.min(6,1.2+zoom*.75)});
  $("#zin").addEventListener("click",()=>{if(zoom>=6.9){say("Pour voir encore plus près, jusqu’aux maisons, touche le bouton loupe en dessous !");$("#glexp").classList.add("pulse")}});
  if(GL_GOTO){const x=GL_GOTO[0]==="#"?D.idx.find(x=>x.f&&mk(x.f.k)===GL_GOTO.slice(1)):D.idx.find(x=>x.n===GL_GOTO);GL_GOTO=null;if(x)setTimeout(()=>flyTo(x.lon,x.lat,x.f?2:2.2,()=>show(x.f?{t:"pays",f:x.f}:x.m?{t:"monu",m:x.m}:x.v?{t:"ville",v:x.v}:x.o?{t:"mer",o:x.o}:x.r?{t:"fleuve",r:x.r}:{t:"lieu",p:x.p})),400)}
  requestAnimationFrame(loop);
}

/*GLOBE-END*/