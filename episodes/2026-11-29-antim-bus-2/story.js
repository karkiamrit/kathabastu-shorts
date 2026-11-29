// Kathabastu — रातको अन्तिम बस, भाग २ (night-thriller style, continues भाग १)
// Original characters: विकास (young conductor), ड्राइभर दाइ, सेतो शलकी आमा. Kalikhola is a fictional stop.
const NB={sky1:'#04070F',sky2:'#18213A',fog:'rgba(190,200,220,',seat:'#7A1E2B',seat2:'#5C1520',shawl:'#ECEAE4',skin:'#C08A5E',glow:'#FFE7A3',red:'#E0303A'};
const DARKSUB='#14161F',LIGHTTXT='#F2EEE4';

// ---------- atmosphere ----------
function bFog(t,y0,y1,a=0.18,n=9,seed=1){for(let i=0;i<n;i++){let r=rnd(i*3+seed),y=lerp(y0,y1,rnd(i*7+seed));let x=((r*W*1.6+t*(25+r*35))%(W*1.6))-W*0.3;X.fillStyle=NB.fog+(a*(0.5+0.5*rnd(i+seed)))+')';X.beginPath();X.ellipse(x,y,260+r*200,40+r*40,0,0,PI*2);X.fill()}}
function bFrame(part){let b=26;X.fillStyle='#07080D';X.fillRect(0,0,W,b);X.fillRect(0,H-b,W,b);X.fillRect(0,0,b,H);X.fillRect(W-b,0,b,H);X.lineWidth=4;X.strokeStyle='#8E1B24';X.strokeRect(b+6,b+6,W-2*b-12,H-2*b-12);
 if(part){X.save();X.translate(150,105);rr(-80,-34,160,68,14,NB.red,5);txt(part,0,3,42,'#fff',{stroke:0,f:'Mukta'});X.restore()}}
function bTitle(y,sc=1){X.save();X.translate(540,y);X.scale(sc,sc);X.shadowColor='rgba(224,48,58,0.8)';X.shadowBlur=30;txt('रातको अन्तिम बस',0,0,104,'#F4E9D8',{stroke:14,sc:'#2A0507',f:'Mukta'});X.restore()}
function shake(t,amp){X.translate(Math.sin(t*61)*amp,Math.cos(t*47)*amp)}

// ---------- places ----------
function bRoad(t){grad(NB.sky1,NB.sky2,0,1100);
 for(let i=0;i<30;i++){X.globalAlpha=0.3+0.3*Math.sin(t*2+i);circ(rnd(i+5)*W,rnd(i*9)*600,2+rnd(i)*2,'#DDE6FF',0)}X.globalAlpha=1;
 X.fillStyle='#0E1424';X.beginPath();X.moveTo(0,900);for(let x=0;x<=W;x+=60)X.lineTo(x,760+Math.sin(x*0.006+1)*90+Math.sin(x*0.02)*20);X.lineTo(W,1100);X.lineTo(0,1100);X.fill();
 X.fillStyle='#0A0F1B';X.beginPath();X.moveTo(0,1000);for(let x=0;x<=W;x+=50)X.lineTo(x,900+Math.sin(x*0.009+3)*70);X.lineTo(W,1200);X.lineTo(0,1200);X.fill();
 X.fillStyle='#0B0E15';X.fillRect(0,1050,W,870);
 poly([500,1050,580,1050,1180,1920,-100,1920],'#23262E',0);
 for(let i=0;i<8;i++){let k=((i/8)+t*0.35)%1,k2=k+0.045;let y1=lerp(1050,1920,k*k),y2=lerp(1050,1920,k2*k2);poly([540-3-k*k*14,y1,540+3+k*k*14,y1,540+3+k2*k2*14,y2,540-3-k2*k2*14,y2],'#D9C26B',0)}
 for(let i=0;i<7;i++){let k=((i/7)+t*0.35)%1,kk=k*k;let x=lerp(495,-140,kk),y=lerp(1050,1920,kk);rr(x-4*(1+kk*6),y-30*(1+kk*6),8*(1+kk*6),30*(1+kk*6),3,'#B9BEC8',0);X.fillStyle=NB.red;X.fillRect(x-4*(1+kk*6),y-30*(1+kk*6),8*(1+kk*6),6*(1+kk*4))}
 [[90,1060,1.2],[200,1050,0.8],[930,1060,1.3],[1010,1045,0.9]].forEach(([x,y,s])=>{poly([x-60*s,y,x,y-260*s,x+60*s,y],'#060911',0)})}
