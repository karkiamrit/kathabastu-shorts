// Kathabastu — बाँसुरीको वरदान (The Flute's Blessing) — folk-art style, mythology/spirit retold reverently
// Original characters: हरि (poor shepherd boy, kind), दीपक (rich merchant's son, greedy then humbled),
// वन-आत्मा (a gentle, generic forest spirit who lives in an ancient tree — original, not tied to any real deity).
const SKY1='#BFE0F2',SKY2='#EAF6FB',SKYD1='#1B2A4A',SKYD2='#0E1730',
 DRY1='#C9A868',DRY2='#A9823E',DUST='#D9C48E',
 GRN1='#6FAE4A',GRN2='#2E6B3A',
 TRUNK='#4A2E1C',TRUNK2='#2E1B10',GLOW='#FFE9A8',GLOWR='#FF6B5B',
 FLUTEC='#C9A24A',FLUTEC2='#8C6A2A';

// ---------- props ----------
function spiritTree(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s,s);
 let warn=o.warn?1:0,glowCol=warn?GLOWR:GLOW;
 let pulse=0.6+0.4*Math.sin(t*3);
 // aura
 X.save();X.globalAlpha=0.35*pulse;circ(0,-430,220,glowCol,0);X.restore();
 // roots
 [[-60,-1],[60,1]].forEach(([dx,d])=>{X.beginPath();X.moveTo(dx,0);X.quadraticCurveTo(dx+d*70,40,dx+d*140,70);ol(14);X.strokeStyle=TRUNK2;X.stroke()});
 // trunk (thick, ancient, gnarled)
 X.beginPath();X.moveTo(-90,30);X.quadraticCurveTo(-130,-250,-70,-480);X.quadraticCurveTo(-30,-560,0,-560);
 X.quadraticCurveTo(30,-560,70,-480);X.quadraticCurveTo(130,-250,90,30);X.closePath();fs(TRUNK,7);
 for(let i=0;i<4;i++){X.beginPath();X.moveTo(-60+i*35,-40-i*60);X.quadraticCurveTo(-40+i*35,-220-i*40,-30+i*35,-400-i*20);ol(5);X.strokeStyle='rgba(20,10,5,0.4)';X.stroke()}
 // hollow glow (the tree's "heart")
 X.save();ell(0,-300,46,64,'rgba(20,10,5,0.9)',5);X.globalAlpha=pulse;ell(0,-300,30,46,glowCol,0);X.restore();
 // canopy
 [[-170,-560,150],[0,-640,190],[170,-560,150],[-80,-500,120],[90,-500,120]].forEach(([cx,cy,r])=>{ell(cx,cy,r,r*0.78,GRN2,6)});
 [[-150,-580,110],[20,-660,140],[150,-580,110]].forEach(([cx,cy,r])=>{ell(cx,cy,r,r*0.7,GRN1,0)});
 // little fireflies / spirit motes
 for(let i=0;i<6;i++){let a=t*1.2+i*1.1,rr2=180+40*Math.sin(t+i);X.save();X.globalAlpha=0.5+0.5*Math.sin(t*4+i);circ(Math.cos(a)*rr2,-420+Math.sin(a*1.3)*rr2*0.6,6,glowCol,0);X.restore()}
 X.restore()}
function flute(x,y,s,rot,o={}){X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);
 let glow=o.glow!==false;
 if(glow){X.save();X.globalAlpha=0.5+0.3*Math.sin((o.t||0)*6);circ(0,0,70,GLOW,0);X.restore()}
 rr(-140,-16,280,32,16,FLUTEC,5);rr(-140,-16,280,10,0,FLUTEC2,0);
 for(let i=0;i<5;i++)circ(-90+i*45,0,6,TRUNK2,0);
 circ(140,0,14,'#E8C77A',4);circ(-140,0,14,'#E8C77A',4);
 X.restore()}
