/*STUDIO-START*/
/* Le studio magique : Youssouf parle au Hibou avec son avatar dessin animé.
   La caméra (webcam ou DJI Osmo Pocket 3) fait bouger l'avatar (tête, yeux, bouche) grâce à MediaPipe.
   L'image de la caméra reste sur l'appareil : rien n'est envoyé, seules les questions (texte) partent vers l'IA. */
const STUDIO=(()=>{
  const AV_DEF={skin:"#a96d45",hair:"boucles",hc:"#1d120c",shirt:"#ffb020",lunettes:false};
  let AV=Object.assign({},AV_DEF);try{Object.assign(AV,JSON.parse(localStorage.getItem("uy_avatar")||"{}"))}catch(e){}
  const saveAv=()=>{try{localStorage.setItem("uy_avatar",JSON.stringify(AV))}catch(e){}};
  let ST={scene:"classe",cam:"",conv:true,cv:true};try{Object.assign(ST,JSON.parse(localStorage.getItem("uy_studio")||"{}"))}catch(e){}
  const saveSt=()=>{try{localStorage.setItem("uy_studio",JSON.stringify(ST))}catch(e){}};
  const SCENES=[{k:"classe",n:"La classe",e:"🏫"},{k:"espace",n:"L’espace",e:"🚀"},{k:"jungle",n:"La jungle",e:"🌴"},{k:"mer",n:"Sous la mer",e:"🐠"},{k:"maison",n:"Ma chambre",e:"🛏️"}];
  const SKINS=["#f1c7a3","#d9a679","#c68a5c","#a96d45","#8d5a3b","#6e4428","#4f2f1c"];
  const HAIRS=[["boucles","Bouclés"],["courts","Courts"],["rase","Rasés"],["nattes","Tresses"]];
  const HCOL=["#1d120c","#3b2314","#6b4226","#a0703c"];
  const SHIRTS=["#ffb020","#2a9df4","#e8463b","#2bb673","#8e5cf7","#ff6fa8","#1f2a44"];
  const sh=(c,a)=>{const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=a<0?0:255,t=Math.abs(a);r=Math.round((f-r)*t+r);g=Math.round((f-g)*t+g);b=Math.round((f-b)*t+b);return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)};
  const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  /* ---------- l'avatar dessiné (style dessin animé, faux 3D) ---------- */
  // F : visage suivi. yaw/pitch/roll en -1..1, jaw/smile/brow 0..1, bl/br clignement 0..1
  function drawAvatar(c,cx,cy,S,F,t){
    const yaw=clamp(F.yaw,-1,1),pit=clamp(F.pitch,-1,1),rol=clamp(F.roll,-.6,.6);
    const skin=AV.skin,hc=AV.hc,shirt=AV.shirt;
    c.save();c.translate(cx,cy);c.scale(S,S);
    // ombre au sol
    c.fillStyle="rgba(0,0,0,.18)";c.beginPath();c.ellipse(0,168,62,10,0,0,7);c.fill();
    // corps (respire)
    const br=Math.sin(t*1.6)*1.2;
    c.save();c.translate(yaw*4,br);
    let g=c.createLinearGradient(0,95,0,170);g.addColorStop(0,sh(shirt,.2));g.addColorStop(1,sh(shirt,-.18));
    c.fillStyle=g;c.beginPath();c.moveTo(-50,170);c.quadraticCurveTo(-48,112,0,104);c.quadraticCurveTo(48,112,50,170);c.closePath();c.fill();
    // étoile sur le t-shirt
    c.fillStyle="rgba(255,255,255,.9)";c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:11;c.lineTo(yaw*6+Math.cos(a)*r,138+Math.sin(a)*r)}c.closePath();c.fill();
    // bras qui bougent un peu quand il parle
    const wave=F.talk?Math.sin(t*7)*6:0;
    c.strokeStyle=sh(shirt,-.05);c.lineWidth=16;c.lineCap="round";
    c.beginPath();c.moveTo(-40,122);c.quadraticCurveTo(-58,140,-52+wave*.3,162);c.stroke();
    c.beginPath();c.moveTo(40,122);c.quadraticCurveTo(58,138,54,160-wave);c.stroke();
    c.fillStyle=skin;c.beginPath();c.arc(-52+wave*.3,164,8,0,7);c.fill();c.beginPath();c.arc(54,162-wave,8,0,7);c.fill();
    // cou
    c.fillStyle=sh(skin,-.2);c.beginPath();c.roundRect(-10,88,20,22,6);c.fill();
    c.restore();
    // tête : rotation (roll) autour du cou
    c.save();c.translate(yaw*10,64+pit*4+br*.6);c.rotate(rol);c.translate(0,-64);
    const fx=yaw*13,fy=pit*9; // décalage des traits = faux 3D
    // oreilles (celle du fond se cache)
    const ear=(side)=>{const vis=1-Math.max(0,side*yaw)*1.1;if(vis<=.05)return;c.save();c.globalAlpha=Math.min(1,vis*1.4);c.fillStyle=sh(skin,-.06);c.beginPath();c.ellipse(side*(38-side*yaw*6)+fx*.25,62+fy*.3,7*vis+1,9,0,0,7);c.fill();c.restore()};
    ear(-1);ear(1);
    // visage avec dégradé dont la lumière tourne
    g=c.createRadialGradient(-12-yaw*14,40-pit*10,6,0,60,46);g.addColorStop(0,sh(skin,.2));g.addColorStop(.7,skin);g.addColorStop(1,sh(skin,-.2));
    c.fillStyle=g;c.beginPath();c.ellipse(0,60,38-Math.abs(yaw)*2,39,0,0,7);c.fill();
    // cheveux
    hair(c,yaw,pit,hc);
    // sourcils
    const bu=F.brow*5;c.strokeStyle=hc;c.lineWidth=3.6;c.lineCap="round";
    c.beginPath();c.moveTo(-23+fx,51+fy-bu);c.quadraticCurveTo(-15+fx,46+fy-bu,-7+fx,50+fy-bu*.6);c.stroke();
    c.beginPath();c.moveTo(7+fx,50+fy-bu*.6);c.quadraticCurveTo(15+fx,46+fy-bu,23+fx,51+fy-bu);c.stroke();
    // yeux
    const eye=(ex,bl,sq)=>{const ry=7.4*(1-bl)*sq;const x=ex+fx,y=64+fy;
      if(ry<1.2){c.strokeStyle="#3b2314";c.lineWidth=2.6;c.beginPath();c.moveTo(x-6,y);c.quadraticCurveTo(x,y+3,x+6,y);c.stroke();return}
      c.fillStyle="#fff";c.beginPath();c.ellipse(x,y,6.6*sq,ry,0,0,7);c.fill();
      c.save();c.beginPath();c.ellipse(x,y,6.6*sq,ry,0,0,7);c.clip();
      const px=x+F.lookX*3+yaw*2,py=y+F.lookY*2.5+1;
      c.fillStyle="#3b2314";c.beginPath();c.arc(px,py,4.8,0,7);c.fill();c.fillStyle="#120a06";c.beginPath();c.arc(px,py,2.5,0,7);c.fill();
      c.fillStyle="#fff";c.beginPath();c.arc(px+1.8,py-2.2,1.7,0,7);c.fill();c.restore()};
    const sqL=1-Math.max(0,yaw)*.35,sqR=1-Math.max(0,-yaw)*.35;
    eye(-14,F.bl,sqL);eye(14,F.br,sqR);
    if(AV.lunettes){c.strokeStyle="#2d2440";c.lineWidth=2.6;c.beginPath();c.arc(-14+fx,64+fy,11,0,7);c.stroke();c.beginPath();c.arc(14+fx,64+fy,11,0,7);c.stroke();c.beginPath();c.moveTo(-3+fx,63+fy);c.quadraticCurveTo(fx,60.5+fy,3+fx,63+fy);c.stroke()}
    // nez
    c.strokeStyle=sh(skin,-.32);c.lineWidth=2.4;c.beginPath();c.moveTo(-3+fx*1.15,74+fy);c.quadraticCurveTo(fx*1.15,77+fy,3+fx*1.15,74+fy);c.stroke();
    // joues
    c.fillStyle="rgba(255,122,138,.36)";c.beginPath();c.ellipse(-25+fx*.8,78+fy,7,4.5,0,0,7);c.fill();c.beginPath();c.ellipse(25+fx*.8,78+fy,7,4.5,0,0,7);c.fill();
    // bouche : ouverture = jaw, sourire = smile
    const mo=clamp(F.jaw,0,1),sm=clamp(F.smile,0,1),mx=fx*1.05,my=83+fy,w=11+sm*4;
    if(mo<.06){c.strokeStyle="#7a2420";c.lineWidth=3;c.beginPath();c.moveTo(-w+mx,my-sm*2);c.quadraticCurveTo(mx,my+4+sm*5,w+mx,my-sm*2);c.stroke()}
    else{const h=3+mo*13;c.fillStyle="#6a1f1b";c.beginPath();c.moveTo(-w+mx,my-sm*2);c.quadraticCurveTo(mx,my-2-sm,w+mx,my-sm*2);c.quadraticCurveTo(mx,my+h*1.5,-w+mx,my-sm*2);c.fill();
      c.save();c.clip();c.fillStyle="#fff";c.fillRect(-w+mx,my-4,w*2,3.4);c.fillStyle="#ff7b7b";c.beginPath();c.ellipse(mx,my+h*1.2,w*.6,h*.45,0,0,7);c.fill();c.restore()}
    // reflet brillant
    c.fillStyle="rgba(255,255,255,.12)";c.beginPath();c.ellipse(-16-yaw*8,38,11,5,-.4,0,7);c.fill();
    c.restore();
    c.restore();
  }
  function hair(c,yaw,pit,hc){
    const fx=yaw*9,fy=pit*4,hi=sh(hc,.28);
    c.fillStyle=hc;
    if(AV.hair==="rase"){c.globalAlpha=.85;c.beginPath();c.ellipse(fx*.4,44+fy,37,24,0,Math.PI,0);c.fill();c.globalAlpha=1;return}
    c.beginPath();c.moveTo(-36,52);c.quadraticCurveTo(-36,16,fx*.5,15+fy);c.quadraticCurveTo(36,16,36,52);c.quadraticCurveTo(32,38,22,34);c.quadraticCurveTo(0,28,-22,34);c.quadraticCurveTo(-32,38,-36,52);c.fill();
    if(AV.hair==="boucles"){[-26,-16,-6,4,14,24].forEach((x,i)=>{c.beginPath();c.arc(x+fx*.6,(i%2?20:23)+fy,7,0,7);c.fill()})}
    if(AV.hair==="nattes"){[-24,-12,0,12,24].forEach(x=>{c.beginPath();c.moveTo(x-3+fx*.5,22+fy);c.lineTo(x+fx*.5,34+fy);c.lineWidth=5;c.strokeStyle=hc;c.stroke()})}
    c.strokeStyle=hi;c.lineWidth=3;c.lineCap="round";c.globalAlpha=.7;c.beginPath();c.moveTo(-20+fx*.6,24+fy);c.quadraticCurveTo(-4+fx*.6,17+fy,14+fx*.6,21+fy);c.stroke();c.globalAlpha=1;
  }

  /* ---------- les décors ---------- */
  function drawScene(c,W,H,k,t){
    const g=(y0,y1,a,b)=>{const L=c.createLinearGradient(0,y0,0,y1);L.addColorStop(0,a);L.addColorStop(1,b);return L};
    const floor=H*.78;
    if(k==="espace"){
      c.fillStyle=g(0,H,"#0b0b2e","#2a1460");c.fillRect(0,0,W,H);
      for(let i=0;i<90;i++){const x=(i*97.3%1)*W||((i*7919)%W),y=(i*53.7*13)%H;const tw=.5+.5*Math.sin(t*2+i);c.fillStyle=`rgba(255,255,255,${.3+.6*tw})`;c.beginPath();c.arc((i*137.5)%W,(i*89.3)%(H*.9),1+(i%3)*.6,0,7);c.fill()}
      let p=c.createRadialGradient(W*.8,H*.25,10,W*.8,H*.25,H*.18);p.addColorStop(0,"#ffb46b");p.addColorStop(1,"#c04a2a");c.fillStyle=p;c.beginPath();c.arc(W*.82,H*.22,H*.13,0,7);c.fill();
      c.strokeStyle="rgba(255,220,160,.6)";c.lineWidth=5;c.beginPath();c.ellipse(W*.82,H*.22,H*.22,H*.05,-.3,0,7);c.stroke();
      c.fillStyle=g(floor,H,"#9aa3b5","#5c6478");c.beginPath();c.ellipse(W/2,H*1.12,W*.8,H*.4,0,0,7);c.fill();
      c.fillStyle="rgba(0,0,0,.12)";[[.2,.88,40],[.55,.92,26],[.75,.86,32]].forEach(([x,y,r])=>{c.beginPath();c.ellipse(W*x,H*y,r,r*.35,0,0,7);c.fill()});
      return}
    if(k==="mer"){
      c.fillStyle=g(0,H,"#3ec5f0","#0b4a8a");c.fillRect(0,0,W,H);
      c.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<5;i++){c.beginPath();c.moveTo(W*(i*.22)+Math.sin(t+i)*20,0);c.lineTo(W*(i*.22+.08),0);c.lineTo(W*(i*.22+.2),H);c.lineTo(W*(i*.22+.1),H);c.fill()}
      c.fillStyle=g(floor,H,"#f2d7a0","#d9b06a");c.beginPath();c.moveTo(0,floor);c.quadraticCurveTo(W/2,floor-30,W,floor);c.lineTo(W,H);c.lineTo(0,H);c.fill();
      [[.08,"#2bb673"],[.14,"#1f9c5c"],[.9,"#2bb673"],[.95,"#46c98a"]].forEach(([x,col],i)=>{c.strokeStyle=col;c.lineWidth=9;c.lineCap="round";c.beginPath();c.moveTo(W*x,H);for(let j=1;j<6;j++)c.lineTo(W*x+Math.sin(t*1.5+j+i)*10,H-j*H*.07);c.stroke()});
      for(let i=0;i<14;i++){const y=H-((t*40+i*90)%H),x=W*(.1+(i*.37)%0.8)+Math.sin(t+i)*8;c.strokeStyle="rgba(255,255,255,.6)";c.lineWidth=2;c.beginPath();c.arc(x,y,4+i%4*2,0,7);c.stroke()}
      const fish=(x,y,col,d)=>{c.save();c.translate(x,y);c.scale(d,1);c.fillStyle=col;c.beginPath();c.ellipse(0,0,24,14,0,0,7);c.fill();c.beginPath();c.moveTo(-20,0);c.lineTo(-36,-12);c.lineTo(-36,12);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(12,-3,4,0,7);c.fill();c.fillStyle="#111";c.beginPath();c.arc(13,-3,2,0,7);c.fill();c.restore()};
      fish(((t*50)%(W+100))-50,H*.2,"#ff8a3d",1);fish(W-((t*35+300)%(W+100))+50,H*.35,"#ffd84d",-1);
      return}
    if(k==="jungle"){
      c.fillStyle=g(0,floor,"#8fe3ff","#d8f6ff");c.fillRect(0,0,W,H);
      c.fillStyle="#ffe066";c.beginPath();c.arc(W*.15,H*.16,H*.08,0,7);c.fill();
      c.fillStyle="#7fd36b";c.beginPath();c.ellipse(W*.3,floor,W*.5,H*.22,0,Math.PI,0);c.fill();c.fillStyle="#5cbf55";c.beginPath();c.ellipse(W*.8,floor,W*.45,H*.18,0,Math.PI,0);c.fill();
      const tree=(x,h,s)=>{c.fillStyle="#8a5a33";c.beginPath();c.roundRect(x-8*s,floor-h,16*s,h,6);c.fill();for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.55+Math.sin(t+x)*.04;c.fillStyle=i%2?"#2bb673":"#1f9c5c";c.beginPath();c.ellipse(x+Math.cos(a)*34*s,floor-h+Math.sin(a)*20*s,38*s,12*s,a,0,7);c.fill()}};
      tree(W*.08,H*.42,1.1);tree(W*.92,H*.48,1.2);tree(W*.62,H*.3,.8);
      c.fillStyle=g(floor,H,"#6fcf5a","#3e9e3a");c.fillRect(0,floor,W,H-floor);
      for(let i=0;i<30;i++){c.fillStyle=["#ff6fa8","#ffd84d","#fff"][i%3];c.beginPath();c.arc((i*61.7)%W,floor+10+(i*23)%(H-floor-14),3,0,7);c.fill()}
      return}
    if(k==="maison"){
      c.fillStyle=g(0,floor,"#ffe9c7","#ffd9a8");c.fillRect(0,0,W,H);
      c.fillStyle="#bfe6ff";c.beginPath();c.roundRect(W*.06,H*.12,W*.2,H*.32,12);c.fill();c.strokeStyle="#fff";c.lineWidth=8;c.strokeRect(W*.06,H*.12,W*.2,H*.32);c.beginPath();c.moveTo(W*.16,H*.12);c.lineTo(W*.16,H*.44);c.stroke();
      c.fillStyle="#fff";c.beginPath();c.arc(W*.12,H*.22,14,0,7);c.arc(W*.14,H*.2,16,0,7);c.arc(W*.17,H*.22,13,0,7);c.fill();
      c.fillStyle="#8e5cf7";c.beginPath();c.roundRect(W*.7,H*.16,W*.22,H*.08,8);c.fill();c.fillStyle="#2a9df4";c.beginPath();c.roundRect(W*.7,H*.27,W*.22,H*.08,8);c.fill();
      c.fillStyle=g(floor,H,"#c98d5a","#a96d3e");c.fillRect(0,floor,W,H-floor);c.fillStyle="rgba(255,255,255,.15)";for(let x=0;x<W;x+=60)c.fillRect(x,floor,3,H-floor);
      c.fillStyle="#ff6fa8";c.beginPath();c.ellipse(W/2,H*.92,W*.3,H*.05,0,0,7);c.fill();
      return}
    // classe
    c.fillStyle=g(0,floor,"#fff4d6","#ffe7b0");c.fillRect(0,0,W,H);
    c.fillStyle="#2f5d3a";c.beginPath();c.roundRect(W*.28,H*.08,W*.44,H*.3,10);c.fill();c.strokeStyle="#b07a45";c.lineWidth=10;c.strokeRect(W*.28,H*.08,W*.44,H*.3);
    c.fillStyle="#fff";c.font=`700 ${Math.round(H*.05)}px "Baloo 2",system-ui`;c.textAlign="center";c.fillText("Bonjour Youssouf !",W/2,H*.2);c.font=`600 ${Math.round(H*.035)}px "Baloo 2",system-ui`;c.fillText("1 + 1 = 2   ·   A B C",W/2,H*.3);
    c.fillStyle="#bfe6ff";c.beginPath();c.roundRect(W*.04,H*.12,W*.16,H*.26,10);c.fill();c.strokeStyle="#fff";c.lineWidth=6;c.strokeRect(W*.04,H*.12,W*.16,H*.26);
    c.fillStyle="#ffe066";c.beginPath();c.arc(W*.08,H*.18,12,0,7);c.fill();
    ["#e8463b","#2a9df4","#2bb673","#ffb020","#8e5cf7"].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(W*(.76+i*.045),H*.06);c.lineTo(W*(.78+i*.045),H*.06);c.lineTo(W*(.77+i*.045),H*.12);c.fill()});
    c.fillStyle=g(floor,H,"#d6a26a","#b37a45");c.fillRect(0,floor,W,H-floor);
  }

  /* ---------- caméra + suivi du visage ---------- */
  let stream=null,video=null,lmk=null,lmkLoading=false,lastVT=-1,raf=0,canvas=null,ctx=null,micStream=null,an=null,anBuf=null,actx=null;
  const F={yaw:0,pitch:0,roll:0,jaw:0,smile:.3,brow:0,bl:0,br:0,lookX:0,lookY:0,talk:false};
  const T={yaw:0,pitch:0,roll:0,jaw:0,smile:.3,brow:0,bl:0,br:0};
  let camErr="",tracked=false,lastFace=0,nextBlink=0,blinkT=0,micLevel=0,listening=false;
  async function startCam(){
    stopCam();
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return "nocam";
    try{
      let devs=[];try{devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="videoinput")}catch(e){}
      let id=ST.cam&&devs.find(d=>d.deviceId===ST.cam)?ST.cam:"";
      if(!id){const o=devs.find(d=>/osmo|pocket|dji/i.test(d.label));if(o)id=o.deviceId}
      const am=devsA=>{const o=devsA.find(d=>d.kind==="audioinput"&&/osmo|pocket|dji/i.test(d.label));return o?{deviceId:{exact:o.deviceId}}:{}};
      let alld=[];try{alld=await navigator.mediaDevices.enumerateDevices()}catch(e){}
      const AUD=Object.assign({echoCancellation:true,noiseSuppression:true},am(alld));
      try{stream=await navigator.mediaDevices.getUserMedia({video:id?{deviceId:{exact:id},width:{ideal:640},height:{ideal:480}}:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:AUD})} // caméra + micro en une seule autorisation
      catch(e){stream=await navigator.mediaDevices.getUserMedia({video:id?{deviceId:{exact:id}}:true,audio:false})}
      if(!id){try{devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="videoinput");const o=devs.find(d=>/osmo|pocket|dji/i.test(d.label));if(o&&!ST.cam){stream.getTracks().forEach(t=>t.stop());stream=await navigator.mediaDevices.getUserMedia({video:{deviceId:{exact:o.deviceId},width:{ideal:640},height:{ideal:480}},audio:AUD})}}catch(e){}}
      if(stream.getAudioTracks().length)useAudio(stream);
      video=document.createElement("video");video.muted=true;video.playsInline=true;video.srcObject=stream;await video.play();
      const pv=$("#stuprev");if(pv){pv.srcObject=stream;pv.play().catch(()=>{})}
      loadFace();return "ok";
    }catch(e){camErr=e&&e.name||"";return "denied"}
  }
  function stopCam(){try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){};stream=null;video=null;tracked=false}
  async function loadFace(){
    if(lmk||lmkLoading)return;lmkLoading=true;setInfo("⏳ Je prépare ton avatar magique…");
    const V="1.4.0",B=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${V}`;
    try{
      const m=await import(B+"/vision_bundle.mjs");
      const fs=await m.FilesetResolver.forVisionTasks(B+"/wasm");
      const opt=d=>({baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",delegate:d},runningMode:"VIDEO",numFaces:1,outputFaceBlendshapes:true});
      try{lmk=await m.FaceLandmarker.createFromOptions(fs,opt("GPU"))}catch(e){lmk=await m.FaceLandmarker.createFromOptions(fs,opt("CPU"))}
      setInfo("");
    }catch(e){setInfo("Sans internet, ton avatar bouge avec ta voix 🎙️");}
    lmkLoading=false;
  }
  function track(now){
    if(!lmk||!video||video.readyState<2||video.currentTime===lastVT)return;
    lastVT=video.currentTime;let r;try{r=lmk.detectForVideo(video,now)}catch(e){return}
    const L=r&&r.faceLandmarks&&r.faceLandmarks[0];
    if(!L){if(now-lastFace>1200){if(tracked)setInfo("Mets ton visage devant la caméra 🙂");tracked=false}return}
    if(!tracked&&$("#stuinfo")&&/visage devant/.test($("#stuinfo").textContent))setInfo("");
    tracked=true;lastFace=now;
    const P=i=>({x:1-L[i].x,y:L[i].y}); // miroir : comme dans une glace
    const nose=P(1),le=P(234),re=P(454),top=P(10),chin=P(152),eL=P(33),eR=P(263);
    const wv=Math.abs(re.x-le.x)||.2,midx=(le.x+re.x)/2,midy=(top.y+chin.y)/2,hh=Math.abs(chin.y-top.y)||.25;
    T.yaw=clamp((nose.x-midx)/wv*3.2,-1,1);
    T.pitch=clamp((nose.y-midy)/hh*4-.2,-1,1);
    T.roll=clamp(Math.atan2(eL.y-eR.y,eL.x-eR.x)*(eL.x>eR.x?1:-1),-.6,.6);
    const bs={};((r.faceBlendshapes&&r.faceBlendshapes[0]&&r.faceBlendshapes[0].categories)||[]).forEach(cg=>bs[cg.categoryName]=cg.score);
    T.jaw=clamp((bs.jawOpen||0)*1.6,0,1);
    T.smile=clamp(((bs.mouthSmileLeft||0)+(bs.mouthSmileRight||0))*.7+.15,0,1);
    T.brow=clamp((bs.browInnerUp||0)*1.4,0,1);
    T.bl=clamp(((bs.eyeBlinkRight||0)-.25)*1.6,0,1); // œil de gauche à l'écran = œil droit (miroir)
    T.br=clamp(((bs.eyeBlinkLeft||0)-.25)*1.6,0,1);
  }
  function useAudio(st){try{stopMic();actx=new (window.AudioContext||window.webkitAudioContext)();const src=actx.createMediaStreamSource(new MediaStream(st.getAudioTracks()));an=actx.createAnalyser();an.fftSize=512;anBuf=new Uint8Array(an.fftSize);src.connect(an);micStream=null}catch(e){}}
  async function startMic(){
    if(micStream||!navigator.mediaDevices)return;
    try{micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});actx=new (window.AudioContext||window.webkitAudioContext)();const src=actx.createMediaStreamSource(micStream);an=actx.createAnalyser();an.fftSize=512;anBuf=new Uint8Array(an.fftSize);src.connect(an)}catch(e){micStream=null}
  }
  function stopMic(){try{micStream&&micStream.getTracks().forEach(t=>t.stop())}catch(e){};try{actx&&actx.close()}catch(e){};micStream=null;an=null;actx=null}
  function readMic(){if(!an)return 0;an.getByteTimeDomainData(anBuf);let s=0;for(let i=0;i<anBuf.length;i++){const v=(anBuf[i]-128)/128;s+=v*v}return Math.sqrt(s/anBuf.length)}

  /* ---------- boucle d'animation ---------- */
  let owlTalk=false,t0=performance.now();
  function frame(now){
    raf=requestAnimationFrame(frame);
    if(!canvas||!canvas.isConnected){stop();return}
    const t=(now-t0)/1000;
    track(now);
    micLevel=lerp(micLevel,readMic(),.5);
    if(!tracked){ // sans caméra : il bouge tout seul et sa bouche suit sa voix
      T.yaw=Math.sin(t*.5)*.25+(owlTalk?.35:0);T.pitch=Math.sin(t*.7)*.12;T.roll=Math.sin(t*.4)*.05;
      T.jaw=listening?clamp((micLevel-.02)*9,0,1):0;T.smile=.55;T.brow=owlTalk?.3:0;
      if(now>nextBlink){blinkT=now;nextBlink=now+2500+Math.random()*3000}
      const b=(now-blinkT)<140?1:0;T.bl=T.br=b;
    }
    const k=tracked?.45:.15;for(const key in T)F[key]=lerp(F[key],T[key],k);
    F.lookX=owlTalk?.8:F.yaw*.3;F.lookY=0;F.talk=F.jaw>.25;
    const W=canvas.width,H=canvas.height;
    drawScene(ctx,W,H,ST.scene,t);
    const S=Math.min(W/430,H/240)*.9;
    drawAvatar(ctx,W*.3,H*.98-170*S,S,F,t);
    // petite lumière sous l'avatar quand il parle
    if(listening){ctx.fillStyle=`rgba(255,216,77,${.15+micLevel*3})`;ctx.beginPath();ctx.ellipse(W*.3,H*.98,90*S,14*S,0,0,7);ctx.fill()}
  }
  function fit(){if(!canvas)return;const r=canvas.getBoundingClientRect(),d=Math.min(1.5,window.devicePixelRatio||1);canvas.width=Math.max(320,Math.round(r.width*d));canvas.height=Math.max(200,Math.round(r.height*d))}
  function setInfo(t){const el=$("#stuinfo");if(el){el.textContent=t;el.hidden=!t}}

  /* ---------- la conversation ---------- */
  let rec=null,busy=false,talkOn=false;
  function state(t){const el=$("#stustate");if(el)el.textContent=t;const m=$("#stumic");m&&m.classList.toggle("on",talkOn)}
  function bubble(who,txt){const el=$(who==="me"?"#stume":"#stuowl");if(!el)return;el.textContent=txt;el.classList.toggle("on",!!txt)}
  function owlSay(t,cb){owlTalk=true;refreshState();const o=$("#stuowlbox");o&&o.classList.add("talk");bubble("owl",t);say(t,()=>{owlTalk=false;ignoreUntil=performance.now()+600;o&&o.classList.remove("talk");refreshState();cb&&cb()})}
  async function ask(q){
    q=(q||"").trim();if(!q||busy)return;busy=true;bubble("me",q);
    const o=$("#stuowlbox");o&&o.classList.add("think");bubble("owl","…");refreshState();
    const sc=SCENES.find(s=>s.k===ST.scene);
    const r=await GEM.ask(q,sc?("le studio magique, décor : "+sc.n):"");
    if(!r.logged)GEM.log(q,r.err?("[erreur "+r.err+"] "+(r.detail||"")):r.txt);
    if((r.err==="quota"||r.err==="nokey")&&!GEM.cfg().lm)setInfo("Papa : ferme l’univers et rouvre-le avec son icône pour brancher l’IA du PC (sans limite).");
    o&&o.classList.remove("think");
    const t=r.txt||({nokey:"Papa ou maman doit d’abord me réveiller dans les Réglages parents.",net:"Je n’arrive pas à aller sur internet.",key:"Ma clé magique ne marche pas. Papa ou maman doit la vérifier.",quota:"J’ai répondu à trop de questions ! Attends une minute.",local:"L’intelligence de l’ordinateur ne répond pas. Papa doit allumer Ollama.",empty:"Hou hou… je n’ai pas compris. Tu peux redire ?"}[r.err]||"Hou hou… réessaie dans un petit moment.");
    busy=false;
    owlSay(t,()=>{if(talkOn&&$("#stu.on")&&!recOn)listen()});
  }
  /* Une seule écoute continue pour toute la visite du studio : Edge ne redemande pas le micro à chaque phrase.
     Pendant que le Hibou parle ou réfléchit, on ignore ce que le micro entend. */
  let recOn=false,ignoreUntil=0,errWait=300;
  function listen(){
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){setInfo("Le micro ne marche pas ici : ouvre l’univers avec son icône (Microsoft Edge).");return}
    talkOn=true;refreshState();if(recOn)return;
    try{rec&&rec.abort()}catch(e){}
    rec=new SR();rec.lang="fr-FR";rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=1;
    rec.onresult=e=>{
      const deaf=busy||owlTalk||performance.now()<ignoreUntil;
      for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i],t=x[0].transcript.trim();
        if(deaf||!t)continue;
        bubble("me",t);if(x.isFinal)ask(t)}};
    rec.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed"){talkOn=false;setInfo("Le micro est bloqué : autorise le micro pour l’univers.")}else if(e.error==="network"){errWait=3000;setInfo("Le micro a besoin d’internet pour comprendre.")}else if(e.error==="audio-capture"){talkOn=false;setInfo("Aucun micro trouvé : branche la DJI Osmo Pocket ou un micro.")}};
    rec.onstart=()=>{recOn=true;errWait=300;refreshState()};
    rec.onend=()=>{recOn=false;refreshState();if(talkOn&&$("#stu.on"))setTimeout(listen,errWait)};
    try{rec.start()}catch(e){}
  }
  function refreshState(){listening=talkOn&&recOn&&!busy&&!owlTalk;state(!talkOn?"Parler":busy?"Le Hibou réfléchit…":owlTalk?"Le Hibou parle…":recOn?"Je t’écoute… parle !":"J’allume le micro…")}

  /* ---------- l'écran ---------- */
  let box=null;
  function open(){
    if(!box){box=document.createElement("div");box.id="stu";document.body.appendChild(box)}
    box.innerHTML=`<div class="stustage"><canvas id="stucv"></canvas>
      <div class="stubub me" id="stume"></div>
      <div id="stuowlbox">${OWL}</div><div class="stubub owl" id="stuowl"></div>
      <video id="stuprev" muted playsinline ${ST.cv?"":"hidden"}></video>
      <div id="stuinfo" hidden></div>
      <button class="hb stux" aria-label="Fermer">✖️</button>
      <div class="stuscn">${SCENES.map(s=>`<button data-k="${s.k}" class="${s.k===ST.scene?"on":""}" title="${esc(s.n)}">${s.e}</button>`).join("")}</div>
    </div>
    <div class="stubar"><button class="stutalk" id="stumic" aria-label="Parler"><span class="em">🎙️</span><b id="stustate">Parler</b></button><button class="hb" id="stucam" aria-label="Voir ma caméra">📷</button></div>`;
    box.classList.add("on");document.body.classList.add("stuon");hush();GEM.warm();
    canvas=$("#stucv");ctx=canvas.getContext("2d");fit();
    box.querySelector(".stux").onclick=close;
    // un seul bouton : on l'appuie une fois, puis la conversation continue toute seule (sans écrire, sans recliquer)
    $("#stumic").onclick=()=>{if(talkOn){talkOn=false;try{rec&&rec.abort()}catch(e){};refreshState()}else listen()};
    $("#stucam").onclick=()=>{ST.cv=!ST.cv;saveSt();$("#stuprev").hidden=!ST.cv};
    box.querySelectorAll(".stuscn button").forEach(b=>b.onclick=()=>{ST.scene=b.dataset.k;saveSt();box.querySelectorAll(".stuscn button").forEach(x=>x.classList.toggle("on",x===b))});
    window.addEventListener("resize",fit);
    cancelAnimationFrame(raf);t0=performance.now();raf=requestAnimationFrame(frame);
    const camTry=()=>startCam().then(s=>{if(s==="ok"){setInfo("");return}
      const m={NotReadableError:"La caméra est déjà utilisée par une autre appli (DJI Mimo, Teams…) : ferme-la, puis touche ici 🔄",NotAllowedError:"La caméra n’est pas autorisée : ferme l’univers et rouvre-le avec son icône. Touche ici pour réessayer 🔄",NotFoundError:"Aucune caméra trouvée : branche la DJI Osmo Pocket 3 en mode webcam, puis touche ici 🔄",OverconstrainedError:"La caméra choisie n’est plus branchée : touche ici 🔄"}[camErr]||"Pas de caméra : ton avatar bouge avec ta voix 🎙️ (touche ici pour réessayer 🔄)";
      setInfo(m);const el=$("#stuinfo");if(el)el.onclick=()=>{if(camErr==="OverconstrainedError"){ST.cam="";saveSt()}setInfo("⏳ Je cherche la caméra…");camTry()}});
    camTry();
    GEM.autoLocal().then(()=>{if(!$("#stu.on"))return;
      const hi=GEM.ready()?"Hou hou ! Bienvenue dans le studio magique, Youssouf ! Bouge la tête, fais un sourire : ton avatar fait comme toi ! Maintenant, parle-moi : pose-moi toutes tes questions !":"Hou hou ! Je dors encore. Papa ou maman doit me réveiller dans les Réglages parents.";
      talkOn=GEM.ready();
      if(talkOn)listen(); // le micro est demandé une seule fois, dès l'entrée
      setTimeout(()=>owlSay(hi),500);
    });
  }
  function stop(){cancelAnimationFrame(raf);raf=0}
  function close(){
    talkOn=false;try{rec&&rec.abort()}catch(e){};hush();stop();stopCam();stopMic();listening=false;owlTalk=false;busy=false;
    window.removeEventListener("resize",fit);if(box){box.classList.remove("on");box.innerHTML=""}document.body.classList.remove("stuon");canvas=null;
  }

  /* ---------- la page du studio (préparer son avatar) ---------- */
  function page(){
    title("Le studio magique");
    const sw=(arr,key,cls="")=>arr.map(v=>`<button class="stusw ${cls}" data-key="${key}" data-v="${v}" style="background:${v}" aria-label="${v}"></button>`).join("");
    view.innerHTML=`<h1>🎭 Le studio magique</h1><p class="lead">Ton avatar fait comme toi devant la caméra, et tu parles avec le Hibou !</p>
     <div class="panel stuprep"><div class="stuprevav"><canvas id="stuav" width="360" height="400"></canvas></div>
      <div class="stuopts">
       <b>Ma peau</b><div class="row">${sw(SKINS,"skin")}</div>
       <b>Mes cheveux</b><div class="row">${HAIRS.map(([k,n])=>`<button class="btn alt stuh ${AV.hair===k?"on":""}" data-h="${k}">${n}</button>`).join("")}</div>
       <div class="row">${sw(HCOL,"hc","sm")}</div>
       <b>Mon t-shirt</b><div class="row">${sw(SHIRTS,"shirt")}</div>
       <label class="row" style="gap:8px"><input type="checkbox" id="stulun" ${AV.lunettes?"checked":""}> 👓 Des lunettes</label>
       <b>La caméra</b><div class="row"><select id="stucamsel" style="font-size:17px;padding:8px;border-radius:12px;max-width:100%"><option value="">Automatique (DJI Osmo Pocket si branchée)</option></select></div>
      </div></div>
     <div class="row" style="justify-content:center;margin:14px 0"><button class="btn" id="stugo" style="font-size:26px;padding:14px 34px">✨ Entrer dans le studio</button></div>
     <p style="text-align:center;opacity:.8;font-size:15px">🔒 L’image de la caméra reste dans l’appareil : elle n’est envoyée nulle part.</p>`;
    const cv=$("#stuav"),c2=cv.getContext("2d");let a=0,tt=0;
    const draw=()=>{if(!cv.isConnected)return;tt+=.016;c2.clearRect(0,0,360,400);const f={yaw:Math.sin(tt*.8)*.4,pitch:Math.sin(tt*.6)*.1,roll:Math.sin(tt*.5)*.06,jaw:Math.max(0,Math.sin(tt*3))*.0,smile:.6,brow:0,bl:(tt%3.5)<.12?1:0,br:(tt%3.5)<.12?1:0,lookX:0,lookY:0,talk:false};drawAvatar(c2,180,40,2,f,tt);a=requestAnimationFrame(draw)};draw();
    view.querySelectorAll(".stusw").forEach(b=>b.onclick=()=>{AV[b.dataset.key]=b.dataset.v;saveAv()});
    view.querySelectorAll(".stuh").forEach(b=>b.onclick=()=>{AV.hair=b.dataset.h;saveAv();view.querySelectorAll(".stuh").forEach(x=>x.classList.toggle("on",x===b))});
    $("#stulun").onchange=e=>{AV.lunettes=e.target.checked;saveAv()};
    const sel=$("#stucamsel");
    (navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices?navigator.mediaDevices.enumerateDevices():Promise.resolve([])).then(ds=>{ds.filter(d=>d.kind==="videoinput").forEach((d,i)=>{const o=document.createElement("option");o.value=d.deviceId;o.textContent=d.label||("Caméra "+(i+1));if(d.deviceId===ST.cam)o.selected=true;sel.appendChild(o)})}).catch(()=>{});
    sel.onchange=()=>{ST.cam=sel.value;saveSt()};
    $("#stugo").onclick=open;
    say("Bienvenue dans le studio magique ! Choisis ta couleur de peau, tes cheveux et ton t-shirt. Puis entre dans le studio pour parler avec le Hibou !");
  }
  return {open,close,page,drawAvatar};
})();
function studio(){STUDIO.page()}
/*STUDIO-END*/