function bLamp(x,y,t,on=1){line(x,y,x,y-640,'#1C1F27',16);line(x,y-640,x+90,y-660,'#1C1F27',12);let f=on*(0.85+0.15*Math.sin(t*23)*Math.sin(t*7));
 X.save();X.globalAlpha=0.22*f;poly([x+60,y-650,x+120,y-650,x+330,y,x-150,y],'#FFE7A3',0);X.restore();circ(x+90,y-652,18,`rgba(255,231,163,${f})`,4)}

// ---------- bus ----------
function bBusFront(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);
 X.save();X.globalAlpha=0.18;poly([-150,-90,-100,-90,-420,420,80,420],'#FFF2C4',0);poly([100,-90,150,-90,420,420,-80,420],'#FFF2C4',0);X.restore();
 rr(-200,-470,400,440,40,'#C0392B',8);rr(-200,-470,400,70,30,'#F1C40F',6);txt('काठमाडौं',0,-436,40,P.ink,{stroke:0,f:'Mukta'});
 rr(-170,-390,340,170,18,'#1A2236',6);X.save();X.globalAlpha=0.35;rr(-160,-380,320,150,14,NB.glow,0);X.restore();
 for(let i=0;i<9;i++)poly([-170+i*38,-390,-151+i*38,-366,-132+i*38,-390],[P.mari,'#2E86C1',P.green][i%3],0);
 rr(-200,-200,400,120,10,'#962D22',6);for(let i=0;i<6;i++)line(-150+i*60,-180,-150+i*60,-110,'#5E1A14',8);
 [[-140],[140]].forEach(([hx])=>{circ(hx,-140,34,'#FFF6D0',6);X.save();X.globalAlpha=0.5+0.2*Math.sin(t*9);circ(hx,-140,60,'#FFF2C4',0);X.restore()});
 rr(-210,-60,420,40,10,'#555',6);rr(-180,-30,70,60,14,'#111',5);rr(110,-30,70,60,14,'#111',5);
 X.restore()}
function bBusSide(x,y,t,moving){X.save();X.translate(x,y);let bob=moving?Math.sin(t*14)*3:0;X.translate(0,bob);
 rr(0,-440,900,380,40,'#C0392B',8);rr(0,-440,900,60,30,'#F1C40F',6);
 for(let i=0;i<6;i++){rr(40+i*130,-360,110,120,12,'#1A2236',5);X.save();X.globalAlpha=0.55;rr(46+i*130,-354,98,108,10,NB.glow,0);X.restore()}
 rr(820,-360,60,300,10,'#1A2236',5);X.save();X.globalAlpha=0.6;rr(826,-354,48,288,8,NB.glow,0);X.restore();
 for(let i=0;i<14;i++)poly([20+i*62,-200,51+i*62,-170,82+i*62,-200],[P.mari,'#2E86C1',P.green][i%3],0);
 line(0,-140,900,-140,'#F1C40F',10);
 [[170],[730]].forEach(([wx])=>{circ(wx,-60,62,'#111',6);circ(wx,-60,26,'#777',5);let a=moving?t*12:0;line(wx+Math.cos(a)*24,-60+Math.sin(a)*24,wx-Math.cos(a)*24,-60-Math.sin(a)*24,'#333',6)});
 circ(892,-100,16,'#FFF6D0',4);X.save();X.globalAlpha=0.16;poly([900,-110,900,-90,1400,60,1400,-260],'#FFF2C4',0);X.restore();
 X.restore()}

