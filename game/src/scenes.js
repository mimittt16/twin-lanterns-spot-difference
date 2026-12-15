// Twin Lanterns — three hand-drawn scenes (polish pass after opening:
// bakery display case and cat placement rechecked against the markers).
// Each draw function takes
// `alt` (true for the altered panel); the seven differences per level
// are the branches on alt, listed in LEVELS with panel-relative coords.
export const LEVELS=[
 {name:"Lantern Festival",sub:"Dusk street fair",diffs:[
  {x:.82,y:.16,r:.075,label:"Moon turned teal"},
  {x:.30,y:.30,r:.07,label:"A lantern is missing"},
  {x:.55,y:.52,r:.085,label:"Sign now reads TEA"},
  {x:.16,y:.68,r:.085,label:"Awning stripes changed"},
  {x:.68,y:.78,r:.075,label:"A cat appeared"},
  {x:.44,y:.42,r:.065,label:"Window went dark"},
  {x:.90,y:.62,r:.07,label:"Balloon turned green"}]},
 {name:"The Corner Bakery",sub:"Morning rush",diffs:[
  {x:.18,y:.24,r:.075,label:"Clock shows a new time"},
  {x:.48,y:.34,r:.08,label:"Cake lost its cherry"},
  {x:.76,y:.28,r:.075,label:"Menu board rewritten"},
  {x:.30,y:.66,r:.085,label:"Croissants became pretzels"},
  {x:.62,y:.60,r:.07,label:"Plant pot changed colour"},
  {x:.88,y:.54,r:.075,label:"Cat moved to the counter"},
  {x:.12,y:.82,r:.07,label:"Floor tile pattern flipped"}]},
 {name:"Harbor at Dawn",sub:"First boats out",diffs:[
  {x:.20,y:.18,r:.075,label:"Sun rose higher"},
  {x:.52,y:.38,r:.08,label:"Sail gained a stripe"},
  {x:.80,y:.30,r:.07,label:"Lighthouse lamp is off"},
  {x:.34,y:.64,r:.08,label:"Buoy turned yellow"},
  {x:.66,y:.72,r:.075,label:"A seagull is missing"},
  {x:.12,y:.52,r:.07,label:"Flag changed colour"},
  {x:.88,y:.80,r:.08,label:"Crates restacked"}]}];

function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function txt(c,s,x,y,size,col,align="center",weight=800){c.fillStyle=col;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y)}
function lantern(c,x,y,r,col,t){const g=c.createRadialGradient(x,y,2,x,y,r*2.6);g.addColorStop(0,col+"cc");g.addColorStop(1,col+"00");c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.6,0,7);c.fill();
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,r*.78,r,0,0,7);c.fill();c.strokeStyle="rgba(90,30,10,.55)";c.lineWidth=2;
 for(const k of[-.45,0,.45]){c.beginPath();c.ellipse(x,y,Math.abs(r*.78*k)+2,r,0,0,7);c.stroke()}
 c.fillStyle="#5a2d12";c.fillRect(x-r*.35,y-r-4,r*.7,6);c.fillRect(x-r*.35,y+r-2,r*.7,6);
 c.strokeStyle="#ffd98a";c.beginPath();c.moveTo(x,y+r+4);c.lineTo(x+Math.sin(t*2+x)*3,y+r+16);c.stroke()}
function person(c,x,y,s,coat,hat){circ(c,x,y-34*s,10*s,"#f2c49b");c.fillStyle=hat;c.beginPath();c.ellipse(x,y-42*s,14*s,6*s,0,Math.PI,0);c.fill();c.fillRect(x-16*s,y-44*s,32*s,4*s);
 c.fillStyle=coat;rr(c,x-13*s,y-24*s,26*s,42*s,9*s);c.fill();c.fillStyle="#26304a";c.fillRect(x-11*s,y+16*s,8*s,24*s);c.fillRect(x+3*s,y+16*s,8*s,24*s)}
