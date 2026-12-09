// Kathabastu — कान्छी स्कुल जाँदा (What if a goat went to school) — folk-art, yes-and comedy
// Original characters: सानु (village boy), कान्छी (his pet goat), शिक्षिका (kind teacher), साथीहरू (classmates).
const SKY1='#8FD3F4',SKY2='#F7E07A',HGRN='#6FAE4A',HGRN2='#5A9138',ROOF='#A4432B',WALL='#F4E8CC',BRD='#3A2A1A';

function morn(t,h=H){grad(SKY1,SKY2,0,h);sun(860,h*0.17,90,t*0.15);
 X.save();X.globalAlpha=0.9;cloud(220,h*0.14,1.1);cloud(640,h*0.1,0.8);X.restore();
 range(h*0.46,'#8EA6C9',[[160,h*0.26,300],[560,h*0.3,360],[940,h*0.22,260]]);
 terraces(h*0.5,5,h*0.1,[HGRN,HGRN2,'#7BBE54']);
 X.save();X.globalAlpha=0.6;birds(t,120,h*0.2,3);X.restore()}
function skulYard(t,h=H){grad(SKY1,SKY2,0,h);sun(900,h*0.14,80,t*0.12);
 range(h*0.4,'#8EA6C9',[[150,h*0.22,280],[560,h*0.26,320],[930,h*0.2,240]]);
 house(260,h*0.72,560,330); // schoolhouse building
 rr(80,h*0.72-6,760,16,4,'#8B5A2B',4);
 X.save();X.translate(540,h*0.36);X.scale(1,1);rr(-230,-60,460,110,16,'#FBEFD5',8);txt('सानु पाठशाला',0,-4,54,P.crimson,{stroke:0,f:'Mukta'});X.restore();
 X.beginPath();X.moveTo(-20,h*0.78);X.bezierCurveTo(300,h*0.74,760,h*0.8,W+20,h*0.76);X.lineTo(W+20,h+20);X.lineTo(-20,h+20);X.closePath();fs('#9E8E4A',6)}
function kidsRow(t,mood){ // three classmates sitting/standing, simple palette variety
 [[-280,P.blue],[0,P.green],[280,P.saf]].forEach(([dx,col],i)=>{
  boy(600+dx,1760,0.62,{shirt:col,mood:mood||'happy',ph:t*3+i,run:0})})}

function c0(t){ // cover / hook
 morn(t);goat(300,1660,1.05,t);boy(760,1650,1.0,{mood:'happy',bag:P.crimson,ph:t*2,run:0.2});
 let p=ss(0.2,0.6,t);X.save();X.translate(540,760);X.scale(p,p);X.rotate(-0.03);rr(-480,-170,960,340,30,'#FBEFD5',9);
 txt('यदि बाख्राले एक दिन',0,-80,64,'#9E1B32',{stroke:0,f:'Mukta'});txt('स्कुल गइन् भने?',0,0,76,'#1F3A93',{stroke:0,f:'Mukta'});
 txt('के होला??',0,100,56,P.saf,{stroke:0,f:'Mukta'});X.restore();
 sub('यदि बाख्राले एक दिन स्कुल गइन् भने?',0.3,3.2,t,1500,48);
 txt('कथाबस्तु',540,180,70,'#F6B93B',{stroke:14});border();
}
function c1(t){ // morning, Sanu invites Kanchi to school
 morn(t);let k=ss(0,2.2,t);goat(lerp(260,420,k),1660,1.0,t);
 boy(760,1640,1.0,{mood:'happy',bag:P.crimson,wave:t*4});
 sub('कान्छी थिई सानु दाइको प्यारी सानी बाख्री।',0.3,3.2,t,330,56);
 bubble('कान्छी, आज तिमी पनि स्कुल जाने!',760,1320,620,1560,3.4,6.5,t,'सानु',52);
 border()}
