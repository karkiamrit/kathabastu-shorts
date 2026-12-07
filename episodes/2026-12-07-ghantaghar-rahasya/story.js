// Kathabastu — घण्टाघरको रहस्य (The Clock Tower's Mystery) — folk-art style, thriller/mystery-with-a-twist, all ages
// Original characters: सुनिता (brave village girl), भानु (her worried friend),
// हरि बज्यै (an old, deaf-mute-by-choice village clockmaker who secretly repairs the tower clock every night).
// NOT a ghost story: the "mystery" resolves into a wholesome, earthly twist about quiet devotion.
const SKY1='#BFE0F2',SKY2='#EAF6FB',SKYD1='#16233F',SKYD2='#0A1226',
 HILL='#8FBE86',HILLN='#121B30',
 SQR1='#D9C48E',SQR2='#C9A868',
 TOWER='#B99A5E',TOWERD='#8C6A2A',FACE='#FBEFD5',
 GLOW='#FFE9A8',GLOWR='#FF6B5B';

// ---------- props ----------
function moon(x,y,r){circ(x,y,r,'#F2EADF',5);X.save();X.globalAlpha=0.28;circ(x-r*0.32,y-r*0.22,r*0.58,'#C9BFA8',0);X.restore()}
function starsField(t,n,h){X.save();for(let i=0;i<n;i++){let st=rnd(i*3);X.globalAlpha=0.4+0.6*Math.max(0,Math.sin(t*2+i));circ(40+st*1000,30+rnd(i)*h,2.6,'#fff',0)}X.restore()}
function clockTower(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s,s);
 let warn=o.ring?1:0;
 rr(-70,-560,140,560,0,TOWER,6);
 for(let i=0;i<7;i++)line(-70,-i*80,70,-i*80-40,'rgba(43,27,18,0.25)',4);
 rr(-96,-600,192,46,8,TOWERD,5);
 circ(0,-680,94,FACE,6);circ(0,-680,78,'rgba(43,27,18,0.12)',0);
 for(let i=0;i<12;i++){let a=i*PI/6;line(Math.cos(a)*76,-680+Math.sin(a)*76,Math.cos(a)*86,-680+Math.sin(a)*86,P.ink,4)}
 let wob=warn?Math.sin(t*34)*0.16:0;
 X.save();X.translate(0,-680);X.rotate(-PI/2+wob);line(0,6,0,-58,P.ink,7);X.restore();
 X.save();X.translate(0,-680);X.rotate(-PI/2+0.06+wob);line(0,6,0,-74,P.ink,5);X.restore();
 circ(0,-680,10,P.ink,0);
 ell(0,-786,48,36,TOWERD,5);rr(-14,-800,28,20,6,'#6B5424',4);
 if(warn){X.save();X.globalAlpha=0.45+0.45*Math.sin(t*22);circ(0,-786,74,GLOWR,0);X.restore()}
 X.restore()}
function lanternHeld(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);
 X.globalAlpha=0.5+0.25*Math.sin(t*5);circ(0,0,32,'#FFDE8A',0);X.globalAlpha=1;
 rr(-15,-24,30,32,6,'#E8A317',4);poly([-19,-24,19,-24,10,-44,-10,-44],'#8C6A2A',3);line(0,-44,0,-58,P.ink,4);
 X.restore()}
function crate(x,y,s){X.save();X.translate(x,y);X.scale(s,s);rr(-60,-90,120,90,6,'#8C6A2A',5);
 line(-60,-45,60,-45,'#6B5424',4);line(-30,-90,-30,0,'#6B5424',4);line(30,-90,30,0,'#6B5424',4);X.restore()}
function garland(x,y,t){X.save();X.translate(x,y);let n=9;
 for(let i=0;i<n;i++){let k=i/(n-1);circ(lerp(-70,70,k),Math.sin(k*PI)*34,12,i%2?'#F28C28':'#F6B93B',3)}
 X.restore()}

// ---------- girl + elder characters ----------
function girl(x,y,s,o={}){let ph=o.ph||0,run=o.run??0,col=o.col||'#D7263D',rib=o.rib||'#F6B93B';
 X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);
 let a=Math.sin(ph)*0.55*run,a2=-a;
 let foot=(hx,an)=>[hx+Math.sin(an)*140,-150+Math.cos(an)*140];
 let f1=foot(-14,a),f2=foot(14,a2);
 [[-14,f1],[14,f2]].forEach(([hx,f])=>{limb(hx,-150,f[0],f[1],P.skin,20);ell(f[0]+6,f[1]-4,20,10,'#6B3E1F',5)});
 poly([-60,-300,60,-300,100,-20,-100,-20],col,6);
 X.fillStyle=rib;X.fillRect(-100,-42,200,22);
 let sw=Math.sin(ph)*0.55*run;
 let hand=(sx,an)=>[sx+Math.sin(an)*95,-270+Math.cos(an)*95];
 let h1=hand(-55,-sw-0.2),h2=hand(55,sw+0.2);
 if(o.point)h2=[120,-300];
 limb(-55,-280,h1[0],h1[1],P.skin,16);limb(55,-280,h2[0],h2[1],P.skin,16);
 circ(0,-350,52,P.skin);
 X.beginPath();X.arc(0,-354,58,PI*0.95,PI*2.05);X.closePath();fs(P.ink,0);
 circ(-68,-316,22,P.ink,4);circ(68,-316,22,P.ink,4);
 circ(-68,-316,8,rib,0);circ(68,-316,8,rib,0);
 circ(-18,-350,6,P.ink,0);circ(18,-350,6,P.ink,0);
 circ(-32,-330,8,'#E07A5F',0);circ(32,-330,8,'#E07A5F',0);
 let m=o.mood||'happy';
 if(m==='happy'){X.beginPath();X.arc(0,-332,16,0.15*PI,0.85*PI);ol(4);X.stroke()}
 else if(m==='scared'){ell(0,-326,9,13,'#7A1F1F',4);line(-30,-368,-10,-362,P.ink,4);line(30,-368,10,-362,P.ink,4)}
 else if(m==='determined'){line(-16,-330,16,-330,P.ink,5);line(-30,-368,-10,-362,P.ink,4);line(30,-368,10,-362,P.ink,4)}
 X.restore()}
