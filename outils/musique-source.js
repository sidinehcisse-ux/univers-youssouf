/*MUSIQUE-START*/
/* ===== Les instruments de musique : 12 instruments (sons fabriqués avec Web Audio, aucun fichier), jeu « Quel instrument joue ? »,
   « Comment on en joue ? » et « Mon petit xylophone » (jouer librement ou suivre une chanson). Pas de sauvegarde nouvelle. ===== */
const MZ=(()=>{
  let ac=null,out=null;
  const ctx=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);ac._c=comp}
    if(!out){out=ac.createGain();out.gain.value=.75;out.connect(ac._c)}try{if(ac.state==="suspended")ac.resume()}catch(e){}return ac};
  let NB=null;const noise=()=>{if(NB)return NB;const n=ac.sampleRate;NB=ac.createBuffer(1,n,n);const d=NB.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return NB};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  const G=(t,a,peak,dec,end)=>{const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);g.connect(out);g._end=end||t+a+dec+.05;return g};
  const osc=(type,f,t,end,dest)=>{const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(dest);o.start(t);o.stop(end);return o};
  const noiz=(t,end,dest,filt,fq,q)=>{const s=ac.createBufferSource();s.buffer=noise();s.loop=true;const b=ac.createBiquadFilter();b.type=filt;b.frequency.value=fq;b.Q.value=q||1;s.connect(b);b.connect(dest);s.start(t);s.stop(end);return s};
  const vib=(o,t,rate,depth)=>{const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=rate;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(depth,t+.25);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+8);return l};
  /* corde pincée (Karplus-Strong) : guitare, kora */
  const KS={};
  const pluckBuf=(f,bright,len)=>{const key=Math.round(f)+"_"+bright;if(KS[key])return KS[key];const sr=ac.sampleRate,n=Math.floor(sr*len),N=Math.max(2,Math.round(sr/f));
    const b=ac.createBuffer(1,n,sr),y=b.getChannelData(0);let last=0;for(let i=0;i<N;i++){const r=Math.random()*2-1;last=last+(r-last)*bright;y[i]=last}
    const dk=.996;for(let i=N;i<n;i++)y[i]=dk*.5*(y[i-N]+y[i-N+1]);return KS[key]=b};
  const pluck=(f,t,bright,len,vol)=>{const s=ac.createBufferSource();s.buffer=pluckBuf(f,bright,len);const g=ac.createGain();g.gain.value=vol;s.connect(g);g.connect(out);s.start(t);};
  /* soufflé / frotté : son tenu avec attaque, vibrato et relâche */
  const held=(t,d,a,vol)=>{const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,t+Math.max(a,d-.08));g.gain.exponentialRampToValueAtTime(0.0001,t+d+.12);g.connect(out);return g};
  const V={
    piano(f,t,d){[[1,.45,1.8],[2,.22,1.2],[3,.1,.8],[4,.05,.5],[5,.03,.4]].forEach(([h,v,dd])=>{const g=G(t,.006,v,dd*(f>500?.7:1));osc("sine",f*h,t,t+dd+.1,g)})},
    guitare(f,t,d){pluck(f/2,t,.45,2.2,.6)},
    kora(f,t,d){pluck(f,t,.85,1.8,.5);pluck(f*2,t,.9,.9,.08)},
    violon(f,t,d){const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;lp.Q.value=1.2;const g=held(t,d,.09,.16);lp.connect(g);
      const e=t+d+.2;[1,1.004].forEach(k=>{const o=osc("sawtooth",f*k,t,e,lp);vib(o,t+.12,5.6,f*.007)})},
    trompette(f,t,d){const lp=ac.createBiquadFilter();lp.type="lowpass";lp.Q.value=2;lp.frequency.setValueAtTime(f*1.2,t);lp.frequency.linearRampToValueAtTime(f*6,t+.06);lp.frequency.linearRampToValueAtTime(f*4,t+.2);
      const g=held(t,d,.04,.2);lp.connect(g);const o=osc("sawtooth",f*.96,t,t+d+.2,lp);o.frequency.linearRampToValueAtTime(f,t+.05);vib(o,t+.2,5,f*.004)},
    saxophone(f,t,d){const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1500;lp.Q.value=3;const g=held(t,d,.05,.15);lp.connect(g);
      const o1=osc("square",f/2,t,t+d+.2,lp),o2=osc("sawtooth",f/2*1.002,t,t+d+.2,lp);vib(o1,t+.15,4.8,f*.004);vib(o2,t+.15,4.8,f*.004);const gn=ac.createGain();gn.gain.value=.05;gn.connect(g);noiz(t,t+d+.2,gn,"bandpass",2400,2)},
    flute(f,t,d){const g=held(t,d,.08,.22);const o=osc("sine",f*2,t,t+d+.2,g);vib(o,t+.15,5.2,f*.012);const g2=ac.createGain();g2.gain.value=.12;g2.connect(g);osc("triangle",f*4,t,t+d+.2,g2);
      const gn=ac.createGain();gn.gain.value=.12;gn.connect(g);noiz(t,t+d+.2,gn,"bandpass",f*4,1.5)},
    accordeon(f,t,d){const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2200;const g=held(t,d,.04,.11);lp.connect(g);
      [[1,"sawtooth"],[1.006,"sawtooth"],[2,"square"]].forEach(([k,ty])=>osc(ty,f*k,t,t+d+.2,lp))},
    balafon(f,t,d){const g=G(t,.003,.42,.55);osc("sine",f,t,t+.7,g);const g2=G(t,.002,.12,.12);osc("sine",f*3.9,t,t+.2,g2);
      const gb=G(t,.004,.05,.25);osc("square",f,t,t+.35,gb);const gn=G(t,.001,.18,.04);noiz(t,t+.08,gn,"bandpass",2000,1)},
    djembe(x,t){if(x==="B"){const g=G(t,.003,.9,.45);const o=osc("sine",110,t,t+.6,g);o.frequency.exponentialRampToValueAtTime(60,t+.3)}
      else if(x==="T"){const g=G(t,.002,.5,.22);const o=osc("sine",260,t,t+.3,g);o.frequency.exponentialRampToValueAtTime(200,t+.15);const gn=G(t,.001,.25,.06);noiz(t,t+.1,gn,"bandpass",1200,1)}
      else{const gn=G(t,.001,.7,.09);noiz(t,t+.15,gn,"bandpass",2600,1.2);const g=G(t,.001,.25,.1);osc("triangle",420,t,t+.15,g)}},
    tambour(x,t){if(x==="B"){const g=G(t,.002,1,.35);const o=osc("sine",150,t,t+.45,g);o.frequency.exponentialRampToValueAtTime(45,t+.25)}
      else{const gn=G(t,.001,.55,.16);noiz(t,t+.22,gn,"highpass",1500,.7);const g=G(t,.001,.3,.08);osc("triangle",190,t,t+.12,g)}},
    maracas(x,t){const long=x==="L";const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(.5,t+(long?.06:.012));g.gain.exponentialRampToValueAtTime(0.0001,t+(long?.22:.09));g.connect(out);noiz(t,t+.3,g,"bandpass",6500,.8)}
  };
  /* petites musiques : [note MIDI (ou coup de percussion B/T/S, L/C), temps] */
  const CLAIR=[[60,1],[60,1],[60,1],[62,1],[64,2],[62,2],[60,1],[64,1],[62,1],[62,1],[60,3]];
  const AIRS={
    piano:{bpm:150,n:[[60,1],[60,1],[67,1],[67,1],[69,1],[69,1],[67,2],[65,1],[65,1],[64,1],[64,1],[62,1],[62,1],[60,2]]},
    guitare:{bpm:170,n:[[60,1],[64,1],[67,1],[72,1],[67,1],[64,1],[57,1],[60,1],[64,1],[69,1],[64,1],[60,1],[65,1],[69,1],[72,2],[60,3]]},
    kora:{bpm:200,n:[[72,1],[67,1],[69,1],[64,1],[67,1],[62,1],[64,1],[60,1],[72,1],[69,1],[67,1],[64,1],[62,1],[64,1],[67,1],[72,3]]},
    violon:{bpm:120,n:[[67,1],[69,1],[71,1],[67,1],[67,1],[69,1],[71,1],[67,1],[71,1],[72,1],[74,2]]},
    trompette:{bpm:150,n:[[60,1],[64,1],[67,1],[72,2],[67,1],[72,3]]},
    saxophone:{bpm:120,n:[[60,1],[63,1],[65,1],[66,.5],[67,1.5],[70,1],[67,2]]},
    flute:{bpm:130,n:CLAIR.map(([m,b])=>[m+12,b])},
    accordeon:{bpm:180,n:[[67,2],[64,1],[64,1],[65,2],[62,1],[62,1],[60,1],[62,1],[64,1],[65,1],[67,1],[67,1],[67,3]]},
    balafon:{bpm:210,n:[[60,1],[62,1],[64,1],[67,1],[69,1],[72,1],[69,1],[67,1],[64,1],[67,1],[64,1],[62,1],[60,3]]},
    djembe:{bpm:220,n:[["B",2],["T",1],["T",1],["S",1],["S",1],["T",2],["B",2],["T",1],["T",1],["S",1],["T",1],["S",2]]},
    tambour:{bpm:200,n:[["B",1],["S",1],["B",1],["S",1],["B",1],["B",1],["S",2],["B",1],["S",.5],["S",.5],["S",1],["B",2]]},
    maracas:{bpm:240,n:[["L",2],["C",1],["C",1],["L",2],["C",1],["C",1],["L",2],["C",1],["C",1],["L",2]]}};
  let tmr=[];
  const api={
    hz,
    note(k,x,d){try{ctx();const t=ac.currentTime+.02;(V[k]||V.piano)(typeof x==="number"?hz(x):x,t,d||.45);MUS.duck(20)}catch(e){}},
    air(k,cb){api.stop();try{ctx()}catch(e){cb&&cb();return 0}const A=AIRS[k];const bt=60/A.bpm;let t=ac.currentTime+.06;const t0=t;
      for(const [x,b] of A.n){if(x!=null)(V[k])(typeof x==="number"?hz(x):x,t,b*bt*.95);t+=b*bt}
      const dur=t-t0+.4;try{MUS.duck(dur*1000/85)}catch(e){}
      if(cb)tmr.push(setTimeout(cb,dur*1000));return dur},
    stop(){tmr.forEach(clearTimeout);tmr=[];if(ac&&out){try{const o=out;o.gain.setTargetAtTime(0,ac.currentTime,.03);setTimeout(()=>{try{o.disconnect()}catch(e){}},300)}catch(e){}out=null}}
  };
  return api;
})();
/* dessins maison (OpenMoji n'a ni kora ni balafon) : même style « contour dessiné », grille 72 */
const MZSVG={
  kora:`<svg viewBox="0 0 72 72" class="mzsvg" aria-hidden="true"><g stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M34.2 2h3.6v66h-3.6z" fill="#a57939"/><path d="M14 40h44" fill="none" stroke="#6a462f" stroke-width="3.2"/>
    <circle cx="36" cy="50" r="19" fill="#c8702e"/><ellipse cx="36" cy="48" rx="15" ry="14" fill="#f4d8a8"/>
    <g fill="none" stroke="#5a5a5a" stroke-width=".9"><path d="M35 6L32.5 40M35 9L31.5 44M35 12L30.5 48M35 15L29.5 52M37 6L39.5 40M37 9L40.5 44M37 12L41.5 48M37 15L42.5 52"/></g>
    <path d="M33 38h6v17h-6z" fill="#fff"/><path d="M28 60h16" fill="none" stroke-width="1.6"/></g></svg>`,
  balafon:`<svg viewBox="0 0 72 72" class="mzsvg" aria-hidden="true"><g stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M3 24l66 6M3 48l66 2" fill="none" stroke="#6a462f" stroke-width="3"/>
    ${[0,1,2,3,4,5,6].map(i=>{const x=4+i*9.2,h=32-i*2.6;return `<ellipse cx="${x+3.6}" cy="${50+h*.28}" rx="${4.4-i*.25}" ry="${5.6-i*.3}" fill="#f4aa41"/><rect x="${x}" y="${46-h}" width="7.2" height="${h}" rx="1.6" fill="#c19a65"/>`}).join("")}
    <path d="M10 2l9 13M62 2l-9 13" fill="none" stroke="#6a462f" stroke-width="2.5"/><circle cx="20" cy="16" r="3.4" fill="#e27022"/><circle cx="52" cy="16" r="3.4" fill="#e27022"/></g></svg>`};
