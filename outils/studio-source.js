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
  // style « dessin animé » : contours épais, couleurs franches, ombre en aplat (cel-shading), grands yeux expressifs
  const INK="#2a1710";
  function shape(c,fill,lw){c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}}
  function drawAvatar(c,cx,cy,S,F,t){
    const yaw=clamp(F.yaw,-1,1),pit=clamp(F.pitch,-1,1),rol=clamp(F.roll,-.6,.6);
    const skin=AV.skin,hc=AV.hc,shirt=AV.shirt,skD=sh(skin,-.14),shD=sh(shirt,-.16);
    c.save();c.translate(cx,cy);c.scale(S,S);c.lineJoin="round";c.lineCap="round";
    c.fillStyle="rgba(0,0,0,.18)";c.beginPath();c.ellipse(0,168,60,9,0,0,7);c.fill();
    const br=Math.sin(t*1.6)*1.2,wave=F.talk?Math.sin(t*7)*6:0;
    c.save();c.translate(yaw*4,br);
    // bras (derrière le corps)
    const arm=(sx,ex,ey)=>{c.beginPath();c.moveTo(sx*36,120);c.quadraticCurveTo(sx*58,136,ex,ey);c.lineWidth=19;c.strokeStyle=INK;c.stroke();c.lineWidth=13;c.strokeStyle=shirt;c.stroke();c.beginPath();c.arc(ex,ey+4,8,0,7);shape(c,skin,3)};
    arm(-1,-52+wave*.3,158);arm(1,54,156-wave);
    // corps
    c.beginPath();c.moveTo(-46,170);c.quadraticCurveTo(-46,112,0,104);c.quadraticCurveTo(46,112,46,170);c.closePath();shape(c,shirt,3.4);
    c.save();c.clip();c.fillStyle=shD;c.beginPath();c.ellipse(30+yaw*8,150,26,50,0,0,7);c.fill();c.restore();
    c.beginPath();c.moveTo(-46,170);c.quadraticCurveTo(-46,112,0,104);c.quadraticCurveTo(46,112,46,170);c.lineWidth=3.4;c.strokeStyle=INK;c.stroke();
    c.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?5:11;c.lineTo(yaw*6+Math.cos(a)*r,140+Math.sin(a)*r)}c.closePath();shape(c,"#fff",2.2);
    // cou
    c.beginPath();c.roundRect(-9,90,18,20,5);shape(c,skD,3);
    c.restore();
    // tête
    c.save();c.translate(yaw*10,64+pit*4+br*.6);c.rotate(rol);c.translate(0,-64);
    const fx=yaw*14,fy=pit*9;
    const ear=side=>{const vis=1-Math.max(0,side*yaw)*1.1;if(vis<=.05)return;c.save();c.globalAlpha=Math.min(1,vis*1.4);c.beginPath();c.ellipse(side*(40-side*yaw*6)+fx*.25,64+fy*.3,7.5*vis+1.5,10,0,0,7);shape(c,skin,3);c.restore()};
    ear(-1);ear(1);
    const hw=40-Math.abs(yaw)*2;
    c.beginPath();c.ellipse(0,60,hw,40,0,0,7);shape(c,skin,0);
    c.save();c.beginPath();c.ellipse(0,60,hw,40,0,0,7);c.clip();c.fillStyle=skD;c.beginPath();c.ellipse(34-yaw*12,78,18,36,-.25,0,7);c.fill();c.restore();
    c.beginPath();c.ellipse(0,60,hw,40,0,0,7);c.lineWidth=3.6;c.strokeStyle=INK;c.stroke();
    hair(c,yaw,pit,hc);
    // sourcils épais
    const bu=F.brow*6;c.strokeStyle=INK;c.lineWidth=4.6;
    c.beginPath();c.moveTo(-27+fx,49+fy-bu);c.quadraticCurveTo(-17+fx,43+fy-bu,-7+fx,48+fy-bu*.6);c.stroke();
    c.beginPath();c.moveTo(7+fx,48+fy-bu*.6);c.quadraticCurveTo(17+fx,43+fy-bu,27+fx,49+fy-bu);c.stroke();
    // grands yeux
    const eye=(ex,bl,sq)=>{const rx=10*sq,ry=11.5*(1-bl);const x=ex+fx,y=63+fy;
      if(ry<1.8){c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.moveTo(x-9,y+1);c.quadraticCurveTo(x,y+5,x+9,y+1);c.stroke();return}
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);shape(c,"#fff",3);
      c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.clip();
      const px=x+F.lookX*4+yaw*3,py=y+F.lookY*3+1.5;
      c.fillStyle="#4a2a17";c.beginPath();c.arc(px,py,6.6,0,7);c.fill();c.fillStyle="#120a06";c.beginPath();c.arc(px,py,3.6,0,7);c.fill();
      c.fillStyle="#fff";c.beginPath();c.arc(px+2.6,py-3,2.4,0,7);c.fill();c.beginPath();c.arc(px-2.4,py+2.6,1.1,0,7);c.fill();c.restore()};
    const sqL=1-Math.max(0,yaw)*.35,sqR=1-Math.max(0,-yaw)*.35;
    eye(-15,F.bl,sqL);eye(15,F.br,sqR);
    if(AV.lunettes){c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.arc(-15+fx,63+fy,14,0,7);c.stroke();c.beginPath();c.arc(15+fx,63+fy,14,0,7);c.stroke();c.beginPath();c.moveTo(-2+fx,62+fy);c.quadraticCurveTo(fx,59+fy,2+fx,62+fy);c.stroke()}
    // nez
    c.strokeStyle=INK;c.lineWidth=2.6;c.beginPath();c.moveTo(-3.5+fx*1.15,76+fy);c.quadraticCurveTo(fx*1.15,79+fy,3.5+fx*1.15,76+fy);c.stroke();
    c.fillStyle="rgba(255,110,130,.45)";c.beginPath();c.ellipse(-27+fx*.8,79+fy,7,4.2,0,0,7);c.fill();c.beginPath();c.ellipse(27+fx*.8,79+fy,7,4.2,0,0,7);c.fill();
    // bouche
    const mo=clamp(F.jaw,0,1),sm=clamp(F.smile,0,1),mx=fx*1.05,my=86+fy,w=11+sm*5;
    if(mo<.06){c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.moveTo(-w+mx,my-sm*3);c.quadraticCurveTo(mx,my+5+sm*6,w+mx,my-sm*3);c.stroke()}
    else{const h=3+mo*14;c.beginPath();c.moveTo(-w+mx,my-sm*3);c.quadraticCurveTo(mx,my-2-sm,w+mx,my-sm*3);c.quadraticCurveTo(mx,my+h*1.6,-w+mx,my-sm*3);c.closePath();shape(c,"#5a1715",3);
      c.save();c.clip();c.fillStyle="#fff";c.fillRect(-w+mx,my-5,w*2,4.4);c.fillStyle="#ff7b7b";c.beginPath();c.ellipse(mx,my+h*1.3,w*.6,h*.5,0,0,7);c.fill();c.restore()}
    c.restore();
    c.restore();
  }
  function hair(c,yaw,pit,hc){
    const fx=yaw*9,fy=pit*4;
    if(AV.hair==="rase"){c.beginPath();c.ellipse(fx*.4,45+fy,38,26,0,Math.PI,0);c.closePath();c.globalAlpha=.9;shape(c,hc,0);c.globalAlpha=1;return}
    c.beginPath();c.moveTo(-39,54);c.quadraticCurveTo(-40,14,fx*.5,13+fy);c.quadraticCurveTo(40,14,39,54);c.quadraticCurveTo(34,38,22,33);c.quadraticCurveTo(0,27,-22,33);c.quadraticCurveTo(-34,38,-39,54);c.closePath();shape(c,hc,3.4);
    if(AV.hair==="boucles"){[-28,-17,-6,5,16,27].forEach((x,k)=>{c.beginPath();c.arc(x+fx*.6,(k%2?18:21)+fy,8,0,7);shape(c,hc,3)})}
    if(AV.hair==="nattes"){c.strokeStyle=sh(hc,.25);c.lineWidth=3;[-24,-12,0,12,24].forEach(x=>{c.beginPath();c.moveTo(x-3+fx*.5,20+fy);c.lineTo(x+fx*.5,32+fy);c.stroke()})}
    c.strokeStyle=sh(hc,.35);c.lineWidth=3.4;c.beginPath();c.moveTo(-20+fx*.6,23+fy);c.quadraticCurveTo(-4+fx*.6,16+fy,12+fx*.6,20+fy);c.stroke();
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
  let camErr="",camOk=false,lmkState="",tracked=false,lastFace=0,nextBlink=0,blinkT=0,micLevel=0,listening=false;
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
      video=$("#stuprev")||document.createElement("video");video.muted=true;video.playsInline=true;video.srcObject=stream;await video.play(); // vidéo affichée dans la page : Edge la met bien à jour
      camOk=true;
      loadFace();return "ok";
    }catch(e){camErr=e&&e.name||"";return "denied"}
  }
  function stopCam(){try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){};stream=null;video=null;tracked=false;camOk=false}
  async function loadFace(){
    if(lmk||lmkLoading)return;lmkLoading=true;setInfo("⏳ Je prépare ton avatar magique…");
    const V="1.4.0",B=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${V}`;
    try{
      const m=await import(B+"/vision_bundle.mjs");
      const fs=await m.FilesetResolver.forVisionTasks(B+"/wasm");
      const opt=d=>({baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",delegate:d},runningMode:"VIDEO",numFaces:1,outputFaceBlendshapes:true});
      try{lmk=await m.FaceLandmarker.createFromOptions(fs,opt("GPU"))}catch(e){lmk=await m.FaceLandmarker.createFromOptions(fs,opt("CPU"))}
      lmkState="ok";setInfo("");
    }catch(e){lmkState="err";setInfo("Le suivi du visage n’a pas pu se charger (internet ?) : ton avatar bouge avec ta voix 🎙️");}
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
    if(now-(frame.st||0)>400){frame.st=now;const el=$("#stucamst");if(el)el.textContent=(camOk?"📷 ✅":"📷 ❌")+"  "+(lmkState==="ok"?(tracked?"🙂 visage vu":"🙂 cherche ton visage…"):lmkState==="err"?"🙂 ❌":"🙂 ⏳")}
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
  function refreshState(){listening=talkOn&&recOn&&!busy&&!owlTalk;state(!talkOn?"Le micro est coupé":busy?"Le Hibou réfléchit…":owlTalk?"Le Hibou parle…":recOn?"Je t’écoute… parle !":"J’allume le micro…")}

  /* ---------- l'écran ---------- */
  let box=null;
  function open(){
    if(!box){box=document.createElement("div");box.id="stu";document.body.appendChild(box)}
    box.innerHTML=`<div class="stustage"><canvas id="stucv"></canvas>
      <div class="stubub me" id="stume"></div>
      <div id="stuowlbox">${OWL}</div><div class="stubub owl" id="stuowl"></div>
      <video id="stuprev" muted playsinline class="${ST.cv?"":"off"}"></video><div id="stucamst"></div>
      <div id="stuinfo" hidden></div>
      <button class="hb stux" aria-label="Fermer">✖️</button>
      <div class="stuscn">${SCENES.map(s=>`<button data-k="${s.k}" class="${s.k===ST.scene?"on":""}" title="${esc(s.n)}">${s.e}</button>`).join("")}</div>
    </div>
    <div class="stubar"><div class="stutalk" id="stumic"><span class="em">🎙️</span><b id="stustate">J’allume le micro…</b></div><button class="hb" id="stuav2" aria-label="Changer mon avatar">🎨</button><button class="hb" id="stucam" aria-label="Voir ma caméra">📷</button></div>`;
    box.classList.add("on");document.body.classList.add("stuon");hush();GEM.warm();
    canvas=$("#stucv");ctx=canvas.getContext("2d");fit();
    box.querySelector(".stux").onclick=close;
    // un seul bouton : on l'appuie une fois, puis la conversation continue toute seule (sans écrire, sans recliquer)
    $("#stuav2").onclick=()=>{close()}; // retour à la page de l'avatar (derrière le studio)
    $("#stucam").onclick=()=>{ST.cv=!ST.cv;saveSt();$("#stuprev").classList.toggle("off",!ST.cv);$("#stucamst").classList.toggle("off",!ST.cv)};
    $("#stucamst").classList.toggle("off",!ST.cv);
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
  function page(silent){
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
    if(!silent)say("Choisis ta couleur de peau, tes cheveux et ton t-shirt. Puis entre dans le studio pour parler avec le Hibou !");
  }
  return {open,close,page,drawAvatar};
})();
function studio(){STUDIO.page(true);STUDIO.open()} // on entre directement : il suffit de parler
/*STUDIO-END*/