// ---------- interior ----------
const VP=[540,700];
function seatAt(d,side){let f=lerp(1,0.22,d);return {x:540+side*470*f,y:VP[1]+1200*f*0.95,f}}
function bSeat(x,y,f,col=NB.seat){X.save();X.translate(x,y);X.scale(f,f);rr(-130,-420,260,300,30,col,7);rr(-90,-420,180,70,20,'#EFEAE0',5);ell(0,-110,150,40,NB.seat2,7);X.restore()}
function bInterior(t,L=1,o={}){grad('#1B2030','#0C0F17');
 poly([0,0,W,0,660,620,420,620],'#262B39',0);poly([0,H,W,H,660,820,420,820],'#2E2622',0);
 poly([0,0,420,620,420,820,0,H],'#1D2232',0);poly([W,0,660,620,660,820,W,H],'#1D2232',0);
 rr(420,620,240,200,8,'#0A1430',5);bFogClip(t,420,620,240,200);
 for(let i=0;i<4;i++){let d0=0.1+i*0.22,d1=d0+0.16;[[-1],[1]].forEach(([s])=>{let a=seatAt(d0,s),b=seatAt(d1,s);let xa=540+s*560*a.f,xb=540+s*560*b.f;poly([xa,700-560*a.f,xb,700-560*b.f,xb,700-150*b.f,xa,700-150*a.f],'#070B18',4)})}
 for(let i=0;i<5;i++){let d=0.05+i*0.2;let f=lerp(1,0.22,d);let y=700-640*f;let li=L*(o.flick?flick(t,i):1);circ(540,y,26*f,`rgba(255,231,163,${0.25+0.75*li})`,3);if(li>0.2){X.save();X.globalAlpha=0.12*li;circ(540,y,120*f,'#FFE7A3',0);X.restore()}}
 for(let k=3;k>=0;k--){let d=0.15+k*0.2;[[-1],[1]].forEach(([s])=>{let p=seatAt(d,s);bSeat(p.x,p.y,p.f);if(o.who&&o.who.k===k&&o.who.side===s)o.who.fn(p)})}
 if(L<1){X.fillStyle=`rgba(2,3,10,${(1-L)*0.88})`;X.fillRect(0,0,W,H)}}
function bFogClip(t,x,y,w,h){X.save();X.beginPath();X.rect(x,y,w,h);X.clip();bFog(t,y,y+h,0.3,5,7);X.restore()}
function flick(t,i){let v=Math.sin(t*37+i*3)*Math.sin(t*11.3+i);return v>0.2?1:(v>-0.3?0.45:0.1)}

