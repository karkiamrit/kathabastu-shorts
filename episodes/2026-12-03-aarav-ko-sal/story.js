// Kathabastu — आरवको न्यानो सल (Aarav's Warm Shawl) — folk-art style, heartfelt drama
// Original characters: आरव (small boy who walks to school), सुनिल (friend, van),
// आमा (his mother, a tailor who sews for others), पसले दाइ (shopkeeper, simple silhouette).
const SKY1='#BFE0F2',SKY2='#EAF6FB',VANC='#E8554B',VANC2='#C7362E',ROAD='#8B8B93',ROAD2='#6E6E78',
 WARM1='#3A2A1E',WARM2='#6B4226',LAMP='#F6C667',SHAWLR='#B23A3A',SHAWLR2='#8C2A2A',WALLW='#E7D9BE';

// ---------- small props ----------
function tin(x,y,s,fill=0.5,o={}){X.save();X.translate(x,y);X.scale(s,s);
 rr(-40,-70,80,70,10,'#8C8477',5);ell(0,-70,40,12,'#B9B2A3',5);
 if(fill>0){X.save();X.beginPath();X.rect(-34,-10-50*fill,68,50*fill);X.clip();for(let i=0;i<Math.ceil(10*fill);i++){let cx=-24+((i*13)%48),cy=-14-((i*7)%Math.max(1,46*fill));circ(cx,cy,7,i%2?'#E8C75A':'#D4A72C',2)}X.restore()}
 X.restore()}
function van(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);
 rr(-170,-220,340,180,22,VANC,6);rr(-170,-100,340,40,0,VANC2,0);
 circ(-110,-20,34,'#2B1B12',5);circ(-110,-20,14,'#777',0);circ(110,-20,34,'#2B1B12',5);circ(110,-20,14,'#777',0);
 rr(-140,-195,150,95,12,'#BFE6F2',5);
 // Sunil's head peeking in the window
 X.save();X.beginPath();X.rect(-140,-195,150,95);X.clip();
 circ(-70,-150,42,'#D9A15B');X.beginPath();X.arc(-70,-156,44,PI*1.0,PI*2.0);X.closePath();fs('#2B1B12',0);
 circ(-85,-150,6,'#2B1B12',0);circ(-58,-150,6,'#2B1B12',0);
 if(o.talk){ell(-70,-128,10,6+Math.abs(Math.sin(X.getLineDash?0:0))*0,'#7A1F1F',0)}
 X.restore();
 rr(-172,-230,60,14,6,'#fff',3);X.restore()}
function shawlStack(x,y,s){X.save();X.translate(x,y);X.scale(s,s);
 [[0,SHAWLR],[18,'#D9A15B'],[36,'#1F3A93']].forEach(([dy,c],i)=>{rr(-60,dy-20,120,34,10,c,5);for(let k=0;k<4;k++)line(-50+k*34,dy-14,-50+k*34,dy+8,'rgba(255,255,255,0.35)',4)});
 X.restore()}
function hangingShawls(x,y,s){X.save();X.translate(x,y);X.scale(s,s);
 line(-90,-120,90,-120,P.ink,6);
 [[-70,SHAWLR2],[-20,'#1F3A93'],[30,'#2E6B3A'],[75,SHAWLR]].forEach(([dx,c])=>{poly([dx-26,-118,dx+26,-118,dx+32,-10,dx-32,-10],c,5);for(let k=0;k<3;k++)line(dx-18+k*18,-100,dx-18+k*18,-30,'rgba(255,255,255,0.3)',3)});
 X.restore()}
function keeper(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s,s);
 rr(-90,-10,180,40,8,'#6B3E1F',5); // counter
 circ(0,-170,46,'#C98A4B'); // head
 rr(-40,-150,80,120,10,'#8C6A3A',5); // body behind counter
 circ(-16,-178,6,P.ink,0);circ(16,-178,6,P.ink,0);
 X.beginPath();X.arc(0,-150,16,0.1*PI,0.9*PI);ol(4);X.stroke();
 poly([-50,-205,50,-205,38,-230,-38,-230],'#fff',4); // topi-like cap
 X.restore()}

