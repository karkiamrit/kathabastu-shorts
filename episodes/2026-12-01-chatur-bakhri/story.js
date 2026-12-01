// Kathabastu — चतुर बाख्री (The Clever Goat) — folk-art style, children's fable
// Original characters: मुन्नी (small clever goat), आमा (mother goat), शिकारी चितुवा (hungry leopard).
const GW='#F2ECDD',GW2='#E1D6B8',GH='#8B5A2B',KSK='#D9A15B',LB='#E8A23A',LB2='#C77A1E',LSP='#5A3412';

// ---------- characters ----------
function mGoat(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);let b=Math.sin(t*9)*5;
 // legs
 [[-55,0],[-22,1],[30,2],[60,3]].forEach(([lx,i])=>{let sw=o.walk?Math.sin(t*7+i*1.6)*14:0;limb(lx,-120+b,lx+sw,-5,GH,13);ell(lx+sw+3,-2,16,8,'#C9A06A',4)});
 // body
 ell(0,-150+b,120,66,o.col||GW);
 // tail
 X.beginPath();X.moveTo(110,-172+b);X.quadraticCurveTo(140,-190+b,135,-155+b);ol(8);X.stroke();
 // head
 X.save();X.translate(125,-200+b);if(o.nod)X.rotate(Math.sin(t*5)*0.08);if(o.look)X.rotate(o.look);
 // ears
 [[-1],[1]].forEach(([d])=>{X.save();X.translate(0,-10);X.rotate(d*0.5+(o.scared?d*0.3:0));ell(0,0,38,16,o.col||GW,5);X.restore()});
 // horns (small, for aama bigger)
 if(o.horns){[[-1],[1]].forEach(([d])=>{X.beginPath();X.moveTo(8*d,-38);X.quadraticCurveTo(26*d,-66,18*d,-92);ol(10);X.stroke();X.strokeStyle='#EFE6D2';X.lineWidth=6;X.stroke()})}
 ell(0,0,58,50,o.col||GW);ell(16,14,32,26,'#FBF6E8',3);
 let m=o.mood||'calm';
 let eR=(m==='scared'||m==='shock')?10:6;
 circ(-10,-6,eR,'#2B1B12',0);circ(26,-6,eR,'#2B1B12',0);circ(-7,-9,2,'#fff',0);circ(29,-9,2,'#fff',0);
 if(m==='scared'||m==='shock'){line(-26,-22,-4,-16,'#2B1B12',4);line(32,-22,10,-16,'#2B1B12',4)}
 let talk=o.talk?Math.abs(Math.sin(t*13))*8+3:0;
 if(m==='happy'||m==='laugh'){X.beginPath();X.arc(10,24,14,0.15*PI,0.85*PI);ol(4);X.stroke()}
 else if(o.talk){ell(10,24,10,talk,'#7A1F1F',3)}
 else{X.beginPath();X.moveTo(0,26);X.lineTo(20,26);ol(4);X.stroke()}
 X.restore();
 X.restore()}
function bigGoat(x,y,s,t,o={}){mGoat(x,y,s*1.35,t,{...o,col:'#E9E1CC',horns:true})}

function chituwa(x,y,s,t,o={}){X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);let b=o.walk?Math.abs(Math.sin(t*6))*8:0;
 [[-90,0],[-35,1],[40,2],[95,3]].forEach(([lx,i])=>{let sw=o.walk?Math.sin(t*6+i*1.6)*16:0;limb(lx,-140+b,lx+sw,-10,LB2,22);ell(lx+sw+3,-4,20,10,'#2B1B12',4)});
 // tail
 X.beginPath();X.moveTo(-150,-190+b);X.quadraticCurveTo(-200,-160+b,-190,-110+b-Math.sin(t*4)*14);ol(18);X.stroke();X.strokeStyle=LB;X.lineWidth=12;X.stroke();
 ell(0,-200+b,160,90,LB);
 // spots
 for(let i=0;i<14;i++){let a=rnd(i)*PI*2,r=rnd(i+9)*120;circ(Math.cos(a)*r*0.9,-200+b+Math.sin(a)*r*0.5,9+rnd(i+3)*6,LSP,0)}
 // head
 X.save();X.translate(170,-245+b);
 ell(0,0,66,56,LB);for(let i=0;i<6;i++)circ(-20+rnd(i+1)*40,-10+rnd(i+5)*24,7,LSP,0);
 let m=o.mood||'hungry';
 let eR=m==='shock'?13:8;
 circ(-6,-8,eR,'#2B1B12',0);circ(34,-8,eR,'#2B1B12',0);circ(-9,-11,2,'#fff',0);circ(31,-11,2,'#fff',0);
 if(m==='angry'||m==='hungry'){line(-24,-24,-2,-18,'#2B1B12',4);line(44,-24,22,-18,'#2B1B12',4)}
 // snout + teeth
 ell(14,26,30,20,'#F2E6CE',3);
 let talk=o.talk?Math.abs(Math.sin(t*13))*10+4:0;
 if(m==='shock'){ell(14,34,16,16+talk*0.4,'#7A1F1F',4)}else{ell(14,30,18,10+talk*0.5,'#7A1F1F',4)}
 poly([2,26,-2,40,10,34],'#fff',2);poly([26,26,30,40,18,34],'#fff',2);
 X.restore();
 X.restore()}