// ---------- characters ----------
function bConductor(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s,s);if(o.shake)shake(t,3);
 limb(-22,-170,-24,-12,'#2D3E5E',24);limb(22,-170,24,-12,'#2D3E5E',24);ell(-24,-8,28,12,'#111',4);ell(28,-8,28,12,'#111',4);
 let up=o.phone;let hr=up?[110,-360]:[78,-200];
 limb(-50,-310,-80,-200,NB.skin,18);limb(50,-310,hr[0],hr[1],NB.skin,18);
 rr(-58,-340,116,180,30,'#3B5B8C');line(-40,-335,42,-170,'#6B4F35',10);rr(40,-210,50,60,10,'#6B4F35',5);
 poly([-22,-340,0,-310,22,-340],'#EDE3CF',4);
 if(up){X.save();X.translate(hr[0],hr[1]);rr(-16,-40,32,60,8,'#222',4);circ(0,-30,6,'#FFF',0);X.restore()}
 X.save();X.translate(0,-400);if(o.sleep)X.rotate(0.22+Math.sin(t*2)*0.06);
 circ(0,0,58,NB.skin);X.beginPath();X.arc(0,-6,61,PI*1.05,PI*1.95);X.closePath();fs('#1A1A1A',0);
 X.beginPath();X.arc(0,-18,60,PI,0);X.closePath();fs('#B03A2E',5);rr(-10,-34,95,18,8,'#8E2C22',4);
 let m=o.mood||'calm';
 if(o.sleep){[[-20],[22]].forEach(([e])=>{X.beginPath();X.arc(e,4,10,0.1*PI,0.9*PI);ol(5);X.stroke()})}
 else{let r=(m==='shock'||m==='scared')?11:7;[[-20],[22]].forEach(([e])=>{circ(e,2,r,'#fff',3);circ(e,3,r*0.55,P.ink,0)});
  if(m==='scared'){line(-36,-18,-10,-12,P.ink,5);line(36,-18,10,-12,P.ink,5);X.save();X.translate(52,-22);X.beginPath();X.moveTo(0,-18);X.quadraticCurveTo(12,0,0,8);X.quadraticCurveTo(-12,0,0,-18);fs('#9ED8FF',3);X.restore()}}
 let talk=o.talk?Math.abs(Math.sin(t*13))*10+3:0;
 if(o.sleep){line(-8,30,10,30,P.ink,4)}else if(m==='shock'||m==='scared')ell(0,32,10,12+talk*0.4,'#5A1010',4);else if(o.talk)ell(0,30,12,talk,'#5A1010',4);else{X.beginPath();X.arc(0,22,14,0.2*PI,0.8*PI);ol(4);X.stroke()}
 X.restore();
 if(o.sleep&&!o.noz){for(let i=0;i<3;i++){let k=((t*0.5+i*0.33)%1);X.save();X.globalAlpha=1-k;txt('z',60+k*60,-500-k*120,30+k*20,'#DDE6FF',{stroke:4,sc:P.ink});X.restore()}}
 X.restore()}
function bDriverBack(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.translate(Math.sin(t*1.7)*4,0);
 X.beginPath();X.ellipse(0,-170,170,70,0,0,PI*2);ol(26);X.stroke();X.strokeStyle='#3A3A42';X.lineWidth=16;X.stroke();
 rr(-120,-40,240,240,60,'#2C2C34',7);limb(-90,0,-150,-160,'#2C2C34',30);limb(90,0,150,-160,'#2C2C34',30);circ(-150,-165,20,NB.skin,5);circ(150,-165,20,NB.skin,5);
 circ(0,-90,82,'#16161A',7);ell(-82,-90,14,22,NB.skin,4);ell(82,-90,14,22,NB.skin,4);
 X.restore()}
function bMirror(x,y,t,mood){X.save();X.translate(x,y);line(0,-80,0,-30,'#222',10);rr(-200,-30,400,140,40,'#2B2F3A',8);rr(-180,-14,360,108,30,'#141826',0);
 X.save();X.beginPath();X.roundRect(-180,-14,360,108,30);X.clip();rr(-150,0,300,140,40,'#A06B45',0);
 let wide=mood==='wide';[[-60],[60]].forEach(([e])=>{ell(e,40,wide?30:26,wide?20:10,'#fff',4);circ(e,40,wide?9:7,P.ink,0)});
 line(-95,wide?6:14,-30,wide?2:20,'#222',9);line(95,wide?6:14,30,wide?2:20,'#222',9);X.restore();X.restore()}