// ---------- backgrounds ----------
function winterStreet(t,h=H){grad(SKY1,SKY2,0,h*0.62);
 X.save();X.globalAlpha=0.55;cloud(220,h*0.12,1.1);cloud(760,h*0.08,0.8);X.restore();
 range(h*0.42,'#A9C6D6',[[160,h*0.16,260],[560,h*0.2,340],[940,h*0.14,240]]);
 house(70,h*0.56,230,260);house(760,h*0.56,250,270);
 X.beginPath();X.moveTo(-20,h*0.56);X.lineTo(W+20,h*0.56);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(ROAD,6);
 for(let i=0;i<6;i++){let yy=h*0.6+i*((h-h*0.6)/6);line(-20,yy,W+20,yy,ROAD2,8)}
 X.save();X.globalAlpha=0.5+0.2*Math.sin(t*2);for(let i=0;i<3;i++){X.beginPath();X.ellipse(300+i*260,h*0.2,26,16,0,0,PI*2);fs('#fff',0)}X.restore()}
function homeNight(t,h=H){grad(WARM1,WARM2,0,h);
 rr(60,h*0.18,W-120,h*0.62,18,WALLW,6);
 rr(120,h*0.22,170,220,10,'#3A2A1E',5);for(let i=1;i<4;i++)line(120+i*42,h*0.22+10,120+i*42,h*0.22+210,'#2B1B12',3); // window, dark outside
 circ(810,h*0.28,70,LAMP,0);X.save();X.globalAlpha=0.35;circ(810,h*0.28,120,LAMP,0);X.restore();
 X.beginPath();X.moveTo(-20,h*0.78);X.lineTo(W+20,h*0.78);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#2B1E14',6)}
function shopFront(t,h=H){grad('#E8B870','#F6D79A',0,h*0.6);
 rr(40,h*0.2,W-80,h*0.5,16,'#C97B3A',6);rr(70,h*0.26,W-140,h*0.3,10,'#A4432B',5);
 hangingShawls(540,h*0.4,1.0);shawlStack(230,h*0.62,0.9);
 X.beginPath();X.moveTo(-20,h*0.76);X.lineTo(W+20,h*0.76);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#8B5A2B',6)}

// ---------- scenes ----------
function c0(t){ // cover + hook
 winterStreet(t);
 boy(330,1700,1.05,t,{ph:t*4,run:0.5,bag:P.wood,mood:'calm',shirt:'#6B4226'});
 van(820,1620,0.95,t,{talk:t>1});
 let p=ss(0.2,0.6,t);X.save();X.translate(540,740);X.scale(p,p);X.rotate(-0.02);rr(-470,-150,940,300,30,'#FBEFD5',9);
 txt('किन आरव जाडोमा पनि',0,-50,66,'#1F3A93',{stroke:0,f:'Mukta'});txt('हिँडेर स्कुल जान्छ?',0,58,72,'#9E1B32',{stroke:0,f:'Mukta'});X.restore();
 txt('कथाबस्तु',540,180,70,'#F6B93B',{stroke:14});border();
}
function c1(t){ // Sunil teases, Aarav answers
 winterStreet(t);
 van(760,1560,1.0,t,{talk:t<3.3});
 boy(300,1680,1.05,t,{ph:0,mood:t>3.4?'happy':'calm',bag:P.wood});
 bubble('भ्यान छ, किन सधैं हिँड्छस् साथी?',760,1260,700,1480,0.3,3.3,t,'सुनिल',48);
 bubble('ठिकै छ, मलाई हिँड्न मन पर्छ!',300,1300,330,1560,3.5,6.5,t,'आरव',48);
 border()}
function c2(t){ // secret: coin saving
 homeNight(t);
 boy(540,1680,1.1,t,{mood:'happy',bag:0});
 let k=ss(2.2,2.6,t);
 tin(760,1700,1.0+0.05*Math.sin(t*6)*(t>2.2?1:0),0.55+0.25*k);
 if(t>2.3&&t<2.9){X.save();X.translate(680-60*ss(2.3,2.6,t),1560+200*ss(2.3,2.9,t));circ(0,0,10,'#D4A72C');X.restore()}
 sub('त्यो हाँसोभित्र एउटा सानो रहस्य थियो।',0.3,3.0,t,300,54);
 sub('हरेक दिन बचेको बीस रुपैयाँ ऊ भाँडोमा लुकाउँथ्यो।',3.2,6.5,t,300,52);
 border()}
function c3(t){ // mother sewing, wishes for a shawl
 homeNight(t);
 let armT=t*4;
 rr(210,1660,260,18,4,'#4A4A52',4); // sewing table edge hint
 woman(330,1750,1.1,{arm:0.95+Math.sin(armT)*0.12,col:'#6B2E3A',pallu:'#9E6B2E'});
 shawlStack(810,1700,0.7);
 sub('राति आमा अरूका लागि न्यानो सल सिउँदै थिइन्।',0.3,3.4,t,300,52);
 bubble('काश, मसँग पनि यस्तै सल हुन्थ्यो।',330,1380,420,1560,3.6,6.4,t,'आमा',48);
 border()}
function c4(t){ // Aarav overhears through the door, determined
 homeNight(t);
 rr(850,1440,80,320,8,'#2B1E14',5); // door sliver, far right, ajar
 line(930,1440,930,1760,LAMP,4);
 boy(540,1760,1.15,t,{mood:t>1.0?'firm':'calm',bag:0,back:false});
 sub('ढोकामुनिबाट सुन्दै आरवको आँखा टल्क्यो।',0.3,2.8,t,300,54);
 border()}
function c5(t){ // tin fills, runs to shop; buys shawl
 let half=t<3.0;
 if(half){homeNight(t);tin(540,1700,1.3,1.0);boy(300,1760,1.0,t,{mood:'happy',bag:0})}
 else{shopFront(t);let k=ss(3.0,5.6,t);boy(lerp(200,460,k),1700,1.0,t,{ph:t*6,run:half?0:0.8,mood:'happy',bag:0});keeper(780,1740,1.0)}
 sub('भाँडो भरियो — ऊ दौडँदै पसलतिर गयो।',0.3,3.0,t,300,54);
 bubble('दाइ, यो सल मेरी आमाको लागि हो!',460,1300,620,1560,3.2,6.0,t,'आरव',46);
 border()}
function c6(t){ // evening reveal
 homeNight(t);
 woman(760,1760,1.1,{arm:-0.3,col:'#6B2E3A',pallu:'#9E6B2E'});
 let k=ss(0,2.2,t);
 boy(lerp(220,480,k),1760,1.0,t,{mood:'calm',bag:0});
 if(t>2.3){X.save();X.translate(560,1620);let s=lerp(0.6,1,ss(2.3,2.7,t));X.scale(s,s);rr(-70,-30,140,60,10,SHAWLR,5);X.restore()}
 sub('साँझ आमा थाकेर बसिरहेकी थिइन्।',0.3,2.2,t,300,52);
 bubble('आमा... यो तपाईंको लागि।',480,1320,530,1560,2.4,4.8,t,'आरव',46);
 border()}
function c7(t){ // mother's emotional reaction + Aarav's happy answer
 homeNight(t);
 woman(760,1740,1.15,{arm:0,col:'#6B2E3A',pallu:'#9E6B2E',angry:false});
 boy(380,1760,1.05,t,{mood:'happy',bag:0});
 if(t>0){X.save();X.translate(760,1480);let s=lerp(0.7,1,ss(0,0.4,t));X.scale(s,s);rr(-70,-30,140,60,10,SHAWLR,5);X.restore()}
 bubble('बाबु, तैंले यसैको लागि हिँडेको थिइस्?',600,1260,700,1540,0.3,4.0,t,'आमा',42);
 bubble('हो आमा, चिसो नहोस् भनेर!',380,1320,430,1560,4.2,6.8,t,'आरव',46);
 border()}
function c8(t){ // warm ending + moral + CTA
 homeNight(t);
 woman(640,1740,1.0,{arm:0.1,col:'#6B2E3A',pallu:'#9E6B2E'});
 boy(400,1760,0.95,t,{mood:'happy',bag:0});
 sub('ठूलो माया साना त्यागबाटै देखिन्छ।',0.3,3.0,t,300,54);
 if(t>3.2){let p=ss(3.2,3.6,t);X.save();X.translate(540,1340);X.scale(p,p);rr(-470,-150,940,300,30,'#9E1B32',9);
  txt('आफ्ना आमाका लागि के गर्नुहुन्छ?',0,-50,52,'#fff',{stroke:0,f:'Mukta'});txt('कमेन्टमा लेख्नुहोस्!',0,52,62,'#F6B93B',{stroke:0,f:'Mukta'});X.restore()}
 border()}
const DUR=[6,8,8,7,9,10,8,9,9],FN=[c0,c1,c2,c3,c4,c5,c6,c7,c8];
