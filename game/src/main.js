// Twin Lanterns — game state, HUD, input and screenshot staging.
// Polish pass after opening: HUD counters rechecked at thumbnail size.
import {LEVELS,drawScene} from "./scenes.js";
const cv=document.getElementById("game"),ctx=cv.getContext("2d"),status=document.getElementById("status");
const W=1280,H=720,PANELS=[{x:36,y:118,w:592,h:520},{x:652,y:118,w:592,h:520}];
const q=new URLSearchParams(location.search),shot=q.get("shot");
let level=0,found=new Set(),mistakes=0,hints=3,time=0,score=0,total=0,mode="start",paused=false,muted=false;
let flash=null,hintAt=null,last=performance.now(),stars=0,levelScores=[];
let AC=null;function beep(f,d=.15,type="sine",g=.12){if(muted)return;try{AC??=new AudioContext();const o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,AC.currentTime);v.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(v).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch{}}
const good=()=>{beep(880,.12);setTimeout(()=>beep(1320,.18),90)},bad=()=>beep(180,.2,"square",.07),fanfare=()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.25),i*130))};
function resize(){const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d}
addEventListener("resize",resize);resize();
function startLevel(n){level=n;found=new Set();mistakes=0;hints=3;time=0;mode="play";paused=false;flash=null;hintAt=null;say()}
function say(){status.textContent=`${LEVELS[level].name}. Found ${found.size} of 7. ${7-found.size} remain.`}
if(shot==="play"){startLevel(0);found=new Set([0,2,4]);time=74;score=420;hintAt=1}
else if(shot==="level2"){startLevel(1);found=new Set([1,3]);time=51;score=980}
else if(shot==="end"){level=2;mode="end";found=new Set([0,1,2,3,4,5,6]);total=2840;levelScores=[940,960,940];stars=3;time=88}
else if(shot==="start"){mode="start"}
function click(mx,my){
 if(mode==="start"){startLevel(0);return}
 if(mode==="complete"){if(level<2)startLevel(level+1);else{mode="end";fanfare()}return}
 if(mode==="end"){total=0;levelScores=[];startLevel(0);return}
 if(paused){paused=false;return}
 for(const p of PANELS){if(mx<p.x||mx>p.x+p.w||my<p.y||my>p.y+p.h)continue;
  const u=(mx-p.x)/p.w,v=(my-p.y)/p.h;
  const i=LEVELS[level].diffs.findIndex((d,j)=>!found.has(j)&&Math.hypot((u-d.x)*p.w,(v-d.y)*p.h)<Math.max(34,d.r*p.w));
  if(i>=0){found.add(i);score+=150;good();flash={x:mx,y:my,ok:true,until:performance.now()+500};say();
   if(found.size===7){const bonus=Math.max(0,600-Math.floor(time)*3-mistakes*40-(3-hints)*60);score+=bonus;levelScores[level]=score-(levelScores.reduce((a,b)=>a+b,0));total=levelScores.reduce((a,b)=>a+b,0);
    stars=bonus>380?3:bonus>180?2:1;mode="complete";fanfare()}}
  else{mistakes++;time+=5;bad();flash={x:mx,y:my,ok:false,until:performance.now()+600}}
  return}}
function toLogical(e){const s=Math.min(innerWidth/W,innerHeight/H);return[(e.clientX-(innerWidth-W*s)/2)/s,(e.clientY-(innerHeight-H*s)/2)/s]}
cv.addEventListener("pointerdown",e=>{const[x,y]=toLogical(e);click(x,y)});
addEventListener("keydown",e=>{const k=e.key.toLowerCase();
 if(k==="m")muted=!muted;
 else if(k==="p"||k==="escape")paused=!paused;
 else if(k==="r"&&mode==="play")startLevel(level);
 else if(k==="h"&&mode==="play"&&hints>0){const left=LEVELS[level].diffs.map((d,i)=>i).filter(i=>!found.has(i));if(left.length){hintAt=left[0];hints--;beep(660,.15)}}
 else if(k===" "||k==="enter"){if(mode!=="play")click(W/2,H/2);e.preventDefault()}});