function c2(t){ // arriving at school, classmates laugh, teacher shocked
 skulYard(t);let k=ss(0,2.4,t);
 goat(lerp(120,470,k),1760,0.95,t);boy(560,1700,0.85,{mood:'happy',bag:P.crimson,ph:t*3,run:k<1?0.5:0});
 kidsRow(t,t>2.6?'shout':'happy');
 sub('कान्छी झोला बोकी कक्षाभित्र पसिन्।',0.3,3.0,t,330,56);
 sub('सबै साथी हाँसे, शिक्षिका अचम्मित भइन्!',3.2,6.2,t,330,56);
 border()}
function c3(t){ // Kanchi eats the copybook / pencil, chaos
 skulYard(t);goat(540,1760,1.15,t);
 boy(880,1700,0.8,{mood:'sad',bag:P.crimson});kidsRow(t,'shout');
 if(t>0.1){let p=ss(0.1,0.4,t);X.save();X.translate(300,1560);X.scale(p,p);rr(-110,-70,220,140,10,'#F4F1E8',5);for(let i=0;i<4;i++)line(-90,-40+i*22,90,-40+i*22,'#999',4);X.restore()}
 sub('कान्छीले कापी चपायो, पेन्सिल पनि टोक्यो!',0.3,3.4,t,330,56);
 bubble('कान्छी! त्यो त लेख्ने हो, खाने होइन!',880,1360,760,1560,3.6,7,t,'सानु',48);
 border()}
function c4(t){ // race, Kanchi wins
 skulYard(t);let k=ss(0,3.2,t);
 goat(lerp(60,920,k),1800,1.0,t);
 boy(200,1780,0.6,{mood:'happy',ph:t*6,run:1});boy(420,1800,0.6,{mood:'happy',ph:t*6+1,run:1});
 sub('तर दौडमा कान्छी सबैभन्दा छिटो दौडी!',0.3,3.3,t,330,56);
 if(t>3.4){let p=ss(3.4,3.8,t);X.save();X.translate(820,1200);X.scale(p,p);burst('जित्यो!',0,0,160,0,10,1,P.mari,P.crimson,70)}
 sub('सबैले ताली बजाए, कान्छी जित्यो!',3.6,6.6,t,330,56);
 if(t>3.4)X.restore();
 border()}
function c5(t){ // restless indoors, looks out the window at the hills
 skulYard(t);goat(540,1700,1.1,t);boy(860,1680,0.85,{mood:'firm',bag:P.crimson});
 X.save();X.translate(300,1300);rr(-110,-150,220,300,10,'#8B5A2B',6);rr(-90,-130,180,260,0,'#BEE3F7',4);
 X.save();X.beginPath();X.rect(-90,-130,180,260);X.clip();range(60,'#6FAE4A',[[-30,110,90],[90,130,100]]);X.restore();X.restore();
 sub('तर बस्न नसकी ऊ झ्यालबाट घाँस हेर्न थाली।',0.3,3.4,t,330,56);
 bubble('कान्छी, तिमीलाई त डाँडा नै मन पर्छ, हैन?',860,1340,660,1540,3.6,7,t,'सानु',46);
 border()}
function c6(t){ // evening hillside, happy ending + moral + CTA
 morn(t);let k=ss(0,2.4,t);goat(lerp(760,420,k),1660,1.1,t);boy(220,1640,1.0,{mood:'happy',wave:t*3});
 sub('साँझमा सानुले कान्छीलाई डाँडामा लग्यो।',0.3,3.0,t,330,56);
 sub('घाँस खाँदै कान्छी सबैभन्दा खुशी देखिई।',3.2,6.0,t,330,56);
 sub('सबैको आफ्नै ठाउँ हुन्छ, जहाँ ऊ साँचो खुशी पाउँछ।',6.2,9.2,t,330,54);
 if(t>9.4){let p=ss(9.4,9.8,t);X.save();X.translate(540,1340);X.scale(p,p);rr(-470,-150,940,300,30,'#1F3A93',9);
  txt('कुन जनावर स्कुल गए हेर्न चाहनुहुन्छ?',0,-50,46,'#fff',{stroke:0,f:'Mukta'});txt('कमेन्टमा लेख्नुहोस्!',0,52,62,'#F6B93B',{stroke:0,f:'Mukta'});X.restore()}
 border()}
const DUR=[6,8,9,10,9,10,13],FN=[c0,c1,c2,c3,c4,c5,c6];
