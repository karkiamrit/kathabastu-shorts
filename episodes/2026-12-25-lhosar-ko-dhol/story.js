// Kathabastu — अनिता ढोल बोक्न किन डराइन्? (Why was Anita afraid to carry the drum?)
// Festival / cultural story, folk-art style, reverent. Original characters:
// अनिता (city-raised girl, pink dress, braid), हजुरआमा (grandmother), लक्ष्मण (village boy, teasing then cheering).
// Set during a hill-village New Year festival (generic Himalayan community new-year celebration,
// original village, no real named place/person); warm, all-ages, no twist-horror.
const DRESS='#C2457A',DRESS2='#F2C9D9',GCOL='#6B3FA0',GPALLU='#F6B93B',
 WOODD='#7A4A24',WOODD2='#5C3317',LACE='#E9DDB7',RIVER='#4FA6C9',RIVERL='#CFE9F2';

// ---------- new characters ----------
function girl(x,y,s,o={}){let ph=o.ph||0,run=o.run??0,dress=o.dress||DRESS,dress2=o.dress2||DRESS2;
 X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);if(o.rot)X.rotate(o.rot);
 let a=Math.sin(ph)*0.6*run,a2=-a,LL=155;
 let foot=(hx,an)=>[hx+Math.sin(an)*LL,-145+Math.cos(an)*LL];
 let f1=foot(-14,a),f2=foot(14,a2);
 [[-14,f1],[14,f2]].forEach(([hx,f])=>{limb(hx,-145,f[0],f[1],P.skin,20);ell(f[0]+6,f[1]-4,20,10,'#7A1F1F',4)});
 poly([-62,-325,62,-325,98,-150,-98,-150],dress,6);
 poly([-62,-325,-22,-325,8,-225,-48,-225],dress2,0);
 let up=o.arms==='up',sw=Math.sin(ph)*0.6*run;
 let hand=(sx,an)=>up?[sx*2,-425]:[sx+Math.sin(an)*95,-285+Math.cos(an)*95];
 let h1=hand(-42,-sw-0.2),h2=hand(42,sw+0.2);
 if(o.hold)h2=[72,-290];
 limb(-42,-285,h1[0],h1[1],P.skin,16);limb(42,-285,h2[0],h2[1],P.skin,16);
 rr(-46,-330,92,108,28,dress);
 circ(0,-370,54,P.skin);
 X.beginPath();X.moveTo(42,-404);X.quadraticCurveTo(74,-344,58,-254);X.quadraticCurveTo(48,-196,62,-158);ol(15);X.strokeStyle='#2B1B12';X.stroke();
 circ(60,-163,13,o.ribbon||P.red,3);
 X.beginPath();X.arc(0,-388,58,PI*0.95,PI*2.05);X.closePath();fs('#2B1B12',0);
 circ(-18,-368,7,P.ink,0);circ(20,-368,7,P.ink,0);circ(-34,-348,8,'#E07A5F',0);circ(34,-348,8,'#E07A5F',0);
 let m=o.mood||'calm';
 if(m==='happy'){X.beginPath();X.arc(0,-348,18,0.15*PI,0.85*PI);ol(5);X.stroke()}
 else if(m==='scared'||m==='panicked'){ell(0,-341,11,15,'#7A1F1F',4);line(-30,-384,-10,-378,P.ink,5);line(30,-384,10,-378,P.ink,5)}
 else if(m==='ashamed'){line(-28,-388,-8,-382,P.ink,5);line(28,-388,8,-382,P.ink,5);X.beginPath();X.arc(0,-331,14,1.1*PI,1.9*PI);ol(5);X.stroke()}
 else if(m==='shout'){ell(0,-341,13,17,'#7A1F1F',4)}
 X.restore();
 return {h2:[x+(o.flip?-1:1)*h2[0]*s,y+h2[1]*s]}}