const INSTR=[
 {k:"piano",e:"🎹",n:"Le piano",f:"touches",o:"Il a été inventé en Italie, il y a plus de 300 ans.",
  t:"Le piano a des touches blanches et des touches noires. Quand tu appuies sur une touche, un petit marteau tape sur une corde, cachée à l’intérieur.",sv:"Un grand piano a quatre-vingt-huit touches !"},
 {k:"guitare",e:"🎸",n:"La guitare",f:"cordes",o:"On en joue partout dans le monde.",
  t:"La guitare a six cordes. On les pince avec les doigts, et le son sort par le grand trou rond.",sv:"La guitare électrique a besoin d’électricité pour chanter très fort."},
 {k:"kora",n:"La kora",f:"cordes",o:"Elle vient d’Afrique de l’Ouest : Sénégal, Mali, Gambie, Guinée.",
  t:"La kora est faite avec une grosse calebasse, recouverte d’une peau, et un long manche. Elle a vingt et une cordes ! Les griots en jouent pour raconter de belles histoires.",sv:"On en joue avec seulement quatre doigts : les deux pouces et les deux index."},
 {k:"violon",e:"🎻",n:"Le violon",f:"cordes",o:"Il a été inventé en Italie, il y a très longtemps.",
  t:"Le violon se pose sur l’épaule. On frotte ses cordes avec un archet : une longue baguette avec des crins de cheval.",sv:"Il existe des tout petits violons, faits pour les enfants de ton âge."},
 {k:"djembe",e:"🪘",n:"Le djembé",f:"frapper",o:"Il vient d’Afrique de l’Ouest, du Mali et de la Guinée.",
  t:"Le djembé est un tambour en bois, avec une peau bien tendue. On le frappe avec les mains : boum au milieu, tac sur le bord !",sv:"Il a la forme d’un grand verre à pied, ou d’un sablier."},
 {k:"tambour",e:"🥁",n:"Le tambour",f:"frapper",o:"Il y a des tambours dans tous les pays du monde.",
  t:"Le tambour se joue avec des baguettes. Boum, boum ! Il donne le rythme pour marcher et pour danser.",sv:"Dans une batterie, il y a plusieurs tambours et des cymbales dorées."},
 {k:"balafon",n:"Le balafon",f:"frapper",o:"Il vient d’Afrique de l’Ouest : Mali, Guinée, Sénégal, Burkina Faso.",
  t:"Le balafon a des lames en bois. Sous chaque lame, il y a une petite calebasse qui fait résonner le son. On le frappe avec deux baguettes.",sv:"Plus la lame est petite, plus le son est aigu, comme un petit oiseau."},
 {k:"trompette",e:"🎺",n:"La trompette",f:"air",o:"Elle est en métal brillant, le laiton.",
  t:"Pour jouer de la trompette, on souffle en faisant vibrer ses lèvres, comme une abeille : bzzz ! On appuie sur trois boutons, les pistons, pour changer les notes.",sv:"Autrefois, on jouait de la trompette pour réveiller les soldats le matin."},
 {k:"saxophone",e:"🎷",n:"Le saxophone",f:"air",o:"Il a été inventé par monsieur Adolphe Sax, en Belgique et en France.",
  t:"Le saxophone est en métal, mais dans sa bouche il y a une petite lamelle en roseau, l’anche. Quand on souffle, elle vibre et le saxophone chante.",sv:"Il porte le nom de son inventeur : monsieur Sax !"},
 {k:"flute",e:"🪈",n:"La flûte",f:"air",o:"On en joue depuis la préhistoire, partout sur Terre.",
  t:"La flûte est un tube avec des trous. On souffle dedans, et on bouche les trous avec les doigts pour changer les notes.",sv:"Les plus vieilles flûtes du monde ont été faites avec des os d’oiseaux, il y a plus de quarante mille ans !"},
 {k:"accordeon",e:"🪗",n:"L’accordéon",f:"air",o:"On l’entend souvent dans les bals, en France.",
  t:"L’accordéon a un grand soufflet. On l’ouvre et on le ferme, comme s’il respirait, et l’air fait chanter de petites lamelles. On appuie sur des touches et des boutons.",sv:"On le porte sur le ventre, avec des bretelles, comme un sac à dos à l’envers !"},
 {k:"maracas",e:"🪇",n:"Les maracas",f:"secouer",o:"Elles viennent d’Amérique du Sud et des Caraïbes.",
  t:"Les maracas sont remplies de petites graines. Quand on les secoue : tchik, tchik, tchik ! On en joue toujours par deux, une dans chaque main.",sv:"Tu peux fabriquer des maracas avec une petite bouteille et du riz !"}];
