// Kathabastu — सिको किन नजिकिँदै थियो? (Why Was the Scarecrow Getting Closer?)
// Full suspense / mild horror, all-ages-safe. "Crystal clay" 3D-look style (new for this
// episode): shapes shaded with radial/linear gradients + a specular highlight dot, instead
// of flat folk-art fills. Original characters: दिपक, निशा (his sister), हरि (neighbour boy).
// A malicious scarecrow is a real, unresolved threat — no tidy moral, no safe explaining-away.

function shade(hex, amt){ // lighten (amt>0) or darken (amt<0) a #rrggbb colour
 let n = parseInt(hex.slice(1), 16);
 let r = Math.min(255, Math.max(0, Math.round((n >> 16) + amt * 255)));
 let g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 0xff) + amt * 255)));
 let b = Math.min(255, Math.max(0, Math.round((n & 0xff) + amt * 255)));
 return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function cEll(x, y, rx, ry, base, rot = 0){ // glossy "clay" ellipse
 let hi = shade(base, 0.35), lo = shade(base, -0.32);
 X.save(); X.translate(x, y); X.rotate(rot);
 let g = X.createRadialGradient(-rx * 0.3, -ry * 0.4, 2, 0, 0, Math.max(rx, ry) * 1.4);
 g.addColorStop(0, hi); g.addColorStop(0.55, base); g.addColorStop(1, lo);
 X.beginPath(); X.ellipse(0, 0, rx, ry, 0, 0, PI * 2); X.fillStyle = g; X.fill(); ol(6); X.stroke();
 X.restore();
}
function cRR(x, y, w, h, r, base){ // glossy "clay" rounded rect
 let hi = shade(base, 0.35), lo = shade(base, -0.32);
 let g = X.createLinearGradient(x, y, x + w, y + h);
 g.addColorStop(0, hi); g.addColorStop(0.5, base); g.addColorStop(1, lo);
 X.beginPath(); X.roundRect(x, y, w, h, r); X.fillStyle = g; X.fill(); ol(6); X.stroke();
}
function spec(x, y, r, a = 0.85){ X.save(); X.globalAlpha = a; circ(x, y, r, '#fff', 0); X.restore(); }

// ---------- backgrounds ----------
function nightField(t, h = H){
 let g = X.createLinearGradient(0, 0, 0, h);
 g.addColorStop(0, '#0B1026'); g.addColorStop(0.6, '#1B2447'); g.addColorStop(1, '#2E3A6B');
 X.fillStyle = g; X.fillRect(0, 0, W, h);
 cEll(860, h * 0.14, 70, 70, '#F5F0DC');
 X.save(); for(let i = 0; i < 40; i++){ X.globalAlpha = 0.3 + 0.35 * Math.sin(t * 2 + i); circ(rnd(i + 2) * W, rnd(i * 7 + 2) * h * 0.45, 2 + rnd(i) * 2, '#fff', 0); } X.restore();
 range(h * 0.5, '#141b33', [[150, h * 0.22, 300], [560, h * 0.26, 340], [940, h * 0.2, 260]]);
 let g2 = X.createLinearGradient(0, h * 0.55, 0, h);
 g2.addColorStop(0, '#2b3b3a'); g2.addColorStop(1, '#13201f');
 X.fillStyle = g2; X.fillRect(0, h * 0.55, W, h * 0.45);
 X.save(); for(let i = 0; i < 26; i++){ X.globalAlpha = 0.45; circ(50 + (i * 71) % 1000, h * 0.6 + (i * 53) % 300, 2, '#bfe8e6', 0); } X.restore();
 for(let i = 0; i < 4; i++) rr(120 + i * 260, h * 0.6, 14, 90, 4, '#3a2a1a', 4);
}
function houseExt(t, h = H){
 nightField(t, h);
 rr(680, h * 0.46, 320, 260, 0, '#2a2020', 6);
 poly([680, h * 0.46, 840, h * 0.46 - 140, 1000, h * 0.46], '#1c1414', 5);
 X.save(); X.globalAlpha = 0.9 + 0.1 * Math.sin(t * 3); rr(760, h * 0.52, 100, 100, 4, '#F6D98A', 4); X.restore();
}
function houseInterior(t, h = H){
 let g = X.createLinearGradient(0, 0, 0, h);
 g.addColorStop(0, '#2a1c14'); g.addColorStop(1, '#140c08');
 X.fillStyle = g; X.fillRect(0, 0, W, h);
 X.save();
 let r = X.createRadialGradient(540, h * 0.42, 10, 540, h * 0.42, 560);
 r.addColorStop(0, `rgba(255,210,120,${0.45 + 0.1 * Math.sin(t * 4)})`); r.addColorStop(1, 'rgba(255,210,120,0)');
 X.fillStyle = r; X.fillRect(0, 0, W, h);
 X.restore();
 rr(280, h * 0.6, 520, 36, 8, '#5a3a22', 5);
}
function dawnField(t, h = H){
 let g = X.createLinearGradient(0, 0, 0, h);
 g.addColorStop(0, '#F4A35B'); g.addColorStop(0.5, '#F7D98A'); g.addColorStop(1, '#CFE7B0');
 X.fillStyle = g; X.fillRect(0, 0, W, h);
 cEll(880, h * 0.16, 80, 80, '#FFF3C4');
 range(h * 0.5, '#8aa0c9', [[150, h * 0.22, 300], [560, h * 0.26, 340], [940, h * 0.2, 260]]);
 let g2 = X.createLinearGradient(0, h * 0.55, 0, h);
 g2.addColorStop(0, '#7fae6a'); g2.addColorStop(1, '#4f7a42');
 X.fillStyle = g2; X.fillRect(0, h * 0.55, W, h * 0.45);
 for(let i = 0; i < 4; i++) rr(120 + i * 260, h * 0.6, 14, 90, 4, '#3a2a1a', 4);
}