function grandma(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s,s);
 let talk=o.talk?Math.abs(Math.sin((o.t||0)*9))*8+2:0;
 limb(-20,-55,-24,5,'#D8C9A3',16);limb(20,-55,24,5,'#D8C9A3',16);ell(-24,8,22,10,'#3A2A1A',4);ell(26,8,22,10,'#3A2A1A',4);
 poly([-70,-325,70,-325,100,5,-100,5],o.col||GCOL,6);
 poly([-70,-325,-30,-325,60,-115,38,-85],o.pallu||GPALLU,5);
 let ha=o.arm??0,hx=55+Math.sin(ha)*90,hy=-295-Math.cos(ha)*90;
 if(o.hold)[hx,hy]=[70,-250];
 limb(-50,-285,-75,-175,'#D8C9A3',16);limb(50,-285,hx,hy,'#D8C9A3',16);
 circ(0,-360,52,'#D8C9A3');
 X.beginPath();X.arc(0,-387,70,PI*0.85,PI*2.15);X.closePath();fs('#ECEAE4',6);
 circ(-16,-358,6,P.ink,0);circ(18,-358,6,P.ink,0);
 if(talk)ell(0,-334,9,talk,'#7A1F1F',3);else{X.beginPath();X.arc(0,-338,13,0.2*PI,0.8*PI);ol(4);X.stroke()}
 X.strokeStyle='rgba(43,27,18,0.4)';X.lineWidth=2;line(-30,-366,-20,-362,'rgba(43,27,18,0.4)',2);line(30,-366,20,-362,'rgba(43,27,18,0.4)',2);
 X.restore();
 return {hx:x+hx*s,hy:y+hy*s}}

function dhol(x,y,s,rot,o={}){X.save();X.translate(x,y);X.rotate(rot+(o.shake?Math.sin((o.t||0)*30)*0.05:0));X.scale(s,s);
 rr(-108,-58,216,116,28,o.col||WOODD,6);
 ell(-108,0,22,58,WOODD2,5);ell(108,0,20,52,WOODD2,5);
 X.strokeStyle=LACE;X.lineWidth=4;for(let i=0;i<8;i++){let xx=-92+i*26;X.beginPath();X.moveTo(xx,-52);X.lineTo(xx+13,0);X.lineTo(xx,52);X.stroke()}
 if(o.cracked){X.strokeStyle='#2B1B12';X.lineWidth=5;X.beginPath();X.moveTo(-38,-48);X.lineTo(-8,-4);X.lineTo(-52,38);X.stroke();
  if(o.wet){for(let i=0;i<4;i++){X.save();X.globalAlpha=0.7;circ(-26+i*13,8+i*7,5,RIVERL,0);X.restore()}}}
 X.restore()}