function elder(x,y,s,o={}){X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);
 limb(-20,-170,-26,-5,'#E9DFC9',24);limb(20,-170,26,-5,'#E9DFC9',24);
 ell(-22,-4,24,11,P.ink,0);ell(28,-4,24,11,P.ink,0);
 poly([-56,-330,56,-330,66,-120,-66,-120],'#7D8C99',6);
 poly([-56,-330,-12,-330,-12,-140,-64,-150],'#3A3A4A',4);
 poly([56,-330,12,-330,12,-140,64,-150],'#3A3A4A',4);
 let h1=[-80,-200],h2=o.lantern?[72,-216]:[78,-150];
 limb(-50,-320,h1[0],h1[1],P.skin,16);limb(50,-320,h2[0],h2[1],P.skin,16);
 if(o.lantern)lanternHeld(h2[0]+8,h2[1]+36,0.95,o.t||0);
 circ(0,-382,50,P.skin);
 poly([-44,-410,44,-410,38,-458,-28,-458],P.red,5);
 poly([-18,-350,18,-350,13,-315,-13,-315],'#D9D4C8',0);
 circ(-16,-382,5,P.ink,0);circ(16,-382,5,P.ink,0);
 X.beginPath();X.arc(0,-362,12,0.1*PI,0.9*PI);ol(4);X.stroke();
 X.restore()}

// ---------- backgrounds ----------
function villageDay(t,h=H){grad(SKY1,SKY2,0,h*0.5);
 X.save();X.globalAlpha=0.6;cloud(220,h*0.08,0.9);cloud(820,h*0.06,0.7);X.restore();
 sun(900,h*0.12,78,t*0.1);
 range(h*0.36,HILL,[[160,h*0.12,260],[560,h*0.16,340],[940,h*0.1,220]]);
 terraces(h*0.44,3,70,[HILL,'#7DB65A','#8FBE86']);
 house(40,h*0.56,200,220);house(840,h*0.56,200,220);
 X.beginPath();X.moveTo(-20,h*0.56);X.lineTo(W+20,h*0.56);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(SQR1,6)}
function villageNight(t,h=H,o={}){grad(SKYD1,SKYD2,0,h*0.6);
 starsField(t,26,h*0.35);moon(880,h*0.12,66);
 range(h*0.4,HILLN,[[160,h*0.14,260],[560,h*0.18,340],[940,h*0.12,220]]);
 X.save();X.globalAlpha=0.9;terraces(h*0.48,3,70,['#1C2740','#141D33','#1C2740']);X.restore();
 house(40,h*0.58,200,220);house(840,h*0.58,200,220);
 if(o.win){X.save();X.globalAlpha=0.5+0.3*Math.sin(t*3);rr(110,h*0.58-160,40,60,4,GLOW,0);X.restore()}
 X.beginPath();X.moveTo(-20,h*0.58);X.lineTo(W+20,h*0.58);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(SQR2,6)}

// ---------- scenes ----------
function c0(t){ // hook: village square by day, clock tower looming, kids playing
 villageDay(t);
 clockTower(540,1780,0.56,t);
 girl(300,1800,0.95,{ph:t*3,run:0.3,mood:'happy'});
 let p=ss(0.15,0.55,t);X.save();X.translate(540,560);X.scale(p,p);X.rotate(-0.015);rr(-480,-200,960,380,30,'#FBEFD5',9);
 txt('रातको बाह्र बज्दा',0,-110,56,'#1F3A93',{stroke:0,f:'Mukta'});txt('घण्टाघर आफैं',0,-20,58,'#1F3A93',{stroke:0,f:'Mukta'});
 txt('किन बज्छ?',0,78,66,'#9E1B32',{stroke:0,f:'Mukta'});X.restore();
 sub('रातको बाह्र बज्दा घण्टाघर आफैं किन बज्छ?',0.3,4.0,t,1430,52);
 txt('कथाबस्तु',540,180,64,'#F6B93B',{stroke:14});border();
}
function c1(t){ // rumor + Sunita decides
 villageDay(t);
 clockTower(820,1800,0.5,t);
 girl(300,1800,1.0,{ph:t*2,mood:t>3.8?'determined':'happy'});
 sub('वर्षौंदेखि गाउँलेहरू भन्दै आएका छन् — त्यहाँ भूत बस्छ।',0.3,3.6,t,1150,48);
 bubble('आज राति म साँच्चै हेर्छु!',300,1130,300,1390,3.8,6.0,t,'सुनिता',46);
 border()}