function txt(s,x,y,size,col,align="center",w=800){ctx.fillStyle=col;ctx.font=`${w} ${size}px system-ui,sans-serif`;ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillText(s,x,y)}
function pill(x,y,w,h,col){ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x,y,w,h,h/2);ctx.fill()}
function draw(t){
 const s=Math.min(innerWidth/W,innerHeight/H),d=Math.min(devicePixelRatio||1,2);
 ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle="#141a33";ctx.fillRect(0,0,innerWidth,innerHeight);
 ctx.translate((innerWidth-W*s)/2,(innerHeight-H*s)/2);ctx.scale(s,s);
 const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#1b2350");bg.addColorStop(1,"#3a2350");ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 // HUD
 txt("🏮 Twin Lanterns",36,42,34,"#ffe9b0","left",900);
 txt(`${LEVELS[level].name} · ${LEVELS[level].sub}`,36,80,19,"#cfd6ff","left",600);
 pill(430,20,300,58,"rgba(255,255,255,.12)");
 txt(`Found ${found.size} / 7`,505,49,27,"#fff");txt(`${7-found.size} remain`,655,49,27,"#ffd23a");
 pill(760,20,150,58,"rgba(255,255,255,.12)");txt(`⏱ ${Math.floor(time/60)}:${String(Math.floor(time%60)).padStart(2,"0")}`,835,49,26,"#fff");
 pill(930,20,150,58,"rgba(255,255,255,.12)");txt(`Score ${mode==="end"?total:score}`,1005,49,24,"#9be15d");
 pill(1100,20,144,58,"rgba(255,255,255,.12)");txt(`💡 ${hints}  ✗ ${mistakes}`,1172,49,24,"#fff");
 txt("Click a difference on either picture · H hint · R restart · P pause · M mute",640,676,19,"#aeb8e8");
 txt(`Level ${level+1} of 3`,640,704,16,"#7f8ac0");
 drawScene(ctx,level,PANELS[0].x,PANELS[0].y,PANELS[0].w,PANELS[0].h,false,t);
 drawScene(ctx,level,PANELS[1].x,PANELS[1].y,PANELS[1].w,PANELS[1].h,true,t);
 // found rings on both panels
 for(const i of found){const df=LEVELS[level].diffs[i];
  for(const p of PANELS){const x=p.x+df.x*p.w,y=p.y+df.y*p.h;
   ctx.strokeStyle="#2ee66b";ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,Math.max(30,df.r*p.w*.85),0,7);ctx.stroke();
   ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,Math.max(30,df.r*p.w*.85)+5,0,7);ctx.stroke();
   txt("✓",x+Math.max(30,df.r*p.w*.85)*.72,y-Math.max(30,df.r*p.w*.85)*.72,26,"#2ee66b")}}
 if(hintAt!==null&&!found.has(hintAt)&&mode==="play"){const df=LEVELS[level].diffs[hintAt];
  for(const p of PANELS){const x=p.x+df.x*p.w,y=p.y+df.y*p.h,r=64+Math.sin(t*5)*10;
   ctx.strokeStyle="rgba(255,210,58,.95)";ctx.lineWidth=5;ctx.setLineDash([12,9]);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.setLineDash([])}}
 if(flash&&performance.now()<flash.until){ctx.strokeStyle=flash.ok?"#2ee66b":"#ff4d4d";ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(flash.x-18,flash.y-18);ctx.lineTo(flash.x+18,flash.y+18);ctx.moveTo(flash.x+18,flash.y-18);ctx.lineTo(flash.x-18,flash.y+18);ctx.stroke()}
 if(paused)overlay("Paused","Press P or click to keep looking");
 if(mode==="start")overlay("🏮 Twin Lanterns","Spot the 7 differences in each pair of pictures.\nClick either picture. Wrong clicks cost 5 seconds.\n3 levels: festival, bakery, harbor.\n\nClick or press SPACE to start");
 if(mode==="complete")overlay(`${"★".repeat(stars)}${"☆".repeat(3-stars)}  Level complete!`,`${LEVELS[level].name} solved in ${Math.floor(time)}s · ${mistakes} mistakes\nScore so far: ${total}\n\n${level<2?"Click for the next level":"Click for your final score"}`);
 if(mode==="end")overlay("🎉 All differences found!",`Final score: ${total}\nFestival ${levelScores[0]??0} · Bakery ${levelScores[1]??0} · Harbor ${levelScores[2]??0}\n\nClick to play again`);
}
function overlay(title,body){ctx.fillStyle="rgba(10,12,30,.62)";ctx.fillRect(0,0,W,H);
 ctx.fillStyle="rgba(255,250,240,.97)";ctx.beginPath();ctx.roundRect(290,190,700,340,28);ctx.fill();
 txt(title,640,262,46,"#3a2350");body.split("\n").forEach((l,i)=>txt(l,640,330+i*38,25,"#4a4460","center",600))}
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(mode==="play"&&!paused&&!shot)time+=dt;
 draw(now/1000);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
