/* Données de L'univers de Youssouf — contenu encyclopédique pour enfants */
/* ---------- outils drapeaux ---------- */
function star(cx,cy,r,f,extra=""){let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;p.push((cx+rr*Math.cos(a)).toFixed(1)+","+(cy+rr*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(" ")}" fill="${f}" ${extra}/>`}
const v3=(a,b,c)=>`<rect width="20" height="40" fill="${a}"/><rect x="20" width="20" height="40" fill="${b}"/><rect x="40" width="20" height="40" fill="${c}"/>`;
const h3=(a,b,c,w=[1,1,1])=>{const t=w[0]+w[1]+w[2],h1=40*w[0]/t,h2=40*w[1]/t;return `<rect width="60" height="${h1}" fill="${a}"/><rect y="${h1}" width="60" height="${h2}" fill="${b}"/><rect y="${h1+h2}" width="60" height="${40-h1-h2}" fill="${c}"/>`};
const hN=(cols,w)=>{w=w||cols.map(()=>1);const t=w.reduce((a,b)=>a+b,0);let y=0;return cols.map((c,i)=>{const h=40*w[i]/t;const r=`<rect y="${y.toFixed(2)}" width="60" height="${(h+.05).toFixed(2)}" fill="${c}"/>`;y+=h;return r}).join("")};
const UK=`<rect width="60" height="40" fill="#012169"/><path d="M0,0L60,40M60,0L0,40" stroke="#fff" stroke-width="8"/><path d="M0,0L60,40M60,0L0,40" stroke="#C8102E" stroke-width="3"/><path d="M30,0V40M0,20H60" stroke="#fff" stroke-width="12"/><path d="M30,0V40M0,20H60" stroke="#C8102E" stroke-width="7"/>`;
const nordic=(bg,c1,c2)=>`<rect width="60" height="40" fill="${bg}"/><rect x="16" width="${c2?10:7}" height="40" fill="${c1}"/><rect y="${c2?15:16.5}" width="60" height="${c2?10:7}" fill="${c1}"/>${c2?`<rect x="18.5" width="5" height="40" fill="${c2}"/><rect y="17.5" width="60" height="5" fill="${c2}"/>`:""}`;
const FLAGS={
 fr:v3("#0055A4","#fff","#EF4135"), it:v3("#009246","#fff","#CE2B37"), es:h3("#AA151B","#F1BF00","#AA151B",[1,2,1]),
 uk:UK, ru:h3("#fff","#0039A6","#D52B1E"),
 mr:`<rect width="60" height="40" fill="#D01C1F"/><rect y="7" width="60" height="26" fill="#00A95C"/><circle cx="30" cy="21" r="9" fill="#FFD700"/><circle cx="30" cy="17" r="9" fill="#00A95C"/>${star(30,14,3.6,"#FFD700")}`,
 sn:v3("#00853F","#FDEF42","#E31B23")+star(30,20,6,"#00853F"), ml:v3("#14B53A","#FCD116","#CE1126"),
 ma:`<rect width="60" height="40" fill="#C1272D"/>${star(30,21,9,"none",'stroke="#006233" stroke-width="1.8"')}`,
 eg:h3("#CE1126","#fff","#000")+`<circle cx="30" cy="20" r="4" fill="#C09300"/>`,
 ke:`<rect width="60" height="40" fill="#fff"/><rect width="60" height="12" fill="#000"/><rect y="14" width="60" height="12" fill="#BB0000"/><rect y="28" width="60" height="12" fill="#006600"/><ellipse cx="30" cy="20" rx="5" ry="11" fill="#BB0000" stroke="#000" stroke-width="1.5"/>`,
 za:`<rect width="60" height="20" fill="#E03C31"/><rect y="20" width="60" height="20" fill="#001489"/><path d="M0,0L22,14H60V26H22L0,40" fill="none" stroke="#fff" stroke-width="12"/><path d="M0,0L22,14H60V26H22L0,40" fill="none" stroke="#007749" stroke-width="7"/><path d="M0,7L15,20L0,33Z" fill="#000" stroke="#FFB81C" stroke-width="2"/>`,
 jp:`<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="12" fill="#BC002D"/>`,
 cn:`<rect width="60" height="40" fill="#EE1C25"/>${star(10,10,6,"#FFFF00")}${star(20,4,2,"#FFFF00")}${star(24,8,2,"#FFFF00")}${star(24,14,2,"#FFFF00")}${star(20,18,2,"#FFFF00")}`,
 in:h3("#FF9933","#fff","#138808")+`<circle cx="30" cy="20" r="5" fill="none" stroke="#000080" stroke-width="1.4"/>`,
 sa:`<rect width="60" height="40" fill="#006C35"/><path d="M16,15 Q22,11 28,15 T40,15 T46,13" stroke="#fff" stroke-width="2" fill="none"/><rect x="15" y="26" width="30" height="2.5" rx="1" fill="#fff"/>`,
 us:Array.from({length:13},(_,i)=>`<rect y="${(i*40/13).toFixed(2)}" width="60" height="${(40/13+.05).toFixed(2)}" fill="${i%2?"#fff":"#B22234"}"/>`).join("")+`<rect width="24" height="21.5" fill="#3C3B6E"/>`+Array.from({length:20},(_,i)=>`<circle cx="${3+(i%5)*4.5}" cy="${3+Math.floor(i/5)*5}" r="1" fill="#fff"/>`).join(""),
 ca:`<rect width="60" height="40" fill="#fff"/><rect width="15" height="40" fill="#D52B1E"/><rect x="45" width="15" height="40" fill="#D52B1E"/><path d="M30,8 l2.5,5 3,-1.5 -1,7 4,-3 1,2.5 3.5,-.5 -2,4.5 1.5,1 -7,4 .5,3 h-5 l.5,-3 -7,-4 1.5,-1 -2,-4.5 3.5,.5 1,-2.5 4,3 -1,-7 3,1.5z" fill="#D52B1E"/><rect x="29.3" y="30" width="1.4" height="4" fill="#D52B1E"/>`,
 mx:v3("#006847","#fff","#CE1126")+`<circle cx="30" cy="20" r="5" fill="#8C5A2B"/>`,
 br:`<rect width="60" height="40" fill="#009C3B"/><polygon points="30,4 56,20 30,36 4,20" fill="#FFDF00"/><circle cx="30" cy="20" r="8" fill="#002776"/>`,
 pe:v3("#D91023","#fff","#D91023"),
 au:`<rect width="60" height="40" fill="#012169"/><g transform="scale(.5)">${UK}</g>${star(15,31,4.5,"#fff")}${star(46,8,2,"#fff")}${star(40,19,2,"#fff")}${star(52,17,2,"#fff")}${star(46,33,2.2,"#fff")}`,
 nz:`<rect width="60" height="40" fill="#012169"/><g transform="scale(.5)">${UK}</g>${star(46,9,2.6,"#CC142B",'stroke="#fff" stroke-width=".8"')}${star(40,20,2.6,"#CC142B",'stroke="#fff" stroke-width=".8"')}${star(52,18,2.6,"#CC142B",'stroke="#fff" stroke-width=".8"')}${star(46,33,3,"#CC142B",'stroke="#fff" stroke-width=".8"')}`,
 de:h3("#000","#DD0000","#FFCE00"), be:v3("#000","#FDDA24","#EF3340"),
 ch:`<rect width="60" height="40" fill="#DA291C"/><rect x="26" y="9" width="8" height="22" fill="#fff"/><rect x="19" y="16" width="22" height="8" fill="#fff"/>`,
 pt:`<rect width="24" height="40" fill="#006600"/><rect x="24" width="36" height="40" fill="#FF0000"/><circle cx="24" cy="20" r="7" fill="#FFE900" stroke="#fff" stroke-width="1"/>`,
 gr:hN(["#0D5EAF","#fff","#0D5EAF","#fff","#0D5EAF","#fff","#0D5EAF","#fff","#0D5EAF"])+`<rect width="22.2" height="22.2" fill="#0D5EAF"/><rect x="8.9" width="4.4" height="22.2" fill="#fff"/><rect y="8.9" width="22.2" height="4.4" fill="#fff"/>`,
 nl:h3("#AE1C28","#fff","#21468B"), se:nordic("#006AA7","#FECC02"), no:nordic("#BA0C2F","#fff","#00205B"),
 pl:hN(["#fff","#DC143C"]), ie:v3("#169B62","#fff","#FF883E"),
 dz:`<rect width="30" height="40" fill="#006233"/><rect x="30" width="30" height="40" fill="#fff"/><circle cx="30" cy="20" r="10" fill="#D21034"/><circle cx="33" cy="20" r="8" fill="${"#fff"}"/><circle cx="33" cy="20" r="8" fill="url(#none)"/>${star(35,20,4.5,"#D21034")}`,
 tn:`<rect width="60" height="40" fill="#E70013"/><circle cx="30" cy="20" r="11" fill="#fff"/><circle cx="29" cy="20" r="8" fill="#E70013"/><circle cx="31.5" cy="20" r="6.5" fill="#fff"/>${star(32.5,20,4.5,"#E70013")}`,
 ci:v3("#F77F00","#fff","#009E60"), ng:v3("#008751","#fff","#008751"),
 et:h3("#078930","#FCDD09","#DA121A")+`<circle cx="30" cy="20" r="9" fill="#0F47AF"/>${star(30,20,6.5,"none",'stroke="#FCDD09" stroke-width="1.2"')}`,
 cm:v3("#007A5E","#CE1126","#FCD116")+star(30,20,6,"#FCD116"),
 mg:`<rect width="20" height="40" fill="#fff"/><rect x="20" width="40" height="20" fill="#FC3D32"/><rect x="20" y="20" width="40" height="20" fill="#007E3A"/>`,
 cd:`<rect width="60" height="40" fill="#007FFF"/><path d="M0,40 L60,0" stroke="#F7D618" stroke-width="16"/><path d="M0,40 L60,0" stroke="#CE1021" stroke-width="11"/>${star(10,9,6,"#F7D618")}`,
 gn:v3("#CE1126","#FCD116","#009460"),
 gh:h3("#CE1126","#FCD116","#006B3F")+star(30,20,6,"#000"),
 tr:`<rect width="60" height="40" fill="#E30A17"/><circle cx="23" cy="20" r="10" fill="#fff"/><circle cx="25.5" cy="20" r="8" fill="#E30A17"/>${star(35,20,4.5,"#fff")}`,
 kr:`<rect width="60" height="40" fill="#fff"/><path d="M20,20 a10,10 0 0 1 20,0Z" fill="#CD2E3A"/><path d="M20,20 a10,10 0 0 0 20,0Z" fill="#0047A0"/>${[[10,8,-34],[50,8,34],[10,32,34],[50,32,-34]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})"><rect x="${x-5}" y="${y-4}" width="10" height="1.6" fill="#000"/><rect x="${x-5}" y="${y-1}" width="10" height="1.6" fill="#000"/><rect x="${x-5}" y="${y+2}" width="10" height="1.6" fill="#000"/></g>`).join("")}`,
 id:hN(["#CE1126","#fff"]), th:hN(["#A51931","#F4F5F8","#2D2A4A","#F4F5F8","#A51931"],[1,1,2,1,1]),
 vn:`<rect width="60" height="40" fill="#DA251D"/>${star(30,20,10,"#FFFF00")}`,
 np:`<rect width="60" height="40" fill="#fff"/><polygon points="16,2 46,19 26,19 46,38 16,38" fill="#DC143C" stroke="#003893" stroke-width="2.5" stroke-linejoin="round"/><circle cx="23" cy="13" r="3" fill="#fff"/><circle cx="23" cy="30" r="3.5" fill="#fff"/>`,
 ar:h3("#74ACDF","#fff","#74ACDF")+`<circle cx="30" cy="20" r="4" fill="#F6B40E"/>`,
 cl:`<rect width="60" height="20" fill="#fff"/><rect y="20" width="60" height="20" fill="#D52B1E"/><rect width="20" height="20" fill="#0039A6"/>${star(10,10,5,"#fff")}`,
 co:h3("#FCD116","#003893","#CE1126",[2,1,1]),
 cu:hN(["#002A8F","#fff","#002A8F","#fff","#002A8F"])+`<polygon points="0,0 26,20 0,40" fill="#CF142B"/>${star(9,20,5,"#fff")}`,
 ht:hN(["#00209F","#D21034"])+`<rect x="22" y="14" width="16" height="12" fill="#fff"/>`,
 eu:`<rect width="60" height="40" fill="#003399"/>${Array.from({length:12},(_,i)=>star(30+12*Math.cos(i*Math.PI/6),20+12*Math.sin(i*Math.PI/6),2,"#FFCC00")).join("")}`
};
FLAGS.dz=`<rect width="30" height="40" fill="#006233"/><rect x="30" width="30" height="40" fill="#fff"/><circle cx="30" cy="20" r="10" fill="#D21034"/><circle cx="33" cy="20" r="8.2" fill="#fff"/><path d="M30,0 V40" stroke="none"/><rect x="0" y="0" width="0" height="0"/>${star(35,20,4.5,"#D21034")}`;
/* on corrige la moitié verte cachée par le cercle blanc */
FLAGS.dz=`<rect width="30" height="40" fill="#006233"/><rect x="30" width="30" height="40" fill="#fff"/><circle cx="30" cy="20" r="10" fill="#D21034"/><path d="M33,11.8 A8.2,8.2 0 0 0 33,28.2 L30,28.2 L30,11.8Z" fill="#006233"/><path d="M33,11.8 A8.2,8.2 0 0 1 33,28.2 L30,28.2 L30,11.8Z" fill="#fff"/><path d="M30,11.9 A8.2,8.2 0 0 0 30,28.1Z" fill="#006233"/>${star(35,20,4.5,"#D21034")}`;

/* ---------- les continents ---------- */
const CONT=[
 {id:"eu",n:"Europe",col:"#ff8c42",d:"M440,72 C470,52 540,48 572,62 C590,80 578,112 560,128 C540,150 500,156 470,150 C445,140 430,120 434,96 Z",lx:500,ly:105,intro:"L’Europe est un petit continent avec beaucoup de pays. On y parle des dizaines de langues différentes ! La France est en Europe."},
 {id:"af",n:"Afrique",col:"#ffc93c",d:"M446,182 C480,166 560,164 600,196 C624,226 608,280 590,318 C570,362 548,402 520,404 C496,402 486,360 478,320 C470,290 440,262 436,226 Z",lx:526,ly:270,intro:"L’Afrique a 54 pays. C’est le continent de la savane, du grand désert du Sahara et de nombreux animaux sauvages. Les tout premiers humains sont nés en Afrique."},
 {id:"as",n:"Asie",col:"#2bb673",d:"M584,66 C660,40 820,36 900,70 C940,100 928,150 888,190 C850,226 790,246 730,256 C680,250 640,222 612,190 C590,160 574,110 584,66 Z",lx:750,ly:150,intro:"L’Asie est le plus grand continent du monde. C’est là qu’il y a le plus de gens, et la plus haute montagne : l’Everest !"},
 {id:"na",n:"Amérique du Nord",col:"#ff6b6b",d:"M70,90 C120,52 240,40 320,62 C350,84 318,130 290,156 C262,184 246,226 214,250 C186,256 168,226 150,200 C120,170 80,140 70,90 Z",lx:200,ly:140,intro:"L’Amérique du Nord va du froid glacial du Canada jusqu’aux îles chaudes des Caraïbes."},
 {id:"sa",n:"Amérique du Sud",col:"#8e5cf7",d:"M236,268 C262,256 318,262 342,300 C352,336 330,370 308,410 C292,440 276,462 262,456 C250,430 252,388 244,350 C236,320 226,290 236,268 Z",lx:290,ly:345,intro:"L’Amérique du Sud abrite la forêt amazonienne, la plus grande forêt tropicale du monde, et la longue cordillère des Andes."},
 {id:"oc",n:"Océanie",col:"#ff7ac6",d:"M786,346 C820,326 880,330 902,360 C912,390 880,418 846,420 C810,420 784,398 780,374 Z",lx:842,ly:380,intro:"L’Océanie, c’est l’Australie et des milliers d’îles au milieu de l’océan Pacifique."},
 {id:"an",n:"Antarctique",col:"#e8f4ff",d:"M170,470 C300,452 700,452 830,470 C850,484 820,496 800,500 L200,500 C180,496 150,484 170,470 Z",lx:500,ly:486,intro:"L’Antarctique est le continent le plus froid du monde. Il est couvert de glace, et personne n’y habite pour toujours : seulement des scientifiques… et des manchots !"}
];

/* ---------- les pays ---------- */
const PAYS=[
 {k:"fr",c:"eu",n:"France",cap:"Paris",bj:"Bonjour",an:["🐓","le coq"],mo:["🗼","la tour Eiffel"],pl:["🥐","le croissant"],sv:"La tour Eiffel mesure 330 mètres : c’est aussi haut qu’un immeuble de 100 étages !"},
 {k:"de",c:"eu",n:"Allemagne",cap:"Berlin",bj:"Hallo",an:["🦅","l’aigle"],mo:["🏰","le château de Neuschwanstein"],pl:["🥨","le bretzel"],sv:"C’est en Allemagne qu’on a inventé le sapin de Noël décoré."},
 {k:"be",c:"eu",n:"Belgique",cap:"Bruxelles",bj:"Bonjour / Hallo",an:["🦁","le lion"],mo:["⚛️","l’Atomium"],pl:["🍟","les frites"],sv:"En Belgique, on parle trois langues : le français, le néerlandais et l’allemand."},
 {k:"ch",c:"eu",n:"Suisse",cap:"Berne",bj:"Grüezi / Bonjour",an:["🐄","la vache"],mo:["🏔️","le Cervin"],pl:["🧀","la fondue"],sv:"La Suisse a quatre langues officielles et de très hautes montagnes."},
 {k:"it",c:"eu",n:"Italie",cap:"Rome",bj:"Ciao",an:["🐺","le loup"],mo:["🏛️","le Colisée"],pl:["🍕","la pizza"],sv:"La pizza a été inventée en Italie, dans la ville de Naples."},
 {k:"es",c:"eu",n:"Espagne",cap:"Madrid",bj:"Hola",an:["🐂","le taureau"],mo:["⛪","la Sagrada Família"],pl:["🥘","la paella"],sv:"La paella se cuisine dans une très grande poêle avec du riz jaune."},
 {k:"pt",c:"eu",n:"Portugal",cap:"Lisbonne",bj:"Olá",an:["🐓","le coq de Barcelos"],mo:["🚋","le tramway jaune de Lisbonne"],pl:["🥧","le pastel de nata"],sv:"Il y a 500 ans, les marins portugais ont exploré les mers du monde entier."},
 {k:"uk",c:"eu",n:"Royaume-Uni",cap:"Londres",bj:"Hello",an:["🦁","le lion"],mo:["🕰️","Big Ben"],pl:["🐟","le fish and chips"],sv:"À Londres, les bus sont rouges et ont deux étages !"},
 {k:"ie",c:"eu",n:"Irlande",cap:"Dublin",bj:"Dia duit",an:["🐑","le mouton"],mo:["🌊","les falaises de Moher"],pl:["🥔","le ragoût irlandais"],sv:"On surnomme l’Irlande « l’île d’émeraude » parce qu’elle est toute verte."},
 {k:"nl",c:"eu",n:"Pays-Bas",cap:"Amsterdam",bj:"Hallo",an:["🐄","la vache"],mo:["🌷","les tulipes et les moulins"],pl:["🧀","le gouda"],sv:"Une grande partie du pays est plus basse que la mer ! De grands murs, les digues, la protègent."},
 {k:"gr",c:"eu",n:"Grèce",cap:"Athènes",bj:"Yassou",an:["🦉","la chouette"],mo:["🏛️","le Parthénon"],pl:["🫒","les olives"],sv:"Les Jeux olympiques ont été inventés en Grèce, il y a presque 3 000 ans."},
 {k:"se",c:"eu",n:"Suède",cap:"Stockholm",bj:"Hej",an:["🫎","l’élan"],mo:["🏘️","la vieille ville de Stockholm"],pl:["🍖","les boulettes de viande"],sv:"En hiver, dans le nord de la Suède, il fait nuit presque toute la journée."},
 {k:"no",c:"eu",n:"Norvège",cap:"Oslo",bj:"Hei",an:["🐋","la baleine"],mo:["🏞️","les fjords"],pl:["🐟","le saumon"],sv:"Dans le ciel de Norvège, on peut voir des aurores boréales : des lumières vertes qui dansent !"},
 {k:"pl",c:"eu",n:"Pologne",cap:"Varsovie",bj:"Dzień dobry",an:["🦬","le bison"],mo:["🏰","le château de Wawel"],pl:["🥟","les pierogi"],sv:"La grande scientifique Marie Curie est née en Pologne."},
 {k:"ru",c:"eu",n:"Russie",cap:"Moscou",bj:"Privet",an:["🐻","l’ours brun"],mo:["🏰","le Kremlin"],pl:["🍲","la soupe bortsch"],sv:"La Russie est le plus grand pays du monde. Elle est à la fois en Europe et en Asie !"},
 {k:"mr",c:"af",n:"Mauritanie",cap:"Nouakchott",bj:"As-salâm alaykoum",an:["🐪","le dromadaire"],mo:["🏜️","les dunes du Sahara et la ville de Chinguetti"],pl:["🍵","le thé à la menthe"],sv:"En Mauritanie, on boit le thé en trois verres : le premier est amer, le deuxième doux, le troisième sucré comme l’amitié."},
 {k:"sn",c:"af",n:"Sénégal",cap:"Dakar",bj:"Nanga def",an:["🦁","le lion"],mo:["🌊","le lac Rose"],pl:["🍛","le thiéboudiène"],sv:"Au Sénégal, il y a un lac dont l’eau est vraiment rose !"},
 {k:"ml",c:"af",n:"Mali",cap:"Bamako",bj:"I ni sogoma",an:["🦛","l’hippopotame"],mo:["🕌","la mosquée de Djenné"],pl:["🥜","le riz sauce arachide"],sv:"La grande mosquée de Djenné est construite en terre ! C’est le plus grand bâtiment en terre du monde."},
 {k:"gn",c:"af",n:"Guinée",cap:"Conakry",bj:"Jam tan (en peul)",an:["🐒","le chimpanzé"],mo:["⛰️","les montagnes du Fouta-Djalon"],pl:["🍚","le riz sauce feuille"],sv:"On appelle le Fouta-Djalon le « château d’eau de l’Afrique de l’Ouest » : de grands fleuves comme le Niger et le Sénégal y prennent leur source."},
 {k:"ci",c:"af",n:"Côte d’Ivoire",cap:"Yamoussoukro",bj:"Akwaba (bienvenue)",an:["🐘","l’éléphant"],mo:["⛪","la basilique de Yamoussoukro"],pl:["🍌","l’alloco"],sv:"La Côte d’Ivoire produit beaucoup de cacao, qui sert à fabriquer le chocolat !"},
 {k:"gh",c:"af",n:"Ghana",cap:"Accra",bj:"Akwaaba",an:["🦜","le perroquet gris"],mo:["🏰","le fort de Cape Coast"],pl:["🍚","le riz jollof"],sv:"Le Ghana porte le nom d’un très ancien empire africain, célèbre pour son or."},
 {k:"ng",c:"af",n:"Nigeria",cap:"Abuja",bj:"Sannu",an:["🦅","l’aigle"],mo:["🪨","le rocher Zuma"],pl:["🍚","le riz jollof"],sv:"Le Nigeria est le pays d’Afrique où vivent le plus de gens."},
 {k:"cm",c:"af",n:"Cameroun",cap:"Yaoundé",bj:"Mbolo",an:["🦍","le gorille"],mo:["🌋","le mont Cameroun"],pl:["🍲","le ndolé"],sv:"On dit que le Cameroun est « l’Afrique en miniature » : il a la mer, la forêt, la savane et les montagnes."},
 {k:"cd",c:"af",n:"RD Congo",cap:"Kinshasa",bj:"Mbote",an:["🦓","l’okapi"],mo:["🌊","le fleuve Congo"],pl:["🥬","le pondu"],sv:"Le fleuve Congo est le fleuve le plus profond du monde."},
 {k:"ma",c:"af",n:"Maroc",cap:"Rabat",bj:"Salam",an:["🐒","le singe magot"],mo:["🕌","la médina de Fès"],pl:["🍲","le tajine"],sv:"Le tajine cuit doucement dans un plat en terre avec un couvercle pointu comme un chapeau."},
 {k:"dz",c:"af",n:"Algérie",cap:"Alger",bj:"Salam",an:["🦊","le fennec"],mo:["🏜️","le Tassili et ses peintures"],pl:["🍲","le couscous"],sv:"L’Algérie est le plus grand pays d’Afrique."},
 {k:"tn",c:"af",n:"Tunisie",cap:"Tunis",bj:"Aslema",an:["🐪","le dromadaire"],mo:["🏛️","les ruines de Carthage"],pl:["🥟","la brik"],sv:"Carthage était une très grande ville il y a plus de 2 000 ans."},
 {k:"eg",c:"af",n:"Égypte",cap:"Le Caire",bj:"Ahlan",an:["🐊","le crocodile du Nil"],mo:["🔺","les pyramides de Gizeh"],pl:["🫓","le koshari"],sv:"Les pyramides ont plus de 4 500 ans ! Le Nil est l’un des plus longs fleuves du monde."},
 {k:"et",c:"af",n:"Éthiopie",cap:"Addis-Abeba",bj:"Selam",an:["🦁","le lion"],mo:["⛪","les églises taillées dans la roche de Lalibela"],pl:["🫓","l’injera"],sv:"Le café vient d’Éthiopie ! Selon la légende, ce sont des chèvres qui l’ont découvert."},
 {k:"ke",c:"af",n:"Kenya",cap:"Nairobi",bj:"Jambo",an:["🦒","la girafe"],mo:["🌄","la savane du Masai Mara"],pl:["🌽","l’ugali"],sv:"Au Kenya, des millions de gnous traversent la savane chaque année : c’est la grande migration."},
 {k:"mg",c:"af",n:"Madagascar",cap:"Antananarivo",bj:"Manao ahoana",an:["🐒","le lémurien"],mo:["🌳","l’allée des baobabs"],pl:["🍚","le romazava"],sv:"Beaucoup d’animaux de Madagascar n’existent nulle part ailleurs dans le monde."},
 {k:"za",c:"af",n:"Afrique du Sud",cap:"Pretoria",bj:"Sawubona",an:["🐧","le manchot du Cap"],mo:["⛰️","la montagne de la Table"],pl:["🍖","le braai (barbecue)"],sv:"Il y a des manchots en Afrique ! Ils vivent sur les plages près de la ville du Cap."},
 {k:"sa",c:"as",n:"Arabie saoudite",cap:"Riyad",bj:"Marhaba",an:["🐪","le dromadaire"],mo:["🕋","La Mecque"],pl:["🍚","la kabsa"],sv:"Chaque année, des millions de musulmans du monde entier viennent à La Mecque."},
 {k:"tr",c:"as",n:"Turquie",cap:"Ankara",bj:"Merhaba",an:["🐈","le chat d’Istanbul"],mo:["🕌","la Mosquée bleue"],pl:["🍬","le loukoum"],sv:"La ville d’Istanbul est posée sur deux continents : l’Europe et l’Asie !"},
 {k:"in",c:"as",n:"Inde",cap:"New Delhi",bj:"Namasté",an:["🐯","le tigre"],mo:["🕌","le Taj Mahal"],pl:["🍛","le curry"],sv:"En Inde, on parle des centaines de langues différentes."},
 {k:"np",c:"as",n:"Népal",cap:"Katmandou",bj:"Namasté",an:["🐂","le yak"],mo:["🏔️","l’Everest"],pl:["🥟","les momos"],sv:"L’Everest est la plus haute montagne du monde : 8 849 mètres !"},
 {k:"cn",c:"as",n:"Chine",cap:"Pékin",bj:"Nǐ hǎo",an:["🐼","le panda"],mo:["🧱","la Grande Muraille"],pl:["🥟","les raviolis"],sv:"Le papier, la boussole et le cerf-volant ont été inventés en Chine."},
 {k:"jp",c:"as",n:"Japon",cap:"Tokyo",bj:"Konnichiwa",an:["🐒","le singe des neiges"],mo:["🗻","le mont Fuji"],pl:["🍣","les sushis"],sv:"Au Japon, des trains ultra-rapides roulent à plus de 300 kilomètres à l’heure !"},
 {k:"kr",c:"as",n:"Corée du Sud",cap:"Séoul",bj:"Annyeong",an:["🐯","le tigre"],mo:["🏯","le palais Gyeongbokgung"],pl:["🥬","le kimchi"],sv:"Le kimchi est un chou piquant que l’on mange à presque tous les repas."},
 {k:"th",c:"as",n:"Thaïlande",cap:"Bangkok",bj:"Sawasdee",an:["🐘","l’éléphant"],mo:["🛕","les temples dorés"],pl:["🍜","le pad thaï"],sv:"L’éléphant est le symbole de la Thaïlande."},
 {k:"vn",c:"as",n:"Viêt Nam",cap:"Hanoï",bj:"Xin chào",an:["🐃","le buffle"],mo:["⛵","la baie d’Halong"],pl:["🍜","la soupe pho"],sv:"Dans la baie d’Halong, il y a près de 2 000 îles en forme de pics."},
 {k:"id",c:"as",n:"Indonésie",cap:"Jakarta",bj:"Halo",an:["🦎","le dragon de Komodo"],mo:["🛕","le temple de Borobudur"],pl:["🍚","le nasi goreng"],sv:"L’Indonésie compte plus de 17 000 îles !"},
 {k:"us",c:"na",n:"États-Unis",cap:"Washington",bj:"Hello",an:["🦅","l’aigle"],mo:["🗽","la statue de la Liberté"],pl:["🍔","le hamburger"],sv:"La statue de la Liberté a été offerte par la France !"},
 {k:"ca",c:"na",n:"Canada",cap:"Ottawa",bj:"Bonjour / Hello",an:["🦫","le castor"],mo:["💦","les chutes du Niagara"],pl:["🥞","les crêpes au sirop d’érable"],sv:"Au Canada, on parle français et anglais. L’hiver, il y a énormément de neige !"},
 {k:"mx",c:"na",n:"Mexique",cap:"Mexico",bj:"Hola",an:["🦎","l’axolotl"],mo:["🔺","les pyramides mayas"],pl:["🌮","les tacos"],sv:"Le chocolat vient d’Amérique : les Mayas le buvaient déjà il y a très longtemps !"},
 {k:"cu",c:"na",n:"Cuba",cap:"La Havane",bj:"Hola",an:["🐊","le crocodile de Cuba"],mo:["🚗","les vieilles voitures colorées"],pl:["🍚","le riz aux haricots noirs"],sv:"À Cuba, on entend de la musique et on danse partout dans les rues."},
 {k:"ht",c:"na",n:"Haïti",cap:"Port-au-Prince",bj:"Bonjou",an:["🦩","le flamant rose"],mo:["🏰","la Citadelle Laferrière"],pl:["🍚","le riz djon-djon"],sv:"En 1804, Haïti est devenu le premier pays libre créé par d’anciens esclaves. On y parle français et créole."},
 {k:"br",c:"sa",n:"Brésil",cap:"Brasília",bj:"Olá",an:["🦜","le perroquet ara"],mo:["⛰️","le Christ de Rio"],pl:["🍲","la feijoada"],sv:"La forêt amazonienne est si grande qu’on l’appelle le poumon de la planète."},
 {k:"co",c:"sa",n:"Colombie",cap:"Bogota",bj:"Hola",an:["🐦","le colibri"],mo:["🏘️","la ville colorée de Carthagène"],pl:["🫓","l’arepa"],sv:"La Colombie est l’un des pays qui ont le plus d’espèces d’oiseaux au monde."},
 {k:"pe",c:"sa",n:"Pérou",cap:"Lima",bj:"Hola",an:["🦙","le lama"],mo:["🏔️","le Machu Picchu"],pl:["🥔","la pomme de terre"],sv:"La pomme de terre vient du Pérou ! Il en existe des milliers de sortes."},
 {k:"cl",c:"sa",n:"Chili",cap:"Santiago",bj:"Hola",an:["🦅","le condor"],mo:["🗿","les statues de l’île de Pâques"],pl:["🥟","l’empanada"],sv:"Le Chili est un pays très long et très fin, comme un spaghetti !"},
 {k:"ar",c:"sa",n:"Argentine",cap:"Buenos Aires",bj:"Hola",an:["🐧","le manchot de Patagonie"],mo:["💦","les chutes d’Iguazú"],pl:["🥩","l’asado"],sv:"Le tango, une danse très célèbre, est né en Argentine."},
 {k:"au",c:"oc",n:"Australie",cap:"Canberra",bj:"G’day",an:["🦘","le kangourou"],mo:["🎭","l’Opéra de Sydney"],pl:["🍖","le barbecue"],sv:"Le bébé kangourou grandit dans la poche de sa maman."},
 {k:"nz",c:"oc",n:"Nouvelle-Zélande",cap:"Wellington",bj:"Kia ora",an:["🐦","l’oiseau kiwi"],mo:["🏔️","les grandes montagnes"],pl:["🥝","le kiwi"],sv:"Le kiwi est un oiseau qui ne sait pas voler. Il a donné son nom au fruit !"}
];

/* ---------- histoire du monde ---------- */
const HIST=[
 {e:"💥",d:"Il y a 13,8 milliards d’années",n:"Le Big Bang",t:"Tout l’univers est né d’une immense explosion de lumière et d’énergie. Puis les étoiles et les galaxies se sont formées.",sv:"L’univers continue encore de grandir aujourd’hui !"},
 {e:"🌍",d:"Il y a 4,5 milliards d’années",n:"La naissance de la Terre",t:"La Terre s’est formée autour du Soleil. Au début, c’était une boule de feu. Elle a refroidi, et les océans sont apparus.",sv:"La Lune est née peu après, sans doute quand un gros astre a heurté la Terre."},
 {e:"🦠",d:"Il y a 3,5 milliards d’années",n:"La première vie",t:"Dans les océans sont apparus de tout petits êtres vivants, si petits qu’on ne pouvait pas les voir.",sv:"Pendant très, très longtemps, il n’y avait de la vie que dans l’eau."},
 {e:"🦖",d:"Il y a 230 millions d’années",n:"Les dinosaures",t:"Les dinosaures ont vécu sur Terre pendant plus de 160 millions d’années. Une énorme météorite les a fait disparaître il y a 66 millions d’années.",sv:"Les oiseaux sont les descendants des dinosaures !"},
 {e:"👣",d:"Il y a 300 000 ans",n:"Les premiers humains",t:"Les premiers humains comme nous sont apparus en Afrique. Puis ils ont marché, petit à petit, jusque dans le monde entier.",sv:"L’Afrique est le berceau de l’humanité : nous avons tous des ancêtres africains."},
 {e:"🔥",d:"La Préhistoire",n:"Le feu et les grottes",t:"Les hommes de la Préhistoire chassaient, cueillaient des fruits et maîtrisaient le feu. Ils peignaient des animaux sur les murs des grottes.",sv:"En France, la grotte de Lascaux est couverte de peintures vieilles de 17 000 ans."},
 {e:"🌾",d:"Il y a 10 000 ans",n:"Les premiers paysans",t:"Les humains ont appris à cultiver le blé et à élever des animaux. Ils ont construit les premiers villages.",sv:"Le chien a été le premier animal ami de l’homme."},
 {e:"✍️",d:"Il y a 5 000 ans",n:"L’invention de l’écriture",t:"En Mésopotamie (aujourd’hui l’Irak), on a inventé l’écriture en traçant des signes sur des tablettes d’argile. C’est la fin de la Préhistoire et le début de l’Histoire.",sv:"Les premiers écrits servaient à compter les moutons et les sacs de grains !"},
 {e:"🔺",d:"Il y a 4 500 ans",n:"L’Égypte des pharaons",t:"Le long du Nil, les Égyptiens ont construit les pyramides pour leurs rois, les pharaons. Ils écrivaient avec des dessins : les hiéroglyphes.",sv:"La grande pyramide a été le plus haut bâtiment du monde pendant presque 4 000 ans."},
 {e:"🏛️",d:"Il y a 2 500 ans",n:"La Grèce antique",t:"Les Grecs ont inventé les Jeux olympiques, le théâtre et la démocratie : le pouvoir de choisir ensemble.",sv:"Le mot « alphabet » vient des deux premières lettres grecques : alpha et bêta."},
 {e:"🛡️",d:"Il y a 2 000 ans",n:"L’Empire romain",t:"Les Romains ont construit des routes, des ponts et des villes partout autour de la mer Méditerranée, jusqu’en Gaule, l’ancienne France.",sv:"Le pont du Gard, en France, a été construit par les Romains pour transporter de l’eau."},
 {e:"🧱",d:"Il y a 2 200 ans",n:"La Chine impériale",t:"Les empereurs chinois ont fait construire la Grande Muraille. Les Chinois ont inventé le papier, la boussole et la poudre.",sv:"La soie, un tissu très doux, était un secret chinois pendant des siècles."},
 {e:"🌙",d:"À partir de l’an 610",n:"La naissance de l’islam",t:"En Arabie, le prophète Mahomet a reçu le message du Coran. L’islam s’est répandu en Afrique, en Asie et jusqu’en Espagne.",sv:"Le calendrier musulman suit la Lune : chaque mois commence avec le fin croissant."},
 {e:"📚",d:"Du 8e au 13e siècle",n:"L’âge d’or des savants",t:"À Bagdad, à Cordoue ou au Caire, des savants ont fait de grandes découvertes en mathématiques, en médecine et en astronomie.",sv:"Les chiffres que nous utilisons (1, 2, 3…) sont appelés chiffres arabes. Ils viennent d’Inde et sont arrivés en Europe grâce aux savants arabes."},
 {e:"👑",d:"Du 8e au 16e siècle",n:"Les grands empires africains",t:"Les empires du Ghana, du Mali et du Songhaï étaient très riches grâce à l’or et au sel. La ville de Tombouctou avait de grandes bibliothèques.",sv:"Mansa Moussa, roi du Mali, est souvent cité comme l’homme le plus riche de toute l’histoire."},
 {e:"🏰",d:"De l’an 500 à 1500",n:"Le Moyen Âge",t:"En Europe, c’est l’époque des châteaux forts, des chevaliers, des rois et des cathédrales.",sv:"Les chevaliers portaient des armures qui pouvaient peser plus de 20 kilos !"},
 {e:"⛵",d:"1492",n:"Les grandes découvertes",t:"Des marins européens ont traversé les océans avec des bateaux à voiles. Christophe Colomb est arrivé en Amérique.",sv:"Les marins s’orientaient avec les étoiles et la boussole."},
 {e:"🎨",d:"Vers 1500",n:"La Renaissance",t:"Les artistes et les savants ont inventé de nouvelles choses. Léonard de Vinci a peint la Joconde et dessiné des machines volantes.",sv:"L’imprimerie de Gutenberg a permis de fabriquer des livres beaucoup plus vite."},
 {e:"🇫🇷",d:"1789",n:"La Révolution française",t:"Le peuple français a voulu plus de justice. La Déclaration des droits de l’homme dit que tous les hommes naissent libres et égaux en droits.",sv:"Le 14 juillet, fête nationale française, rappelle la prise de la Bastille en 1789."},
 {e:"🚂",d:"Vers 1800",n:"La révolution industrielle",t:"La machine à vapeur, les trains et les usines ont changé la vie des gens. On a commencé à fabriquer beaucoup d’objets.",sv:"Les premiers trains roulaient moins vite qu’un cheval au galop."},
 {e:"⛓️",d:"1848",n:"La fin de l’esclavage en France",t:"Pendant longtemps, des millions d’Africains ont été arrachés à leur pays et forcés à travailler sans liberté. En 1848, la France a aboli l’esclavage.",sv:"Chaque année, le 10 mai, la France se souvient de cette histoire."},
 {e:"💡",d:"Vers 1880–1903",n:"L’électricité et l’avion",t:"L’ampoule électrique a éclairé les maisons, puis en 1903 les frères Wright ont fait voler le premier avion.",sv:"Le premier vol en avion n’a duré que 12 secondes !"},
 {e:"🕊️",d:"1914–1945",n:"Les deux guerres mondiales",t:"Le monde a connu deux grandes guerres très tristes. Ensuite, les pays ont créé l’ONU pour essayer de garder la paix.",sv:"Le 11 novembre et le 8 mai, en France, on se souvient de la fin de ces guerres."},
 {e:"✊🏾",d:"1950–1960",n:"Les indépendances africaines",t:"Beaucoup de pays d’Afrique sont devenus libres et indépendants. La Mauritanie, le Sénégal et le Mali sont devenus indépendants en 1960.",sv:"Le 28 novembre est la fête de l’indépendance de la Mauritanie."},
 {e:"👨‍🚀",d:"1969",n:"Les premiers pas sur la Lune",t:"Neil Armstrong et Buzz Aldrin ont marché sur la Lune. Le monde entier les a regardés à la télévision.",sv:"Leurs traces de pas sont toujours là-haut, car il n’y a pas de vent sur la Lune."},
 {e:"💻",d:"Aujourd’hui",n:"Internet et les ordinateurs",t:"Les ordinateurs, les téléphones et Internet relient le monde entier. On peut parler avec quelqu’un à l’autre bout de la Terre.",sv:"Et l’histoire continue… c’est toi qui vas écrire la suite !"}
];
const PERS=[
 {e:"👑",n:"Toutânkhamon",d:"Égypte, il y a 3 300 ans",t:"Un pharaon devenu roi à 9 ans. Son tombeau rempli de trésors en or a été découvert en 1922."},
 {e:"🏺",n:"Cléopâtre",d:"Égypte, il y a 2 000 ans",t:"La dernière reine d’Égypte. Elle parlait plusieurs langues et était très intelligente."},
 {e:"🧮",n:"Al-Khwârizmî",d:"Bagdad, vers l’an 800",t:"Un grand savant des mathématiques. Le mot « algèbre » vient d’un de ses livres."},
 {e:"🩺",n:"Avicenne (Ibn Sina)",d:"Perse, vers l’an 1000",t:"Un grand médecin. Ses livres ont servi à soigner les gens pendant des centaines d’années."},
 {e:"👑",n:"Soundiata Keïta",d:"Mali, vers 1235",t:"Le fondateur de l’empire du Mali. Enfant, il ne pouvait pas marcher, mais il est devenu un grand roi."},
 {e:"💰",n:"Mansa Moussa",d:"Mali, vers 1324",t:"Le roi du Mali, si riche qu’en allant à La Mecque, il distribuait de l’or partout sur son chemin."},
 {e:"🧭",n:"Ibn Battûta",d:"Maroc, vers 1350",t:"Un grand voyageur. Il a parcouru l’Afrique, l’Asie et l’Europe pendant 30 ans."},
 {e:"⚔️",n:"Jeanne d’Arc",d:"France, vers 1430",t:"Une jeune fille courageuse qui a mené l’armée française au Moyen Âge."},
 {e:"🎨",n:"Léonard de Vinci",d:"Italie, vers 1500",t:"Peintre de la Joconde et inventeur génial : il a imaginé des machines volantes et des sous-marins."},
 {e:"⛵",n:"Christophe Colomb",d:"1492",t:"Un navigateur qui a traversé l’océan Atlantique et est arrivé en Amérique."},
 {e:"🎩",n:"Napoléon Bonaparte",d:"France, vers 1800",t:"Un empereur des Français. Il a créé les lycées et le Code civil, des lois qu’on utilise encore."},
 {e:"⛓️",n:"Toussaint Louverture",d:"Haïti, vers 1800",t:"Un ancien esclave devenu chef. Il s’est battu pour la liberté des esclaves à Haïti."},
 {e:"📖",n:"Victor Hugo",d:"France, 1802–1885",t:"Un très grand écrivain français. Il a écrit « Les Misérables » et défendu les pauvres."},
 {e:"⚗️",n:"Marie Curie",d:"Pologne et France, vers 1900",t:"Une grande scientifique. La première femme à gagner un prix Nobel… et elle en a gagné deux !"},
 {e:"🧠",n:"Albert Einstein",d:"Allemagne, vers 1905",t:"Un savant de génie qui a expliqué la lumière, le temps et l’espace."},
 {e:"🕊️",n:"Martin Luther King",d:"États-Unis, 1963",t:"Il s’est battu sans violence pour que les Noirs et les Blancs aient les mêmes droits. Il a dit : « J’ai un rêve »."},
 {e:"✊🏾",n:"Nelson Mandela",d:"Afrique du Sud, 1994",t:"Après 27 ans de prison pour ses idées, il est devenu président et a réuni son pays dans la paix."},
 {e:"👨‍🚀",n:"Neil Armstrong",d:"États-Unis, 1969",t:"Le premier homme à marcher sur la Lune. Il a dit : « C’est un petit pas pour l’homme, un bond de géant pour l’humanité »."},
 {e:"🛰️",n:"Thomas Pesquet",d:"France, aujourd’hui",t:"Un astronaute français qui a vécu dans la Station spatiale internationale, au-dessus de la Terre."},
 {e:"🌳",n:"Wangari Maathai",d:"Kenya, 2004",t:"Elle a fait planter des millions d’arbres en Afrique et a reçu le prix Nobel de la paix."}
];

/* ---------- la France ---------- */
const FRANCE=[
 {e:"🇫🇷",n:"Les symboles",c:"c5",f:[["🔵⚪🔴","Le drapeau","Bleu, blanc, rouge : c’est le drapeau tricolore."],["👩","Marianne","Elle représente la République française. On la voit sur les timbres et les pièces."],["🐓","Le coq","C’est l’animal symbole de la France."],["📜","La devise","Liberté, Égalité, Fraternité."],["🎵","L’hymne","La Marseillaise, le chant de la France."],["🎆","Le 14 juillet","La fête nationale, avec des défilés et des feux d’artifice."]]},
 {e:"🗺️",n:"La carte de France",c:"c2",f:[["⬡","L’Hexagone","La France a presque six côtés : on l’appelle l’Hexagone."],["🏙️","Paris","La capitale de la France, traversée par la Seine."],["🧩","Les régions","La France a 13 régions en métropole et 5 régions d’outre-mer."],["🌴","L’outre-mer","La Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte sont aussi la France, très loin !"],["🏡","Les habitants","Environ 68 millions de personnes vivent en France."],["🗣️","La langue","On parle français, et aussi des langues régionales comme le breton ou le créole."]]},
 {e:"🏔️",n:"Montagnes, fleuves et mers",c:"c3",f:[["🏔️","Le mont Blanc","La plus haute montagne de France : 4 805 mètres, dans les Alpes."],["⛰️","Les montagnes","Les Alpes, les Pyrénées, le Massif central, le Jura et les Vosges."],["🌊","La Loire","Le plus long fleuve de France, avec de magnifiques châteaux."],["🏞️","La Seine","Le fleuve qui traverse Paris."],["💧","Le Rhône et la Garonne","Le Rhône va vers la Méditerranée, la Garonne vers l’océan."],["🏖️","Les mers","La Manche, la mer du Nord, l’océan Atlantique et la mer Méditerranée."]]},
 {e:"🏙️",n:"Les grandes villes",c:"c6",f:[["🗼","Paris","La capitale, avec la tour Eiffel et le Louvre."],["⛵","Marseille","Le grand port de la Méditerranée."],["🦁","Lyon","La ville de la gastronomie et de la fête des Lumières."],["🚀","Toulouse","La ville rose, où l’on fabrique des avions et des fusées."],["🍷","Bordeaux","Une belle ville au bord de la Garonne."],["🌴","Nice","La ville de la baie des Anges, au soleil."],["🧇","Lille","Une ville du Nord, connue pour ses gaufres."],["🎄","Strasbourg","Une ville d’Alsace, célèbre pour son marché de Noël."],["🐘","Nantes","La ville du grand éléphant mécanique."]]},
 {e:"🏰",n:"Les monuments",c:"c1",f:[["🗼","La tour Eiffel","Construite en 1889, elle est faite de fer."],["🖼️","Le Louvre","Le plus grand musée du monde, où se trouve la Joconde."],["🏝️","Le Mont-Saint-Michel","Une abbaye sur un rocher, entourée par la mer à marée haute."],["👑","Le château de Versailles","Le palais du roi Louis XIV, avec la galerie des Glaces."],["🏛️","L’Arc de Triomphe","Un grand monument au bout des Champs-Élysées."],["⛪","Notre-Dame de Paris","Une cathédrale de plus de 850 ans, restaurée après l’incendie de 2019."],["🌉","Le pont du Gard","Un pont construit par les Romains il y a 2 000 ans."],["🏰","Les châteaux de la Loire","Chambord, Chenonceau… des châteaux de rois."]]},
 {e:"🧀",n:"Ce qu’on mange",c:"c4",f:[["🥖","La baguette","Le pain long et croustillant."],["🥐","Le croissant","Pour le petit-déjeuner."],["🧀","Les fromages","Il y en a plus de 1 000 sortes en France !"],["🥞","Les crêpes","Une spécialité de Bretagne."],["🍲","Le pot-au-feu","Un plat de viande et de légumes."],["🫓","La galette des rois","Le gâteau de janvier, avec une fève cachée dedans."]]},
 {e:"🎉",n:"Fêtes et traditions",c:"c7",f:[["🎆","Le 14 juillet","La fête nationale."],["🎄","Noël","Le 25 décembre."],["👑","L’Épiphanie","On partage la galette des rois en janvier."],["🎶","La fête de la musique","Le 21 juin, on joue de la musique dans les rues."],["🌙","L’Aïd","De nombreuses familles en France fêtent l’Aïd el-Fitr et l’Aïd el-Kebir."],["🕊️","Le 11 novembre","On se souvient de la fin de la Première Guerre mondiale."]]}
];
const REGIONS=[
 ["Île-de-France","Paris","🗼","La région de la capitale."],["Hauts-de-France","Lille","🧇","Les gaufres et les beffrois."],["Normandie","Rouen","🐄","Les vaches, les pommes et le Mont-Saint-Michel."],["Bretagne","Rennes","🥞","Les crêpes, les phares et la mer."],["Pays de la Loire","Nantes","🐘","Le grand éléphant de Nantes."],["Centre-Val de Loire","Orléans","🏰","Les châteaux de la Loire."],["Grand Est","Strasbourg","🥨","Les cigognes et les marchés de Noël."],["Bourgogne-Franche-Comté","Dijon","🍯","La moutarde et le pain d’épices."],["Nouvelle-Aquitaine","Bordeaux","🏄","La dune du Pilat et les vagues."],["Auvergne-Rhône-Alpes","Lyon","🏔️","Les volcans d’Auvergne et les Alpes."],["Occitanie","Toulouse","🚀","Les avions et les Pyrénées."],["Provence-Alpes-Côte d’Azur","Marseille","🌻","La lavande, le soleil et la mer."],["Corse","Ajaccio","🏝️","L’île de Beauté."],["Guadeloupe","Basse-Terre","🌋","Une île des Caraïbes avec un volcan, la Soufrière."],["Martinique","Fort-de-France","🌺","L’île aux fleurs."],["Guyane","Cayenne","🚀","En Amérique du Sud : on y lance des fusées !"],["La Réunion","Saint-Denis","🌋","Une île de l’océan Indien avec le volcan du Piton de la Fournaise."],["Mayotte","Mamoudzou","🐢","Une île où viennent pondre les tortues marines."]
];
const EUROPE=[
 ["🇪🇺","L’Union européenne","27 pays travaillent ensemble pour vivre en paix et commercer."],["💶","L’euro","20 pays de l’Union utilisent la même monnaie : l’euro."],["⭐","Le drapeau européen","12 étoiles dorées en cercle sur un fond bleu."],["🗣️","Les langues","L’Union européenne a 24 langues officielles !"],["🎵","L’hymne","L’« Ode à la joie », une musique de Beethoven."],["🕊️","Le 9 mai","C’est la journée de l’Europe."]
];

/* ---------- les langues ---------- */
const LANGS=[
 {n:"Français",l:"fr-FR",bj:"Bonjour",me:"Merci",ar:"Au revoir",e:"🇫"},
 {n:"Arabe",l:"ar-SA",bj:"السلام عليكم",bjr:"As-salâm alaykoum",me:"شكرا",mer:"Choukran",ar:"مع السلامة",arr:"Ma‘a salâma"},
 {n:"Hassanya",l:"",bj:"Is-selaamu ‘aleykum",bjr:"is sélamou aléïkoum",me:"Shukran",mer:"choukrane",ar:"Ma‘a is-selaam",arr:"maa is sélam"},
 {n:"Anglais",l:"en-GB",bj:"Hello",me:"Thank you",ar:"Goodbye"},
 {n:"Espagnol",l:"es-ES",bj:"Hola",me:"Gracias",ar:"Adiós"},
 {n:"Wolof",l:"",bj:"Nanga def",me:"Jërëjëf",ar:"Ba beneen yoon"},
 {n:"Peul (pulaar)",l:"",bj:"Jam waali",me:"A jaaraama",ar:"Ñalleen e jam"},
 {n:"Soninké",l:"",bj:"An moxo",me:"Nwaari",ar:"Kanma doroxo"},
 {n:"Bambara",l:"",bj:"I ni ce",me:"I ni ce",ar:"K’an bɛn"},
 {n:"Allemand",l:"de-DE",bj:"Hallo",me:"Danke",ar:"Auf Wiedersehen"},
 {n:"Italien",l:"it-IT",bj:"Ciao",me:"Grazie",ar:"Arrivederci"},
 {n:"Portugais",l:"pt-PT",bj:"Olá",me:"Obrigado",ar:"Adeus"},
 {n:"Chinois",l:"zh-CN",bj:"你好",bjr:"Nǐ hǎo",me:"谢谢",mer:"Xièxie",ar:"再见",arr:"Zàijiàn"},
 {n:"Japonais",l:"ja-JP",bj:"こんにちは",bjr:"Konnichiwa",me:"ありがとう",mer:"Arigatō",ar:"さようなら",arr:"Sayōnara"},
 {n:"Swahili",l:"",bj:"Jambo",me:"Asante",ar:"Kwaheri"},
 {n:"Russe",l:"ru-RU",bj:"Привет",bjr:"Privet",me:"Спасибо",mer:"Spassiba",ar:"До свидания",arr:"Da svidania"}
];
const ABC=[["A","🛩️","Avion"],["B","🍌","Banane"],["C","🐪","Chameau"],["D","🐬","Dauphin"],["E","🐘","Éléphant"],["F","🌸","Fleur"],["G","🦒","Girafe"],["H","🦉","Hibou"],["I","🏝️","Île"],["J","🧃","Jus"],["K","🥝","Kiwi"],["L","🦁","Lion"],["M","🌙","Maison? Non : Mouton"],["N","☁️","Nuage"],["O","🍊","Orange"],["P","🐧","Pingouin"],["Q","🔟","Quatre? Non : Quille"],["R","🚀","Fusée? Non : Robot"],["S","☀️","Soleil"],["T","🐢","Tortue"],["U","🦄","Univers"],["V","🚲","Vélo"],["W","🚃","Wagon"],["X","🎹","Xylophone"],["Y","🧘","Yoga"],["Z","🦓","Zèbre"]];
/* corrections : mots simples et images justes */
ABC[12]=["M","🐑","Mouton"];ABC[16]=["Q","🎳","Quille"];ABC[17]=["R","🤖","Robot"];ABC[20]=["U","🌌","Univers"];
const ARABE=[["ا","أَلِف","alif"],["ب","بَاء","ba"],["ت","تَاء","ta"],["ث","ثَاء","tha"],["ج","جِيم","djim"],["ح","حَاء","ḥa"],["خ","خَاء","kha"],["د","دَال","dal"],["ذ","ذَال","dhal"],["ر","رَاء","ra"],["ز","زَاي","zay"],["س","سِين","sin"],["ش","شِين","chin"],["ص","صَاد","ṣad"],["ض","ضَاد","ḍad"],["ط","طَاء","ṭa"],["ظ","ظَاء","ẓa"],["ع","عَيْن","ayn"],["غ","غَيْن","ghayn"],["ف","فَاء","fa"],["ق","قَاف","qaf"],["ك","كَاف","kaf"],["ل","لَام","lam"],["م","مِيم","mim"],["ن","نُون","noun"],["ه","هَاء","ha"],["و","وَاو","waw"],["ي","يَاء","ya"]];
const NOMBRES=[[1,"un","one","واحد","wahid"],[2,"deux","two","اثنان","ithnan"],[3,"trois","three","ثلاثة","thalatha"],[4,"quatre","four","أربعة","arba‘a"],[5,"cinq","five","خمسة","khamsa"],[6,"six","six","ستة","sitta"],[7,"sept","seven","سبعة","sab‘a"],[8,"huit","eight","ثمانية","thamaniya"],[9,"neuf","nine","تسعة","tis‘a"],[10,"dix","ten","عشرة","‘achara"]];
const COULEURS=[["#ff4d4d","rouge","red","أحمر"],["#2a7de1","bleu","blue","أزرق"],["#2bb673","vert","green","أخضر"],["#ffd93c","jaune","yellow","أصفر"],["#ff8c42","orange","orange","برتقالي"],["#8e5cf7","violet","purple","بنفسجي"],["#ffffff","blanc","white","أبيض"],["#1d2340","noir","black","أسود"]];

/* ---------- la Lune ---------- */
const LUNE=[
 ["📏","La distance","La Lune est à environ 384 400 km de la Terre. En voiture, sans jamais s’arrêter, il faudrait à peu près 5 mois pour y aller !"],
 ["⚪","Sa taille","Elle mesure 3 474 km de large : presque 4 fois plus petite que la Terre."],
 ["🦘","On saute plus haut","Sur la Lune, on est 6 fois plus léger. Tu pourrais sauter 6 fois plus haut !"],
 ["🌡️","Chaud et froid","Le jour, il fait jusqu’à 120 °C. La nuit, il fait environ −170 °C. Brrr !"],
 ["💨","Pas d’air","Il n’y a pas d’air ni de vent : les traces de pas des astronautes sont toujours là."],
 ["🔦","Elle ne brille pas","La Lune n’a pas sa propre lumière : elle renvoie la lumière du Soleil, comme un miroir."],
 ["🔄","Son tour de la Terre","Elle fait le tour de la Terre en 27 jours. On voit toujours la même face : l’autre s’appelle la face cachée."],
 ["🌊","Les marées","La Lune attire l’eau des océans : c’est ce qui fait monter et descendre la mer."],
 ["🕳️","Les cratères","Ses trous ronds, les cratères, ont été faits par des cailloux venus de l’espace."],
 ["🎂","Son âge","Elle a environ 4,5 milliards d’années, presque autant que la Terre."],
 ["🐌","Elle s’éloigne","Chaque année, la Lune s’éloigne de la Terre d’environ 4 centimètres."],
 ["⚡","La lumière de la Lune","La lumière met à peine plus d’une seconde pour aller de la Lune à la Terre."],
 ["🌙","Le calendrier lunaire","Le calendrier musulman suit la Lune : chaque mois commence quand on aperçoit le fin croissant, le hilal. C’est ainsi qu’on sait quand commence le Ramadan."]
];
const MISSIONS=[
 ["1959","🛰️","Luna 2","Une sonde de l’Union soviétique est le premier objet humain à toucher la Lune."],
 ["1969","👨‍🚀","Apollo 11","Neil Armstrong et Buzz Aldrin marchent sur la Lune pour la première fois."],
 ["1969–1972","🚶","12 astronautes","En tout, 12 astronautes ont marché sur la Lune."],
 ["1971","🚙","La voiture lunaire","Les astronautes conduisent une voiture électrique sur la Lune !"],
 ["2019","🇨🇳","Chang’e 4","Un robot chinois se pose sur la face cachée de la Lune pour la première fois."],
 ["Bientôt","🚀","Artemis","Le programme Artemis prépare le retour des astronautes sur la Lune, avec la première femme."]
];
const PHASES=["Nouvelle lune","Premier croissant","Premier quartier","Lune gibbeuse croissante","Pleine lune","Lune gibbeuse décroissante","Dernier quartier","Dernier croissant"];

/* ---------- les histoires de Petite Lune ---------- */
const CONTES=[
 {e:"🌙",n:"Petite Lune ne veut pas dormir",p:[["🌙","Il était une fois, tout là-haut dans le ciel, une petite lune qui ne voulait jamais dormir."],["⭐","« Pourquoi dormir ? » demandait-elle aux étoiles. « Je veux voir tout ce qui se passe sur la Terre ! »"],["🦉","Le vieux hibou lui répondit doucement : « Tu brilles toute la nuit pour que les enfants n’aient pas peur du noir. »"],["🛏️","Petite Lune regarda en bas. Elle vit un petit garçon qui s’endormait en souriant, éclairé par sa douce lumière."],["💛","Alors Petite Lune comprit : elle veillait sur les rêves des enfants. Et elle brilla, toute fière, jusqu’au matin. Bonne nuit !"]]},
 {e:"☁️",n:"Le nuage qui avait peur du noir",p:[["☁️","Nino était un petit nuage tout blanc qui adorait le soleil."],["🌆","Mais chaque soir, quand le ciel devenait sombre, Nino tremblait : « J’ai peur du noir ! »"],["⭐","Une étoile s’approcha : « Regarde autour de toi, Nino. La nuit, le ciel est plein de lumières. »"],["🌌","Nino ouvrit grand les yeux : des milliers d’étoiles scintillaient, et la Lune lui faisait un clin d’œil."],["😴","Depuis ce soir-là, Nino n’a plus peur. Il s’endort en comptant les étoiles. Une, deux, trois… Bonne nuit !"]]},
 {e:"🐪",n:"Le petit dromadaire qui comptait les étoiles",p:[["🐪","Dans le désert de Mauritanie vivait un petit dromadaire appelé Bilal."],["🏜️","Chaque soir, après une longue marche dans les dunes, Bilal se couchait sur le sable encore tiède."],["✨","Il levait la tête et comptait les étoiles : « Une, deux, trois… il y en a trop ! »"],["👵","Sa grand-mère lui dit : « Les étoiles montrent le chemin aux voyageurs. Elles veillent sur nous. »"],["😴","Bilal ferma les yeux en pensant à toutes ces petites lumières. Et il s’endormit, le cœur tranquille. Bonne nuit, Bilal !"]]},
 {e:"🐢",n:"La tortue et le grand voyage",p:[["🐢","Sur une plage, une toute petite tortue sortit de son œuf, au clair de lune."],["🌊","« Où dois-je aller ? » se demanda-t-elle. La Lune brillait sur la mer comme un chemin d’argent."],["🦀","Un crabe lui dit : « Suis la lumière de la Lune, elle te mènera à l’océan ! »"],["🐠","La petite tortue marcha, marcha… et plouf ! Elle plongea dans l’eau et rencontra des poissons de toutes les couleurs."],["💙","Un jour, quand elle sera grande, elle reviendra sur cette même plage. Bonne nuit, petite tortue !"]]},
 {e:"🐱",n:"Le chat qui voulait toucher la Lune",p:[["🐱","Moustache, le petit chat, regardait la Lune par la fenêtre. « Elle a l’air si douce ! Je veux la toucher. »"],["🪜","Il grimpa sur le fauteuil, puis sur l’armoire, puis sur le toit… mais la Lune était toujours aussi loin."],["🦉","Le hibou rit gentiment : « La Lune est très, très loin, Moustache. Même les fusées mettent trois jours pour y aller ! »"],["🥛","Moustache redescendit. Dans sa gamelle de lait, il vit… le reflet de la Lune !"],["😺","« Je l’ai trouvée ! » ronronna-t-il. Et il s’endormit, la Lune tout près de lui. Bonne nuit, Moustache !"]]},
 {e:"🧸",n:"Nounours et l’étoile filante",p:[["🧸","Nounours était le doudou préféré d’un petit garçon. Chaque nuit, il veillait sur son sommeil."],["🌠","Une nuit, Nounours vit passer une étoile filante. « Vite, un vœu ! » chuchota-t-il."],["💭","Nounours réfléchit. Voulait-il des bonbons ? Un château ? Une fusée ?"],["💛","Non. Il fit le vœu que son petit garçon fasse toujours de beaux rêves."],["😴","Le lendemain matin, le petit garçon se réveilla en souriant : « J’ai fait un rêve merveilleux ! » Nounours, lui, savait pourquoi. Bonne nuit !"]]}
];

/* ---------- quiz supplémentaires ---------- */
const QZ_PLUS=[
 ["Quelle est la capitale de la France ?",[["🗼","Paris"],["⛵","Marseille"],["🦁","Lyon"]],0,"Paris est la capitale de la France."],
 ["Quelle est la devise de la France ?",[["📜","Liberté, Égalité, Fraternité"],["🍕","Pizza, Pâtes, Glace"],["⚽","Un, deux, trois"]],0,"La devise de la France est Liberté, Égalité, Fraternité."],
 ["Quelle est la plus haute montagne de France ?",[["🏔️","Le mont Blanc"],["🗻","Le mont Fuji"],["⛰️","La colline du parc"]],0,"Le mont Blanc mesure 4 805 mètres."],
 ["Quel fleuve traverse Paris ?",[["🌊","La Seine"],["🏜️","Le Nil"],["🌳","L’Amazone"]],0,"La Seine traverse Paris."],
 ["Qui a marché le premier sur la Lune ?",[["👨‍🚀","Neil Armstrong"],["🎨","Léonard de Vinci"],["👑","Napoléon"]],0,"Neil Armstrong, en 1969."],
 ["Qui a construit les pyramides ?",[["🔺","Les Égyptiens"],["🛡️","Les Romains"],["🤖","Des robots"]],0,"Les anciens Égyptiens ont construit les pyramides."],
 ["Sur quel continent sont nés les premiers humains ?",[["🌍","L’Afrique"],["🧊","L’Antarctique"],["🦘","L’Océanie"]],0,"Les premiers humains sont nés en Afrique."],
 ["Comment dit-on « merci » en arabe ?",[["🙏","Choukran"],["👋","Hello"],["🌸","Ciao"]],0,"Merci se dit choukran en arabe."],
 ["Comment dit-on « bonjour » en anglais ?",[["👋","Hello"],["🌸","Hola"],["🎌","Konnichiwa"]],0,"Bonjour se dit hello en anglais."],
 ["Pourquoi la Lune brille-t-elle ?",[["☀️","Elle renvoie la lumière du Soleil"],["💡","Elle a une ampoule"],["🔥","Elle est en feu"]],0,"La Lune renvoie la lumière du Soleil."],
 ["Sur la Lune, on saute…",[["🦘","Plus haut"],["🐌","Moins haut"],["🚫","Pas du tout"]],0,"On est 6 fois plus léger sur la Lune, donc on saute plus haut."],
 ["Quelle est la capitale de la Mauritanie ?",[["🐪","Nouakchott"],["🗼","Paris"],["🐼","Pékin"]],0,"Nouakchott est la capitale de la Mauritanie."],
 ["Quel roi du Mali était très riche ?",[["💰","Mansa Moussa"],["🎩","Napoléon"],["👑","Le roi Lion"]],0,"Mansa Moussa était un roi du Mali très riche."],
 ["Que fêtent les Français le 14 juillet ?",[["🎆","La fête nationale"],["🎄","Noël"],["🎂","Leur anniversaire"]],0,"Le 14 juillet est la fête nationale."],
 ["Quel animal est le symbole de la France ?",[["🐓","Le coq"],["🦘","Le kangourou"],["🐼","Le panda"]],0,"Le coq est le symbole de la France."],
 ["Où se trouve la Grande Muraille ?",[["🧱","En Chine"],["🗽","Aux États-Unis"],["🏰","En Bretagne"]],0,"La Grande Muraille est en Chine."],
 ["Avec quoi écrivaient les anciens Égyptiens ?",[["📜","Des hiéroglyphes"],["💻","Un ordinateur"],["📱","Un téléphone"]],0,"Les Égyptiens écrivaient avec des hiéroglyphes."],
 ["Combien de pays y a-t-il en Afrique ?",[["5️⃣","5"],["🔟","10"],["🌍","54"]],2,"L’Afrique compte 54 pays."],
 ["Quelle monnaie utilise-t-on en France ?",[["💶","L’euro"],["💵","Le dollar"],["🪙","Le caillou"]],0,"En France, on paie en euros."],
 ["Que se passe-t-il au Mont-Saint-Michel à marée haute ?",[["🌊","La mer l’entoure"],["❄️","Il neige"],["🔥","Il fait très chaud"]],0,"À marée haute, la mer entoure le Mont-Saint-Michel."],
 ["Quel est le plus grand continent ?",[["🐼","L’Asie"],["🦘","L’Océanie"],["🗼","L’Europe"]],0,"L’Asie est le plus grand continent."],
 ["Qui a peint la Joconde ?",[["🎨","Léonard de Vinci"],["👨‍🚀","Neil Armstrong"],["📖","Victor Hugo"]],0,"C’est Léonard de Vinci."],
 ["Quelle est la plus haute montagne du monde ?",[["🏔️","L’Everest"],["🗻","Le mont Fuji"],["⛰️","Le mont Blanc"]],0,"L’Everest mesure 8 849 mètres."],
 ["Que font les abeilles avec le nectar des fleurs ?",[["🍯","Du miel"],["🧃","Du jus"],["🍫","Du chocolat"]],0,"Les abeilles font du miel."]
];

/* ---------- vocabulaire trilingue : [emoji, français, anglais, arabe, prononciation arabe] ---------- */
const VOCAB=[
 {n:"Les animaux",e:"🐾",w:[["🐱","le chat","cat","قطة","qitta"],["🐶","le chien","dog","كلب","kalb"],["🐴","le cheval","horse","حصان","ḥiṣân"],["🐪","le chameau","camel","جمل","jamal"],["🦁","le lion","lion","أسد","asad"],["🐦","l’oiseau","bird","طائر","ṭâ’ir"],["🐟","le poisson","fish","سمكة","samaka"],["🐄","la vache","cow","بقرة","baqara"],["🐑","le mouton","sheep","خروف","kharouf"],["🐘","l’éléphant","elephant","فيل","fîl"]]},
 {n:"La famille",e:"🏡",w:[["👨","papa","dad","أب","ab"],["👩","maman","mum","أم","oumm"],["👦","le frère","brother","أخ","akh"],["👧","la sœur","sister","أخت","oukht"],["👴","le grand-père","grandfather","جد","jadd"],["👵","la grand-mère","grandmother","جدة","jadda"],["👶","le bébé","baby","طفل","ṭifl"],["🧒","l’ami","friend","صديق","ṣadîq"]]},
 {n:"La nourriture",e:"🍎",w:[["🍞","le pain","bread","خبز","khoubz"],["💧","l’eau","water","ماء","mâ’"],["🥛","le lait","milk","حليب","ḥalîb"],["🍎","la pomme","apple","تفاحة","touffâḥa"],["🍌","la banane","banana","موزة","mawza"],["🍚","le riz","rice","أرز","arouzz"],["🌴","les dattes","dates","تمر","tamr"],["🍵","le thé","tea","شاي","châï"]]},
 {n:"Le corps",e:"🧍",w:[["🗣️","la tête","head","رأس","ra’s"],["✋","la main","hand","يد","yad"],["🦶","le pied","foot","قدم","qadam"],["👁️","l’œil","eye","عين","‘ayn"],["👃","le nez","nose","أنف","anf"],["👄","la bouche","mouth","فم","fam"],["👂","l’oreille","ear","أذن","oudhoun"],["❤️","le cœur","heart","قلب","qalb"]]},
 {n:"La maison",e:"🏠",w:[["🏠","la maison","house","بيت","bayt"],["🚪","la porte","door","باب","bâb"],["📖","le livre","book","كتاب","kitâb"],["✏️","le crayon","pencil","قلم","qalam"],["🚗","la voiture","car","سيارة","sayyâra"],["🛏️","le lit","bed","سرير","sarîr"],["🪑","la chaise","chair","كرسي","koursî"],["⚽","le ballon","ball","كرة","koura"]]},
 {n:"La nature",e:"🌳",w:[["☀️","le soleil","sun","شمس","chams"],["🌙","la lune","moon","قمر","qamar"],["⭐","l’étoile","star","نجمة","najma"],["🌳","l’arbre","tree","شجرة","chajara"],["🌸","la fleur","flower","زهرة","zahra"],["🌊","la mer","sea","بحر","baḥr"],["🌧️","la pluie","rain","مطر","maṭar"],["☁️","le nuage","cloud","سحابة","saḥâba"]]}
];
const PHRASES=[
 ["👋","Bonjour","Hello","السلام عليكم","as-salâmou ‘alaykoum"],
 ["🙏","Merci","Thank you","شكرا","choukran"],
 ["🥺","S’il te plaît","Please","من فضلك","min faḍlik"],
 ["🙋","Je m’appelle Youssouf","My name is Youssouf","اسمي يوسف","ismî Yoûsouf"],
 ["😊","Comment ça va ?","How are you?","كيف حالك؟","kayfa ḥâlouk"],
 ["👍","Ça va bien","I am fine","أنا بخير","anâ bi-khayr"],
 ["✅","Oui","Yes","نعم","na‘am"],
 ["❌","Non","No","لا","lâ"],
 ["😴","Bonne nuit","Good night","تصبح على خير","touṣbiḥ ‘alâ khayr"],
 ["❤️","Je t’aime","I love you","أحبك","ouḥibbouk"],
 ["🍽️","Bon appétit","Enjoy your meal","بالهناء والشفاء","bil-hanâ’ wach-chifâ’"],
 ["👋","Au revoir","Goodbye","مع السلامة","ma‘a s-salâma"]
];
const JOURS=[["lundi","Monday","الاثنين"],["mardi","Tuesday","الثلاثاء"],["mercredi","Wednesday","الأربعاء"],["jeudi","Thursday","الخميس"],["vendredi","Friday","الجمعة"],["samedi","Saturday","السبت"],["dimanche","Sunday","الأحد"]];
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const SAISONS=[["🌸","le printemps","spring"],["☀️","l’été","summer"],["🍂","l’automne","autumn"],["❄️","l’hiver","winter"]];
const VOYELLES=["a","e","i","o","u"];
const CONSONNES=["b","d","f","l","m","n","p","r","s","t","v"];

/* ---------- pages détaillées : monument (mo) et animal (an) de chaque pays ---------- */
const DETAILS={
 fr:{mo:"La tour Eiffel a été construite en 1889 par l’ingénieur Gustave Eiffel pour une grande exposition. Elle est faite de 18 000 morceaux de fer et on la repeint tous les 7 ans. La nuit, elle scintille de mille lumières !",an:"Le coq chante « cocorico » au lever du soleil. Il est devenu le symbole de la France parce que les anciens Gaulois étaient associés à cet oiseau fier et courageux."},
 de:{mo:"Le château de Neuschwanstein est perché sur une colline au milieu des forêts. Un roi rêveur, Louis II de Bavière, l’a fait construire comme un château de conte de fées.",an:"L’aigle a une vue extraordinaire : il peut voir un lapin à plus d’un kilomètre ! C’est le symbole de l’Allemagne."},
 be:{mo:"L’Atomium est un immense monument en forme d’atome, fait de 9 grosses boules brillantes. On peut monter dedans et se promener dans les tubes !",an:"Le lion est le symbole de la Belgique. On le voit sur les drapeaux et les blasons depuis le Moyen Âge."},
 ch:{mo:"Le Cervin est une montagne en forme de pyramide pointue, haute de 4 478 mètres. Elle est couverte de neige toute l’année.",an:"En Suisse, les vaches portent de grosses cloches autour du cou. En été, elles montent dans les alpages manger l’herbe des montagnes."},
 it:{mo:"Le Colisée est un immense théâtre rond construit par les Romains il y a presque 2 000 ans. 50 000 personnes pouvaient s’y asseoir pour regarder des spectacles.",an:"Selon une légende, les fondateurs de Rome, deux jumeaux, ont été nourris par une louve. Le loup est donc un symbole de l’Italie."},
 es:{mo:"La Sagrada Família est une église immense et colorée de Barcelone. L’architecte Gaudí a commencé à la construire il y a plus de 140 ans… et elle n’est toujours pas terminée !",an:"Le taureau est un animal très fort, avec de grandes cornes. On le voit souvent sur les panneaux le long des routes d’Espagne."},
 pt:{mo:"À Lisbonne, de vieux tramways jaunes montent et descendent les rues très pentues de la ville en faisant ding-ding !",an:"Selon une légende, un coq a sauvé un innocent en chantant. Depuis, le coq de Barcelos, tout coloré, porte bonheur au Portugal."},
 uk:{mo:"Big Ben est la grosse cloche de la tour de l’horloge, à Londres. Elle sonne les heures depuis plus de 160 ans : BONG, BONG !",an:"Le lion est le symbole des rois d’Angleterre depuis des centaines d’années. Il représente le courage."},
 ie:{mo:"Les falaises de Moher tombent à pic dans l’océan, aussi hautes qu’un immeuble de 70 étages. Des milliers d’oiseaux marins, comme les macareux, y font leurs nids.",an:"En Irlande, il y a beaucoup de moutons dans les prairies vertes. Leur laine sert à tricoter des pulls bien chauds."},
 nl:{mo:"Au printemps, les champs de tulipes forment de grandes bandes de couleurs : rouge, jaune, rose, violet. Les moulins à vent servaient autrefois à pomper l’eau.",an:"Les vaches noires et blanches des Pays-Bas donnent du lait pour faire des fromages comme le gouda."},
 gr:{mo:"Le Parthénon est un temple de marbre blanc construit il y a 2 500 ans sur une colline d’Athènes, l’Acropole. Il était dédié à la déesse Athéna.",an:"La chouette était l’oiseau de la déesse Athéna. C’était le symbole de la sagesse, et on la voit même sur la pièce grecque d’un euro."},
 se:{mo:"La vieille ville de Stockholm a des petites rues pavées et des maisons jaunes, orange et rouges, toutes serrées les unes contre les autres.",an:"L’élan est un énorme cerf avec de grands bois plats. Il peut être plus grand qu’un cheval !"},
 no:{mo:"Les fjords sont de longs bras de mer entre de hautes montagnes. Ils ont été creusés par d’énormes glaciers il y a très longtemps.",an:"Le long des côtes de Norvège nagent des baleines et des orques. Elles viennent manger des harengs dans l’eau froide."},
 pl:{mo:"Le château de Wawel domine la ville de Cracovie. Selon une légende, un dragon vivait dans une grotte sous la colline !",an:"Le bison d’Europe est le plus gros animal terrestre d’Europe. Il vit dans une très vieille forêt protégée, en Pologne."},
 ru:{mo:"Le Kremlin est une forteresse aux murs rouges, au cœur de Moscou. Juste à côté, la cathédrale Saint-Basile a des dômes colorés comme des bonbons.",an:"L’ours brun vit dans les immenses forêts de Russie. Il adore le miel, les baies et le poisson."},
 mr:{mo:"Le Sahara couvre une grande partie de la Mauritanie, avec des dunes de sable doré. Au milieu du désert se trouve Chinguetti, une ville très ancienne avec des bibliothèques pleines de manuscrits vieux de plusieurs siècles.",an:"Le dromadaire est le compagnon des nomades du désert. Il porte les bagages, donne du lait et peut marcher très longtemps sans boire."},
 sn:{mo:"Le lac Rose, appelé aussi lac Retba, est près de Dakar. Son eau est très salée, et de toutes petites algues lui donnent sa couleur rose. Des hommes y récoltent le sel à la main.",an:"Le lion est le symbole du Sénégal : on l’appelle « les Lions » quand l’équipe de football joue ! Des lions vivent dans le parc national du Niokolo-Koba."},
 ml:{mo:"La grande mosquée de Djenné est faite de briques de terre crue. Chaque année, tous les habitants font une grande fête pour la recouvrir d’une nouvelle couche de terre.",an:"L’hippopotame passe ses journées dans le fleuve Niger pour rester au frais. La nuit, il sort de l’eau pour manger de l’herbe."},
 gn:{mo:"Le Fouta-Djalon est une région de montagnes vertes, de cascades et de plateaux. Les fleuves qui y naissent apportent l’eau à plusieurs pays d’Afrique de l’Ouest.",an:"Les chimpanzés sont nos proches cousins. En Guinée, certains utilisent des pierres pour casser des noix : ce sont de vrais petits malins !"},
 ci:{mo:"La basilique de Yamoussoukro est l’une des plus grandes églises du monde, avec un immense dôme et des vitraux colorés.",an:"La Côte d’Ivoire tient son nom de l’ivoire des défenses d’éléphants. L’éléphant est son symbole, et il est aujourd’hui protégé."},
 gh:{mo:"Le fort de Cape Coast est un grand bâtiment blanc au bord de la mer. C’est un lieu de mémoire où l’on se souvient de l’histoire de l’esclavage.",an:"Le perroquet gris du Gabon et du Ghana est très intelligent : il peut imiter la voix humaine et apprendre des dizaines de mots !"},
 ng:{mo:"Le rocher Zuma est un énorme rocher, haut comme un immeuble de 200 mètres. Quand on le regarde bien, on dirait qu’il a un visage !",an:"L’aigle est le symbole du Nigeria : il représente la force. On le voit sur les armoiries du pays."},
 cm:{mo:"Le mont Cameroun est un volcan encore actif, le plus haut sommet d’Afrique de l’Ouest et du Centre. Chaque année, des coureurs font une course jusqu’à son sommet !",an:"Les gorilles vivent en famille dans la forêt. Le chef, un grand mâle au dos argenté, protège tout le groupe."},
 cd:{mo:"Le fleuve Congo est immense et traverse la forêt tropicale. Il est si profond et si puissant qu’il fait partie des plus grands fleuves du monde.",an:"L’okapi ressemble à un zèbre par les pattes, mais c’est un cousin de la girafe ! Il vit caché dans la forêt du Congo."},
 ma:{mo:"La médina de Fès est une très vieille ville aux ruelles si étroites que les ânes y transportent les marchandises. On y trouve des tanneries colorées et des artisans.",an:"Le singe magot vit dans les forêts de cèdres des montagnes du Maroc. C’est l’un des rares singes qui supporte la neige !"},
 dz:{mo:"Le Tassili n’Ajjer est un plateau du Sahara avec des rochers géants. Sur ces rochers, des hommes ont peint des girafes et des vaches il y a des milliers d’années, quand le Sahara était vert.",an:"Le fennec est le plus petit renard du monde. Ses grandes oreilles l’aident à entendre ses proies et à avoir moins chaud."},
 tn:{mo:"Carthage était une puissante ville fondée il y a presque 3 000 ans. Aujourd’hui, on peut encore visiter ses ruines au bord de la mer, près de Tunis.",an:"Dans le sud de la Tunisie, les dromadaires traversent les dunes du désert, près des oasis de palmiers."},
 eg:{mo:"Les pyramides de Gizeh sont les tombeaux de pharaons. La plus grande est faite de plus de 2 millions de blocs de pierre ! À côté, le Sphinx a un corps de lion et une tête d’homme.",an:"Le crocodile du Nil peut mesurer plus de 5 mètres. Les anciens Égyptiens avaient même un dieu à tête de crocodile."},
 et:{mo:"À Lalibela, des églises ont été entièrement creusées dans la roche, du haut vers le bas, il y a 800 ans. C’est comme si on avait sculpté une maison dans une montagne !",an:"Le lion d’Éthiopie a une grande crinière noire. Il est le symbole du pays depuis très longtemps."},
 ke:{mo:"La savane du Masai Mara est une immense plaine d’herbe dorée. On y voit des lions, des éléphants, des girafes et, chaque année, la grande migration des gnous.",an:"La girafe peut mesurer 5 mètres de haut. Sa langue est bleue et très longue, pour attraper les feuilles d’acacia."},
 mg:{mo:"L’allée des baobabs est une route bordée d’arbres géants. Les baobabs peuvent vivre plus de 1 000 ans et garder de l’eau dans leur tronc.",an:"Les lémuriens n’existent qu’à Madagascar. Ils ont une longue queue et de grands yeux, et certains dansent en sautillant sur le côté !"},
 za:{mo:"La montagne de la Table est toute plate en haut, comme une table. Parfois, un nuage blanc la recouvre : on dit qu’on a mis la nappe !",an:"Le manchot du Cap vit sur les plages d’Afrique du Sud. Il fait un drôle de bruit, comme un âne, pour appeler sa famille."},
 sa:{mo:"La Mecque est la ville sainte de l’islam. Au centre de la grande mosquée se trouve la Kaaba, vers laquelle les musulmans du monde entier se tournent pour prier.",an:"Le dromadaire est le roi du désert d’Arabie. Il a de longs cils pour protéger ses yeux du sable."},
 tr:{mo:"La Mosquée bleue d’Istanbul a six minarets et des milliers de carreaux bleus décorés de fleurs à l’intérieur.",an:"À Istanbul, des milliers de chats vivent librement dans les rues. Les habitants leur donnent à manger et leur construisent même des petites maisons !"},
 in:{mo:"Le Taj Mahal est un magnifique monument de marbre blanc. Un empereur l’a fait construire par amour pour sa femme, il y a presque 400 ans.",an:"Le tigre du Bengale est le plus grand des félins. Ses rayures sont uniques, comme nos empreintes digitales."},
 np:{mo:"L’Everest est la plus haute montagne du monde, dans la chaîne de l’Himalaya. Il faut des semaines pour grimper jusqu’au sommet, avec l’aide des guides sherpas.",an:"Le yak a de longs poils épais pour supporter le froid de la montagne. Il porte les bagages et donne du lait."},
 cn:{mo:"La Grande Muraille de Chine a été construite pendant des siècles pour protéger le pays. Elle serpente sur les montagnes sur des milliers de kilomètres.",an:"Le panda géant mange du bambou presque toute la journée : jusqu’à 12 heures par jour ! C’est un animal protégé."},
 jp:{mo:"Le mont Fuji est un volcan au sommet enneigé, en forme de cône parfait. C’est la plus haute montagne du Japon et un symbole du pays.",an:"Les singes des neiges du Japon prennent des bains dans des sources d’eau chaude pour se réchauffer en hiver !"},
 kr:{mo:"Le palais Gyeongbokgung était la maison des rois de Corée. On y voit des gardes en costumes colorés faire la relève, comme autrefois.",an:"Le tigre apparaît dans de nombreux contes coréens. Il est à la fois fort et un peu farceur."},
 th:{mo:"Les temples de Thaïlande brillent d’or et de couleurs. Certains abritent d’immenses statues de Bouddha.",an:"L’éléphant d’Asie est plus petit que l’éléphant d’Afrique et a de plus petites oreilles. En Thaïlande, il est très respecté."},
 vn:{mo:"Dans la baie d’Halong, des milliers de rochers sortent de la mer turquoise. Une légende dit qu’ils ont été créés par des dragons !",an:"Le buffle aide les paysans à travailler dans les rizières. Il adore se rouler dans la boue pour se rafraîchir."},
 id:{mo:"Le temple de Borobudur est construit comme une montagne de pierre, avec des centaines de statues et de sculptures qui racontent des histoires.",an:"Le dragon de Komodo est le plus grand lézard du monde : il peut mesurer 3 mètres ! Il vit seulement sur quelques îles d’Indonésie."},
 us:{mo:"La statue de la Liberté, à New York, tient une torche dans sa main. C’est un cadeau de la France aux États-Unis en 1886. Elle est verte car elle est en cuivre.",an:"Le pygargue à tête blanche est l’aigle symbole des États-Unis. Il construit des nids énormes au sommet des arbres."},
 ca:{mo:"Les chutes du Niagara sont d’immenses cascades à la frontière entre le Canada et les États-Unis. Le bruit de l’eau est si fort qu’on l’entend de loin !",an:"Le castor construit des barrages avec des branches et de la boue. Il a de grandes dents orange qui ne s’arrêtent jamais de pousser."},
 mx:{mo:"Les Mayas ont construit de grandes pyramides en escalier, comme à Chichén Itzá. Elles servaient de temples et de calendriers géants !",an:"L’axolotl est une drôle de salamandre rose qui garde toujours un air de bébé. Il peut même faire repousser une patte perdue !"},
 cu:{mo:"À La Havane, de vieilles voitures américaines aux couleurs vives roulent encore dans les rues. On dirait un musée de voitures en plein air !",an:"Le crocodile de Cuba ne vit que dans les marais de cette île. Il est très agile et sait même sauter hors de l’eau."},
 ht:{mo:"La Citadelle Laferrière est une immense forteresse construite au sommet d’une montagne après l’indépendance d’Haïti, pour protéger la liberté du pays.",an:"Le flamant rose est tout rose grâce aux petites crevettes qu’il mange. Il dort souvent sur une seule patte !"},
 br:{mo:"Le Christ Rédempteur est une grande statue, les bras ouverts, au sommet d’une montagne au-dessus de Rio de Janeiro. Elle mesure 30 mètres de haut.",an:"Le perroquet ara a des plumes rouges, bleues et jaunes. Avec son bec très puissant, il casse les noix les plus dures de l’Amazonie."},
 co:{mo:"Carthagène est une ville au bord de la mer des Caraïbes, avec des maisons de toutes les couleurs, des balcons fleuris et de vieilles murailles.",an:"Le colibri est le plus petit oiseau du monde. Ses ailes battent si vite qu’elles bourdonnent, et il peut voler en arrière !"},
 pe:{mo:"Le Machu Picchu est une ancienne cité inca construite tout en haut des montagnes des Andes, il y a plus de 500 ans. Elle est restée cachée pendant longtemps.",an:"Le lama vit dans les montagnes des Andes. Il porte des bagages, et sa laine est très chaude. Attention : quand il est fâché, il crache !"},
 cl:{mo:"Sur l’île de Pâques, au milieu de l’océan Pacifique, se dressent près de 1 000 statues géantes en pierre, les moaïs, avec de grosses têtes.",an:"Le condor des Andes est l’un des plus grands oiseaux volants du monde. Ses ailes ouvertes mesurent plus de 3 mètres !"},
 ar:{mo:"Les chutes d’Iguazú sont un ensemble de 275 cascades au milieu de la jungle, entre l’Argentine et le Brésil. On y voit souvent des arcs-en-ciel.",an:"Les manchots de Patagonie vivent sur les côtes du sud de l’Argentine. Ils reviennent chaque année au même nid avec leur partenaire."},
 au:{mo:"L’Opéra de Sydney a un toit fait de grandes coquilles blanches, comme des voiles de bateau. On y joue de la musique et du théâtre.",an:"Le kangourou se déplace en sautant sur ses grandes pattes arrière. Le bébé, appelé joey, grandit au chaud dans la poche de sa maman."},
 nz:{mo:"La Nouvelle-Zélande a de grandes montagnes enneigées, des glaciers, des volcans et des lacs turquoise. C’est un paradis pour les randonneurs.",an:"Le kiwi est un oiseau qui ne vole pas, avec un long bec. Il sort la nuit pour chercher des vers dans le sol. C’est le symbole du pays."}
};
/* couleurs de décor selon le pays (ciel, sol) */
const SCENE={af:["#ffd9a0","#e8a84c"],eu:["#bfe3ff","#7fc97f"],as:["#ffe0e6","#6fcf73"],na:["#c7e6ff","#5fb06a"],sa:["#d6ffd9","#2e9e5b"],oc:["#bff0ff","#f3c26b"]};

/* ---------- le wolof ---------- */
const WOLOF=[
 ["👋","Bonjour (la paix sur toi)","Salaam aleekum","salam alékoum"],
 ["🤝","Réponse : et sur toi la paix","Maleekum salaam","malékoum salam"],
 ["😊","Comment vas-tu ?","Nanga def ?","nan-ga def"],
 ["👍","Ça va (je suis là)","Maa ngi fi rekk","ma nghi fi rèk"],
 ["🙋","Comment tu t’appelles ?","Naka nga tudd ?","naka nga toud"],
 ["🧒","Je m’appelle Youssouf","Maa ngi tudd Youssouf","ma nghi toud Youssouf"],
 ["🏠","Comment va la famille ?","Naka waa kër ga ?","naka wa keur ga"],
 ["🕊️","La paix seulement (ça va)","Jàmm rekk","djam rèk"],
 ["🎂","Quel âge as-tu ?","Ñaata at nga am ?","gnata at nga am"],
 ["✋","J’ai cinq ans","Am naa juróom at","am na djouroum at"],
 ["🙏","Merci","Jërëjëf","djeu-reu-djeuf"],
 ["✅","Oui","Waaw","waou"],
 ["❌","Non","Déedéet","dé-dét"],
 ["🍽️","J’ai faim","Dama xiif","dama khif"],
 ["💧","J’ai soif","Dama mar","dama mar"],
 ["❤️","Je t’aime","Dama la bëgg","dama la beug"],
 ["😴","Bonne nuit","Fanaanal jàmm","fananal djam"],
 ["🚶","Au revoir (à la prochaine)","Ba beneen yoon","ba bénén yon"]
];
const WOLOF_NB=[["1","benn","bèn"],["2","ñaar","gnar"],["3","ñett","gnet"],["4","ñeent","gnénte"],["5","juróom","djouroum"],["6","juróom benn","djouroum bèn"],["7","juróom ñaar","djouroum gnar"],["8","juróom ñett","djouroum gnet"],["9","juróom ñeent","djouroum gnénte"],["10","fukk","fouk"]];

/* ---------- grammaire ---------- */
const GRAM=[
 {e:"🔤",n:"La phrase",t:"Une phrase commence par une majuscule et se termine par un point. Elle a du sens.",ex:["Le chat dort.","Youssouf mange une pomme."],sv:"Il y a trois sortes de points : le point « . », le point d’interrogation « ? » pour poser une question, et le point d’exclamation « ! » pour montrer une émotion."},
 {e:"🏷️",n:"Le nom",t:"Le nom sert à nommer une personne, un animal, une chose ou un lieu. Les noms de personnes et de pays prennent une majuscule : ce sont des noms propres.",ex:["un chat, une maison, la mer","Youssouf, Paris, la Mauritanie"],sv:"Devant un nom commun, on peut mettre le, la, un ou une."},
 {e:"🏃",n:"Le verbe",t:"Le verbe dit ce que l’on fait ou ce qui se passe. Il change selon la personne et le moment : c’est la conjugaison.",ex:["Je cours.","Le soleil brille."],sv:"Pour trouver le verbe, on peut dire « hier » ou « demain » devant la phrase : le verbe change !"},
 {e:"🎨",n:"L’adjectif",t:"L’adjectif dit comment est le nom : sa couleur, sa taille, son caractère.",ex:["un grand lion","une petite fleur rouge"],sv:"L’adjectif s’accorde avec le nom : un chat noir, une chatte noire, des chats noirs."},
 {e:"👉",n:"Les déterminants",t:"Le déterminant se place devant le nom : le, la, les, l’, un, une, des, mon, ma, mes…",ex:["le ballon, la balle, les billes","un chien, une chienne, des chiens"],sv:"Devant une voyelle, « le » et « la » deviennent « l’ » : l’arbre, l’école."},
 {e:"👦👧",n:"Masculin et féminin",t:"Les noms sont masculins (le, un) ou féminins (la, une). Souvent, on ajoute un « e » au féminin.",ex:["un ami → une amie","un lion → une lionne"],sv:"Certains mots changent complètement : un garçon → une fille, un coq → une poule."},
 {e:"1️⃣➕",n:"Singulier et pluriel",t:"Quand il y en a un seul, c’est le singulier. Quand il y en a plusieurs, c’est le pluriel : on ajoute souvent un « s ».",ex:["un chat → des chats","le cheval → les chevaux"],sv:"Les mots en « -al » font souvent « -aux » au pluriel : un journal, des journaux."},
 {e:"🙋",n:"Les pronoms",t:"Les pronoms remplacent un nom pour ne pas le répéter : je, tu, il, elle, nous, vous, ils, elles.",ex:["Youssouf joue. Il rit.","Maman et Fatou chantent. Elles dansent."],sv:"« Ils » remplace un groupe de garçons, ou de garçons et de filles ensemble."},
 {e:"↔️",n:"Les contraires",t:"Les contraires sont des mots qui veulent dire l’inverse.",ex:["grand ↔ petit, chaud ↔ froid","jour ↔ nuit, ouvrir ↔ fermer"],sv:"Les synonymes, eux, veulent dire presque la même chose : content et joyeux."},
 {e:"🔊",n:"Les sons",t:"Certaines lettres ensemble font un seul son : ou, on, an, in, ch, oi, au, eau.",ex:["ou : loup, chou","on : bonbon, ballon","ch : chat, cheval","oi : roi, étoile"],sv:"Le son « o » peut s’écrire o, au ou eau : moto, jaune, bateau."}
];
const JEU_NV=[["chat","nom"],["courir","verbe"],["rouge","adjectif"],["maison","nom"],["manger","verbe"],["grand","adjectif"],["école","nom"],["chanter","verbe"],["joli","adjectif"],["soleil","nom"],["dormir","verbe"],["petit","adjectif"],["voiture","nom"],["sauter","verbe"],["gentil","adjectif"],["arbre","nom"],["lire","verbe"],["froid","adjectif"]];
const JEU_GENRE=[["soleil","le"],["lune","la"],["chat","le"],["maison","la"],["ballon","le"],["fleur","la"],["livre","le"],["table","la"],["camion","le"],["pomme","la"],["lion","le"],["étoile","l’"],["arbre","l’"],["voiture","la"],["poisson","le"],["mer","la"]];

/* ---------- conjugaison ---------- */
const PRON=["je","tu","il / elle","nous","vous","ils / elles"];
const TEMPS=["Présent","Imparfait","Futur","Passé composé"];
const TEMPS_INFO={"Présent":"Ce qui se passe maintenant.","Imparfait":"Ce qui se passait avant, autrefois.","Futur":"Ce qui va se passer plus tard.","Passé composé":"Ce qui s’est passé, c’est fini."};
const AV=["ai","as","a","avons","avez","ont"],ET=["suis","es","est","sommes","êtes","sont"];
const IMP=["ais","ais","ait","ions","iez","aient"],FUT=["ai","as","a","ons","ez","ont"];
function mk(pres,impStem,futStem,aux,pp){return {"Présent":pres,"Imparfait":IMP.map(e=>impStem+e),"Futur":FUT.map(e=>futStem+e),"Passé composé":(aux==="être"?ET:AV).map((a,i)=>a+" "+(aux==="être"?pp+["(e)","(e)","(e)","(e)s","(e)s","(e)s"][i]:pp))}}
const er=(r,pp)=>mk(["e","es","e","ons","ez","ent"].map(e=>r+(e==="ons"&&r.endsWith("g")?"eons":e)),r.endsWith("g")?r:r,r+"er",null,r+"é");
const VERBES=[
 {v:"être",g:"auxiliaire",e:"✨",c:mk(ET,"ét","ser",null,"été")},
 {v:"avoir",g:"auxiliaire",e:"🎁",c:mk(AV,"av","aur",null,"eu")},
 {v:"aller",g:"3e groupe",e:"🚶",c:mk(["vais","vas","va","allons","allez","vont"],"all","ir","être","allé")},
 {v:"faire",g:"3e groupe",e:"🛠️",c:mk(["fais","fais","fait","faisons","faites","font"],"fais","fer",null,"fait")},
 {v:"dire",g:"3e groupe",e:"💬",c:mk(["dis","dis","dit","disons","dites","disent"],"dis","dir",null,"dit")},
 {v:"pouvoir",g:"3e groupe",e:"💪",c:mk(["peux","peux","peut","pouvons","pouvez","peuvent"],"pouv","pourr",null,"pu")},
 {v:"vouloir",g:"3e groupe",e:"🙏",c:mk(["veux","veux","veut","voulons","voulez","veulent"],"voul","voudr",null,"voulu")},
 {v:"voir",g:"3e groupe",e:"👀",c:mk(["vois","vois","voit","voyons","voyez","voient"],"voy","verr",null,"vu")},
 {v:"venir",g:"3e groupe",e:"🏃",c:mk(["viens","viens","vient","venons","venez","viennent"],"ven","viendr","être","venu")},
 {v:"prendre",g:"3e groupe",e:"✋",c:mk(["prends","prends","prend","prenons","prenez","prennent"],"pren","prendr",null,"pris")},
 {v:"chanter",g:"1er groupe",e:"🎤",c:er("chant")},
 {v:"jouer",g:"1er groupe",e:"⚽",c:er("jou")},
 {v:"aimer",g:"1er groupe",e:"❤️",c:er("aim")},
 {v:"manger",g:"1er groupe",e:"🍽️",c:mk(["mange","manges","mange","mangeons","mangez","mangent"],"mange","manger",null,"mangé")},
 {v:"finir",g:"2e groupe",e:"🏁",c:mk(["finis","finis","finit","finissons","finissez","finissent"],"finiss","finir",null,"fini")},
 {v:"grandir",g:"2e groupe",e:"🌱",c:mk(["grandis","grandis","grandit","grandissons","grandissez","grandissent"],"grandiss","grandir",null,"grandi")}
];
/* l'imparfait de manger : nous mangions, vous mangiez */
VERBES.find(x=>x.v==="manger").c["Imparfait"]=["mangeais","mangeais","mangeait","mangions","mangiez","mangeaient"];
const GROUPES=[["1er groupe","Les verbes en -er, comme chanter, jouer, manger. Ce sont les plus nombreux !"],["2e groupe","Les verbes en -ir qui font -issons avec nous : finir → nous finissons, grandir → nous grandissons."],["3e groupe","Tous les autres verbes, souvent irréguliers : aller, faire, prendre, voir…"],["Les auxiliaires","Être et avoir aident à conjuguer les autres verbes au passé composé : j’ai mangé, je suis allé."]];
function conjForm(p,f){const pr=PRON[p];if(p===0&&/^[aeiouéèêh]/i.test(f))return "j’"+f;return pr+" "+f}

/* ---------- le soninké (à vérifier en famille : modifiable dans l'appli) ---------- */
const SONINKE=[
 ["👋","Bonjour (la paix sur toi)","Salaamu aleykum","salamou alékoum"],
 ["🤝","Réponse : et sur toi la paix","Aleykum salaam","alékoum salam"],
 ["😊","Comment ça va ?","An moxo ?","an mokho"],
 ["🕊️","Ça va (la paix seulement)","Jamma baane","djama banè"],
 ["🙋","Comment tu t’appelles ?","An toxo ?","an tokho"],
 ["🧒","Je m’appelle Youssouf","N toxo ni Youssouf","n tokho ni Youssouf"],
 ["🙏","Merci","Nwaari","n-wari"],
 ["✅","Oui","Ayo","ayo"],
 ["❌","Non","Ayi","ayi"]
];
const SONINKE_NB=[["1","baane","banè"],["2","filli","fili"],["3","sikko","siko"],["4","naxati","nakhati"],["5","karagi","karagui"],["6","tunmu","toumou"],["7","ñeru","gnérou"],["8","seegu","ségou"],["9","kabu","kabou"],["10","tamu","tamou"]];
const LOCAL={
 wo:{n:"le wolof",t:"Apprendre le wolof",e:"🌍",where:"Le wolof se parle au Sénégal, en Gambie et en Mauritanie.",ph:WOLOF,nb:WOLOF_NB},
 sk:{n:"le soninké",t:"Apprendre le soninké",e:"🌾",where:"Le soninké se parle en Mauritanie, au Mali, au Sénégal et en Gambie. C’est la langue de l’ancien empire du Ghana !",ph:SONINKE,nb:SONINKE_NB,check:true}
};

/* ---------- apprendre à lire ---------- */
const LIRE_MOTS=[["🐱","chat","chat"],["🏠","maison","mai·son"],["🌙","lune","lu·ne"],["🍎","pomme","pom·me"],["🚗","auto","au·to"],["🐟","poisson","pois·son"],["☀️","soleil","so·leil"],["🐑","mouton","mou·ton"],["🌳","arbre","ar·bre"],["🚲","vélo","vé·lo"],["🍌","banane","ba·na·ne"],["🐘","éléphant","é·lé·phant"],["📖","livre","li·vre"],["⭐","étoile","é·toi·le"],["🦁","lion","li·on"],["🍅","tomate","to·ma·te"],["🐪","chameau","cha·meau"],["🎈","ballon","bal·lon"],["🌸","fleur","fleur"],["🐢","tortue","tor·tue"],["👨","papa","pa·pa"],["👩","maman","ma·man"],["🚀","fusée","fu·sée"],["🍞","pain","pain"]];
const LIRE_PHRASES=[["🐱","Le chat dort."],["☀️","Le soleil brille."],["🍎","Papa mange une pomme."],["🚲","Je fais du vélo."],["🐟","Le poisson nage."],["🌙","La lune est ronde."],["🎈","Maman a un ballon rouge."],["📖","Youssouf lit un livre."],["🐘","L’éléphant est très grand."],["🌸","La fleur sent bon."],["🚀","La fusée va dans le ciel."],["🐪","Le chameau marche dans le désert."]];
const LIRE_HISTOIRES=[
 {e:"🐱",n:"Le chat de Youssouf",p:["Youssouf a un petit chat.","Le chat est tout gris.","Il aime le lait.","Le soir, il dort sur le lit."]},
 {e:"🎈",n:"Le ballon rouge",p:["Maman a un ballon rouge.","Le vent souffle fort.","Le ballon s’envole dans le ciel.","Au revoir, ballon !"]},
 {e:"🐟",n:"Le petit poisson",p:["Un petit poisson nage dans la mer.","Il voit une grosse tortue.","La tortue lui dit bonjour.","Ils jouent ensemble."]},
 {e:"🌙",n:"Bonne nuit, la Lune",p:["Il fait nuit.","La lune brille dans le ciel.","Youssouf fait un bisou à maman.","Il ferme les yeux. Bonne nuit !"]},
 {e:"🚲",n:"Le vélo de papa",p:["Papa a un vélo bleu.","Youssouf monte derrière papa.","Ils vont au parc.","Youssouf rit très fort."]},
 {e:"🐪",n:"Le chameau et le désert",p:["Le chameau marche dans le sable.","Il fait très chaud.","Il voit des palmiers et de l’eau.","Le chameau boit. Il est content."]}
];

/* ---------- drapeaux des langues ---------- */
FLAGS.gm=`<rect width="60" height="40" fill="#fff"/><rect width="60" height="12.5" fill="#CE1126"/><rect y="15" width="60" height="10" fill="#0C1C8C"/><rect y="27.5" width="60" height="12.5" fill="#3A7728"/>`;
const LANG_FLAGS={fr:["fr","be","ch","ca","sn","ci"],ar:["sa","mr","ma","dz","eg","tn"],en:["uk","us","ca","au","gh","ng"],wo:["sn","gm","mr"],sk:["mr","ml","sn","gm"]};
const LANG_PAYS={fr:"Se parle en France, en Belgique, en Suisse, au Canada, au Sénégal, en Côte d’Ivoire…",ar:"Se parle en Arabie saoudite, en Mauritanie, au Maroc, en Algérie, en Égypte, en Tunisie…",en:"Se parle au Royaume-Uni, aux États-Unis, au Canada, en Australie, au Ghana, au Nigeria…",wo:"Se parle au Sénégal, en Gambie et en Mauritanie.",sk:"Se parle en Mauritanie, au Mali, au Sénégal et en Gambie."};

/* ---------- thèmes en wolof et en soninké [emoji, français, mot, prononciation] ---------- */
/* Les mots vides ("") sont à compléter par la famille avec le bouton ✏️ (le soninké varie selon les régions). */
WOLOF.push(
 ["🌅","Bonjour (le matin)","Naka suba si ?","naka souba si"],
 ["🌞","Bon après-midi","Naka ngoon si ?","naka ngon si"],
 ["🏡","Bienvenue","Dalal ak jàmm","dalal ak djam"],
 ["📍","Où habites-tu ?","Fan nga dëkk ?","fan nga deuk"],
 ["🤔","Tu comprends le wolof ?","Ndax dégg nga wolof ?","ndakh dèg nga wolof"],
 ["🤏","Je comprends un peu","Dégg naa tuuti","dèg na touti"],
 ["😴","Je suis fatigué","Dama sonn","dama sonn"],
 ["🌄","À demain","Ba suba","ba souba"]
);
const WOLOF_THEMES=[
 {e:"🏡",n:"La famille",w:[["👨","papa","baay","baï"],["👩","maman","yaay","yaï"],["🧒","l’enfant","xale","khalé"],["👦","le fils / la fille","doom","dom"],["👴","le grand-parent","maam","mam"],["🧑","le grand frère / la grande sœur","mag","mag"],["👶","le petit frère / la petite sœur","rakk","rak"]]},
 {e:"🐾",n:"Les animaux",w:[["🐱","le chat","muus","mouss"],["🐶","le chien","xaj","khadj"],["🐴","le cheval","fas","fass"],["🐄","la vache","nag","nag"],["🐑","le mouton","xar","khar"],["🐐","la chèvre","bëy","beuy"],["🐔","la poule","ginaar","guinar"],["🐟","le poisson","jën","djeun"],["🦁","le lion","gaynde","gaïndé"],["🐘","l’éléphant","ñay","gnaï"],["🐪","le chameau","gileem","guilém"]]},
 {e:"🍚",n:"Manger et boire",w:[["🍚","le riz","ceeb","tchèb"],["💧","l’eau","ndox","ndokh"],["🍞","le pain","mburu","mbourou"],["🍖","la viande","yàpp","yap"],["🍽️","manger","lekk","lèk"],["🥤","boire","naan","nan"],["😋","J’ai faim","Dama xiif","dama khif"],["💦","J’ai soif","Dama mar","dama mar"]]},
 {e:"🧍",n:"Le corps",w:[["🗣️","la tête","bopp","bop"],["✋","la main","loxo","lokho"],["🦶","le pied","tànk","tank"],["👁️","l’œil","bët","beut"],["👃","le nez","bakkan","bakan"],["👄","la bouche","gémmiñ","guémign"],["👂","l’oreille","nopp","nop"]]},
 {e:"🎨",n:"Les couleurs",w:[["🔴","rouge","xonq","khonk"],["⚪","blanc","weex","wékh"],["⚫","noir","ñuul","gnoul"],["🟢","vert","wert","wèrt"],["🔵","bleu","bulo","boulo"]]},
 {e:"📅",n:"Les jours",w:[["1️⃣","lundi","altine","altiné"],["2️⃣","mardi","talaata","talata"],["3️⃣","mercredi","àllarba","alarba"],["4️⃣","jeudi","alxamis","alkhamiss"],["5️⃣","vendredi","àjjuma","adjouma"],["6️⃣","samedi","gaawu","gaou"],["7️⃣","dimanche","dibéer","dibèr"]]}
];
/* Sources : lexique soninké du LLACAN-CNRS (lgidf.cnrs.fr), livret « Parlons le soninké et le français » (ASAWAN),
   glossaire de Soninkara.com. Le soninké change selon les régions : la famille peut corriger avec le bouton ✏️.
   Prononciation pour la voix française : x = « kh » (comme la jota espagnole), q = un « k » du fond de la gorge, ñ = « gn », ŋ = « ng ». */
SONINKE.push(
 ["🏡","Bienvenue","Bisimilla","bissimila"],
 ["😴","Bonne nuit","",""],
 ["🌄","À demain","",""],
 ["👋","Au revoir","",""],
 ["🌅","Bonjour (le matin)","Beeta ?","bèta"],
 ["🌇","Bonsoir","Xa sunka ?","kha sounka"],
 ["🙏","Merci (autre façon)","Anba","anba"],
 ["🙂","Ça va bien","Ma jamu","ma djamou"],
 ["🧭","Où vas-tu ?","An wa telle minna ?","an wa tèlé mina"],
 ["👨‍👩‍👦","Comment va ta famille ?","Kaadunkon moxo ?","kadounkon mokho"]
);
const SONINKE_THEMES=[
 {e:"🏡",n:"La famille",w:[["👨","papa","faaba","faba"],["👩","maman","ma (n ma = ma maman)","ma"],["🧒","l’enfant","renme","rènmé"],["👴","le grand-père","kisima","kissima"],["👵","la grand-mère","maama","mama"],["👦","le grand frère","gidanyugo","guidagnougo"],["👧","la grande sœur","gidanyaxare","guidagnakharé"],["🧒","le petit frère / la petite sœur","xoxone","khokhoné"],["👦","le fils","renyugo","rèngnougo"],["👧","la fille","renyaxare","rèngnakharé"],["🤵","le mari","kiine","kiné"],["👰","la femme, l’épouse","yaqe","yaké"]]},
 {e:"🍚",n:"Manger et boire",w:[["💧","l’eau","ji","dji"],["🍚","le riz","maaro","maro"],["🍞","le pain","",""],["🥛","le lait","xatti","khati"],["🍖","la viande","tiye","tiyé"],["🌾","le mil","yille","yilé"],["🥜","l’arachide","tiga","tiga"],["🫘","le haricot","molle","molé"],["🐟","le poisson","ñexe","gnékhé"],["🥚","l’œuf","yelle","yèlé"],["🧂","le sel","sappe","sapé"]]},
 {e:"🐾",n:"Les animaux",w:[["🐄","la vache","na","na"],["🐑","le mouton","jaxe","djakhé"],["🐐","la chèvre","sugo","sougo"],["🐔","la poule","seliŋe","sélingé"],["🐪","le chameau","ñogome","gnogomé"],["🐴","le cheval","si","si"],["🫏","l’âne","fare","faré"],["🐶","le chien","wulle","woulé"],["🐱","le chat","muusine","moussiné"],["🦁","le lion","jarinte","djarinté"],["🐦","l’oiseau","yelinŋe","yélingé"],["🐍","le serpent","samaqqe","samaké"]]},
 {e:"📅",n:"Les jours",w:[["1️⃣","lundi","Tene","téné"],["2️⃣","mardi","Talata","talata"],["3️⃣","mercredi","Araba","araba"],["4️⃣","jeudi","Alamisa","alamissa"],["5️⃣","vendredi","Aljuma","aldjouma"],["6️⃣","samedi","Sibiti","sibiti"],["7️⃣","dimanche","Alaxadi","alakhadi"]]},
 {e:"🧍",n:"Le corps",w:[["🗣️","la tête","yinme","yinmé"],["👁️","l’œil","yaaxe","yakhé"],["👂","l’oreille","taro","taro"],["👃","le nez","nuxunne","noukhouné"],["👄","la bouche","laqe","laké"],["🦷","la dent","kanbe","kanbé"],["👅","la langue","neene","néné"],["✋","la main","kitte","kité"],["🦶","le pied","ta","ta"],["🦵","le genou","qurungo","kourougo"],["🫃","le ventre","noxo","nokho"],["❤️","le cœur","sondonme","sondonmé"],["💇","les cheveux","yinte","yinté"]]},
 {e:"🌍",n:"La nature",w:[["☀️","le soleil","kiye","kiyé"],["🌙","la lune","xaso","khasso"],["⭐","l’étoile","saane","sané"],["🌧️","la pluie","kanme","kanmé"],["🌊","la mer","geeji","guédji"],["🏞️","le fleuve","hanŋe","hangé"],["🌳","l’arbre","yitte","yité"],["🌸","la fleur","huuge","hougué"],["🔥","le feu","yinbe","yinbé"],["🏜️","le sable","seyenŋe","séyèngé"],["💨","le vent","hanke","hanké"],["🏠","la maison","ka","ka"],["🪣","le puits","gede","guédé"]]},
 {e:"🔢",n:"Les grands nombres",w:[["🔟","dix","tanmu","tanmou"],["2️⃣0️⃣","vingt","tanpille","tanpilé"],["💯","cent","kame","kamé"]]}
];
/* ---------- wolof enrichi : orthographe officielle (CLAD, Dakar) ; références : J.-L. Diouf, « Dictionnaire wolof-français » (Karthala 2003),
   A. Fal, R. Santos, J.-L. Doneux, « Dictionnaire wolof-français » (Karthala 1990). Les mots existants ne changent pas (voix enregistrées).
   Prononciation lue par la voix française : ë = « eu », x = « kh », ñ = « gn », c = « tch », j = « dj », u = « ou ». ---------- */
WOLOF.push(
 ["🙏","S’il te plaît","Su la neexee","sou la nékhé"],
 ["🙇","Pardon","Baal ma","bâl ma"],
 ["🤷","Je ne sais pas","Xamuma","khamouma"],
 ["😕","Je ne comprends pas","Dégguma","dègouma"],
 ["❓","Qu’est-ce que c’est ?","Lii lan la ?","li lan la"],
 ["💰","C’est combien ?","Ñaata la ?","gnata la"],
 ["🍽️","Viens manger","Kaay lekk","kaï lèk"],
 ["🎉","Bonne fête !","Dewenati !","dèwènati"]
);
WOLOF_THEMES[0].w.push(["🫂","la famille","njaboot","ndjabôt"],["🏠","la maison","kër","keur"],["👨","l’homme","góor","gôr"],["👩","la femme","jigéen","djiguène"],["👶","le bébé","liir","lir"],["🧔","le mari","jëkkër","djeukeur"],["👰","l’épouse","jabar","djabar"],["👨","l’oncle (frère de maman)","nijaay","nidjaï"],["👩","la tante (sœur de papa)","bàjjan","badjan"],["🤝","l’ami","xarit","kharit"],["🧑","la personne","nit","nit"],["🏘️","le voisin","dëkkandoo","deukandô"]);
WOLOF_THEMES[1].w.push(["🐒","le singe","golo","golo"],["🐊","le crocodile","jasig","djassig"],["🐍","le serpent","jaan","djân"],["🐭","la souris","jinax","djinakh"],["🐰","le lièvre","leuk","leuk"],["🐺","l’hyène","bukki","bouki"],["🦒","la girafe","njamala","ndjamala"],["🐦","l’oiseau","picc","pitch"],["🦅","le vautour","jaxaay","djakhaï"],["🫏","l’âne","mbaam","mbâm"],["🐸","la grenouille","mbott","mbot"],["🦟","le moustique","yoo","yô"],["🐝","l’abeille","yamb","yamb"],["🦋","le papillon","lëpp-lëpp","leup leup"],["🐢","la tortue","mbonaat","mbonât"],["🦆","le canard","kanaara","kanâra"],["🐓","le coq","sëq","seuk"],["🐂","le taureau","yeek","yèk"],["🐆","la panthère","segg","sègue"]);
WOLOF_THEMES[2].w.push(["🥛","le lait","meew","méw"],["🥚","l’œuf","nen","nèn"],["🧂","le sel","xorom","khorom"],["🍬","le sucre","suukar","soukar"],["🥜","l’arachide","gerte","guèrté"],["🌾","le mil","dugub","dougoub"],["🥣","la bouillie de mil","lax","lakh"],["🥭","la mangue","mango","mango"],["🍌","la banane","banaana","banâna"],["🍊","l’orange","sorons","sorons"],["🧅","l’oignon","soble","soblé"],["🍉","la pastèque","xaal","khâl"],["🫖","le thé","àttaaya","atâya"],["🐟","le riz au poisson","ceebu jën","tchébou djeun"],["🌅","le petit-déjeuner","ndékki","ndéki"],["☀️","le déjeuner","añ","agn"],["🌙","le dîner","reer","rèr"],["🥄","la cuillère","kuddu","koudou"],["😋","C’est bon !","Neex na !","nékh na"]);
WOLOF_THEMES[3].w.push(["🦷","la dent","bëñ","beugn"],["👅","la langue","làmmiñ","lamign"],["💇","les cheveux","kawar","kawar"],["🙂","le visage","kanam","kanam"],["🦵","le genou","óom","ôm"],["👆","le doigt","baaraam","bârâm"],["🫃","le ventre","biir","bir"],["🔙","le dos","ginnaaw","guinâw"],["❤️","le cœur","xol","khol"],["🦴","l’os","yax","yakh"],["🦒","le cou","baat","bât"],["🩸","le sang","deret","dérèt"],["🤷","l’épaule","mbagg","mbag"]);
WOLOF_THEMES[4].w.push(["🟡","jaune","mboq","mbok"],["🎨","la couleur","melo","mélo"]);
WOLOF_THEMES[5].w.push(["📅","aujourd’hui","tey","tèy"],["⏪","hier","démb","dèmb"],["⏩","demain","suba","souba"],["🗓️","la semaine","ayu-bis","ayou bis"],["🌙","le mois","weer","wèr"],["🎆","l’année","at","at"],["🌇","le soir","ngoon","ngôn"],["🌃","la nuit","guddi","goudi"],["☀️","le jour","bëccëg","beutcheug"],["⏰","maintenant","léegi","légui"]);
WOLOF_THEMES.push(
 {e:"🔤",n:"Les sons du wolof",w:[["🔤","ë se dit « eu »","bët","beut"],["🔤","x se dit « kh »","xar","khar"],["🔤","ñ se dit « gn »","ñaar","gnar"],["🔤","c se dit « tch »","ceeb","tchèb"],["🔤","j se dit « dj »","jën","djeun"],["🔤","u se dit « ou »","muus","mouss"],["🔤","e se dit « è »","dem","dèm"],["🔤","deux voyelles : un son long","yaay","yaï"]]},
 {e:"🔢",n:"Les grands nombres",w:[["1️⃣1️⃣","onze","fukk ak benn","fouk ak bèn"],["1️⃣2️⃣","douze","fukk ak ñaar","fouk ak gnar"],["1️⃣3️⃣","treize","fukk ak ñett","fouk ak gnèt"],["1️⃣5️⃣","quinze","fukk ak juróom","fouk ak djouroum"],["2️⃣0️⃣","vingt","ñaar-fukk","gnar fouk"],["3️⃣0️⃣","trente","fanweer","fanwèr"],["4️⃣0️⃣","quarante","ñeent-fukk","gnénte fouk"],["5️⃣0️⃣","cinquante","juróom-fukk","djouroum fouk"],["💯","cent","téeméer","témèr"],["🔢","deux cents","ñaari téeméer","gnari témèr"],["🎆","mille","junni","djouni"]]},
 {e:"🙋",n:"Les petits mots",w:[["🙋","moi","man","man"],["👉","toi","yow","yow"],["👤","lui, elle","moom","môm"],["🫂","nous","nun","noun"],["👥","vous","yeen","yèn"],["👥","eux","ñoom","gnôm"],["❓","qui ?","kan ?","kan"],["🤔","quoi ?","lan ?","lan"],["📍","où ?","fan ?","fan"],["⏰","quand ?","kañ ?","kagn"],["❔","pourquoi ?","lu tax ?","lou takh"],["🔢","combien ?","ñaata ?","gnata"],["➕","et, avec","ak","ak"],["🤏","un peu","tuuti","touti"],["💯","beaucoup","lu bare","lou baré"],["✨","tout","lépp","lèp"],["⬆️","en haut","kaw","kaw"],["⬇️","en bas","suuf","souf"],["👇","ici","fii","fi"],["👉","là-bas","fale","falé"],["⬅️","à gauche","càmmooñ","tchamôgn"],["➡️","à droite","ndijoor","ndidjôr"]]},
 {e:"🏃",n:"Les actions",w:[["🚶","partir, aller","dem","dèm"],["🏃","courir","daw","daw"],["🏠","venir","ñëw","gneuw"],["😴","dormir","nelaw","nélaw"],["🧍","se lever","jóg","djog"],["🪑","s’asseoir","toog","tôg"],["🎮","jouer","fo","fo"],["📖","lire, apprendre","jàng","djang"],["✏️","écrire","bind","bind"],["🗣️","parler","wax","wakh"],["👀","voir","gis","guis"],["🔍","regarder","xool","khôl"],["👂","écouter","déglu","déglou"],["🎵","chanter","woy","woy"],["💃","danser","fecc","fètch"],["🛁","se laver","sangu","sangou"],["🤲","donner","jox","djokh"],["✋","prendre","jël","djeul"],["🧠","savoir","xam","kham"],["🫶","aimer","bëgg","beug"],["😂","rire","ree","ré"],["😢","pleurer","jooy","djôy"],["🏊","nager","féey","féy"],["🛍️","acheter","jënd","djeund"],["💰","vendre","jaay","djaï"],["🛠️","travailler","liggéey","liguéy"],["🍳","cuisiner","togg","tog"],["⏳","attendre","xaar","khâr"],["🚪","ouvrir","ubbi","oubi"],["🔒","fermer","tëj","teudj"]]},
 {e:"😊",n:"Les émotions",w:[["😊","être content","bég","bég"],["😢","être triste","tiis","tiss"],["😠","être fâché","mer","mèr"],["😨","avoir peur","ragal","ragal"],["🥱","être fatigué","sonn","sonn"],["🤒","être malade","feebar","fébar"],["😳","avoir honte","rus","rouss"],["💪","avoir de la force","am doole","am dôlé"],["🙂","Je suis content","Dama bég","dama bég"],["😢","Je suis triste","Dama tiis","dama tiss"],["😨","J’ai peur","Dama ragal","dama ragal"],["😠","Je suis fâché","Dama mer","dama mèr"]]},
 {e:"🌍",n:"La nature",w:[["☀️","le soleil","jant","djant"],["🌙","la lune","weer","wèr"],["⭐","l’étoile","biddéew","bidéw"],["☁️","le nuage","niir","nir"],["🌧️","la pluie","taw","taw"],["💨","le vent","ngelaw","nguélaw"],["🌊","la mer","géej","guèdj"],["🏞️","le fleuve","dex","dèkh"],["🌳","l’arbre","garab","garab"],["🌸","la fleur","tóor-tóor","tôr tôr"],["🔥","le feu","safara","safara"],["🏜️","le sable","suuf","souf"],["🪨","la pierre","doj","dodj"],["🌍","le monde","àddina","adina"],["🌌","le ciel","asamaan","assamân"],["🌿","l’herbe","ñax","gnakh"],["⛰️","la montagne","tund","tound"],["🌳","le baobab","guy","gouy"],["🥵","Il fait chaud","Tàng na","tang na"],["🥶","Il fait froid","Sedd na","sèd na"]]},
 {e:"🏠",n:"La maison",w:[["🚪","la porte","bunt","bount"],["🪟","la fenêtre","palanteer","palantèr"],["🛏️","le lit","lal","lal"],["🪑","la chaise","toogu","tôgou"],["🛋️","la chambre","néeg","nég"],["🍳","la cuisine","waañ","wâgn"],["🚽","les toilettes","wanaag","wanâg"],["🧱","le mur","miir","mir"],["🔑","la clé","caabi","tchâbi"],["💡","la lumière","leer","lèr"],["📺","la télé","tele","télé"],["🧹","le balai","bale","balé"],["🏡","la cour","ëtt","eut"],["🥣","le bol","ndab","ndab"],["🪣","le seau","siwo","siwo"]]},
 {e:"👕",n:"Les vêtements",w:[["👕","le vêtement","yére","yéré"],["👖","le pantalon","tubey","toubèy"],["👗","la robe","robb","rob"],["👟","les chaussures","dàll","dal"],["🧢","le bonnet","mbaxana","mbakhana"],["🥻","le boubou","mbubb","mboub"],["🧦","les chaussettes","kawas","kawass"],["🎒","le sac","saak","sâk"]]},
 {e:"🏫",n:"L’école",w:[["🏫","l’école","lekkool","lèkôl"],["📚","le livre","téere","tééré"],["📄","le papier","kayit","kayit"],["👩‍🏫","le maître, la maîtresse","jàngalekat","djangalékat"],["🧒","l’élève","ndongo","ndongo"],["🧮","compter","waññi","wagni"],["❓","la question","laaj","lâdj"],["💬","la réponse","tontu","tontou"],["🧠","comprendre","dégg","dèg"],["🔤","la lettre","araf","araf"],["🗣️","le mot","baat","bât"]]},
 {e:"🚗",n:"La ville et les transports",w:[["🚗","la voiture","oto","oto"],["🚌","le car rapide","kaar rapid","kar rapid"],["🐴","la charrette","sarett","sarèt"],["✈️","l’avion","roppalaan","ropalân"],["🛶","la pirogue","gaal","gâl"],["🛣️","la route","yoon","yôn"],["🏪","la boutique","bitig","bitig"],["🛒","le marché","marse","marsé"],["🕌","la mosquée","jàkka","djaka"],["🏥","l’hôpital","opitaal","opitâl"],["🏘️","le village","dëkk","deuk"],["🚲","le vélo","welo","wélo"],["🚂","le train","saxaar","sakhâr"]]},
 {e:"👷",n:"Les métiers",w:[["👩‍🌾","le cultivateur","beykat","bèykat"],["🎣","le pêcheur","nappkat","napkat"],["👨‍⚕️","le médecin","doktoor","doktôr"],["🧑‍🍳","le cuisinier","toggkat","togkat"],["🔨","le forgeron","tëgg","teug"],["🚕","le chauffeur","dawalkat","dawalkat"],["🛍️","le commerçant","jaaykat","djaïkat"],["🐄","le berger","sàmm","sam"],["🥁","le griot","gewel","guéwèl"],["🧑‍🔧","le mécanicien","mekanisiyeŋ","mékanissiyèn"]]},
 {e:"⚖️",n:"Les contraires",w:[["🐘","gros","rëy","reuy"],["🐭","petit","tuuti","touti"],["📏","long","gudd","goud"],["✂️","court","gàtt","gat"],["🔥","chaud","tàng","tang"],["🧊","froid","sedd","sèd"],["✨","nouveau","bees","bèss"],["👴","vieux","màggat","magat"],["👍","bon","baax","bâkh"],["👎","mauvais","bon","bon"],["🪶","léger","woyof","woyof"],["🪨","lourd","diis","diss"],["🐢","lent","ndànk","ndank"],["⚡","rapide","gaaw","gâw"],["🧼","propre","set","sèt"],["🟫","sale","tilim","tilim"],["😍","beau, belle","rafet","rafèt"]]},
 {e:"💬",n:"Les phrases de tous les jours",w:[["🤲","Donne-moi de l’eau","Jox ma ndox","djokh ma ndokh"],["🚽","Je veux aller aux toilettes","Dama bëgg dem wanaag","dama beug dèm wanâg"],["🤕","Ça me fait mal","Dafa ma metti","dafa ma mèti"],["🎮","On joue ?","Ñu fo ?","gnou fo"],["🙌","Viens ici","Ñëwal fii","gneuwal fi"],["✋","Attends-moi","Xaaral ma","khâral ma"],["🤫","Silence","Noppil","nopil"],["🏃","Dépêche-toi","Gaawal","gâwal"],["🐢","Doucement","Ndànk","ndank"],["👏","C’est bien !","Baax na !","bâkh na"],["🙋","Je veux","Dama bëgg","dama beug"],["🙅","Je ne veux pas","Bëgguma","beugouma"],["😴","Va dormir","Demal nelaw","dèmal nélaw"],["🧼","Lave-toi les mains","Raxasal sa loxo","rakhassal sa lokho"],["❤️","Je t’aime, maman","Dama la bëgg, yaay","dama la beug yaï"]]},
 {e:"🦉",n:"Les proverbes",w:[["🐒","Doucement, doucement, on attrape le singe","Ndànk-ndànk mooy japp golo ci ñaay","ndank ndank moy djap golo tchi gnaï"],["🤝","Les gens s’aident les uns les autres","Nit nitay garabam","nit nitaï garabam"]]}
);
WOLOF_THEMES.push(
 {e:"🥭",n:"Fruits et légumes",w:[["🌽","le maïs","mboq","mbok"],["🍋","le citron","limoŋ","limon"],["🥥","la noix de coco","koko","koko"],["🍅","la tomate","tamaate","tamâté"],["🥔","la pomme de terre","pombiteer","pombitèr"],["🥕","la carotte","karot","karot"],["🍠","la patate douce","patas","patass"],["🫘","le niébé","ñebbe","gnèbé"],["🍎","la pomme","pom","pom"],["🌶️","le piment","kaani","kâni"],["🍆","l’aubergine","batanse","batansé"],["🌺","le bissap","bisaab","bissap"]]},
 {e:"🗣️",n:"Parler : je, tu, il",w:[["🙋","Je mange","Maa ngi lekk","ma nghi lèk"],["👉","Tu manges","Yaa ngi lekk","ya nghi lèk"],["👤","Il mange","Mu ngi lekk","mou nghi lèk"],["🫂","Nous mangeons","Nu ngi lekk","nou nghi lèk"],["👥","Ils mangent","Ñu ngi lekk","gnou nghi lèk"],["✅","J’ai mangé","Lekk naa","lèk na"],["⏩","Je vais manger","Dinaa lekk","dina lèk"],["🙅","Je ne mange pas","Lekkuma","lèkouma"],["🎮","Je joue","Maa ngi fo","ma nghi fo"],["😴","Je dors","Maa ngi nelaw","ma nghi nélaw"],["🚶","Je pars","Maa ngi dem","ma nghi dèm"],["📖","J’apprends","Maa ngi jàng","ma nghi djang"]]},
 {e:"📖",n:"Petites phrases",w:[["🐱","Le chat dort","Muus mi dafa nelaw","mouss mi dafa nélaw"],["🐶","Le chien court","Xaj bi dafay daw","khadj bi dafaï daw"],["🌅","Le soleil se lève","Jant bi fenk na","djant bi fènk na"],["🌧️","Il pleut","Dafay taw","dafaï taw"],["🍚","Maman cuisine le riz","Yaay dafay togg ceeb","yaï dafaï tog tchèb"],["📚","Youssouf lit un livre","Youssouf dafay jàng téere","youssouf dafaï djang tééré"],["⚽","Papa joue au ballon","Baay dafay fo bal","baï dafaï fo bal"],["🌙","La lune est belle","Weer wi dafa rafet","wèr wi dafa rafèt"]]},
 {e:"🎉",n:"Les fêtes",w:[["🐑","la Tabaski","Tabaski","tabaski"],["🌙","la Korité","Korite","korité"],["🎂","l’anniversaire","bésu juddu","bésou djoudou"],["👶","le baptême","ngénte","nguènté"],["🎁","le cadeau","may","maï"],["🎉","la fête","xew","khèw"],["🥁","le tam-tam","sabar","sabar"],["🎶","la chanson","woy","woy"]]},
 {e:"⚽",n:"Jouer et bouger",w:[["⚽","le ballon","bal","bal"],["🤼","la lutte","làmb","lamb"],["🎲","le jeu","po","po"],["🏆","gagner","daan","dân"],["🙈","cache-cache","nëbbante","neubanté"],["🦘","sauter","tëb","teub"],["🧗","grimper","yéeg","yég"]]}
);
/* D’après « Njàng – Téere kalaas CI » (manuel de classe wolof, ministère de l’Éducation du Sénégal / Lecture Pour Tous, licence CC BY 4.0 IGO) */
WOLOF_THEMES.push(
 {e:"🔠",n:"L’alphabet wolof",w:[["🌌","A comme asamaan, le ciel","asamaan","assamân"],["⚽","B comme bal, le ballon","bal","bal"],["🔑","C comme caabi, la clé","caabi","tchâbi"],["🪨","D comme doj, la pierre","doj","dodj"],["🏫","E comme ekool, l’école","ekool","èkôl"],["🌄","Ë comme ëllëg, demain","ëllëg","eulleug"],["📷","F comme foto, la photo","foto","foto"],["🛶","G comme gaal, la pirogue","gaal","gâl"],["🐟","J comme jën, le poisson","jën","djeun"],["🌶️","K comme kaani, le piment","kaani","kâni"],["🛏️","L comme lal, le lit","lal","lal"],["🐾","M comme mala, l’animal","mala","mala"],["👛","N comme nafa, le porte-monnaie","nafa","nafa"],["2️⃣","Ñ comme ñaar, deux","ñaar","gnar"],["🚗","O comme oto, la voiture","oto","oto"],["🪣","P comme paan, la bassine","paan","pân"],["🌽","Q à la fin de mboq, le maïs","mboq","mbok"],["😍","R comme rafet, beau","rafet","rafèt"],["🫖","S comme satala, la bouilloire","satala","satala"],["🥁","T comme tama, le tam-tam","tama","tama"],["🚪","U comme ubbi, ouvrir","ubbi","oubi"],["🧳","W comme waliis, la valise","waliis","waliss"],["🐑","X comme xar, le mouton","xar","khar"],["🦟","Y comme yoo, le moustique","yoo","yô"]]},
 {e:"🧩",n:"Les syllabes",w:[["🔡","b et a font ba","ba","ba"],["🔡","b et e font be","be","bè"],["🔡","b et i font bi","bi","bi"],["🔡","b et o font bo","bo","bo"],["🔡","b et u font bu","bu","bou"],["🔡","l et a font la","la","la"],["🔡","l et u font lu","lu","lou"],["🔡","t et a font ta","ta","ta"],["🔡","m et a font ma","ma","ma"],["🔡","x et a font xa","xa","kha"],["🔡","ñ et a font ña","ña","gna"],["🔡","c et a font ca","ca","tcha"],["🔡","j et a font ja","ja","dja"],["🔡","deux a : un son long","aa","â"]]},
 {e:"📚",n:"Lire des phrases (CI)",w:[["🚶","Il est parti.","Dem na.","dèm na"],["🏫","Notre école est belle.","Sunu ekool dafa rafet.","sounou èkôl dafa rafèt"],["🥣","J’ai préparé de la bouillie.","Togg naa laax.","tog na lâkh"],["🏃","Pars vite.","Gaawal dem.","gâwal dèm"],["🎒","Baaba est allé à l’école.","Baaba dem na ekool.","baba dèm na èkôl"],["😋","Khadi a faim.","Xadi dafa xiif.","khadi dafa khif"],["🐟","Je veux manger du riz au poisson.","Bëgg naa lekk ceebu jën.","beug na lèk tchébou djeun"],["🐒","Le singe a attrapé la pomme et s’est enfui.","Golo gi këf na pom bi daldi daw.","golo gui keuf na pom bi daldi daw"],["👟","Il porte de belles chaussures aujourd’hui.","Dafa sol dàll yu rafet tey.","dafa sol dal you rafèt tèy"],["🚲","Les enfants ont deux vélos.","Xale yi am nañu ñaari welo.","khalé yi am nagnou gnari wélo"],["🏍️","Bada a une belle moto.","Bada am na moto bu rafet.","bada am na moto bou rafèt"],["🧅","Viens éplucher l’oignon.","Kaay xolli soble si.","kaï kholi soblé si"],["📖","Le wolof a beaucoup de contes.","Wolof bari na lool ay léebu.","wolof bari na lôl aï lébou"],["🌳","Sortons nous reposer un peu.","Nanu génn ci biti toog féexlu tuuti.","nanou guèn tchi biti tôg fékhlou touti"]]},
 {e:"🏫",n:"Histoire : À l’école",w:[["🏫","À l’école.","Ca ekool ba.","tcha èkôl ba"],["🎒","Baaba est allé à l’école.","Baaba dem na ekool.","baba dèm na èkôl"],["👀","Il y a vu Daba.","Gis na fa Daba.","guis na fa daba"],["🎮","Ils jouent tous les deux.","Ñu ngi foo ñoom ñaar.","gnou nghi fô gnôm gnar"],["😊","Ils sont très contents.","Kontaan nañu bu baax.","kontân nagnou bou bâkh"],["🔔","On les appelle pour rentrer en classe.","Ñu woo leen ñu duggaat.","gnou wô lèn gnou dougât"],["🏠","À la sortie, ils rentrent à la maison.","Ba ñu wàccee ñibbi nañu.","ba gnou watché gnibi nagnou"],["👨‍👩‍👦","Ils y trouvent leurs deux parents.","Fekk fa seen ñaari waajur.","fèk fa sèn gnari wâdjour"],["💬","Ils leur racontent ce qu’ils ont fait à l’école.","Nettali leen lañu def ekool.","nètali lèn lagnou dèf èkôl"]]}
);
/* D’après « Terminologie bilingue wolof-français de la lecture initiale » (ministère de l’Éducation du Sénégal / Lecture Pour Tous, 2020, CC BY 3.0 IGO) */
WOLOF_THEMES.push(
 {e:"👩‍🏫",n:"En classe",w:[["👀","Regarde l’image","Xoolal nataal bi","khôlal nataal bi"],["📖","Lis la phrase","Jàngal kàddu gi","djangal kadou gui"],["🔁","Répète la phrase","Baamtul kàddu gi","bâmtoul kadou gui"],["🖍️","Colorie le dessin","Suubal nataal bi","soubal nataal bi"],["✅","Coche la bonne réponse","Ñaasal tontu li jub","gnâssal tontou li djoub"],["✏️","Corrige ce que tu as écrit","Jubantil li nga bindoon","djoubantil li nga bindôn"],["📚","Ouvrez vos livres","Ubbileen seen téere yi","oubilèn sèn tééré yi"],["🎵","Qui sait chanter ?","Ku mën a woy ?","kou meun a woy"],["👍","C’est juste !","Jub na !","djoub na"],["🔄","Ce n’est pas bon, réessaie !","Baaxul de, jéemaatal !","bâkhoul dé, djémâtal"],["🙌","Tous ensemble !","Nun ñépp !","noun gnèp"],["🛝","Allez en récréation","Demleen ci dallu bi","dèmlèn tchi dalou bi"],["🧹","Range les affaires","Lafal jumtukaay yi","lafal djoumtoukaï yi"]]},
 {e:"✏️",n:"Les mots de l’école",w:[["📝","le cahier","kaye","kayé"],["🖍️","la craie","kew","kèw"],["🔤","la lettre","araf","araf"],["💬","la phrase","kàddu","kadou"],["🖼️","l’image, le dessin","nataal","nataal"],["📜","le conte","léeb","lèb"],["📖","l’histoire","nettali","nètali"],["🎶","la comptine","woyu xale","woyou khalé"],["🔢","le chiffre","limukaay","limoukaï"],["🎨","la couleur","wirgo","wirgo"],["⬜","le tableau","àlluwa ju mag","alouwa djou mag"],["🪧","l’ardoise","àlluwa ju ndaw","alouwa djou ndaw"],["📄","la page","xët","kheut"],["🛝","la récréation","dallu","dalou"],["🅰️","la voyelle","woye","woyé"],["🎤","la chanson de l’alphabet","woyu abajada","woyou abadjada"],["📅","avant-hier","bërki-démb","beurki dèmb"]]}
);
/* Soninké enrichi d’après les leçons de la page « Xanlango Snk » (Soninké – Français – English), déc. 2026.
   Nouveaux thèmes ajoutés À LA FIN (les corrections des parents sont rangées par numéro de thème uy_lang_sk_tN).
   Les nombres de Xanlango (fillo, naxato, karago…) varient un peu de ceux du LLACAN (filli, naxati, karagi…) : les deux sont gardés. */
SONINKE_THEMES.push(
 {e:"🙋",n:"Je, tu, il (les pronoms)",w:[["🙋","je","N","n"],["👉","tu","An","an"],["👤","il, elle","A","a"],["🫂","nous","O","o"],["👥","vous","Xa","kha"],["👨‍👩‍👦","ils, elles","I","i"],["🙋","moi","Nke","nké"],["👉","toi","Anke","anké"],["👤","lui, elle","Ake","aké"],["🫂","nous (nous autres)","Oku","okou"],["👥","vous (vous autres)","Xaku","khakou"],["👨‍👩‍👦","eux, elles","Iku","ikou"]]},
 {e:"🎁",n:"Avoir : j’ai, tu as",w:[["🙋","J’ai","Wa in maxa","wa in makha"],["👉","Tu as","Wa an maxa","wa an makha"],["👤","Il a, elle a","Wa a maxa","wa a makha"],["🫂","Nous avons","Wa o maxa","wa o makha"],["👥","Vous avez","Wa xa maxa","wa kha makha"],["👨‍👩‍👦","Ils ont, elles ont","Wa i maxa","wa i makha"],["🛠️","le travail","gollen","golèn"],["🙋","J’ai du travail","Gollen wa in maxa","golèn wa in makha"],["👉","Tu as du travail","Gollen wa an maxa","golèn wa an makha"],["👨","Papa a du travail","Gollen wa a maxa","golèn wa a makha"],["🫂","Nous avons du travail","Gollen wa o maxa","golèn wa o makha"],["👥","Vous avez du travail","Gollen wa xa maxa","golèn wa kha makha"],["👨‍👩‍👦","Ils ont du travail","Gollen wa i maxa","golèn wa i makha"]]},
 {e:"🍽️",n:"Venir manger",w:[["🙋","Je vais venir manger","N wa rini yige","n wa rini yigué"],["👉","Tu vas venir manger","An wa rini yige","an wa rini yigué"],["👤","Il va venir manger","A wa rini yige","a wa rini yigué"],["🫂","Nous allons venir manger","O wa rini yige","o wa rini yigué"],["👥","Vous allez venir manger","Xa wa rini yige","kha wa rini yigué"],["👨‍👩‍👦","Ils vont venir manger","I wa rini yige","i wa rini yigué"]]},
 {e:"🌄",n:"Demain, je travaillerai",w:[["🌄","demain","xunbane","khounbané"],["🙋","Je travaillerai demain","N wa gollini xunbane","n wa golini khounbané"],["👉","Tu travailleras demain","An wa gollini xunbane","an wa golini khounbané"],["👤","Il travaillera demain","A wa gollini xunbane","a wa golini khounbané"],["🫂","Nous travaillerons demain","O wa gollini xunbane","o wa golini khounbané"],["👥","Vous travaillerez demain","Xa wa gollini xunbane","kha wa golini khounbané"],["👨‍👩‍👦","Ils travailleront demain","I wa gollini xunbane","i wa golini khounbané"]]},
 {e:"🔢",n:"Compter de 0 à 10",w:[["⭕","zéro","xafu","khafou"],["1️⃣","un","baane","banè"],["2️⃣","deux","fillo","filo"],["3️⃣","trois","sikko","siko"],["4️⃣","quatre","naxato","nakhato"],["5️⃣","cinq","karago","karago"],["6️⃣","six","tunmu","tounmou"],["7️⃣","sept (avec la lettre Ñ)","ñeeru","gnérou"],["8️⃣","huit","seegu","ségou"],["9️⃣","neuf","kabu","kabou"],["🔟","dix","tanmu","tanmou"]]}
);
LOCAL.wo.themes=WOLOF_THEMES;LOCAL.sk.themes=SONINKE_THEMES;

/* ---------- méthode de lecture : lettres, sons, jeux ---------- */
/* [lettre, son à prononcer, mot, image] */
const LETTRES=[["A","a","avion","✈️"],["B","beu","ballon","🎈"],["C","keu","canard","🦆"],["D","deu","dauphin","🐬"],["E","eu","escargot","🐌"],["F","ffff","fusée","🚀"],["G","gueu","gâteau","🎂"],["H","(la lettre muette)","hibou","🦉"],["I","i","igloo","🧊"],["J","jeu","jus","🧃"],["K","keu","kangourou","🦘"],["L","llll","lion","🦁"],["M","mmmm","mouton","🐑"],["N","nnnn","nuage","☁️"],["O","o","orange","🍊"],["P","peu","pomme","🍎"],["Q","keu","quatre","4️⃣"],["R","rrrr","robot","🤖"],["S","ssss","soleil","☀️"],["T","teu","tortue","🐢"],["U","u","usine","🏭"],["V","vvvv","vélo","🚲"],["W","oua","wagon","🚃"],["X","ks","taxi","🚕"],["Y","i","yaourt","🥛"],["Z","zzzz","zèbre","🦓"]];
/* les sons à plusieurs lettres : [graphie, comment on le dit, couleur, mots [image, mot]] */
const SONS=[
 ["ou","ou","#2a7de1",[["🐺","loup"],["🛞","roue"],["🦉","hibou"],["🦘","kangourou"]]],
 ["on","on","#8e5cf7",[["🎈","ballon"],["🍬","bonbon"],["🐷","cochon"],["🦁","lion"]]],
 ["an / en","an","#ff6b2b",[["🐘","éléphant"],["👩","maman"],["🧤","gant"],["🧒","enfant"]]],
 ["in","in","#2bb673",[["🐰","lapin"],["🎄","sapin"],["🍇","raisin"],["🐬","dauphin"]]],
 ["ch","che","#d6336c",[["🐱","chat"],["🐴","cheval"],["👟","chaussure"],["🐪","chameau"]]],
 ["oi","oi","#f59f00",[["👑","roi"],["⭐","étoile"],["🐟","poisson"],["🌰","noisette"]]],
 ["au / eau","o","#1098ad",[["⛵","bateau"],["🎂","gâteau"],["🐦","oiseau"],["🚗","auto"]]],
 ["é","é","#e8590c",[["👶","bébé"],["🚲","vélo"],["☕","café"],["🚀","fusée"]]],
 ["eu","eu","#5c7cfa",[["🔥","feu"],["🔵","bleu"],["2️⃣","deux"],["🌸","fleur"]]],
 ["gn","gne","#2f9e44",[["🏔️","montagne"],["🍄","champignon"],["🕷️","araignée"],["🐶","chien… non : peigne"]]],
 ["ill","ye","#c2255c",[["👧","fille"],["🍃","feuille"],["🐝","abeille"],["🦋","papillon"]]]
];
SONS[9][3][3]=["💇","peigne"];

// Thème 32 (déc. 2026) : mots relevés sur la page Facebook « Apprendre le Wolof » (Ludovic Baron) — plats et vie de tous les jours
WOLOF_THEMES.push({e:"🍲",n:"À table au Sénégal",w:[["🍚","le riz blanc","ñankatan","gnankatan"],["🥬","les feuilles d’oseille (bissap)","bëgëj","beuguedj"],["🫛","le gombo","kànja","kandja"],["🫗","l’huile de palme","diw tiir","diou tir"],["🧆","les beignets (accras)","akara","akara"],["🌶️","le piment","kaani","kâni"],["🐟","le poisson","jën","djeune"],["🌳","la brousse, la forêt","àll","all"],["💰","l’argent","xaalis","khâliss"],["🕊️","la paix","jàmm","djamm"]]});

// Thème 33 (déc. 2026) : d'après la page Facebook « Wolof Ak Becks Prof » (Jàngal Wolof ak man) — émotions, besoins, petits mots de tous les jours
WOLOF_THEMES.push({e:"💛",n:"Ce que je ressens",w:[["😊","je suis content","dama kontaan","dama kontâne"],["😋","j’ai faim","dama xiif","dama khif"],["😢","il est triste","am na tiis","am na tiss"],["😠","il est fâché","dafa mer","dafa mère"],["😨","il a peur","dafa tiit","dafa tit"],["😮","il est surpris","am na mbetteel","am na mbètèl"],["🙂","je n’ai pas faim","xiifuma","khifouma"],["🥱","je ne suis pas fatigué","sonnuma","sonnouma"],["🙇","pardonne-moi","baal ma","bâl ma"],["🐢","doucement, doucement","ndànk ndànk","ndank ndank"],["🤗","viens vers moi","kaay","kaï"],["🙏","merci, simplement","sant rekk","sante rèk"]]});

// Thème 34 (déc. 2026) : « Ma semaine », phrases du carrousel « Bésu ayubés bi » de la page Facebook « Wolof Ak Becks Prof »
WOLOF_THEMES.push({e:"🗓️",n:"Ma semaine",w:[["💼","Lundi, je travaille.","Altine damay liggéey.","altiné damaï ligué-y"],["📚","Mardi, j’apprends le wolof.","Talaata damay jàng wolof.","talata damaï djang wolof"],["👫","Mercredi, je vois mes amis.","Àllarba damay gis samay xarit.","alarba damaï guiss samaï kharit"],["🛒","Jeudi, je fais les courses.","Alxamis damay dem ndugg.","alkhamiss damaï dèm ndoug"],["😊","Chaque vendredi, je suis content.","Àjjuma bu nekk, damay bég.","adjouma bou nèk damaï bègue"],["🛋️","Samedi, je veux me reposer.","Gaawu dama bëgg noppalu.","gaou dama beugue noppalou"],["🍲","Dimanche, je cuisine le thiéboudienne.","Dibéer damay togg ceebu jën.","dibère damaï tog tchèbou djeune"]]});
// Thème 35 (déc. 2026) : saluer comme à Saint-Louis (Ndar), d'après la même page
WOLOF_THEMES.push({e:"👋",n:"Saluer comme à Ndar",w:[["🤝","La paix soit sur toi","Salaamaalekum","salamalékoum"],["🤝","Et sur toi la paix","Maalekum salaam","malékoum salam"],["🙂","Comment vas-tu ?","Na nga def ?","nan ga dèf"],["😊","Je suis là, ça va","Maa ngi fi","mâ ngui fi"],["🕊️","Tu es en paix ?","Yaa ngi ci jàmm ?","yâ ngui tchi djamm"],["🙏","Oui, je remercie","Waaw, maa ngi sant","wâw mâ ngui sante"],["👦","Mon grand frère, ma grande sœur","sama mag","sama mag"],["👧","Mon petit frère, ma petite sœur","sama rakk","sama rak"],["👵","Mon grand-parent","sama maam","sama mâm"]]});

/* Petites phrases pour apprendre à lire (déc. 2026) : 5 niveaux, du plus facile au plus long.
   Chaque phrase : [image, phrase]. Utilisées par lirePhrases() (lecture, jeu « lis et trouve », jeu « remets les mots »). */
const LIRE_PHR_NIV=[
 {e:"🌱",n:"Niveau 1 : mes premières phrases",s:"Phrases très courtes",p:[
  ["👨","Papa lit."],["👩","Maman rit."],["🐱","Le chat dort."],["🚲","Léa a un vélo."],["🏍️","Papa a une moto."],["👶","Le bébé a bu."],["👗","Mila a une robe."],["⚽","Tom tape la balle."],["🛷","La luge file."],["🎄","Le sapin est vert."],
  ["🛏️","Le lit est petit."],["🌷","Nina a une tulipe."],["🌙","La lune est là."],["🚀","La fusée part."],["🧺","Maman lave le linge."],["🥬","La salade est verte."],["🖍️","Lola dessine."],["🐌","L’escargot est lent."],["🤖","Le robot marche."],["🐰","Le lapin mange."],
  ["🍎","La pomme est mûre."],["🍈","Le melon est sucré."],["🐢","Rémi a une tortue."],["☕","Le café est chaud."],["🥕","La carotte est orange."],["🧳","La valise est lourde."],["🦁","Le lion rugit."],["🐟","Le poisson nage."],["🌧️","Il pleut."],["☀️","Il fait beau."],
  ["🎈","Le ballon vole."],["🍌","Ali a une banane."],["🐮","La vache est dans le pré."],["🎁","Sami a un cadeau."],["🍕","Papa a fait une pizza."],["🦒","La girafe a un long cou."],["🎨","Le dessin est joli."],["🧸","Le nounours est doux."],["🐑","Le mouton a de la laine."],["🦋","Le papillon se pose."]]},
 {e:"🎵",n:"Niveau 2 : les sons ou, on, an, ch, oi",s:"Des sons un peu plus difficiles",p:[
  ["🐭","La souris court."],["🌹","La rose est rouge."],["🦊","Le loup a faim."],["🧁","Le gâteau est bon."],["🐻","L’ours mange du miel."],["🍬","Le bonbon est rose."],["🐘","L’éléphant est grand."],["🎂","Bon anniversaire maman !"],["👞","Je mets mes chaussures."],["🐈","Le chat chasse la souris."],
  ["🌳","Le chêne est très haut."],["⭐","Il y a une étoile."],["🐟","Le poisson est dans l’eau."],["👑","Le roi a une couronne."],["🍐","La poire est jaune."],["🚂","Le train roule vite."],["🍞","Le pain est chaud."],["🦉","Le hibou ouvre les yeux."],["🧤","J’ai des gants chauds."],["🏠","La maison est blanche."],
  ["🍫","J’aime le chocolat."],["🌊","Le bateau est sur l’eau."],["🦌","Le chevreuil court dans le bois."],["🎠","Le manège tourne."],["🌰","L’écureuil cache une noisette."],["🐔","La poule pond un œuf."],["🎺","Il joue de la trompette."],["🐸","La grenouille saute dans la mare."],["🍊","L’orange est ronde."],["🕯️","La bougie éclaire la chambre."],
  ["🧦","Mes chaussettes sont bleues."],["🐄","La vache donne du lait."],["🥖","Je mange du pain."],["🎵","Nous chantons une chanson."],["🌻","Le tournesol regarde le soleil."],["🛁","Le bain est tout chaud."],["🐿️","L’écureuil grimpe à l’arbre."],["🪁","Mon cerf-volant monte haut."],["🥛","Je bois un verre de lait."],["🐎","Le cheval galope."]]},
 {e:"👦",n:"Niveau 3 : la vie de Youssouf",s:"La famille, l’école, la maison",p:[
  ["👦","Youssouf a cinq ans."],["🏫","Youssouf va à l’école."],["👩‍🏫","La maîtresse s’appelle Christel."],["👧","Sara est l’amie de Youssouf."],["👦","Kassim joue avec Youssouf."],["🖍️","Ousmane dessine un soleil."],["👨","Papa répare les voitures."],["💇‍♀️","Maman coiffe les cheveux."],["🍽️","Toute la famille mange ensemble."],["🍚","Maman prépare le riz."],
  ["🧼","Je me lave les mains."],["🪥","Je me brosse les dents."],["😴","Le soir, je vais au lit."],["📖","Papa lit une histoire."],["🌙","Bonne nuit, Youssouf !"],["🎒","Mon cartable est prêt."],["✏️","J’écris mon prénom."],["🔢","Je sais compter jusqu’à dix."],["🛝","À la récréation, je joue."],["⚽","Je joue au ballon avec Kassim."],
  ["🚗","Papa conduit la voiture."],["🏠","Notre maison a un jardin."],["🌱","J’arrose les plantes du jardin."],["🍅","Les tomates poussent."],["📺","Je regarde un dessin animé."],["🎮","Je joue sur l’ordinateur."],["🧹","J’aide maman à ranger."],["👕","Je m’habille tout seul."],["🥣","Le matin, je mange des céréales."],["🍉","La pastèque est rouge et sucrée."],
  ["✈️","Nous prenons l’avion."],["🌍","Mon papi habite en Afrique."],["🐫","En Mauritanie, il y a des chameaux."],["🌴","Au Sénégal, il fait chaud."],["🏖️","Nous allons à la plage."],["🎉","C’est la fête à la maison !"],["🤗","Je fais un câlin à maman."],["🙏","Je dis merci."],["👋","Je dis bonjour à la maîtresse."],["⭐","Youssouf a gagné une étoile !"]]},
 {e:"🦁",n:"Niveau 4 : les animaux et la nature",s:"Le monde autour de nous",p:[
  ["🦁","Le lion est le roi de la savane."],["🐒","Le singe mange une banane."],["🦒","La girafe mange les feuilles."],["🐘","L’éléphant a une longue trompe."],["🐊","Le crocodile dort au soleil."],["🦓","Le zèbre a des rayures."],["🐪","Le chameau marche dans le désert."],["🐧","Le pingouin a froid."],["🐳","La baleine est très grosse."],["🐬","Le dauphin saute dans la mer."],
  ["🐝","L’abeille fait du miel."],["🐜","La fourmi est toute petite."],["🕷️","L’araignée fait sa toile."],["🦅","L’aigle vole très haut."],["🐦","L’oiseau chante sur la branche."],["🐓","Le coq chante le matin."],["🐑","Le mouton broute l’herbe."],["🐐","La chèvre monte sur le rocher."],["🐴","Le poulain suit sa maman."],["🐶","Le chien remue la queue."],
  ["🌞","Le soleil se lève le matin."],["🌜","La nuit, on voit les étoiles."],["🌈","Après la pluie, il y a un arc-en-ciel."],["❄️","En hiver, il neige."],["🍂","En automne, les feuilles tombent."],["🌸","Au printemps, les fleurs poussent."],["🏝️","L’île est au milieu de la mer."],["🏔️","La montagne est très haute."],["🌋","Le volcan crache du feu."],["🌊","Les vagues roulent sur la plage."],
  ["🌳","L’arbre a des racines."],["🌵","Le cactus pique."],["🍄","Le champignon pousse dans la forêt."],["🌾","Le blé pousse dans le champ."],["🐛","La chenille devient un papillon."],["🐸","Le têtard devient une grenouille."],["🥚","Le poussin sort de l’œuf."],["🦔","Le hérisson a des piquants."],["🦉","Le hibou chasse la nuit."],["🐢","La tortue porte sa maison."]]},
 {e:"📚",n:"Niveau 5 : les phrases plus longues",s:"Pour les grands lecteurs",p:[
  ["🌧️","Il pleut, alors je prends mon parapluie."],["🍎","Je mange une pomme parce que j’ai faim."],["🐱","Le chat noir dort sur le canapé du salon."],["🚲","Le matin, je vais à l’école à vélo."],["🏖️","À la plage, je construis un château de sable."],["🎂","Pour mon anniversaire, maman fait un gâteau."],["🐶","Le chien court vite pour attraper la balle."],["🌙","Le soir, la lune brille dans le ciel noir."],["🧸","Je range mes jouets avant d’aller au lit."],["🚀","La fusée décolle et monte vers les étoiles."],
  ["🦁","Le lion dort, mais il ouvre un œil."],["👨‍🍳","Papa coupe les légumes pour faire la soupe."],["📖","Avant de dormir, j’écoute une belle histoire."],["🐟","Les poissons de toutes les couleurs nagent dans la mer."],["🌻","Le jardinier arrose les fleurs avec son arrosoir."],["🚒","Les pompiers arrivent avec leur grand camion rouge."],["🏫","À l’école, la maîtresse nous apprend à lire."],["🎈","Le ballon rouge s’envole très haut dans le ciel."],["🐘","L’éléphant prend de l’eau avec sa trompe."],["🍓","Les fraises sont rouges et très sucrées."],
  ["🛝","Au parc, je glisse sur le toboggan avec Sara."],["⚽","Kassim marque un but et tout le monde applaudit."],["🖍️","Ousmane dessine une maison avec un grand soleil."],["🧑‍🌾","Le fermier donne à manger aux poules."],["✈️","L’avion vole au-dessus des nuages blancs."],["🌍","La Terre tourne autour du soleil."],["🧊","Quand il fait très froid, l’eau devient de la glace."],["🌱","La graine pousse grâce à l’eau et au soleil."],["🐝","Les abeilles volent de fleur en fleur."],["🦒","La girafe est si grande qu’elle mange en haut des arbres."],
  ["🍲","Dimanche, toute la famille mange le thiéboudienne."],["🐫","Le chameau peut marcher longtemps sans boire."],["🌴","Sous le palmier, il fait frais et on se repose."],["🎒","Je mets mon cahier et ma trousse dans mon cartable."],["👟","Je cours si vite que je gagne la course."],["🌈","Le soleil et la pluie font un bel arc-en-ciel."],["🦉","Le hibou ouvre ses grands yeux dans la nuit."],["🏠","Quand je rentre à la maison, je fais un câlin à papa."],["🎵","Nous chantons tous ensemble une jolie chanson."],["⭐","Bravo, tu sais lire des phrases très longues !"]]}
];


/* ---------- HASSANYA (déc. 2026), arabe parlé en Mauritanie [emoji, français, mot, prononciation] ----------
   Mots repris des leçons « Hassaniya » et du manuel « Mauritanian Arabic » du Peace Corps (Mauritanie) et du lexique d'Amatlich Tours (Mauritanie).
   ‘ = la lettre arabe ‘ayn. Les mots vides ("") n'ont pas été trouvés dans une source sûre : à compléter par la famille avec ✏️.
   Nouveaux thèmes À LA FIN (corrections des parents rangées par numéro uy_lang_hs_tN). */
const HASSANYA=[
 ["👋","Bonjour (la paix sur vous)","Is-selaamu ‘aleykum","is sélamou aléïkoum"],
 ["🤝","Réponse : et sur vous la paix","We ‘aleykum is-selaam","wé aléïkoum is sélam"],
 ["😊","Comment vas-tu ?","Ish haalak ?","ich halak"],
 ["🕊️","Tu vas bien ?","Iyaak lebaas ?","iyak lébass"],
 ["👍","Ça va bien, grâce à Dieu","Lebaas, il-hamdulillaah","lébass, il hamdou lillah"],
 ["🌅","Bonjour (le matin)","Ish haal is-sbaah ?","ich hal is sbah"],
 ["🌇","Bonsoir","Ish haal li-mbaat ?","ich hal lim bat"],
 ["🙋","Comment tu t’appelles ? (à un garçon)","Nte esmak ?","nté esmak"],
 ["🧒","Je m’appelle Youssouf","Aane esmi Youssouf","âné esmi Youssouf"],
 ["🇲🇷","Je viens de Mauritanie","Aane min Muuritaan","âné min mouritan"],
 ["🙏","Merci","Shukran","choukrane"],
 ["✅","Oui","Eheyh","éhèï"],
 ["❌","Non","Ebday","ebdaï"],
 ["🙇","Pardon, excuse-moi","Esmah li","esmah li"],
 ["🎉","Bienvenue !","Merhbe !","merhbé"],
 ["😋","J’ai faim (un garçon)","Aane ji‘aan","âné jiâne"],
 ["💧","J’ai soif (un garçon)","Aane ‘atshaan","âné atchane"],
 ["😴","Je suis fatigué (un garçon)","Aane vetraan","âné vétrane"],
 ["🔥","C’est chaud","Haadhe haami","hazé hami"],
 ["🧊","C’est froid","Haadhe baarid","hazé barid"],
 ["🗣️","Tu parles hassanya ?","Nte titkellem il-hassaaniye ?","nté titkélem il hassanié"],
 ["🤏","Je parle un peu hassanya","Aane nitkellem il-hassaaniye shwey","âné nitkélem il hassanié chwèï"],
 ["🚪","Au revoir","Ma‘a is-selaam","maa is sélam"],
 ["🌄","À demain","Ile is-subh","ilé is soubh"],
 ["🌙","Bonne nuit","Leyle sa‘iide","leïlé saïdé"]
];
const HASSANYA_NB=[["1","waahid","wahid"],["2","ethneyn","ethnèïne"],["3","ethlaathe","ethlathé"],["4","arb‘a","arba"],["5","khamse","khamsé"],["6","sitte","sité"],["7","seb‘a","séba"],["8","ethmaanye","ethmanié"],["9","tis‘a","tissa"],["10","‘ashra","achra"]];
const HASSANYA_THEMES=[
 {e:"🏡",n:"La famille",w:[["👨","le père","bu","bou"],["👩","la mère","um","oum"],["👦","le frère","khu","khou"],["👧","la sœur","khit","khite"],["🧒","l’enfant","ishiir","ichir"],["👦","le garçon","tvel","tvel"],["👧","la fille","tivle","tivlé"],["👨","l’homme","raajil","rajil"],["👩","la femme","mra","mra"],["🫂","la famille","usra","ousra"],["👴","le grand-père","",""],["👵","la grand-mère","",""]]},
 {e:"🍚",n:"Manger et boire",w:[["💧","l’eau","il-me","il mé"],["🥛","le lait","il-lben","il l’bène"],["🫖","le thé","etaay","étaï"],["🍚","le riz","maaru","marou"],["🍞","le pain","mburu","mbourou"],["🍖","la viande","il-lham","il l’ham"],["🐟","le poisson","il-huut","il hout"],["🍬","le sucre","is-sekker","is sékère"],["🌴","la datte","tamar","tamar"],["🌿","la menthe","nana","nana"],["🥚","les œufs","baydh","baïdh"]]},
 {e:"🏠",n:"La maison",w:[["🏠","la maison","id-daar","id dar"],["⛺","la tente","il-khayme","il khaïmé"],["🚪","la porte","baab","bab"],["🪑","la chaise","mig‘ayde","migaïdé"],["🥄","la cuillère","kiddu","kidou"],["🍽️","l’assiette","plaat","plat"],["🔪","le couteau","muus","mouss"],["🥛","le verre","kas","kass"],["🫖","la théière","barraad","barad"],["🧹","le balai","balayya","balaya"],["👟","les chaussures","n‘aayil","naïl"],["📖","le livre","ktaab","ktab"]]},
 {e:"🌍",n:"La nature et le désert",w:[["☀️","le soleil","ish-shams","ich chams"],["🌙","la lune","il-gamar","il gamar"],["⭐","l’étoile","najm","najm"],["☁️","le nuage","mzin","mzine"],["🌧️","la pluie","il-matar","il matar"],["💨","le vent","riih","rih"],["🔥","le feu","naar","nar"],["🏜️","le sable","traab","trab"],["⛰️","la montagne","jabal","jabal"],["🌴","les palmiers","nkhal","nkhal"],["🪣","le puits","haasi","hassi"],["🌳","l’arbre","",""]]},
 {e:"🐪",n:"Les animaux",w:[["🐪","le chameau (dromadaire)","jmel","jmel"],["🐫","la chamelle","naaga","naga"],["🐐","la chèvre","‘anz","ann’z"],["🐟","le poisson","huut","hout"],["🐄","la vache","",""],["🐑","le mouton","",""],["🐔","la poule","",""],["🫏","l’âne","",""],["🐴","le cheval","",""],["🐶","le chien","",""],["🐱","le chat","",""],["🐦","l’oiseau","",""]]},
 {e:"🎨",n:"Les couleurs",w:[["🔴","rouge","ahmar","ahmar"],["🟢","vert","akhdhar","akhdhar"],["🟡","jaune","asfar","asfar"],["⚪","blanc","abyadh","abyadh"],["⚫","noir","aswad","aswad"],["🔵","bleu","",""]]},
 {e:"📅",n:"Les jours",w:[["1️⃣","lundi","lethneyn","lethnèïne"],["2️⃣","mardi","ith-thlaathe","ith thlathé"],["3️⃣","mercredi","lerb‘a","lerba"],["4️⃣","jeudi","likhmiis","likhmiss"],["5️⃣","vendredi","il-jumu‘a","il joumoua"],["6️⃣","samedi","is-sibt","is sibt"],["7️⃣","dimanche","il-had","il had"]]},
 {e:"🙋",n:"Les petits mots",w:[["🙋","moi, je","aane","âné"],["👦","toi (un garçon)","nte","nté"],["👧","toi (une fille)","nti","nti"],["👨","lui, il","huwe","houwé"],["👩","elle","hiye","hiyé"],["👨‍👩‍👧","nous","nahne","nahné"],["🐘","grand, gros","kbiir","kbir"],["🐭","petit","sghiir","sghir"],["🌟","beau, bien (garçon)","zeyn","zèïne"],["🌸","belle, bien (fille)","zeyna","zèïna"],["😄","content (un garçon)","farhaan","farhane"],["📍","ici","hawn","haoune"]]},
 {e:"🏫",n:"Où je vais",w:[["🏫","l’école","il-medrase","il médrassé"],["🛒","le marché","il-marsa","il marsa"],["🏪","la boutique","il-butiig","il boutig"],["🕌","la mosquée","li-msiid","lim sid"],["🏥","le dispensaire","it-tabb","it tab"],["🏠","Je vais à la maison (un garçon)","Aane gaayes id-daar","âné gayess id dar"],["🎒","Je vais à l’école (un garçon)","Aane gaayes il-medrase","âné gayess il médrassé"],["❓","Où vas-tu ? (à un garçon)","Nte ish gaayes ?","nté ich gayess"]]},
 {e:"🔢",n:"Les grands nombres",w:[["1️⃣1️⃣","onze","ethda‘sh","ethdach"],["1️⃣2️⃣","douze","athna‘sh","athnach"],["2️⃣0️⃣","vingt","‘ishriin","ichrine"],["💯","cent","miiye","miyé"]]}
];
LOCAL.hs={n:"le hassanya",t:"Apprendre le hassanya",e:"🐪",where:"Le hassanya est l’arabe que l’on parle tous les jours en Mauritanie. On le parle aussi au Mali, au Sénégal et dans le Sahara.",ph:HASSANYA,nb:HASSANYA_NB,check:true,themes:HASSANYA_THEMES};
LANG_FLAGS.hs=["mr","ml","sn","ma"];
LANG_PAYS.hs="Se parle surtout en Mauritanie, et aussi au Mali, au Sénégal et dans le Sahara.";