function bAama(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s,s);let a=o.alpha??1;X.globalAlpha=a;
 X.save();X.globalAlpha=a*0.25;circ(0,-260,230,'#DDE6FF',0);X.restore();
 if(!o.seated){limb(-20,-60,-22,-8,NB.skin,14);limb(20,-60,22,-8,NB.skin,14)}
 X.beginPath();X.moveTo(-70,-420);X.quadraticCurveTo(-130,-200,-110,o.seated?-90:-50);X.lineTo(110,o.seated?-90:-50);X.quadraticCurveTo(130,-200,70,-420);X.closePath();fs(NB.shawl,6);
 for(let i=0;i<4;i++){X.beginPath();X.moveTo(-60+i*40,-380);X.quadraticCurveTo(-70+i*45,-250,-80+i*52,o.seated?-100:-60);X.strokeStyle='rgba(120,120,130,0.4)';X.lineWidth=5;X.stroke()}
 X.beginPath();X.arc(0,-430,82,PI*0.9,PI*2.1);X.closePath();fs(NB.shawl,6);
 circ(0,-418,52,'#C9A27E',5);X.beginPath();X.arc(0,-440,56,PI*1.05,PI*1.95);X.fillStyle='#BFBFC4';X.fill();
 [[-18],[18]].forEach(([e])=>{X.beginPath();X.arc(e,-418,9,0.1*PI,0.9*PI);ol(4);X.stroke()});
 let talk=o.talk?Math.abs(Math.sin(t*10))*6+2:0;if(o.talk)ell(0,-392,9,talk,'#4A1A1A',3);else{X.beginPath();X.arc(0,-396,12,0.2*PI,0.8*PI);ol(4);X.stroke()}
 line(-30,-400,-24,-396,'rgba(43,27,18,0.5)',3);line(30,-400,24,-396,'rgba(43,27,18,0.5)',3);circ(0,-446,5,NB.red,0);
 if(o.basket!==false){bBasket(0,o.seated?-120:-150,0.55,t,{})}
 X.restore()}
function bBasket(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s,s);if(o.shake){let k=o.shake;X.rotate(Math.sin(t*38)*0.08*k);X.translate(Math.sin(t*51)*6*k,0)}
 if(o.glow){X.save();X.globalAlpha=0.35*o.glow*(0.7+0.3*Math.sin(t*9));circ(0,-60,220,NB.red,0);X.restore()}
 X.beginPath();X.moveTo(-150,-120);X.lineTo(150,-120);X.lineTo(115,40);X.lineTo(-115,40);X.closePath();fs('#9C6B35',7);
 X.save();X.clip();for(let i=-8;i<9;i++){line(i*24,-130,i*24+30,50,'#7A4E22',6)}for(let j=0;j<6;j++){line(-160,-100+j*28,160,-100+j*28,'#B9884A',7)}
 if(o.glow){for(let j=0;j<6;j++){X.globalAlpha=o.glow*0.8;line(-120,-86+j*28,120,-86+j*28,'#FF4D4D',3)}X.globalAlpha=1}X.restore();
 X.beginPath();X.moveTo(-150,-120);X.lineTo(150,-120);X.lineTo(115,40);X.lineTo(-115,40);X.closePath();ol(7);X.stroke();
 X.beginPath();X.moveTo(-160,-118);X.quadraticCurveTo(-60,-175,0,-150);X.quadraticCurveTo(70,-185,160,-118);X.quadraticCurveTo(0,-95,-160,-118);fs('#A3202B',6);
 X.beginPath();X.arc(0,-130,130,PI*1.1,PI*1.9);ol(9);X.stroke();X.strokeStyle='#9C6B35';X.lineWidth=5;X.stroke();
 X.restore()}