function c2(t){ // Bhanu worried, Sunita hides at night
 villageDay(t);
 clockTower(760,1800,0.5,t);
 boy(440,1810,1.0,{ph:0,mood:'sad',shirt:'#2E6B3A',shorts:'#6B4F35'});
 girl(260,1800,0.95,{ph:0,mood:'determined'});
 bubble('नजा सुनिता, साँच्चै डर लाग्छ!',440,1130,440,1400,0.3,2.6,t,'भानु',46);
 sub('तर सुनिता निर्धक्क भई घण्टाघरनेर लुकेर बसिन्।',2.8,6.0,t,1150,48);
 border()}
function c3(t){ // night: tension, clock nears midnight, Sunita hides behind a crate
 villageNight(t);
 clockTower(620,1800,0.56,t,{ring:t>3.1});
 crate(300,1840,1.0);
 girl(300,1760,0.85,{ph:0,mood:'scared'});
 sub('ठ्याक्कै बाह्र बज्न लाग्दा, कसैको पाइतला सुनियो।',0.3,3.6,t,1150,48);
 bubble('को... को हो त्यहाँ?',300,1560,340,1700,3.8,6.0,t,'सुनिता',44);
 border()}
function c4(t){ // reveal: Hari Bajyai with lantern
 villageNight(t);
 clockTower(760,1800,0.5,t);
 let k=ss(0,2.6,t);
 elder(lerp(920,620,k),1810,0.95,{lantern:true,t});
 girl(320,1800,0.85,{ph:0,mood:'scared'});
 sub('अँध्यारोबाट निस्किए — हरि बज्यै, गाउँका पुराना घडीसाज!',0.3,3.8,t,1150,46);
 bubble('नडराऊ नानी, म त घडी जोगाउन आउँछु।',620,1140,620,1420,4.0,6.4,t,'हरि बज्यै',44);
 border()}
function c5(t){ // backstory
 villageNight(t);
 clockTower(680,1760,0.62,t);
 elder(460,1810,0.95,{lantern:true,t});
 girl(220,1800,0.85,{ph:0,mood:'happy'});
 bubble('यो घडी मेरी स्वर्गीय श्रीमतीले गाउँलाई दिएको उपहार हो।',460,1130,500,1420,0.3,3.4,t,'हरि बज्यै',42);
 bubble('उहाँसँगको वाचा हो — यो कहिल्यै रोकिन नदिने।',460,1130,500,1420,3.6,6.4,t,'हरि बज्यै',42);
 sub('हरेक रात उनी लुकेर गियर मिलाउँथे, कसैलाई नथाहा दिई।',6.6,9.6,t,1480,46);
 border()}
function c6(t){ // dawn: truth told, garland for Hari Bajyai
 villageDay(t);
 clockTower(820,1800,0.5,t);
 girl(260,1800,1.0,{ph:t*2,mood:'happy',point:true});
 boy(480,1810,0.95,{ph:0,mood:'happy',shirt:'#2E6B3A',shorts:'#6B4F35'});
 elder(680,1800,0.9,{});
 if(t>3.4)garland(680,1520,t);
 sub('बिहान सुनिताले सबैलाई साँचो कुरा सुनाइन्।',0.3,3.2,t,1150,50);
 sub('गाउँलेले हरि बज्यैलाई फूलमाला लगाइदिए।',3.4,6.0,t,1150,50);
 border()}
function c7(t){ // moral + CTA
 villageDay(t);
 clockTower(540,1800,0.5,t);
 girl(340,1810,0.95,{ph:t*2,mood:'happy'});
 boy(740,1810,0.9,{ph:0,mood:'happy',shirt:'#2E6B3A',shorts:'#6B4F35'});
 sub('डर होइन, यो त मायाले नै बजिरहेको घण्टी थियो।',0.3,3.2,t,1150,50);
 if(t>3.4){let p=ss(3.4,3.8,t);X.save();X.translate(540,1120);X.scale(p,p);rr(-480,-190,960,380,30,'#9E1B32',9);
  txt('तपाईंको गाउँमा यस्तो',0,-96,50,'#fff',{stroke:0,f:'Mukta'});txt('कुनै रहस्य छ?',0,-10,54,'#fff',{stroke:0,f:'Mukta'});
  txt('कमेन्टमा लेख्नुहोस्!',0,92,58,'#F6B93B',{stroke:0,f:'Mukta'});X.restore()}
 border()}
const DUR=[4.5,6.5,6.5,6.5,7.0,10.0,6.5,7.0],FN=[c0,c1,c2,c3,c4,c5,c6,c7];