// ---------- characters ----------
function clayKid(x, y, s, t, o = {}){
 X.save(); X.translate(x, y); X.scale(s * (o.flip ? -1 : 1), s);
 let ph = o.ph || 0, run = o.run || 0;
 let a = Math.sin(ph) * 0.5 * run, a2 = -a;
 let foot = (hx, an) => [hx + Math.sin(an) * 130, -140 + Math.cos(an) * 130];
 let f1 = foot(-16, a), f2 = foot(16, a2);
 limb(-16, -150, f1[0], f1[1], '#6a4a30', 20); limb(16, -150, f2[0], f2[1], '#6a4a30', 20);
 ell(f1[0], f1[1] - 2, 20, 10, '#241910', 4); ell(f2[0], f2[1] - 2, 20, 10, '#241910', 4);
 if(o.girl){ poly([-40, -210, 40, -210, 28, -110, -28, -110], o.skirt || '#C2496B', 6); }
 else{ cRR(-40, -205, 80, 65, 14, o.pants || '#4a3a2a'); }
 let up = o.arms === 'up';
 let sw = Math.sin(ph) * 0.6 * run;
 let hand = (sx, an) => up ? [sx * 2, -370] : [sx + Math.sin(an) * 90, -260 + Math.cos(an) * 90];
 let h1 = hand(-40, -sw - 0.2), h2 = hand(40, sw + 0.2);
 limb(-40, -260, h1[0], h1[1], o.skin || '#E3AE82', 16); limb(40, -260, h2[0], h2[1], o.skin || '#E3AE82', 16);
 cRR(-44, -280, 88, 120, 26, o.shirt || '#2E6FA6');
 cEll(0, -330, 50, 50, o.skin || '#E3AE82');
 if(o.girl){
  cEll(-54, -352, 15, 15, o.hair || '#241910'); cEll(54, -352, 15, 15, o.hair || '#241910');
  X.beginPath(); X.arc(0, -345, 52, PI, 2 * PI); X.fillStyle = o.hair || '#241910'; X.fill();
 } else {
  X.beginPath(); X.arc(0, -345, 52, PI * 1.05, PI * 1.95); X.fillStyle = o.hair || '#241910'; X.fill();
 }
 let m = o.mood || 'calm';
 circ(-16, -330, 6, '#1b1225', 0); circ(16, -330, 6, '#1b1225', 0);
 spec(-18, -333, 2); spec(14, -333, 2);
 if(m === 'scared'){ line(-28, -348, -6, -342, P.ink, 4); line(28, -348, 6, -342, P.ink, 4); ell(0, -312, 10, 14, '#7a2a2a', 3); }
 else if(m === 'mocking'){ X.beginPath(); X.arc(0, -310, 14, 0.1 * PI, 0.5 * PI); ol(4); X.stroke(); }
 else if(m === 'shout'){ ell(0, -312, 12, 16, '#7a2a2a', 3); }
 else{ X.beginPath(); X.arc(0, -312, 14, 0.15 * PI, 0.85 * PI); ol(4); X.stroke(); }
 X.restore();
}
function siko(x, y, s, t, o = {}){ // the scarecrow
 X.save(); X.translate(x, y); X.scale(s, s);
 line(0, -60, 0, -420, '#3a2a1a', 14); line(-140, -300, 140, -300, '#3a2a1a', 12);
 for(let i = 0; i < 5; i++){ let an = rnd(i) * 0.6 - 0.3; poly([-140 - i * 2, -300, -150 - i * 10, -300 + an * 40, -130 - i * 8, -310], '#C8901E', 2); }
 for(let i = 0; i < 5; i++){ let an = rnd(i + 9) * 0.6 - 0.3; poly([140 + i * 2, -300, 150 + i * 10, -300 + an * 40, 130 + i * 8, -310], '#C8901E', 2); }
 cRR(-60, -280, 120, 220, 18, o.sack || '#C9A36B');
 for(let i = 0; i < 6; i++){ let dx = -50 + i * 20; poly([dx, -62, dx - 8, -30 + rnd(i) * 20, dx + 8, -30 + rnd(i + 4) * 20], '#C8901E', 2); }
 cEll(0, -330, 56, 60, o.sack || '#C9A36B');
 for(let i = 0; i < 7; i++){ let an = -0.9 + i * 0.3; poly([Math.cos(an) * 50, -330 + Math.sin(an) * 50, Math.cos(an) * 70, -330 + Math.sin(an) * 70 - 20, Math.cos(an) * 40, -330 + Math.sin(an) * 40 - 10], '#E8B23A', 2); }
 if(o.menace){
  X.save(); X.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6);
  circ(-18, -335, 10, '#ff2d2d', 0); circ(18, -335, 10, '#ff2d2d', 0);
  X.restore();
 } else {
  line(-26, -343, -10, -329, P.ink, 5); line(-10, -343, -26, -329, P.ink, 5);
  line(10, -343, 26, -329, P.ink, 5); line(26, -343, 10, -329, P.ink, 5);
 }
 for(let i = 0; i < 4; i++) line(-16 + i * 11, -305, -10 + i * 11, -298, P.ink, 4);
 X.restore();
}