function bTicket(x,y,s,t,hl){X.save();X.translate(x,y);X.rotate(-0.06);X.scale(s,s);
 rr(-310,-180,620,360,10,'#E9DDB7',6);X.save();X.globalAlpha=0.25;for(let i=0;i<14;i++)circ(-300+rnd(i)*600,-170+rnd(i+4)*340,8+rnd(i*3)*18,'#A88B50',0);X.restore();
 X.setLineDash([12,10]);line(-310,-100,310,-100,'#8C6F3A',4);X.setLineDash([]);
 txt('सुनौलो यातायात सेवा',0,-140,44,'#5A3A16',{stroke:0,f:'Mukta'});
 txt('पोखरा  ➜  कालीखोला',0,-40,46,P.ink,{stroke:0,f:'Mukta'});
 txt('भाडा: रु. २',-140,50,50,'#7A1F1F',{stroke:0,f:'Mukta'});
 txt('मिति: २०६१/०५/१२',120,120,46,P.ink,{stroke:0,f:'Mukta'});
 if(hl>0){X.save();X.globalAlpha=hl;X.beginPath();X.ellipse(120,120,190,52,0,0,PI*2*hl);X.strokeStyle=NB.red;X.lineWidth=9;X.stroke();X.restore()}
 X.restore();
 X.save();X.translate(x,y);X.rotate(-0.06);ell(-300*s,150*s,60*s,38*s,NB.skin,6);ell(-260*s,190*s,60*s,34*s,NB.skin,6);X.restore()}