function muteNote(x,y,t){X.save();X.globalAlpha=0.9;X.translate(x,y);X.rotate(-0.15);
 ell(0,0,10,14,P.ink,0);line(9,-4,9,-46,P.ink,5);line(9,-46,26,-38,P.ink,5);
 line(-18,-22,18,22,'#7A1F1F',8);line(18,-22,-18,22,'#7A1F1F',8);X.restore()}
function rainFX(t,n,alpha=0.6){X.save();X.strokeStyle=`rgba(190,220,255,${alpha})`;X.lineWidth=4;
 for(let i=0;i<n;i++){let r1=rnd(i),r2=rnd(i+50);let x=(r1*1200+t*260)%1200-60;let y=((r2*1920+t*1400+i*30)%2100)-100;X.beginPath();X.moveTo(x,y);X.lineTo(x-18,y+60);X.stroke()}X.restore()}
function lantern2(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);
 X.globalAlpha=0.5+0.2*Math.sin(t*5);circ(0,-10,34,'#FFDE8A',0);X.globalAlpha=1;
 rr(-16,-26,32,34,6,'#E8A317',5);poly([-20,-26,20,-26,12,-46,-12,-46],'#8C6A2A',4);line(0,-46,0,-62,P.ink,4);
 X.restore()}

// ---------- backgrounds ----------
function dryVillage(t,h=H){grad(DRY1,DUST,0,h*0.55);
 X.save();X.globalAlpha=0.6;cloud(760,h*0.1,0.7);X.restore();
 sun(880,h*0.14,80,t*0.1);
 range(h*0.4,'#B99A5E',[[160,h*0.14,260],[560,h*0.18,340],[940,h*0.12,220]]);
 terraces(h*0.5,4,70,[DRY2,DRY1,'#BFA169',DRY2],false);
 X.beginPath();X.moveTo(-20,h*0.56);X.lineTo(W+20,h*0.56);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(DUST,6)}
function forestScene(t,night=false,h=H){
 if(night){grad(SKYD1,SKYD2,0,h*0.6);for(let i=0;i<22;i++){let st=rnd(i*3);X.save();X.globalAlpha=0.5+0.5*Math.sin(t*2+i);circ(60+st*960,40+rnd(i)*h*0.3,3,'#fff',0);X.restore()}}
 else{grad('#8FD0E0','#DFF3E8',0,h*0.5)}
 // distant dark tree silhouettes
 [[90,h*0.52,210,0.55],[960,h*0.5,230,0.5],[540,h*0.56,170,0.45]].forEach(([cx,cy,r,al])=>{X.save();X.globalAlpha=al;ell(cx,cy-r*1.1,r,r,night?'#101A2E':'#2E6B3A',0);rr(cx-14,cy-20,28,80,6,night?'#101A2E':'#2E6B3A',0);X.restore()});
 X.beginPath();X.moveTo(-20,h*0.6);X.lineTo(W+20,h*0.6);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(night?'#141B12':'#3C7A3F',6)}
function lushVillage(t,h=H){grad('#BFE6F2','#EAF8EA',0,h*0.5);
 X.save();X.globalAlpha=0.6;cloud(220,h*0.1,1.0);cloud(800,h*0.08,0.8);X.restore();
 range(h*0.38,'#8FBE86',[[160,h*0.14,260],[560,h*0.18,340],[940,h*0.12,220]]);
 terraces(h*0.46,4,70,[GRN1,GRN2,'#8FBE86',GRN1]);
 house(70,h*0.58,220,240);
 X.beginPath();X.moveTo(-20,h*0.58);X.lineTo(W+20,h*0.58);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(GRN1,6)}