// ---------- backgrounds ----------
function duskHill(t,h=H){grad('#6B4E8C','#F0A95C',0,h);sun(860,h*0.2,90,t*0.2);
 range(h*0.5,'#4E3A66',[[200,h*0.3,320],[640,h*0.36,380],[980,h*0.26,280]]);
 terraces(h*0.52,5,h*0.09,['#8A7A3E','#9E8E4A','#77692F']);
 X.save();X.globalAlpha=0.5;birds(t,120,h*0.18,3);X.restore();
 X.beginPath();X.moveTo(-20,h*0.72);X.bezierCurveTo(300,h*0.66,700,h*0.76,W+20,h*0.7);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#6B5A2E',6)}
function nightCliff(t,h=H){grad('#101428','#2B2550',0,h);
 // moon
 circ(880,h*0.16,70,'#F7EFC9',5);circ(900,h*0.14,70,'#2B2550',0);
 for(let i=0;i<40;i++){X.globalAlpha=0.4+0.3*Math.sin(t*2+i);circ(rnd(i+2)*W,rnd(i*7+2)*h*0.5,2+rnd(i)*2,'#fff',0)}X.globalAlpha=1;
 range(h*0.62,'#1A1F3A',[[150,h*0.3,300],[560,h*0.38,360],[940,h*0.28,300]]);
 X.beginPath();X.moveTo(-20,h*0.66);X.bezierCurveTo(260,h*0.6,540,h*0.72,780,h*0.6);X.lineTo(1100,h*0.74);X.lineTo(W+20,h*0.7);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#171A30',6);
 // river glinting far below
 X.save();X.globalAlpha=0.55+0.15*Math.sin(t*3);grad2(0,h*0.86,W,h*0.14);X.restore()}
function grad2(x,y,w,hh){let g=X.createLinearGradient(0,y,0,y+hh);g.addColorStop(0,'#89B8E8');g.addColorStop(0.5,'#DCEEFF');g.addColorStop(1,'#4F86C2');X.fillStyle=g;X.fillRect(x,y,w,hh);
 for(let i=0;i<8;i++){X.globalAlpha=0.5;circ(x+40+i*(w-80)/7,y+hh*0.4+Math.sin(i*2)*10,6,'#fff',0)}X.globalAlpha=1}
function ledgePath(t,h=H){nightCliff(t,h);
 // narrow ledge path
 X.beginPath();X.moveTo(0,h*0.78);X.quadraticCurveTo(540,h*0.7,W,h*0.8);X.lineTo(W,h*0.9);X.quadraticCurveTo(540,h*0.82,0,h*0.9);X.closePath();fs('#4A4330',6)}

// ---------- scenes ----------
function c0(t){ // cover / hook
 duskHill(t);bigGoat(260,1620,1.0,t,{mood:'happy',nod:true});chituwa(830,1660,1.0,t,{mood:'hungry',flip:true});
 let p=ss(0.2,0.6,t);X.save();X.translate(540,760);X.scale(p,p);X.rotate(-0.03);rr(-480,-150,960,300,30,'#FBEFD5',9);
 txt('सानो बाख्रीले कसरी',0,-50,74,'#9E1B32',{stroke:0,f:'Mukta'});txt('ठूलो चितुवालाई जित्यो?',0,58,78,'#1F3A93',{stroke:0,f:'Mukta'});X.restore();
 txt('कथाबस्तु',540,180,70,'#F6B93B',{stroke:14});border();
}
function c1(t){ // village dusk, aama calls
 duskHill(t);let k=ss(0,2.5,t);mGoat(lerp(250,430,k),1640,1.05,t,{walk:t<2.5,mood:'calm'});bigGoat(820,1600,1,t,{mood:'calm',nod:true});
 sub('साँझ पर्दै थियो, मुन्नी घाँस खाँदै डाँडामा थिई।',0.3,3.0,t,330,56);
 bubble('मुन्नी, छिटो आइज, साँझ पर्यो!',760,1360,820,1560,3.2,6,t,'आमा',52);
 border()}
function c2(t){ // leopard blocks the ledge path, threatens
 ledgePath(t);let k=ss(0,2.5,t);mGoat(lerp(900,580,k),1540,1.05,t,{walk:t<2.5,mood:t>3.5?'scared':'calm'});
 chituwa(250,1560,1.15,t,{mood:'angry',talk:t>3.6&&t<6.8});
 sub('साँघुरो बाटोमा अचानक देखियो — ठूलो भोको चितुवा।',0.3,3.3,t,330,56);
 bubble('आज त तँलाई खान्छु, सानी बाख्री!',340,1300,260,1500,3.5,7,t,'चितुवा',52);
 border()}
function c3(t){ // Munni's trick — silver pool
 ledgePath(t);mGoat(760,1540,1.1,t,{mood:'calm',talk:t<3.4,look:-0.15});chituwa(260,1560,1.1,t,{mood:'angry'});
 if(t>0.2){let p=ss(0.2,0.6,t);X.save();X.globalAlpha=p;grad2(90,1620,900,160);X.restore()}
 bubble('पर्खनुस् दाइ! तल हेर्नुस् — चाँदीको पोखरी!',760,1250,500,1640,0.3,3.4,t,'मुन्नी',52);
 sub('चन्द्रमाको उज्यालोमा खोला टल्किरहेको थियो।',3.6,6.3,t,230,54);
 bubble('त्यहाँ हाम फाल्नुभयो भने — तपाईं दोब्बर बलियो हुनुहुन्छ!',760,1250,500,1640,6.4,10,t,'मुन्नी',48);
 border()}
function c4(t){ // leopard leaps, swept away
 nightCliff(t);
 let jump=t>0.2&&t<3.2,fall=t>3.2;
 let jk=ss(0.2,3.2,t);
 chituwa(lerp(260,560,jk),fall?lerp(900,1850,ss(3.2,5.0,t)):1560-Math.sin(jk*PI)*260,1.1,t,{mood:fall?'shock':'angry',flip:true});
 mGoat(900,1560,1.0,t,{mood:'happy',look:0.2});
 bubble('दोब्बर बलियो? ल, हेर्छु त!',440,1250,460,1420,0.3,3.0,t,'चितुवा',48);
 sub('चितुवाले ठूलो हामी फाल्यो — छपाक्क!',3.1,6,t,330,54);
 if(t>5.0){let p=ss(5.0,5.4,t);X.save();X.globalAlpha=p;for(let i=0;i<10;i++){let a=i*PI/5+t*3;circ(540+Math.cos(a)*120*p,1850+Math.sin(a)*60*p,10,'#DCEEFF',2)}X.restore()}
 border()}
function c5(t){ // reunite with aama
 duskHill(t);let k=ss(0,2.2,t);mGoat(lerp(780,520,k),1620,1.1,t,{walk:t<2.2,mood:'happy'});bigGoat(260,1600,1,t,{mood:t>2.4?'happy':'calm',nod:true});
 sub('धारोले उसलाई बगाउँदै लग्यो, मुन्नी घर दौडिई।',0.3,2.9,t,330,56);
 bubble('मुन्नी! तँलाई केही भएन त?',360,1340,280,1520,2.6,5.0,t,'आमा',50);
 bubble('भएन आमा, बुद्धिले जोगायो!',760,1300,560,1520,5.1,8,t,'मुन्नी',50);
 border()}
function c6(t){ // moral + twist + CTA
 duskHill(t);
 if(t<4){chituwa(540,1680,0.9,t,{mood:'shock'});for(let i=0;i<5;i++)line(500+i*20-40,1480,480+i*20-40,1560,'#2B1B12',4)}
 sub('भोलिपल्ट चितुवा जालोमा अड्किएको भेटियो, लाजले चुर।',0.3,3.9,t,330,56);
 sub('भन्छन्, बुद्धिले नै बलको जित्छ।',4.0,6.4,t,330,58);
 if(t>6.5){let p=ss(6.5,6.9,t);X.save();X.translate(540,1340);X.scale(p,p);rr(-470,-150,940,300,30,'#9E1B32',9);
  txt('तपाईं भए के गर्नुहुन्थ्यो?',0,-50,56,'#fff',{stroke:0,f:'Mukta'});txt('कमेन्टमा लेख्नुहोस्!',0,52,62,'#F6B93B',{stroke:0,f:'Mukta'});X.restore()}
 border()}
const DUR=[6,8,9,12,9,9,10],FN=[c0,c1,c2,c3,c4,c5,c6];