// ---------- backgrounds ----------
function hillVillage(t,h=H,festive=false){grad('#BFE6F2',festive?'#FFF6DE':'#EAF8EA',0,h*0.5);
 X.save();X.globalAlpha=0.6;cloud(240,h*0.09,1.0);cloud(820,h*0.07,0.75);X.restore();
 sun(900,h*0.12,78,t*0.08);
 range(h*0.36,'#8FBE86',[[150,h*0.14,250],[560,h*0.18,330],[940,h*0.12,210]]);
 terraces(h*0.45,4,70,['#6FAE4A','#2E6B3A','#8FBE86','#6FAE4A']);
 if(festive)flags(60,h*0.18,1020,h*0.14,8,t,65);
 house(40,h*0.58,210,230);
 if(festive)confetti(t,0.2,40,13);
 X.beginPath();X.moveTo(-20,h*0.58);X.lineTo(W+20,h*0.58);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#6FAE4A',6)}

function streamScene(t,h=H){grad('#BFE6F2','#EAF8EA',0,h*0.46);
 X.save();X.globalAlpha=0.55;cloud(760,h*0.08,0.7);X.restore();
 range(h*0.32,'#8FBE86',[[150,h*0.12,230],[560,h*0.16,300],[940,h*0.1,200]]);
 X.beginPath();X.moveTo(-20,h*0.5);X.lineTo(W+20,h*0.5);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#8FBE86',6);
 X.save();X.beginPath();X.moveTo(-20,h*0.64);X.quadraticCurveTo(420,h*0.56,1100,h*0.7);X.lineTo(1100,h*0.86);X.quadraticCurveTo(420,h*0.72,-20,h*0.8);X.closePath();X.clip();
 X.fillStyle=RIVER;X.fillRect(0,0,W,H);
 for(let i=0;i<14;i++){let k=((i/14)+t*0.22)%1;X.save();X.globalAlpha=0.55;circ(lerp(-20,1100,k),lerp(h*0.64,h*0.7,k)+Math.sin(k*22+t*2)*8,7,RIVERL,0);X.restore()}
 X.restore();
 for(let i=0;i<8;i++)rr(260+i*68,h*0.58,54,h*0.14,5,'#9C7A3A',4);
 X.strokeStyle=WOODD2;X.lineWidth=9;X.beginPath();X.moveTo(230,h*0.47);X.quadraticCurveTo(550,h*0.4,870,h*0.47);X.stroke();
 X.beginPath();X.moveTo(230,h*0.77);X.quadraticCurveTo(550,h*0.7,870,h*0.77);X.stroke()}

function squareScene(t,h=H){grad('#BFE6F2','#FFF6DE',0,h*0.5);
 X.save();X.globalAlpha=0.6;cloud(220,h*0.08,0.9);X.restore();
 range(h*0.36,'#8FBE86',[[150,h*0.14,250],[560,h*0.18,330],[940,h*0.12,210]]);
 terraces(h*0.45,3,80,['#6FAE4A','#F6B93B','#8FBE86']);
 flags(40,h*0.2,1040,h*0.15,9,t,70);
 confetti(t,0.1,55,17);
 X.beginPath();X.moveTo(-20,h*0.58);X.lineTo(W+20,h*0.58);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#F6B93B',6)}

function kidsCluster(t,mock){
 boy(840,1760,0.75,{ph:t*4,run:mock?0.35:0,mood:mock?'shout':'happy',shirt:'#2E6B3A',shorts:'#1F3A93'});
 girl(950,1770,0.7,{ph:t*4,run:mock?0.3:0,mood:mock?'shout':'happy',dress:'#F28C28',dress2:'#FBEFD5'})}

// ---------- scenes ----------
function c0(t){ // hook: Anita hiding, mocked
 hillVillage(t);
 girl(380,1800,1.05,{mood:'ashamed'});
 kidsCluster(t,true);
 let p=ss(0.2,0.6,t);X.save();X.translate(540,620);X.scale(p,p);X.rotate(-0.02);rr(-470,-170,940,320,30,'#FBEFD5',9);
 txt('आफ्नै गाउँमा अनिता',0,-70,58,'#1F3A93',{stroke:0,f:'Mukta'});txt('किन लुक्नुपर्यो?',0,30,60,'#9E1B32',{stroke:0,f:'Mukta'});X.restore();
 sub('आफ्नै गाउँमा अनिता किन लुक्नुपर्यो?',0.2,2.3,t,1080,52);
 bubble('[laughing] ऊ त ढोल बजाउन पनि जान्दिनन्!',600,1560,900,1700,2.5,6.8,t,'साथीहरू',44);
 txt('कथाबस्तु',540,180,62,'#F6B93B',{stroke:14});border()}

function c1(t){ // grandma gives the sacred drum
 hillVillage(t);
 let gp=grandma(760,1810,1.1,{hold:true,talk:t>3.5&&t<7.0,t,pallu:GPALLU});
 girl(440,1800,1.0,{mood:t>7.0?'scared':'ashamed'});
 dhol(gp.hx,gp.hy,0.62,0.15,{});
 sub('हजुरआमाले अनितालाई पवित्र ढोल दिइन्।',0.3,3.3,t,1120,50);
 bubble('[warm] बाबु, यो ढोल रङ्गशालासम्म पुर्‍याइदेऊ।',600,1120,760,1420,3.5,7.0,t,'हजुरआमा',44);
 bubble('[nervous] तर मलाई त नाच्न आउँदैन, हजुरआमा।',440,1130,440,1400,7.2,10.6,t,'अनिता',44);
 border()}

function c2(t){ // bridge crossing, teasing, drum slips into water
 streamScene(t);
 if(t<6.6){let k=ss(0.3,5.0,t);let gx=lerp(260,600,k);
  girl(gx,1660,0.85,{ph:t*5,run:0.5,mood:'scared',hold:true});
  dhol(gx+70,1680,0.5,0.2+Math.sin(t*3)*0.06,{t});
  boy(920,1560,0.7,{ph:t*4,run:0.3,mood:'shout',shirt:'#2E6B3A',shorts:'#1F3A93'});
 } else {
  girl(600,1670,0.85,{mood:'panicked'});
  dhol(640,1760,0.46,0.6,{t,cracked:true,wet:true});
  boy(920,1560,0.7,{ph:0,mood:'shout',shirt:'#2E6B3A',shorts:'#1F3A93'})
 }
 sub('काठको पुल तरिरहँदा साथीहरूले फेरि जिस्क्याए।',0.3,3.1,t,1060,48);
 bubble('[teasing] सहरैकी छोरी, लडिहाल्छे है!',600,1300,920,1500,3.3,6.4,t,'लक्ष्मण',42);
 sub('झस्किँदा ढोल हातबाट चिप्लियो — छप्प!',6.6,9.6,t,1060,48);
 border()}

function c3(t){ // hiding, tension
 squareScene(t);
 girl(420,1790,1.0,{mood:'panicked'});
 dhol(640,1830,0.5,0.1,{cracked:true});
 bubble('[panicked] ढोल चर्कियो! अब के गर्ने?',420,1130,420,1420,0.3,3.1,t,'अनिता',44);
 sub('टाढा बाजा बज्न थाल्यो — जुलुस सुरु हुनै लाग्यो।',3.3,6.6,t,1080,48);
 border()}

function c4(t){ // confession + grandma's reveal
 hillVillage(t);
 grandma(760,1810,1.1,{talk:t>3.6&&t<7.8,t});
 grandma(760,1810,1.1,{talk:t>8.0&&t<11.4,t});
 girl(430,1800,1.0,{mood:'ashamed'});
 dhol(560,1870,0.44,0.1,{cracked:true});
 bubble('[ashamed] हजुरआमा... मैले ढोल बिगारें।',430,1140,430,1420,0.3,3.4,t,'अनिता',44);
 bubble('[gentle] म पनि नयाँ बुहारी हुँदा उस्तै डराएकी थिएँ।',600,1130,760,1440,3.6,7.8,t,'हजुरआमा',42);
 bubble('[smiling] यो ढोल पनि पहिले एकपटक चर्केकै थियो।',600,1130,760,1440,8.0,11.4,t,'हजुरआमा',42);
 border()}

function c5(t){ // fixing the drum together
 hillVillage(t);
 grandma(700,1820,1.0,{hold:true,arm:0.4,t});
 girl(440,1800,0.98,{mood:'calm',arms:t<3?undefined:'up'});
 dhol(600,1840,0.56,0.0,{cracked:true});
 X.save();X.globalAlpha=ss(2.2,2.8,t);line(560,1800,640,1870,LACE,6);X.restore();
 sub('दुवैले मिलेर डोरी कसे, ढोल फेरि कस्सियो।',0.3,3.6,t,1080,48);
 bubble('[excited] सुन्नुस् त, आवाज फर्कियो!',440,1130,440,1400,3.8,6.6,t,'अनिता',44);
 border()}

function c6(t){ // arriving at the square, joining the dance
 squareScene(t);
 kidsCluster(t,false);
 grandma(840,1830,1.0,{arm:0.3,t});
 girl(540,1810,1.02,{mood:t>3?'happy':'scared',ph:t*2,arms:t>4?'up':undefined});
 dhol(300,1860,0.5,-0.1,{});
 sub('अनिता जुलुसमा पुगिन्, हात काँपिरहेका थिए।',0.3,3.1,t,1060,48);
 bubble('[softly] पाइला नमिलोस्, मनले नाच् बाबु।',600,1150,840,1440,3.3,6.8,t,'हजुरआमा',42);
 border()}

function c7(t){ // whole village dances + CTA
 squareScene(t);
 girl(360,1800,1.0,{mood:'happy',ph:t*3,arms:'up'});
 boy(560,1800,0.95,{ph:t*3,mood:'happy',shirt:'#2E6B3A',shorts:'#1F3A93'});
 grandma(780,1810,0.95,{arm:0.5,t});
 sub('ढोलको तालमा सारा गाउँ एकै लयमा नाच्यो।',0.3,3.4,t,1060,50);
 if(t>3.6){let p=ss(3.6,4.0,t);X.save();X.translate(540,1120);X.scale(p,p);rr(-480,-190,960,370,30,'#9E1B32',9);
  txt('तपाईंको परिवारमा कुन चाड',0,-80,48,'#fff',{stroke:0,f:'Mukta'});txt('सबैभन्दा रमाइलो हुन्छ?',0,2,50,'#fff',{stroke:0,f:'Mukta'});txt('कमेन्टमा लेख्नुहोस्!',0,90,58,'#F6B93B',{stroke:0,f:'Mukta'});X.restore()}
 border()}

const DUR=[7,11,11,7,12,7,8,9],FN=[c0,c1,c2,c3,c4,c5,c6,c7];