function festivalVillage(t,h=H){grad('#BFE6F2','#FFF6DE',0,h*0.5);
 X.save();X.globalAlpha=0.6;cloud(240,h*0.08,1.0);X.restore();
 range(h*0.38,'#8FBE86',[[160,h*0.14,260],[560,h*0.18,340],[940,h*0.12,220]]);
 terraces(h*0.46,4,70,[GRN1,'#F6B93B',GRN2,GRN1]);
 flags(80,h*0.2,1000,h*0.16,7,t,70);
 house(70,h*0.58,220,240);
 confetti(t,0.2,60,11);
 X.beginPath();X.moveTo(-20,h*0.58);X.lineTo(W+20,h*0.58);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs(GRN1,6)}

// ---------- scenes ----------
function c0(t){ // cover + hook: drought village
 dryVillage(t);
 goat(300,1770,1.0,t);
 boy(460,1780,1.05,{ph:t*4,run:0.4,bag:0,mood:'calm',shirt:'#6B4226',shorts:'#4A3420'});
 let p=ss(0.2,0.6,t);X.save();X.translate(540,680);X.scale(p,p);X.rotate(-0.02);rr(-480,-180,960,340,30,'#FBEFD5',9);
 txt('जंगलको पुरानो रूखले',0,-70,60,'#1F3A93',{stroke:0,f:'Mukta'});txt('एउटै बालकलाई किन',0,10,60,'#1F3A93',{stroke:0,f:'Mukta'});txt('वरदान दियो?',0,90,66,'#9E1B32',{stroke:0,f:'Mukta'});X.restore();
 sub('वर्षौंदेखि खडेरी लागेको थियो, गाउँ तिर्खाएको थियो।',0.3,3.6,t,1150,52);
 bubble('गाईबाख्रा भोकै छन्, पानी खोज्नैपर्छ।',460,1130,460,1370,3.8,6.6,t,'हरि',46);
 txt('कथाबस्तु',540,180,66,'#F6B93B',{stroke:14});border();
}
function c1(t){ // forest: finds the glowing flute at the spirit tree
 forestScene(t,false);
 spiritTree(620,1920,0.85,t);
 boy(360,1800,1.0,{ph:t*3,run:0.25,bag:0,mood:t>3?'happy':'calm',shirt:'#6B4226',shorts:'#4A3420'});
 let k=ss(0.6,1.4,t);
 flute(560,1790-10*Math.sin(t*4),0.42+0.05*k,0.3,{t});
 sub('जंगलभित्र हरिले देख्यो एउटा चम्किलो बाँसुरी।',0.3,3.3,t,1150,50);
 bubble('यो बाँसुरी साँचो मनका लागि हो, बाबु।',640,1030,620,1600,3.5,7.0,t,'वन-आत्मा',44);
 border()}
function c2(t){ // village: plays flute, soft rain, relief
 lushVillage(t);
 boy(440,1790,1.1,{ph:t*3,mood:'happy',shirt:'#6B4226',shorts:'#4A3420'});
 flute(560,1700,0.5,0.9+0.1*Math.sin(t*5),{t,glow:true});
 woman(820,1800,1.0,{arm:0.3,col:'#9E6B2E',pallu:'#2E6B3A'});
 if(t>0.8)rainFX(t,46,0.5);
 sub('हरिले बजायो — अनि आकाशबाट सिरसिरे पानी बर्सियो!',0.3,3.4,t,1150,48);
 bubble('हेर्नुहोस्! खेतहरू फेरि हराभरा भए!',440,1130,440,1370,3.6,7.0,t,'हरि',46);
 border()}
function c3(t){ // Dipak, jealous
 lushVillage(t);
 boy(560,1800,1.15,{ph:0,mood:'calm',shirt:'#1F3A93',shorts:'#F6B93B'});
 bubble('यो बाँसुरी शहरमा बेचे ठूलो पैसा आउँछ।',560,1080,560,1390,0.3,3.6,t,'दीपक',46);
 sub('दीपकले राति चोरेर रूखतिर दौड्यो।',3.8,6.6,t,1150,50);
 border()}