function spot(cx,cy,r,dark=0.92){let g=X.createRadialGradient(cx,cy,r*0.35,cx,cy,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(2,3,8,${dark})`);X.fillStyle=g;X.fillRect(0,0,W,H)}

// ---------- new props for भाग २ ----------
function bLantern(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s,s);let red=o.red||0;
 let flameCol=`rgb(${lerp(255,255,red)},${lerp(231,60,red)},${lerp(163,50,red)})`;
 let flick=0.8+0.2*Math.sin(t*23)*Math.sin(t*9);
 X.save();X.globalAlpha=(o.lit??1)*0.4*flick;circ(0,-70,150+red*40,red>0.3?'#FF4D4D':NB.glow,0);X.restore();
 rr(-70,-10,140,90,10,'#7A5A2A',6);ell(0,-10,70,16,'#5E431E',4);
 X.beginPath();X.moveTo(-54,-10);X.lineTo(54,-10);X.lineTo(40,-150);X.lineTo(-40,-150);X.closePath();fs('#C9A24A',5);
 for(let i=-2;i<=2;i++)line(i*16,-16,i*12,-146,'#8A6A2E',3);
 X.beginPath();X.ellipse(0,-150,40,14,0,0,PI*2);fs('#8A6A2E',5);
 line(-50,-158,0,-210,'#5E431E',8);line(50,-158,0,-210,'#5E431E',8);circ(0,-212,10,'#5E431E',4);
 if((o.lit??1)>0){X.save();X.globalAlpha=0.9*flick;X.beginPath();X.moveTo(0,-70);X.quadraticCurveTo(22,-110,0,-150+red*10);X.quadraticCurveTo(-22,-110,0,-70);fs(flameCol,0);X.restore()}
 X.restore()}
function bNote(x,y,s,t,o={}){X.save();X.translate(x,y);X.rotate(-0.04);X.scale(s,s);let a=o.alpha??1;X.globalAlpha=a;
 rr(-260,-150,520,300,8,'#F2ECD8',5);
 for(let i=0;i<5;i++)line(-220,-90+i*44,220,-90+i*44,'rgba(120,100,70,0.25)',3);
 txt(o.l1||'',0,-70,46,'#3A2A12',{stroke:0,f:'Mukta'});
 txt(o.l2||'',0,-10,46,'#3A2A12',{stroke:0,f:'Mukta'});
 txt(o.l3||'',0,50,46,'#3A2A12',{stroke:0,f:'Mukta'});
 X.restore()}
function bTruckPass(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);
 rr(-260,-260,520,260,22,'#0A0A0E',4);rr(-260,-340,300,90,14,'#0B0B10',4);
 X.save();X.globalAlpha=0.5;rr(-250,-330,280,70,10,'#1B1C22',0);X.restore();
 [[-170],[170]].forEach(([wx])=>{circ(wx,10,56,'#050506',4)});
 X.save();X.globalAlpha=0.5+0.2*Math.sin(t*30);circ(240,-120,10,'#6B1515',3);X.restore();
 X.restore()}

// ---------- scenes ----------
function c0(t){ // hook: recap of the shaking basket
 grad('#05060B','#14080B');bFog(t,900,1700,0.16,10,13);
 let k=ss(0,2,t);bBasket(540,1500,1.1,t,{shake:0.5+0.3*Math.sin(t*5),glow:0.6+0.3*Math.sin(t*4)});
 spot(540,1450,560,0.9);
 X.save();X.globalAlpha=ss(0.2,0.8,t);bTitle(330,0.82);X.restore();
 sub('[whispers] टोकरी आफैँ हल्लियो… भित्र के थियो?',0.4,6.5,t,1700,54,DARKSUB,LIGHTTXT);
 txt('कथाबस्तु',540,190,60,P.mari,{stroke:12});bFrame('भाग २')}
function c1(t){ // Vikas trembling lifts the red cloth
 bInterior(t,0.8,{who:{k:2,side:-1,fn:p=>bBasket(p.x,p.y-90*p.f,p.f*1.0,t,{shake:0.3})}});
 X.save();shake(t,1.5*Math.sin(t*6));bConductor(620,1750,1.35,t,{mood:'scared',shake:true});X.restore();
 let p=ss(2.0,4.5,t);X.save();X.globalAlpha=0.3+0.5*p;bBasket(540,1480,1.3,t,{shake:0.4,glow:0.2*p});X.restore();
 sub('विकासले काँप्दै रातो कपडा उचाल्यो।',0.3,7.5,t,330,54,DARKSUB,LIGHTTXT);
 bFrame('भाग २')}
function c2(t){ // lantern lights itself; note found
 bInterior(t,0.55,{who:{k:2,side:-1,fn:p=>{}}});
 let lit=ss(2.0,3.0,t);
 X.save();X.translate(540,1480);X.scale(1.4,1.4);bLantern(0,0,1,t,{lit,red:0});X.restore();
 X.save();X.globalAlpha=ss(5.5,6.3,t);bNote(540,1680,0.85,t,{});X.restore();
 bConductor(820,1800,1.25,t,{mood:'shock',talk:t>4.3&&t<8.8,shake:t<2});
 sub('भित्र थियो पुरानो पित्तलको लालटिन — जुन आफैँ बल्यो!',0.3,4.1,t,330,52,DARKSUB,LIGHTTXT);
 bubble('दाइ! लालटिन आफैँ बल्यो! अनि यहाँ एउटा चिट्ठी छ।',560,560,840,1250,4.2,8.8,t,'विकास');
 bFrame('भाग २')}
function c3(t){ // the note's whispered warning (ghostly voice)
 grad('#0A0B14','#050609');bFog(t,500,1200,0.2,8,17);
 let p=ss(0.1,0.7,t);X.save();X.translate(540,1000);X.scale(lerp(0.8,1.05,p),lerp(0.8,1.05,p));
 bNote(0,0,1,t,{l1:'मोडमा बिस्तारै,',l2:'कालीखोलामा रोक्नु।',alpha:1});X.restore();
 X.save();X.globalAlpha=0.5+0.3*Math.sin(t*5);circ(540,1000,330,'rgba(220,230,255,0.08)',0);X.restore();
 sub('[whispers] मोडमा बिस्तारै, कालीखोलामा रोक्नु।',0.3,7.2,t,1500,54,DARKSUB,LIGHTTXT);
 bFrame('भाग २')}
function c4(t){ // driver laughs it off, bus speeds up
 bDriverBack(300,1500,1.0,t);bMirror(300,250,t,'calm');
 bRoad(t*1.6);X.save();X.globalAlpha=0.0;X.restore();
 let k=ss(4.0,9,t);X.save();X.globalAlpha=0.9;X.translate(820,1750);X.scale(1.15,1.15);bConductor(0,0,1,t,{mood:'scared',talk:false});X.restore();
 bubble('[laughs] भूतको चिट्ठी? हामीलाई ढिला भइसक्यो!',540,560,330,1320,0.3,4.3,t,'ड्राइभर दाइ');
 sub('बस झन् कुद्यो। अगाडि थियो खतरनाक घुम्ती।',4.4,9,t,330,54,DARKSUB,LIGHTTXT);
 bFrame('भाग २')}
function c5(t){ // lantern flame turns red, Vikas shouts
 bInterior(t,0.6);
 let red=ss(0.2,1.2,t);
 X.save();X.translate(540,1480);X.scale(1.3,1.3);bLantern(0,0,1,t,{lit:1,red});X.restore();
 bConductor(820,1800,1.25,t,{mood:'scared',talk:t>3.0&&t<6.8,shake:t>3});
 sub('अचानक लालटिनको ज्वाला रातो भयो।',0.3,2.9,t,330,56,DARKSUB,LIGHTTXT);
 bubble('[shouting] बिस्तारै दाइ! बिस्तारै!',700,1480,560,1330,3.0,6.8,t,'विकास');
 bFrame('भाग २')}
function c6(t){ // driver brakes, headlight-less truck roars past
 let brake=t>0.4;X.save();if(brake&&t<2.2)shake(t,5);
 bRoad(t*0.9);
 X.restore();
 bBusFront(540,lerp(1600,1500,ss(0.4,1.2,t)),1.1,t);
 if(t>1.4&&t<3.4){let k=ss(1.4,2.4,t);let x=lerp(1500,-400,k);bTruckPass(x,1250,1.6,t)}
 X.save();X.globalAlpha=ss(0.2,0.6,t)*(1-ss(1.0,1.4,t));circ(540,1850,300,'#FF2222',0);X.globalAlpha*=0.25;X.restore();
 sub('ड्राइभरले ब्रेक थिच्यो… अनि बत्तीबिनाको ट्रक सर्लक्क पार भयो।',0.3,4.3,t,330,50,DARKSUB,LIGHTTXT);
 bubble('[breathless] एक सेकेन्ड ढिलो भएको भए…',540,560,330,1320,4.4,9,t,'ड्राइभर दाइ');
 bFrame('भाग २')}
function c7(t){ // mirror reveals aama again; cliffhanger
 bInterior(t,0.5,{who:{k:2,side:-1,fn:p=>bAama(p.x,p.y-20*p.f,p.f*1.15,t,{seated:true,talk:t>3.0&&t<6.4})}});
 bConductor(820,1800,1.25,t,{mood:'shock'});
 let wide=ss(0.3,1.2,t);
 bMirror(300,250,t,wide>0.5?'wide':'calm');
 sub('ऐनामा हेर्दा… आमा फेरि आफ्नै सिटमा बसिरहेकी थिइन्।',0.3,2.9,t,330,52,DARKSUB,LIGHTTXT);
 bubble('[softly] कालीखोला आयो, बाबु।',540,1560,300,1080,3.0,6.4,t,'आमा');
 if(t>6.6){let p=ss(6.6,7.1,t);X.save();X.globalAlpha=p;sub('उनी भूत हुन् कि रक्षक?',6.6,10,t,1680,50,'#2A0A0E','#FFD9D9');X.restore()}
 if(t>7.6){let p=ss(7.6,8.1,t);X.save();X.translate(540,700);X.scale(p,p);rr(-460,-150,920,300,30,'#7A1218',8);
  txt('भाग ३ चाँडै…',0,-45,86,'#FFF',{stroke:0,f:'Mukta'});txt('फलो गर्न नबिर्सनुहोस्!',0,60,54,P.mari,{stroke:0,f:'Mukta'});X.restore()}
 txt('कथाबस्तु',540,190,60,P.mari,{stroke:12});bFrame('भाग २')}
const DUR=[7,8,9,8,9,8,9,10],FN=[c0,c1,c2,c3,c4,c5,c6,c7];