// ---------- scenes ----------
function c0(t){ // cover / hook — no voice, pure visual dread
 nightField(t); siko(860, 1750, 0.55, t, {});
 let p = ss(0.2, 0.6, t);
 X.save(); X.translate(540, 700); X.scale(p, p);
 cRR(-480, -170, 960, 340, 30, '#241633');
 txt('सिको किन', 0, -90, 66, '#F2E6CE', { stroke: 0, f: 'Mukta' });
 txt('नजिकिँदै थियो?', 0, 10, 70, '#E8B23A', { stroke: 0, f: 'Mukta' });
 X.restore();
 txt('कथाबस्तु', 540, 180, 66, '#F6B93B', { stroke: 14 });
}
function c1(t){ // context: village, grandfather's scarecrow, the siblings' routine
 houseExt(t); siko(880, 1790, 0.5, t, {});
 clayKid(380, 1710, 0.9, t, { shirt: '#2E6FA6', pants: '#2a2a3a', mood: 'calm' });
 clayKid(470, 1730, 0.78, t, { girl: true, skirt: '#C2496B', mood: 'calm' });
 sub('सानो गाउँको किनारमा बाजेले वर्षौं पहिले सिको बनाएका थिए।', 0.3, 3.0, t, 300, 50);
 sub('दिपक र निशा हरेक बिहान त्यसलाई झ्यालबाट नियाल्थे।', 3.2, 6.6, t, 300, 50);
}
function c2(t){ // the hook: it's moving closer
 nightField(t); siko(600, 1640, 0.95, t, {});
 clayKid(280, 1770, 0.95, t, { shirt: '#2E6FA6', mood: 'scared' });
 sub('तर यस हप्ता, सिको हरेक रात एक पाइला नजिक हुँदै थियो।', 0.3, 3.5, t, 300, 48);
 sub('बिहान सिको झ्यालनजिकै पुगिसकेको थियो!', 3.7, 6.9, t, 300, 52);
}
function c3(t){ // dread evidence: frost footprints vanish at the wall
 nightField(t);
 for(let i = 0; i < 8; i++) circ(170 + i * 95, 1760 - Math.sin(i) * 18, 10, '#bfe8e6', 0);
 rr(900, 1380, 90, 480, 0, '#201616', 5);
 sub('तुषारोमा पाइला भित्तासम्म पुगेर हराएका थिए।', 0.3, 3.8, t, 300, 50);
}
function c4(t){ // Hari mocks it, then the next morning
 if(t < 4.5){
  nightField(t); clayKid(540, 1700, 1.0, t, { shirt: '#C8641E', pants: '#3a2a1a', mood: 'mocking', ph: t * 3 });
  siko(540, 1360, 0.55, t, {});
  bubble('भूत भन्ने केही हुँदैन, आज राति म यसलाई सार्छु!', 540, 1340, 540, 1560, 0.3, 4.3, t, 'हरि', 44);
 } else {
  dawnField(t); siko(540, 1700, 1.0, t, {});
  X.save(); X.translate(680, 1540); cEll(0, 0, 24, 30, '#E8B23A'); X.restore();
  sub('भोलिपल्ट हरिको लालटिन सिकोको हातमा झुन्डिएको भेटियो।', 4.6, 7.9, t, 300, 46);
  sub('हरि फेरि कहिल्यै स्कुल आएन।', 8.1, 9.6, t, 300, 52);
 }
}
function c5(t){ // the diary reveal
 houseInterior(t);
 clayKid(360, 1620, 0.85, t, { shirt: '#2E6FA6', mood: 'scared' });
 clayKid(700, 1640, 0.72, t, { girl: true, skirt: '#C2496B', mood: 'scared' });
 cRR(420, 1420, 240, 160, 10, '#F4E8CC');
 for(let i = 0; i < 5; i++) line(450, 1450 + i * 24, 630, 1450 + i * 24, '#8a7a5a', 3);
 sub('बाजेको डायरीमा लेखिएको थियो — त्यो ठाउँ चिहान रहेछ।', 0.3, 3.6, t, 300, 46);
 sub('अनिकालमा अन्न चोरेको मान्छे माफी नपाई त्यहीं गाडिएको थियो।', 3.8, 6.9, t, 300, 44);
 sub('"ऊ अझै भोकै छ," डायरीमा लेखिएको थियो।', 7.1, 9.6, t, 300, 50);
}
function c6(t){ // climax: it's at the door, racing the clock
 nightField(t);
 siko(540, 1520, 1.1, t, { menace: true });
 clayKid(300, 1770, 0.9, t, { shirt: '#2E6FA6', mood: 'shout', ph: t * 5, run: t > 3.2 && t < 8.6 ? 1 : 0 });
 clayKid(780, 1770, 0.78, t, { girl: true, skirt: '#C2496B', mood: 'shout', ph: t * 5 + 1, run: t > 3.2 && t < 8.6 ? 1 : 0 });
 bubble('यसपालि हाम्रै गोदाम सबैभन्दा भरिएको छ!', 300, 1340, 300, 1560, 0.3, 3.0, t, 'दिपक', 44);
 sub('त्यही रात ढोका बाहिर सिको उभिएको थियो।', 3.2, 5.8, t, 300, 50);
 sub('अन्न थुन्दा रीस बढ्छ, अन्न दिंदा मन शान्त हुन्छ।', 6.0, 8.6, t, 300, 48);
 sub('दिपक र निशाले अन्न धमाधम बाहिर पुर्‍याए।', 8.8, 11.2, t, 300, 48);
}
function c7(t){ // resolution — and the shock ending
 if(t < 6.2){
  dawnField(t); siko(540, 1700, 1.0, t, {});
  sub('घाम झुल्कँदा सिको फेरि सामान्य भुसको मात्र थियो।', 0.3, 3.3, t, 300, 48);
  sub('तर छिमेकीको गोदाम अब झन् भरिएको थियो।', 3.5, 6.1, t, 300, 50);
 } else {
  nightField(t); siko(760, 1660, 0.95, t, { menace: t > 9.4 });
  sub('अर्को बिहान, छिमेकीको सिको पनि सरिसकेको थियो।', 6.4, 9.1, t, 300, 48);
  sub('तपाईंलाई के लाग्छ — हरि कहाँ गयो?', 9.4, 11.3, t, 300, 46);
  if(t > 11.6){
   let p = ss(11.6, 12.0, t);
   X.save(); X.translate(540, 1340); X.scale(p, p);
   cRR(-470, -170, 940, 260, 30, '#241633');
   txt('कमेन्टमा लेख्नुहोस्!', 0, 0, 62, '#F6B93B', { stroke: 0, f: 'Mukta' });
   X.restore();
  }
 }
}
const DUR = [4, 8, 8, 5, 10, 10, 12, 13.5], FN = [c0, c1, c2, c3, c4, c5, c6, c7];