function cat(c,x,y,s,col="#2b2b3a"){c.fillStyle=col;c.beginPath();c.ellipse(x,y,20*s,12*s,0,0,7);c.fill();circ(c,x+17*s,y-10*s,10*s,col);
 c.beginPath();c.moveTo(x+10*s,y-17*s);c.lineTo(x+13*s,y-27*s);c.lineTo(x+18*s,y-18*s);c.moveTo(x+19*s,y-18*s);c.lineTo(x+24*s,y-27*s);c.lineTo(x+26*s,y-16*s);c.fill();
 c.strokeStyle=col;c.lineWidth=5*s;c.beginPath();c.moveTo(x-18*s,y-2*s);c.quadraticCurveTo(x-34*s,y-16*s,x-28*s,y-30*s);c.stroke();
 circ(c,x+20*s,y-11*s,1.8*s,"#ffe27a")}

export function drawScene(c,level,px,py,pw,ph,alt,t){
 c.save();rr(c,px,py,pw,ph,18);c.clip();
 const X=u=>px+u*pw,Y=v=>py+v*ph,S=pw/580;
 if(level===0){ // festival
  const g=c.createLinearGradient(0,py,0,py+ph);g.addColorStop(0,"#1d2a5e");g.addColorStop(.55,"#7a3b6e");g.addColorStop(1,"#e2703a");c.fillStyle=g;c.fillRect(px,py,pw,ph);
  for(let i=0;i<50;i++){const sx=px+((i*97)%pw),sy=py+((i*57)%(ph*.45));circ(c,sx,sy,i%5?1.4:2.4,"rgba(255,255,255,.8)")}
  circ(c,X(.82),Y(.16),34*S,alt?"#37c8b4":"#ffe9b0");circ(c,X(.82)-12*S,Y(.16)-8*S,7*S,"rgba(0,0,0,.12)");circ(c,X(.82)+10*S,Y(.16)+12*S,5*S,"rgba(0,0,0,.12)");
  c.fillStyle="#2a2350";for(const[bw,bh,bx]of[[.16,.42,0],[.14,.55,.15],[.18,.38,.72],[.15,.5,.87]])c.fillRect(X(bx),Y(1-bh),bw*pw,bh*ph);
  // windows; diff6 at .44,.42
  for(let i=0;i<26;i++){const wx=X(.03+(i%9)*.105),wy=Y(.34+Math.floor(i/9)*.16);const isDiff=Math.abs(wx-X(.44))<30*S&&Math.abs(wy-Y(.42))<30*S;
   c.fillStyle=isDiff&&alt?"#1c1c30":"#ffd98a";c.fillRect(wx,wy,16*S,22*S)}
  if(alt){c.fillStyle="#1c1c30";c.fillRect(X(.44)-9*S,Y(.42)-12*S,18*S,24*S)}else{c.fillStyle="#ffe9a8";c.fillRect(X(.44)-9*S,Y(.42)-12*S,18*S,24*S)}
  // lantern strings; diff2 missing lantern at .30,.30
  for(const row of[0,1]){c.strokeStyle="rgba(20,16,40,.8)";c.lineWidth=2.5;c.beginPath();
   for(let i=0;i<=40;i++){const u=i/40;c.lineTo(X(u),Y(.20+row*.13)+Math.sin(u*Math.PI)*26*S)}c.stroke();
   for(let i=0;i<7;i++){const u=.07+i*.145;if(alt&&row===0&&i===2)continue; // the .30,.30 lantern
    lantern(c,X(u),Y(.20+row*.13)+Math.sin(u*Math.PI)*26*S+20*S,17*S,["#ff5a4e","#ffb03a","#ff7ab0","#ffd23a"][ (i+row)%4],t)}}
  if(!alt)lantern(c,X(.30),Y(.30),19*S,"#ff7ab0",t);
  // ground + stalls
  c.fillStyle="#3a2b4f";c.fillRect(px,Y(.78),pw,ph*.22);c.fillStyle="rgba(255,190,110,.25)";c.fillRect(px,Y(.78),pw,4);
  // left stall awning diff4
  c.fillStyle="#6b3a24";c.fillRect(X(.04),Y(.68),.24*pw,.24*ph);
  for(let i=0;i<6;i++){c.fillStyle=(i%2===0)!==alt?"#e84a4a":"#fff3e0";c.beginPath();const ax=X(.02+i*.045);c.moveTo(ax,Y(.68));c.lineTo(ax+.045*pw,Y(.68));c.lineTo(ax+.055*pw,Y(.60));c.lineTo(ax+.01*pw,Y(.60));c.fill()}
  for(let i=0;i<8;i++)circ(c,X(.07+(i%4)*.055),Y(.76+Math.floor(i/4)*.07),11*S,["#ffb03a","#ff5a4e","#9be15d","#ff7ab0"][i%4]);
  // sign diff3
  c.fillStyle="#fff3e0";rr(c,X(.45),Y(.47),.20*pw,.10*ph,8*S);c.fill();c.strokeStyle="#b8542e";c.lineWidth=3;c.stroke();
  txt(c,alt?"TEA":"RAMEN",X(.55),Y(.52),27*S,"#b83a2e");
  c.fillStyle="#6b3a24";c.fillRect(X(.46),Y(.57),.18*pw,.35*ph);
  for(let i=0;i<5;i++){c.fillStyle="#fff";rr(c,X(.475+i*.034),Y(.64),26*S,18*S,5*S);c.fill();c.strokeStyle="rgba(255,255,255,.7)";c.beginPath();c.moveTo(X(.49+i*.034),Y(.62));c.quadraticCurveTo(X(.50+i*.034),Y(.59),X(.49+i*.034),Y(.565));c.stroke()}
  person(c,X(.36),Y(.84),1.15*S,"#2e7db8","#ffd23a");person(c,X(.72),Y(.86),1.0*S,"#c94f7c","#fff3e0");person(c,X(.60),Y(.90),.85*S,"#3fae6a","#ff5a4e");
  if(alt)cat(c,X(.68),Y(.78),1.1*S);
  // balloon diff7
  c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.moveTo(X(.90),Y(.70));c.quadraticCurveTo(X(.88),Y(.66),X(.90),Y(.62));c.stroke();
  c.fillStyle=alt?"#3fae6a":"#e84a4a";c.beginPath();c.ellipse(X(.90),Y(.58),24*S,30*S,0,0,7);c.fill();circ(c,X(.90)-8*S,Y(.58)-10*S,6*S,"rgba(255,255,255,.5)");
 }else if(level===1){ // bakery
  c.fillStyle="#f7e3c3";c.fillRect(px,py,pw,ph);c.fillStyle="#e8b07d";c.fillRect(px,Y(.72),pw,ph*.28);
  for(let i=0;i<10;i++)for(let j=0;j<3;j++){const flip=alt&&i<3&&j===2;c.fillStyle=((i+j)%2===0)!==flip?"rgba(160,90,50,.35)":"rgba(255,255,255,.25)";c.fillRect(X(i/10),Y(.72+j*.093),pw/10,ph*.093)}
  // clock diff1
  circ(c,X(.18),Y(.24),38*S,"#fffaf0");c.strokeStyle="#8a5a34";c.lineWidth=6*S;c.beginPath();c.arc(X(.18),Y(.24),38*S,0,7);c.stroke();
  const ha=alt?2.6:-1.2,ma=alt?.4:1.9;c.strokeStyle="#333";c.lineWidth=5*S;c.beginPath();c.moveTo(X(.18),Y(.24));c.lineTo(X(.18)+Math.cos(ha)*20*S,Y(.24)+Math.sin(ha)*20*S);c.moveTo(X(.18),Y(.24));c.lineTo(X(.18)+Math.cos(ma)*30*S,Y(.24)+Math.sin(ma)*30*S);c.stroke();circ(c,X(.18),Y(.24),4*S,"#c94f4f");
  // shelves + jars
  c.fillStyle="#a06a3c";c.fillRect(X(.34),Y(.20),.30*pw,10*S);c.fillRect(X(.34),Y(.44),.30*pw,10*S);
  for(let i=0;i<5;i++){c.fillStyle=["#e8a13a","#c94f7c","#7db85e","#e84a4a","#f2d06b"][i];rr(c,X(.355+i*.058),Y(.125),34*S,58*S,8*S);c.fill();c.fillStyle="#8a5a34";c.fillRect(X(.355+i*.058),Y(.115),34*S,10*S)}
  // cake diff2 cherry
  c.fillStyle="#fff";rr(c,X(.40),Y(.40),.16*pw,14*S,6*S);c.fill();
  c.fillStyle="#f7b8c8";rr(c,X(.415),Y(.335),.13*pw,.065*ph,8*S);c.fill();c.fillStyle="#fff3f6";rr(c,X(.415),Y(.335),.13*pw,.022*ph,8*S);c.fill();
  for(let i=0;i<5;i++)circ(c,X(.435+i*.025),Y(.345),7*S,"#ff8fab");
  if(!alt){circ(c,X(.48),Y(.315),11*S,"#d81f3e");c.strokeStyle="#3f7a34";c.lineWidth=3;c.beginPath();c.moveTo(X(.48),Y(.305));c.quadraticCurveTo(X(.495),Y(.285),X(.51),Y(.29));c.stroke()}
  // menu diff3
  c.fillStyle="#2f3a3a";rr(c,X(.68),Y(.14),.17*pw,.28*ph,8*S);c.fill();c.strokeStyle="#a06a3c";c.lineWidth=5*S;c.stroke();
  txt(c,alt?"SOUP":"MENU",X(.765),Y(.20),26*S,"#ffe9b0");
  for(let i=0;i<4;i++){c.fillStyle="rgba(255,255,255,.85)";c.fillRect(X(.705),Y(.255+i*.045),(alt?.07:.11)*pw,5*S);txt(c,alt?"$9":"$4",X(.825),Y(.26+i*.045),17*S,"#ffd98a")}
  // counter
  c.fillStyle="#8a5a34";c.fillRect(X(.06),Y(.58),.88*pw,.20*ph);c.fillStyle="#c98d54";c.fillRect(X(.06),Y(.58),.88*pw,16*S);
  for(let i=0;i<6;i++){c.fillStyle=["#e8a13a","#f7b8c8","#c94f4f","#f2d06b","#9be15d","#ff8fab"][i];c.beginPath();c.ellipse(X(.15+i*.065),Y(.525),20*S,13*S,0,0,7);c.fill()} c.fillStyle="rgba(190,230,240,.35)";rr(c,X(.10),Y(.47),.42*pw,.11*ph,10*S);c.fill();c.strokeStyle="rgba(120,160,170,.8)";c.lineWidth=3;c.stroke();
  // croissants vs pretzels diff4
  for(let i=0;i<4;i++){const cx=X(.16+i*.10),cy=Y(.66);
   if(alt){c.strokeStyle="#a86a34";c.lineWidth=9*S;c.beginPath();c.arc(cx,cy,17*S,0,7);c.stroke();c.beginPath();c.moveTo(cx-14*S,cy+12*S);c.lineTo(cx+14*S,cy-12*S);c.moveTo(cx+14*S,cy+12*S);c.lineTo(cx-14*S,cy-12*S);c.stroke()}
   else{c.fillStyle="#e09a44";c.beginPath();c.ellipse(cx,cy,26*S,15*S,-.3,0,7);c.fill();c.strokeStyle="#b8742e";c.lineWidth=3;for(const k of[-14,0,14]){c.beginPath();c.moveTo(cx+k*S,cy-12*S);c.lineTo(cx+k*S,cy+12*S);c.stroke()}}}
  // plant diff5
  c.fillStyle=alt?"#2e7db8":"#c94f4f";c.beginPath();c.moveTo(X(.585),Y(.63));c.lineTo(X(.655),Y(.63));c.lineTo(X(.64),Y(.71));c.lineTo(X(.60),Y(.71));c.fill();
  c.strokeStyle="#3f7a34";c.lineWidth=5*S;for(const a of[-.8,-.3,.2,.7]){c.beginPath();c.moveTo(X(.62),Y(.63));c.quadraticCurveTo(X(.62)+Math.sin(a)*30*S,Y(.55),X(.62)+Math.sin(a)*44*S,Y(.50)-Math.abs(a)*10*S);c.stroke();circ(c,X(.62)+Math.sin(a)*44*S,Y(.50)-Math.abs(a)*10*S,9*S,"#57a84e")}
  person(c,X(.78),Y(.52),.95*S,"#fff3e0","#c94f4f");
  if(alt)cat(c,X(.88),Y(.54),1.0*S,"#8a6a4a");else cat(c,X(.88),Y(.90),1.0*S,"#8a6a4a");
  txt(c,"BAKERY",X(.50),Y(.07),34*S,"#a8542e");
 }else{ // harbor
  const g=c.createLinearGradient(0,py,0,py+ph);g.addColorStop(0,"#8ec9e8");g.addColorStop(.5,"#f7c98b");g.addColorStop(.62,"#f2a56b");c.fillStyle=g;c.fillRect(px,py,pw,ph*.62);
  circ(c,X(.20),Y(alt?.12:.20),36*S,"#ffdf8a");const sg=c.createRadialGradient(X(.20),Y(alt?.12:.20),10,X(.20),Y(alt?.12:.20),110*S);sg.addColorStop(0,"rgba(255,220,140,.55)");sg.addColorStop(1,"rgba(255,220,140,0)");c.fillStyle=sg;c.fillRect(px,py,pw,ph*.62);
  for(const[cx,cy]of[[.45,.14],[.68,.10],[.88,.20]]){c.fillStyle="rgba(255,255,255,.9)";for(const[o,r]of[[-30,20],[0,27],[32,19]])circ(c,X(cx)+o*S,Y(cy),r*S,"rgba(255,255,255,.9)")}
  // lighthouse diff3
  c.fillStyle="#5a6a7a";c.beginPath();c.moveTo(X(.74),Y(.62));c.lineTo(X(.86),Y(.62));c.lineTo(X(.83),Y(.48));c.lineTo(X(.77),Y(.48));c.fill();
  for(let i=0;i<4;i++){c.fillStyle=i%2?"#e84a4a":"#fff";c.fillRect(X(.775+i*.001),Y(.30+i*.045),.045*pw,.045*ph)}
  c.fillStyle="#333";c.fillRect(X(.77),Y(.26),.055*pw,.04*ph);
  if(!alt){circ(c,X(.80),Y(.28),13*S,"#ffe27a");const lg=c.createRadialGradient(X(.80),Y(.28),4,X(.80),Y(.28),80*S);lg.addColorStop(0,"rgba(255,226,122,.8)");lg.addColorStop(1,"rgba(255,226,122,0)");c.fillStyle=lg;c.fillRect(X(.66),Y(.14),.28*pw,.28*ph)}
  // sea
  const wg=c.createLinearGradient(0,Y(.62),0,py+ph);wg.addColorStop(0,"#2e8fb8");wg.addColorStop(1,"#17607f");c.fillStyle=wg;c.fillRect(px,Y(.62),pw,ph*.38);
  c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=3;for(let i=0;i<16;i++){const wy=Y(.66+(i%5)*.065),wx=X(((i*37)%90)/100);c.beginPath();c.moveTo(wx+Math.sin(t*2+i)*6*S,wy);c.quadraticCurveTo(wx+22*S,wy-7*S,wx+44*S,wy);c.stroke()}
  // sailboat diff2 stripe
  c.strokeStyle="#6b3a24";c.lineWidth=5*S;c.beginPath();c.moveTo(X(.52),Y(.60));c.lineTo(X(.52),Y(.30));c.stroke();
  c.fillStyle="#fffaf0";c.beginPath();c.moveTo(X(.525),Y(.31));c.lineTo(X(.525),Y(.58));c.lineTo(X(.63),Y(.58));c.fill();
  if(alt){c.fillStyle="#e84a4a";c.beginPath();c.moveTo(X(.525),Y(.42));c.lineTo(X(.525),Y(.50));c.lineTo(X(.585),Y(.50));c.lineTo(X(.56),Y(.42));c.fill()}
  c.fillStyle="#f2d06b";c.beginPath();c.moveTo(X(.515),Y(.34));c.lineTo(X(.515),Y(.58));c.lineTo(X(.44),Y(.58));c.fill();
  c.fillStyle="#b8542e";c.beginPath();c.moveTo(X(.40),Y(.60));c.lineTo(X(.66),Y(.60));c.lineTo(X(.61),Y(.68));c.lineTo(X(.45),Y(.68));c.fill();
  // small boat + flag diff6
  c.fillStyle="#2e7db8";c.beginPath();c.moveTo(X(.04),Y(.58));c.lineTo(X(.20),Y(.58));c.lineTo(X(.17),Y(.65));c.lineTo(X(.07),Y(.65));c.fill();
  c.strokeStyle="#6b3a24";c.lineWidth=4*S;c.beginPath();c.moveTo(X(.12),Y(.58));c.lineTo(X(.12),Y(.46));c.stroke();
  c.fillStyle=alt?"#3fae6a":"#e84a4a";c.beginPath();c.moveTo(X(.12),Y(.46));c.lineTo(X(.175),Y(.485));c.lineTo(X(.12),Y(.51));c.fill();
  // buoy diff4
  c.fillStyle=alt?"#ffd23a":"#e84a4a";c.beginPath();c.moveTo(X(.34),Y(.58));c.lineTo(X(.375),Y(.68));c.lineTo(X(.305),Y(.68));c.fill();c.fillStyle="#fff";c.fillRect(X(.322),Y(.625),.036*pw,10*S);
  // gulls diff5 (one missing)
  c.strokeStyle="#fff";c.lineWidth=4*S;const gulls=alt?[[.30,.24],[.40,.18]]:[[.30,.24],[.40,.18],[.66,.72]];
  // note: diff5 marker at .66,.72 is over water — draw that gull low over sea in original
  for(const[gx,gy]of gulls){c.beginPath();c.arc(X(gx)-14*S,Y(gy),14*S,Math.PI*1.15,Math.PI*1.85);c.stroke();c.beginPath();c.arc(X(gx)+14*S,Y(gy),14*S,Math.PI*1.15,Math.PI*1.85);c.stroke()}
  // dock + crates diff7
  c.fillStyle="#8a5a34";c.fillRect(X(.70),Y(.86),.30*pw,.05*ph);for(let i=0;i<4;i++)c.fillRect(X(.72+i*.07),Y(.91),10*S,.09*ph);
  const crates=alt?[[.80,.78],[.88,.78],[.84,.68]]:[[.80,.78],[.88,.78],[.80,.68]];
  for(const[cx,cy]of crates){c.fillStyle="#c98d54";c.fillRect(X(cx),Y(cy),.07*pw,.08*ph);c.strokeStyle="#8a5a34";c.lineWidth=3;c.strokeRect(X(cx),Y(cy),.07*pw,.08*ph);c.beginPath();c.moveTo(X(cx),Y(cy));c.lineTo(X(cx+.07),Y(cy+.08));c.moveTo(X(cx+.07),Y(cy));c.lineTo(X(cx),Y(cy+.08));c.stroke()}
  person(c,X(.74),Y(.82),.8*S,"#e8a13a","#2e7db8");
 }
 c.restore();
 // frame + label
 c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=4;rr(c,px,py,pw,ph,18);c.stroke();
 c.fillStyle=alt?"#c94f7c":"#2e7db8";rr(c,px+14,py+12,alt?96:104,30,15);c.fill();
 txt(c,alt?"ALTERED":"ORIGINAL",px+14+(alt?48:52),py+28,16,"#fff");
}