const MZFAM={touches:["🎹","Avec des touches","On appuie sur des touches."],cordes:["👆","Avec des cordes","On pince ou on frotte ses cordes."],frapper:["✋","On tape dessus","On tape dessus avec les mains ou des baguettes."],
  air:["💨","Avec de l’air","On fait chanter de l’air : on souffle dedans, ou on pousse l’air avec un soufflet."],secouer:["🫨","On le secoue","On le secoue : tchik, tchik !"]};
const mzIco=x=>MZSVG[x.k]?`<span class="em mzic">${MZSVG[x.k]}</span>`:`<span class="em">${x.e}</span>`;
const mzDu=n=>n.replace(/^Le /,"du ").replace(/^La /,"de la ").replace(/^L’/,"de l’").replace(/^Les /,"des ");
const mzMin=n=>n.replace(/^Le /,"le ").replace(/^La /,"la ").replace(/^L’/,"l’").replace(/^Les /,"les ");
const mzSon=x=>({piano:60,guitare:64,kora:67,violon:69,trompette:67,saxophone:63,flute:72,accordeon:64,balafon:67,djembe:"B",tambour:"B",maracas:"L"})[x.k];
function instruments(){
  MZ.stop();title("Les instruments de musique");
  view.innerHTML=`<h1>Les instruments de musique 🎶</h1><p class="lead">Touche un instrument pour l’écouter jouer !</p>
   <div class="hchips"><button class="hchip" id="mzj1"><span class="em">👂</span>Quel instrument joue ?</button><button class="hchip" id="mzj2"><span class="em">✋</span>Comment on en joue ?</button><button class="hchip" id="mzj3"><span class="em">🎼</span>Mon petit xylophone</button></div>
   <div class="facts dintro">${["cordes","frapper","air","secouer"].map(k=>`<div class="fact" data-t="${esc(MZFAM[k][1]+". "+MZFAM[k][2])}"><span class="em">${MZFAM[k][0]}</span><div><b>${MZFAM[k][1]}</b><span>${MZFAM[k][2]}</span></div></div>`).join("")}</div>
   <div class="grid big mzgrid">${INSTR.map((x,i)=>`<button class="tile mztile" data-i="${i}">${mzIco(x)}<b>${x.n}</b><small>${MZFAM[x.f][0]} ${MZFAM[x.f][1]}</small></button>`).join("")}</div>`;
  bindFacts();
  view.querySelectorAll(".mztile").forEach(b=>b.onclick=()=>go(instrument,+b.dataset.i));
  $("#mzj1").onclick=()=>go(mzEcoute);$("#mzj2").onclick=()=>go(mzFamille);$("#mzj3").onclick=()=>go(mzXylo,0);
  say("Bienvenue dans le monde de la musique ! Touche un instrument pour l’écouter jouer.");
}
function instrument(i){
  MZ.stop();const x=INSTR[i];title(x.n);
  view.innerHTML=`<div class="metcons"><b>${x.n}</b><span>Touche-le pour l’entendre !</span></div>
   <div class="mzsc" id="mzsc"><span class="mzn n1">🎵</span><span class="mzn n2">🎶</span><span class="mzn n3">🎵</span><button class="mzbig" id="mzbig" aria-label="${esc(x.n)}">${mzIco(x)}</button></div>
   <div class="panel" style="margin-top:14px"><p class="mettxt">${x.t}</p>
    <div class="row" style="justify-content:center"><button class="btn" id="mzair">🎵 Écoute-le jouer</button><button class="btn alt" id="mzlis">🔊 Son histoire</button><button class="btn alt" id="mzprev">◀️ Avant</button><button class="btn alt" id="mzsv">▶️ Instrument suivant</button></div></div>
   <div class="facts" style="margin-top:14px">${[[MZFAM[x.f][0],"Comment on en joue ?",MZFAM[x.f][2]],["🌍","D’où vient-il ?",x.o],["✨","Le savais-tu ?",x.sv]].map(f=>`<div class="fact" data-t="${esc(f[1]+" "+f[2])}"><span class="em">${f[0]}</span><div><b>${f[1]}</b><span>${f[2]}</span></div></div>`).join("")}</div>`;
  bindFacts();
  const sc=$("#mzsc");
  const joue=()=>{hush();sc.classList.add("on");const d=MZ.air(x.k,()=>{const s=$("#mzsc");if(s)s.classList.remove("on")});if(!d)sc.classList.remove("on")};
  $("#mzbig").onclick=()=>{const b=$("#mzbig");b.classList.remove("hop");void b.offsetWidth;b.classList.add("hop");MZ.note(x.k,mzSon(x),.6)};
  $("#mzair").onclick=joue;
  $("#mzlis").onclick=()=>{MZ.stop();sc.classList.remove("on");say(x.n+". "+x.t+" "+x.sv)};
  $("#mzsv").onclick=()=>go(instrument,(i+1)%INSTR.length,false);$("#mzprev").onclick=()=>go(instrument,(i+INSTR.length-1)%INSTR.length,false);
  say(x.n+". "+x.t+" Écoute !",()=>{if(cur&&cur.fn===instrument&&cur.arg===i)joue()});
}
/* Quel instrument joue ? : on entend un air, on choisit parmi 3 instruments de familles différentes */
function mzEcoute(){
  MZ.stop();title("Quel instrument joue ?");const TOT=8;let n=0,score=0;const L=dMel(INSTR);
  view.innerHTML=`<h1>👂 Quel instrument joue ?</h1><div class="panel" id="jzone" style="text-align:center"></div>`;
  const next=()=>{const box=$("#jzone");if(!box)return;n++;
    if(n>TOT){box.innerHTML=`<div class="jfin"><span class="em">🏆</span><b>${score} sur ${TOT} !</b><button class="btn" id="jre">🔁 Rejouer</button></div>`;
      say("Bravo, grand musicien ! Tu as reconnu "+nomFr(score)+" instruments !");$("#jre").onclick=()=>go(mzEcoute,null,false);return}
    const x=L[(n-1)%L.length];const fams=new Set([x.f]);const o=[x];
    for(const y of dMel(INSTR))if(o.length<3&&!fams.has(y.f)){o.push(y);fams.add(y.f)}
    const ch=dMel(o);let done=false;
    box.innerHTML=`<p class="q">Écoute bien… Quel instrument joue ?</p><div class="mzecoute" id="mzec"><button class="btn" id="mzre">🔊 Réécouter</button></div>
     <div class="opts">${ch.map((y,j)=>`<button class="opt mzopt" data-j="${j}">${mzIco(y)}<small>${y.n}</small></button>`).join("")}</div><p class="jsc">⭐ ${score} · ${n}/${TOT}</p>`;
    const ecoute=()=>{hush();const e=$("#mzec");if(e)e.classList.add("on");MZ.air(x.k,()=>{const e2=$("#mzec");if(e2)e2.classList.remove("on")})};
    $("#mzre").onclick=ecoute;
    say("Écoute bien ! Quel instrument joue ?",()=>{if(!done&&$("#mzre"))ecoute()});
    box.querySelectorAll(".mzopt").forEach(b=>b.onclick=()=>{if(done)return;const y=ch[+b.dataset.j];
      if(y!==x){b.classList.add("no");MZ.stop();say("Non, ça, c’est "+mzMin(y.n)+". Écoute encore !",()=>{if(!done)ecoute()});return}
      done=true;b.classList.add("ok");score++;addStar();MZ.stop();say("Bravo ! C’est "+mzMin(x.n)+" !",()=>timers.push(setTimeout(next,400)))})};
  next();
}
/* Comment on en joue ? : la famille de l'instrument */
function mzFamille(){
  MZ.stop();title("Comment on en joue ?");const L=dMel(INSTR.filter(x=>x.f!=="touches"));
  jeuTour({titre:"✋ Comment on en joue ?",total:8,
  make:n=>{const x=L[(n-1)%L.length];
    /* jeuTour affiche la question juste après : on branche alors le son (toucher l'instrument, et après la bonne réponse) */
    timers.push(setTimeout(()=>{const z=$("#jzone");if(!z)return;const b=z.querySelector(".mzmid");if(b)b.onclick=()=>MZ.note(x.k,mzSon(x),.6);
      z.querySelectorAll(".opt").forEach(o=>o.addEventListener("click",()=>setTimeout(()=>{if(o.classList.contains("ok"))MZ.note(x.k,mzSon(x),.6)},30)))},0));
    return{q:`Comment joue-t-on <b>${mzDu(x.n)}</b> ?`,html:`<button class="mzbig mzmid">${mzIco(x)}</button>`,say:"Comment joue-t-on "+mzDu(x.n)+" ?",
      choix:["cordes","frapper","air","secouer"].map(f=>({h:`<span class="em">${MZFAM[f][0]}</span><small>${MZFAM[f][1]}</small>`,ok:f===x.f,non:"Non, essaie encore ! Regarde bien "+mzMin(x.n)+"."})),
      bravo:"Oui ! "+MZFAM[x.f][2]}},
  fin:s=>"Bravo ! Tu connais bien les instruments ! Tu as "+nomFr(s)+" bonnes réponses."});
}
/* Mon petit xylophone : 8 lames (do → do), jouer librement ou suivre une chanson */
const MZNOTES=[["do",60,"#e74c3c"],["ré",62,"#f39c12"],["mi",64,"#f1c40f"],["fa",65,"#2ecc71"],["sol",67,"#1abc9c"],["la",69,"#3498db"],["si",71,"#9b59b6"],["do",72,"#e84393"]];
const MZCHANTS=[["🌙","Au clair de la lune",[0,0,0,1,2,1,0,2,1,1,0]],["🔔","Frère Jacques",[0,1,2,0,0,1,2,0,2,3,4,2,3,4]],["⭐","Ah ! vous dirai-je, maman",[0,0,4,4,5,5,4,3,3,2,2,1,1,0]]];
const MZSONS=[["balafon","Balafon"],["piano","Piano"],["kora","Kora"],["flute","Flûte"]];
let MZSON="balafon";
function mzXylo(c){
  MZ.stop();title("Mon petit xylophone");c=c||0;
  const ch=c>0?MZCHANTS[c-1]:null;let pos=0,fin=false;
  view.innerHTML=`   <div class="hchips"><button class="hchip ${c===0?"on":""}" data-c="0"><span class="em">🎵</span>Joue librement</button>${MZCHANTS.map((s,j)=>`<button class="hchip ${c===j+1?"on":""}" data-c="${j+1}"><span class="em">${s[0]}</span>${s[1]}</button>`).join("")}</div>
   <div class="metcons" id="mzcons"><span>${ch?"Touche la lame qui brille !":"Touche les lames pour jouer de la musique !"}</span></div>
   <div class="mzxylo" id="mzx">${MZNOTES.map((m,j)=>`<button class="mzbar" data-j="${j}" style="--c:${m[2]};--h:${100-j*6}%"><b>${m[0]}</b></button>`).join("")}</div>
   <div class="row" style="justify-content:center;margin-top:12px">${MZSONS.map(([k,n])=>`<button class="btn ${k===MZSON?"":"alt"} mzson" data-k="${k}">${n}</button>`).join("")}</div>`;
  view.querySelectorAll(".hchip[data-c]").forEach(b=>b.onclick=()=>go(mzXylo,+b.dataset.c,false));
  view.querySelectorAll(".mzson").forEach(b=>b.onclick=()=>{MZSON=b.dataset.k;view.querySelectorAll(".mzson").forEach(y=>y.classList.toggle("alt",y!==b));MZ.note(MZSON,60,.5)});
  const bars=[...view.querySelectorAll(".mzbar")];
  const brille=()=>{bars.forEach((b,j)=>b.classList.toggle("next",!!ch&&!fin&&j===ch[2][pos]))};
  const tape=j=>{const b=bars[j];b.classList.remove("tap");void b.offsetWidth;b.classList.add("tap");MZ.note(MZSON,MZNOTES[j][1],.5)};
  bars.forEach((b,j)=>b.addEventListener("pointerdown",e=>{e.preventDefault();tape(j);
    if(!ch||fin)return;
    if(j!==ch[2][pos])return;
    pos++;if(pos<ch[2].length){brille();return}
    fin=true;brille();addStar();$("#mzcons").innerHTML=`<b>🏆 Bravo !</b><span>Tu as joué « ${ch[1]} » !</span>`;
    timers.push(setTimeout(()=>say("Bravo ! Tu as joué : "+ch[1]+" ! Écoute ta chanson.",()=>{if(!$("#mzx"))return;let t=0;ch[2].forEach((k,q)=>timers.push(setTimeout(()=>{if($("#mzx"))tape(k)},t+=(q?420:0))))}),500))}));
  brille();
  say(ch?"On joue : "+ch[1]+" ! Touche la lame qui brille.":"Voici ton xylophone ! Touche les lames : do, ré, mi, fa, sol, la, si, do !");
}
/*MUSIQUE-END*/