function c4(t){ // forest night: flute stays silent for Dipak, tree warns
 forestScene(t,true);
 spiritTree(620,1920,0.85,t,{warn:t>3.1});
 boy(380,1800,1.0,{ph:t*5,run:0.6,mood:'firm',shirt:'#1F3A93',shorts:'#F6B93B'});
 flute(560,1760,0.42,0.1,{t,glow:t<3.1});
 if(t>3.1&&t<6.6)muteNote(700,1680,t);
 bubble('बज, बाँसुरी! मलाई धनी बना!',380,1130,380,1410,0.3,3.0,t,'दीपक',44);
 bubble('लोभी हृदयका लागि बाँसुरी गूँगो हुन्छ।',640,1020,620,1600,3.2,6.6,t,'वन-आत्मा',42);
 sub('डराएर दीपक अँध्यारोमा बाटो बिर्सियो।',6.8,8.6,t,1150,48);
 border()}
function c5(t){ // Hari finds Dipak, returns the flute out of honesty, spirit blesses him
 forestScene(t,true);
 spiritTree(760,1920,0.8,t);
 let k=ss(0,2.2,t);
 boy(lerp(180,420,k),1800,0.95,{ph:t*4,run:0.5,mood:'kind',shirt:'#6B4226',shorts:'#4A3420'});
 boy(560,1810,1.0,{ph:0,mood:'calm',shirt:'#1F3A93',shorts:'#F6B93B'});
 lantern2(300,1660,1.0,t);
 if(t>4.8)flute(680,1770,0.42,0.2,{t,glow:true});
 bubble('हरि! मलाई बाटो देखाइदे!',560,1140,560,1420,0.3,2.6,t,'दीपक',44);
 bubble('नडरा, म छु साथी।',420,1140,420,1430,2.8,5.0,t,'हरि',44);
 sub('हरिले बाँसुरी फर्काउँदै क्षमा मागे।',5.2,8.0,t,1150,48);
 bubble('तिम्रो दयाले नै यो वरदान साँचो बनायो।',700,1020,700,1660,8.2,10.6,t,'वन-आत्मा',40);
 border()}
function c6(t){ // festival: rain stopped, fields golden, warmth
 festivalVillage(t);
 boy(360,1800,1.05,{ph:t*3,mood:'happy',shirt:'#6B4226',shorts:'#4A3420'});
 flute(480,1700,0.46,0.9+0.1*Math.sin(t*5),{t,glow:true});
 boy(760,1800,1.0,{ph:0,mood:'happy',shirt:'#1F3A93',shorts:'#F6B93B'});
 sub('वर्षा भयो, खेत फेरि सुनौलो भयो, चाड सुरु भयो।',0.3,3.4,t,1150,48);
 bubble('माफ गर हरि, अब म पनि बाँड्न सिक्छु।',760,1130,760,1390,3.6,6.8,t,'दीपक',46);
 border()}
function c7(t){ // moral + CTA
 festivalVillage(t);
 boy(420,1800,1.0,{ph:t*2,mood:'happy',shirt:'#6B4226',shorts:'#4A3420'});
 boy(700,1800,0.95,{ph:0,mood:'happy',shirt:'#1F3A93',shorts:'#F6B93B'});
 flute(560,1700,0.46,0.9,{t,glow:true});
 sub('साँचो वरदान बाँडेर नै ठूलो बन्छ।',0.3,3.0,t,1150,52);
 if(t>3.2){let p=ss(3.2,3.6,t);X.save();X.translate(540,1100);X.scale(p,p);rr(-480,-170,960,340,30,'#9E1B32',9);
  txt('तपाईंलाई कस्तो जादुई',0,-76,52,'#fff',{stroke:0,f:'Mukta'});txt('वरदान चाहिन्छ?',0,2,56,'#fff',{stroke:0,f:'Mukta'});txt('कमेन्टमा लेख्नुहोस्!',0,86,60,'#F6B93B',{stroke:0,f:'Mukta'});X.restore()}
 border()}
const DUR=[7,9,9,7,9,11,9,9],FN=[c0,c1,c2,c3,c4,c5,c6,c7];
