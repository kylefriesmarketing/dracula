/* =====================================================================
   THE UN-DEAD (DRACULA) — art.js. Procedural SVG fallbacks (generated
   stills preferred). Blood-and-shadow: chiaroscuro grounds, bone
   candlelight, cold moon-blue night, one arterial crimson. Also:
   ART.calendar(S) — the page-a-day almanac; ART.dossier(S) — the stack.
   ===================================================================== */
const ART = (() => {
const W=900, H=500;
function rng(s){ let h=1779033703^String(s).length;
  for(let i=0;i<String(s).length;i++){h=Math.imul(h^String(s).charCodeAt(i),3432918353);h=h<<13|h>>>19;}
  return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);
    return ((h^=h>>>16)>>>0)/4294967296;};}
const G=(id,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">`+st.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')+`</linearGradient>`;
const RG=(id,st)=>`<radialGradient id="${id}">`+st.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2]!==undefined?s[2]:1}"/>`).join('')+`</radialGradient>`;
const rect=(x,y,w,h,f,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${o!==undefined?` opacity="${o}"`:''}/>`;
const circ=(x,y,r,f,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o!==undefined?` opacity="${o}"`:''}/>`;
const path=(d,f,o,x)=>`<path d="${d}" fill="${f}"${o!==undefined?` opacity="${o}"`:''}${x||''}/>`;

const INK='#080406', STONE='#171216', STONE2='#0e0a0d', BONE='#e8dccb', BLOOD='#b31f2b',
  BLOODD='#6e0f16', MOON='#9fb8d8', MOOND='#3a4a66', CANDLE='#e0b25a', WINE='#3a0e18', NIGHT='#0b1020';

/* the blood moon / candle disc */
function moon(x,y,r,c=MOON,glow=.5){ return RG('m'+x+y,[[0,c,.95],[.6,c,.5],[1,c,0]])
  +circ(x,y,r*2.4,`url(#m${x}${y})`,glow)+circ(x,y,r,c,.92)
  +circ(x-r*.3,y-r*.2,r*.28,'#000',.08)+circ(x+r*.35,y+r*.3,r*.18,'#000',.07); }
function bloodmoon(x,y,r){ return RG('bm'+x,[[0,'#e05a52',.9],[.5,BLOOD,.6],[1,BLOOD,0]])
  +circ(x,y,r*2.6,`url(#bm${x})`)+circ(x,y,r,'#c23a3a',.94)
  +circ(x-r*.28,y-r*.15,r*.3,'#7c1119',.35)+circ(x+r*.3,y+r*.25,r*.2,'#7c1119',.3); }
/* a bat in flight */
function bat(x,y,s,c=INK){ return `<g transform="translate(${x},${y}) scale(${s})">`+
  path(`M0,0 q-8,-6 -18,-2 q-6,-8 -14,-4 q6,2 6,8 q-8,0 -10,6 q8,-2 12,2 q4,-6 12,-4 q4,4 8,2 q4,-2 8,2 q8,-4 12,2 q-2,-6 6,-8 q-8,-4 -14,4 q-10,-4 -18,2 z`,c)+
  `</g>`; }
function bats(r,n,c=INK){ let s='';
  for(let i=0;i<n;i++){ const x=80+r()*(W-160), y=60+r()*180, sc=.5+r()*.9;
    s+=`<g opacity="${.4+r()*.5}"><g transform="translate(${x},${y})"><g transform="scale(${sc})">`+
      path(`M0,0 q-7,-5 -15,-2 q-5,-6 -11,-3 q4,2 4,6 q-6,0 -8,5 q7,-2 10,1 q3,-5 10,-3 q3,3 6,1 q3,-2 6,2 q6,-3 10,1 q-2,-5 4,-6 q-6,-3 -11,3 q-8,-3 -15,1 z`,c)+
      `</g></g><animateTransform attributeName="transform" type="translate" values="0,0;${(r()-.5)*40},${(r()-.5)*24};0,0" dur="${5+r()*5}s" repeatCount="indefinite"/></g>`; }
  return s; }
function castleSil(y,c=INK){ return path(`M0,${y} L0,${y-90} L40,${y-90} L48,${y-120} L56,${y-90} L120,${y-90} L120,${y-160} L134,${y-160} L134,${y-190} L150,${y-190} L150,${y-160} L164,${y-160} L164,${y-90} L260,${y-90} L268,${y-130} L276,${y-90} L360,${y-90} L360,${y-230} L376,${y-230} L376,${y-270} L396,${y-270} L396,${y-230} L412,${y-230} L412,${y-90} L520,${y-90} L528,${y-120} L536,${y-90} L640,${y-90} L640,${y-140} L900,${y-90} L900,${y} Z`,c); }
function candleFlame(x,y,s=1){ return `<g transform="translate(${x},${y}) scale(${s})">`+
  RG('cf'+x,[[0,'#fff',.9],[.4,CANDLE,.85],[1,CANDLE,0]])+circ(0,-4,14,`url(#cf${x})`)+
  path(`M0,0 q-4,-8 0,-16 q4,8 0,16 z`,'#ffd98a',.95)+
  `<animateTransform attributeName="transform" type="scale" values="${s},${s};${s*1.04},${s*.94};${s},${s}" dur="2.4s" repeatCount="indefinite" additive="sum"/></g>`; }
function figs(r,y,n,sc,c,sp){ let s='';
  for(let i=0;i<n;i++){ const x=(W-sp)/2+r()*sp, h=(28+r()*10)*sc;
    s+=`<g transform="translate(${x},${y+r()*8})">`+
      path(`M0,0 q-4,-${h*.42} 0,-${h*.62} q3,-6 7,-6 q6,0 6,7 q0,6 -4,7 q6,3 6,${h*.36} l-3,${h*.32} l-4,-3 l-3,${h*.3} l-6,0 z`,c,.85+r()*.15)+`</g>`; }
  return s; }
function mist(r,y,c='#c9c2b0'){ let s='';
  for(let i=0;i<4;i++){ const yy=y+i*22; let d='';
    for(let x=-40;x<W+40;x+=60) d+=`M${x},${yy} q30,-14 60,0 t60,0`;
    s+=`<path d="${d}" stroke="${c}" stroke-width="${14-i*3}" fill="none" opacity="${.06+i*.02}"><animateTransform attributeName="transform" type="translate" values="0,0;${30+i*10},0;0,0" dur="${14+i*4}s" repeatCount="indefinite"/></path>`; }
  return s; }
function drip(x,y,len,c=BLOOD){ return path(`M${x},${y} q-2,${len*.5} 0,${len} q2,-${len*.5} 0,-${len} z`,c,.9)
  +circ(x,y+len,2.4,c,.9); }
function frame(){ return rect(0,0,W,14,'#000',.6)+rect(0,H-14,W,14,'#000',.6)
  +rect(0,0,14,H,'#000',.5)+rect(W-14,0,14,H,'#000',.5); }

const P={
title(r){ return G('t',[[0,'#120609'],[.5,'#26090e'],[1,'#0a0406']])+rect(0,0,W,H,'url(#t)')
  +bloodmoon(640,140,64)
  +castleSil(360,'#0a0608')
  +path(`M0,360 L0,300 L120,250 L300,320 L520,240 L720,310 L900,260 L900,360 Z`,'#0d090c')
  +bats(r,7)
  +mist(r,410)
  +frame();},
castle(r){ return G('ca',[[0,'#0a0d18'],[.5,'#141018'],[1,'#0c0a0e']])+rect(0,0,W,H,'url(#ca)')
  +moon(180,110,42,MOON,.5)
  +path(`M240,500 L240,120 L620,90 L900,150 L900,500 Z`,'#0c0a10')
  +path(`M240,120 L360,60 L620,90`,'none',1,` stroke="#161320" stroke-width="6"`)
  +Array.from({length:5},(_,i)=>rect(300+i*90,180+ (i%2)*20,26,54,'#05070e',.95)).join('')
  +RG('win',[[0,CANDLE,.9],[1,'#000',0]])+rect(430,150,22,40,'url(#win)')
  +circ(441,168,10,CANDLE,.55)
  /* the Count crawling down the wall, face-down */
  +`<g transform="translate(560,210)"><g>`+path(`M0,0 q18,-6 30,4 q8,8 4,22 q-10,-6 -20,0 q-2,-14 -14,-16 q-6,-6 0,-10 z`,'#060306')
  +path(`M0,0 l-16,10 M8,8 l-14,16 M22,4 l14,10 M26,20 l16,14`,'none',.9,` stroke="#060306" stroke-width="4"`)
  +`<animateTransform attributeName="transform" type="translate" values="0,0;-6,26;0,0" dur="9s" repeatCount="indefinite"/></g></g>`
  +bats(r,4)
  +mist(r,440,'#8090a8')
  +frame();},
brides(r){ return G('br',[[0,'#12090c'],[.5,'#20101a'],[1,'#160a10']])+rect(0,0,W,H,'url(#br)')
  +RG('room',[[0,CANDLE,.4],[1,'#000',0]])+circ(450,300,320,'url(#room)')
  +Array.from({length:3},(_,i)=>{const x=330+i*120;
    return `<g transform="translate(${x},250)">`+
      path(`M0,0 q-10,-70 6,-118 q6,-10 14,-10 q10,0 10,12 q0,10 -6,12 q12,6 10,100 l-6,${64} l-10,-6 l-8,6 z`,'#e8dcc8',.9)
      +path(`M2,-96 q10,-8 20,0 q-4,10 -10,10 q-6,0 -10,-10 z`,'#2a0e12',.8)
      +circ(8,-108,3,BLOOD,.85)+circ(18,-108,3,BLOOD,.85)+`</g>`;}).join('')
  +candleFlame(150,360,1.4)+candleFlame(760,350,1.2)
  +drip(455,270,26)
  +frame();},
whitby(r){ return G('wh',[[0,'#141822'],[.4,'#26202a'],[1,'#1a1016']])+rect(0,0,W,H,'url(#wh)')
  +moon(720,110,36,'#c9c2b0',.4)
  /* the abbey ruin on the cliff */
  +path(`M40,320 L40,180 L70,180 L70,140 L86,140 L86,180 L140,180 L140,120 L156,120 L156,180 L210,180 L210,200 L260,200 L260,320 Z`,'#0e0c12')
  +Array.from({length:3},(_,i)=>rect(96+i*40,210,16,44,'#05060a',.9)).join('')
  +path(`M0,320 L260,320 L340,360 L900,340 L900,500 L0,500 Z`,'#0a0a10')
  /* storm sea + a driven schooner */
  +Array.from({length:5},(_,i)=>{const yy=360+i*26; let d='';
    for(let x=-40;x<W+40;x+=50) d+=`M${x},${yy} q12,-16 26,-9 q12,5 8,12`;
    return `<path d="${d}" stroke="#3a4656" stroke-width="2.4" fill="none" opacity="${.5-i*.07}"><animateTransform attributeName="transform" type="translate" values="0,0;-50,0;0,0" dur="${8+i*2}s" repeatCount="indefinite"/></path>`;}).join('')
  +`<g transform="translate(560,368) rotate(-8)"><path d="M-56,0 q6,16 32,18 l64,0 q20,-4 26,-22 q-10,8 -20,10 l-70,0 q-18,-1 -32,-6 z" fill="#07070c"/><line x1="0" y1="0" x2="-6" y2="-56" stroke="#07070c" stroke-width="4"/><path d="M-6,-54 l30,4 l-6,30 q-20,6 -30,-2 z" fill="#1a1a22" opacity=".8"/></g>`
  +bats(r,3,'#0a0a10')
  +mist(r,420,'#6a7690')
  +frame();},
demeter(r){ return G('de',[[0,'#0e1220'],[.5,'#18141e'],[1,'#0c0a10']])+rect(0,0,W,H,'url(#de)')
  +moon(160,120,30,'#b8c4d8',.4)
  +Array.from({length:4},(_,i)=>{const yy=340+i*32; let d='';
    for(let x=-40;x<W+40;x+=54) d+=`M${x},${yy} q14,-18 28,-10 q12,6 8,13`;
    return `<path d="${d}" stroke="#39485c" stroke-width="2.6" fill="none" opacity="${.55-i*.08}"/>`;}).join('')
  /* the ship's wheel, a shape lashed to it */
  +`<g transform="translate(430,250)"><circle cx="0" cy="0" r="70" fill="none" stroke="#1c140e" stroke-width="10"/>`
  +Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<line x1="${Math.cos(a)*22}" y1="${Math.sin(a)*22}" x2="${Math.cos(a)*92}" y2="${Math.sin(a)*92}" stroke="#1c140e" stroke-width="7"/>`;}).join('')
  +circ(0,0,22,'#120c08')
  +path(`M-10,-58 q10,-14 20,0 q4,40 -2,86 q-8,6 -16,0 q-6,-46 -2,-86 z`,'#0a0608',.96)
  +path(`M-8,-54 l-14,-6 M8,-54 l14,-6 M-6,10 l-18,10 M6,10 l18,10`,'none',.9,` stroke="#0a0608" stroke-width="4"`)+`</g>`
  /* the great black dog bounding ashore */
  +`<g transform="translate(720,380)"><path d="M0,0 q-30,-8 -54,-2 q-8,-14 -22,-14 q6,6 4,14 q-16,4 -18,16 q10,-6 18,-2 q-6,10 2,18 q4,-12 16,-12 q20,6 44,2 q14,10 30,4 q-8,-8 -6,-18 q10,-2 4,-14 q-8,10 -18,6 z" fill="#050406"/><circle cx="-52" cy="-6" r="3" fill="#b31f2b"/></g>`
  +mist(r,430,'#5a6680')
  +frame();},
asylum(r){ return G('as',[[0,'#0c0a10'],[.5,'#14101a'],[1,'#0a080e']])+rect(0,0,W,H,'url(#as)')
  +rect(0,0,W,H,'#000',.2)
  /* barred cell window with moonlight */
  +`<g transform="translate(360,120)"><rect x="0" y="0" width="180" height="220" fill="#0a0c18"/>`
  +RG('cm',[[0,MOON,.55],[1,'#000',0]])+`<rect x="0" y="0" width="180" height="220" fill="url(#cm)"/>`
  +Array.from({length:4},(_,i)=>rect(12+i*44,0,7,220,'#05060c',.95)).join('')
  +Array.from({length:3},(_,i)=>rect(0,20+i*70,180,7,'#05060c',.95)).join('')+`</g>`
  /* flies swarming — Renfield's barometer */
  +Array.from({length:22},(_,i)=>{const x=200+r()*520, y=140+r()*260;
    return `<circle cx="${x}" cy="${y}" r="1.6" fill="#0a0608" opacity="${.5+r()*.4}"><animate attributeName="cx" values="${x};${x+(r()-.5)*40};${x}" dur="${1.5+r()*2}s" repeatCount="indefinite"/><animate attributeName="cy" values="${y};${y+(r()-.5)*30};${y}" dur="${1.5+r()*2}s" repeatCount="indefinite"/></circle>`;}).join('')
  +figs(r,410,1,1.5,'#060406',60)
  +candleFlame(140,380,1)
  +frame();},
lucy(r){ return G('lu',[[0,'#0e0a12'],[.5,'#18121a'],[1,'#100a10']])+rect(0,0,W,H,'url(#lu)')
  +RG('lr',[[0,CANDLE,.32],[1,'#000',0]])+circ(430,300,300,'url(#lr)')
  /* the window, a bat at the pane */
  +`<g transform="translate(560,90)"><rect x="0" y="0" width="150" height="200" fill="#0c1020"/>`
  +RG('lm',[[0,MOON,.5],[1,'#000',0]])+`<rect x="0" y="0" width="150" height="200" fill="url(#lm)"/>`
  +rect(72,0,6,200,'#05060c')+rect(0,96,150,6,'#05060c')+`</g>`
  +bat(600,150,1.2,'#060406')
  /* the bed + pale sleeper + garlic wreath */
  +rect(150,330,360,90,'#1a1015')+rect(150,320,360,16,'#241820')
  +path(`M180,326 q120,-16 300,0 l0,20 q-150,-12 -300,0 z`,'#d8cdba',.9)
  +circ(210,320,20,'#e8dcc8',.85)
  +Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return circ(430+Math.cos(a)*30,300+Math.sin(a)*22,7,'#e6e2c0',.8);}).join('')
  +circ(430,300,10,'#cdd0a0',.85)
  +candleFlame(120,360,1.1)
  +frame();},
tomb(r){ return G('to',[[0,'#0a0c16'],[.5,'#12101a'],[1,'#0a080e']])+rect(0,0,W,H,'url(#to)')
  +moon(730,120,30,'#aeb8cc',.4)
  /* the mausoleum */
  +path(`M300,360 L300,180 L360,120 L540,120 L600,180 L600,360 Z`,'#12101a')
  +path(`M300,180 L450,110 L600,180`,'none',1,` stroke="#07070c" stroke-width="8"`)
  +rect(410,220,80,140,'#05060a')
  +`<g transform="translate(450,250)"><rect x="-4" y="-20" width="8" height="70" fill="#3a3444"/><rect x="-20" y="-6" width="40" height="8" fill="#3a3444"/></g>`
  /* a single small red glow at the door — restraint */
  +circ(450,300,5,BLOOD,.85)
  +path(`M0,360 L900,360 L900,500 L0,500 Z`,'#08080e')
  +Array.from({length:5},(_,i)=>rect(120+i*150,330,30,30,'#0c0c14',.9)+path(`M${120+i*150},330 l15,-14 l15,14 z`,'#0c0c14',.9)).join('')
  +mist(r,420,'#6a7284')
  +frame();},
dossier(r){ return G('do',[[0,'#140d0a'],[.5,'#1e140e'],[1,'#100a08']])+rect(0,0,W,H,'url(#do)')
  +RG('lamp',[[0,CANDLE,.6],[.5,CANDLE,.24],[1,'#000',0]])+circ(450,240,240,'url(#lamp)')
  /* the desk, papers, a typewriter, a lamp */
  +rect(120,360,660,60,'#241610')+rect(120,352,660,12,'#3a2416')
  +Array.from({length:9},(_,i)=>{const x=180+r()*520, y=300+r()*54, rot=(r()-.5)*20;
    return `<g transform="translate(${x},${y}) rotate(${rot})">`+rect(-30,-20,60,40,'#e6dcc2',.92)+rect(-30,-20,60,40,'none',1,` stroke="#b0a488" stroke-width="1"`)
    +Array.from({length:4},(_,k)=>`<line x1="-24" y1="${-12+k*8}" x2="24" y2="${-12+k*8}" stroke="#6a5a44" stroke-width="1" opacity=".6"/>`).join('')+`</g>`;}).join('')
  +`<g transform="translate(450,320)"><rect x="-44" y="-20" width="88" height="34" fill="#1a1410"/><rect x="-40" y="-34" width="80" height="18" fill="#241a12"/>`
  +Array.from({length:10},(_,i)=>circ(-34+i*7.5,-2,3,'#3a2c1e')).join('')+`</g>`
  +candleFlame(650,320,1.2)
  +frame();},
carfax(r){ return G('cf',[[0,'#0a0a0e'],[.5,'#120e12'],[1,'#0a0709']])+rect(0,0,W,H,'url(#cf)')
  +rect(0,0,W,H,'#000',.25)
  +path(`M120,360 L120,150 Q450,90 780,150 L780,360 Z`,'#0c0a10')
  +RG('gap',[[0,MOON,.4],[1,'#000',0]])+path(`M410,150 Q450,120 490,150 L490,360 L410,360 Z`,'url(#gap)')
  /* stacked earth-boxes / coffins */
  +Array.from({length:6},(_,i)=>{const x=200+ (i%3)*180, y=280+Math.floor(i/3)*46;
    return `<g transform="translate(${x},${y})"><path d="M0,0 l70,-14 l0,32 l-70,14 z" fill="#1a120c"/><path d="M0,0 l70,-14 l-10,-8 l-70,14 z" fill="#241810"/><line x1="6" y1="4" x2="60" y2="-8" stroke="#0a0706" stroke-width="2"/></g>`;}).join('')
  /* rats — small red eyes in the dark */
  +Array.from({length:8},(_,i)=>{const x=160+r()*580,y=380+r()*80;return circ(x,y,1.8,BLOOD,.6);}).join('')
  +candleFlame(160,380,.9)
  +mist(r,430,'#4a5266')
  +frame();},
bite(r){ return G('bi',[[0,'#0c1020'],[.5,'#161020'],[1,'#0c0810']])+rect(0,0,W,H,'url(#bi)')
  +`<g transform="translate(620,80)"><rect x="0" y="0" width="150" height="210" fill="#0a0e1e"/>`
  +RG('bm2',[[0,MOON,.5],[1,'#000',0]])+`<rect x="0" y="0" width="150" height="210" fill="url(#bm2)"/>`
  +rect(72,0,5,210,'#05060c')+rect(0,100,150,5,'#05060c')+`</g>`
  +RG('cold',[[0,'#26324a',.5],[1,'#000',0]])+circ(400,280,320,'url(#cold)')
  /* two figures, restrained; one red thread */
  +figs(r,340,1,1.7,'#05060c',40)
  +path(`M430,250 q30,-10 54,6 q-20,20 -54,10 z`,'#060308',.9)
  +drip(452,262,30)
  +bat(560,180,1,'#05060c')
  +frame();},
chase(r){ return G('ch',[[0,'#1a1220'],[.4,'#2a1a20'],[1,'#140c12']])+rect(0,0,W,H,'url(#ch)')
  +RG('dusk',[[0,'#c25a3a',.6],[.5,'#7a2a2a',.3],[1,'#000',0]])+circ(700,160,180,'url(#dusk)')
  +circ(700,160,44,'#c96a44',.85)
  +path(`M0,300 L160,200 L320,290 L520,180 L720,280 L900,220 L900,500 L0,500 Z`,'#0e0a12')
  +path(`M0,360 L240,320 L520,360 L900,330 L900,500 L0,500 Z`,'#0a070e')
  /* a coach on the road */
  +`<g transform="translate(380,360)"><rect x="-30" y="-24" width="52" height="30" fill="#0a0608"/><circle cx="-22" cy="10" r="10" fill="none" stroke="#0a0608" stroke-width="3"/><circle cx="18" cy="10" r="10" fill="none" stroke="#0a0608" stroke-width="3"/><path d="M22,-16 q20,-2 30,6" stroke="#0a0608" stroke-width="3" fill="none"/></g>`
  /* wolves — eyes at the roadside */
  +Array.from({length:5},(_,i)=>{const x=150+i*140+r()*40;return circ(x,400+r()*40,2.2,BLOOD,.7)+circ(x+7,400+r()*40,2.2,BLOOD,.7);}).join('')
  +bats(r,3,'#0a0710')
  +frame();},
sea(r){ return G('se',[[0,'#0c1424'],[.5,'#101828'],[1,'#0a0e18']])+rect(0,0,W,H,'url(#se)')
  +moon(680,110,40,'#c2ccdc',.45)
  +Array.from({length:6},(_,i)=>{const yy=300+i*32; let d='';
    for(let x=-40;x<W+40;x+=52) d+=`M${x},${yy} q13,-15 26,-9 q11,5 7,12`;
    return `<path d="${d}" stroke="#2a3a52" stroke-width="2.4" fill="none" opacity="${.5-i*.06}"><animateTransform attributeName="transform" type="translate" values="0,0;-52,0;0,0" dur="${10+i*2}s" repeatCount="indefinite"/></path>`;}).join('')
  /* the schooner Czarina Catherine */
  +`<g transform="translate(430,300)"><path d="M-70,0 q8,20 40,22 l80,0 q24,-6 30,-26 q-12,10 -24,12 l-86,0 q-22,-1 -40,-6 z" fill="#0a0810"/><line x1="-10" y1="0" x2="-14" y2="-80" stroke="#0a0810" stroke-width="5"/><line x1="30" y1="0" x2="30" y2="-64" stroke="#0a0810" stroke-width="4"/><path d="M-14,-78 l40,6 l-4,50 q-24,8 -38,-2 z" fill="#1c2230" opacity=".85"/><path d="M30,-62 l28,6 l-4,40 q-16,4 -26,-2 z" fill="#1c2230" opacity=".8"/></g>`
  +bats(r,2,'#0a0810')
  +mist(r,420,'#48566e')
  +frame();},
borgo(r){ return G('bo',[[0,'#241422'],[.35,'#3a1a20'],[.7,'#7a3020'],[1,'#2a1010']])+rect(0,0,W,H,'url(#bo)')
  /* the sun dying between the peaks */
  +RG('set',[[0,'#ffd27a',.9],[.4,'#e0703a',.7],[1,'#7a2020',0]])+circ(450,320,150,'url(#set)')
  +circ(450,330,50,'#f0b060',.9)
  +path(`M0,340 L150,180 L280,300 L420,150 L470,150 L600,290 L760,170 L900,320 L900,500 L0,500 Z`,'#0e0810')
  +path(`M0,360 L260,320 L900,360 L900,500 L0,500 Z`,'#0a060c')
  /* the cart with the box */
  +`<g transform="translate(450,360)"><rect x="-40" y="-26" width="80" height="26" fill="#1a120c"/><path d="M-40,-26 l80,0 l-8,-8 l-64,0 z" fill="#241810"/><circle cx="-28" cy="6" r="12" fill="none" stroke="#0a0608" stroke-width="3"/><circle cx="26" cy="6" r="12" fill="none" stroke="#0a0608" stroke-width="3"/></g>`
  /* the Szgany drivers, knives glinting against the last light */
  +Array.from({length:4},(_,i)=>{const x=300+i*95, y=352;
    return `<g transform="translate(${x},${y})">`+
      path(`M0,0 q-4,-14 0,-22 q3,-5 7,-5 q6,0 6,7 q0,5 -4,6 q6,3 6,10 l-3,10 l-4,-3 l-3,9 l-6,0 z`,'#0a0608',.95)+
      `<line x1="10" y1="-6" x2="22" y2="-20" stroke="${BONE}" stroke-width="1.6" opacity=".75"/></g>`;}).join('')
  +bats(r,3,'#0a0608')
  +frame();},
crate(r){ return G('cr',[[0,'#0e0b10'],[.5,'#161018'],[1,'#0e0a0c']])+rect(0,0,W,H,'url(#cr)')
  /* a rainy Whitby window, cold night behind */
  +`<g transform="translate(600,60)"><rect x="0" y="0" width="180" height="230" fill="#0c1020"/>`
  +RG('cw',[[0,MOON,.4],[1,'#000',0]])+`<rect x="0" y="0" width="180" height="230" fill="url(#cw)"/>`
  +rect(86,0,5,230,'#05060c')+rect(0,110,180,5,'#05060c')+`</g>`
  +Array.from({length:16},(_,i)=>{const x=600+r()*180;return `<line x1="${x}" y1="${60+r()*40}" x2="${x-6}" y2="${120+r()*80}" stroke="#4a5872" stroke-width="1" opacity=".4"/>`;}).join('')
  +RG('crlamp',[[0,CANDLE,.55],[.5,CANDLE,.2],[1,'#000',0]])+circ(360,250,240,'url(#crlamp)')
  /* the desk + the open crate spilling papers */
  +rect(60,360,660,70,'#241610')+rect(60,352,660,12,'#3a2416')
  +`<g transform="translate(300,300)"><path d="M-80,60 l160,0 l-14,-90 l-132,0 z" fill="#2a1a10"/><path d="M-80,60 l-16,-14 l0,-84 l16,10 z" fill="#1c120a"/><path d="M-94,-38 l14,10 l160,0 l-12,-16 l-150,0 z" fill="#34210f"/>`
  +Array.from({length:5},(_,i)=>`<rect x="${-60+i*8}" y="${-30-i*4}" width="60" height="40" fill="#e6dcc2" opacity=".9" transform="rotate(${(r()-.5)*16} ${-30+i*8} ${-10-i*4})"/>`).join('')+`</g>`
  +candleFlame(150,360,1.1)
  +drip(360,150,20)
  +frame();},
ritual(r){ return G('ri',[[0,'#120809'],[.5,'#1e0d10'],[1,'#0c0608']])+rect(0,0,W,H,'url(#ri)')
  /* a single strong lamp cone onto one manuscript */
  +`<path d="M360,0 L300,500 L620,500 L560,0 Z" fill="#2a1c10" opacity=".18"/>`
  +RG('rilamp',[[0,'#ffe6a8',.7],[.5,CANDLE,.28],[1,'#000',0]])+circ(450,300,220,'url(#rilamp)')
  +rect(120,380,660,60,'#241610')+rect(120,372,660,12,'#3a2416')
  /* the manuscript, red seeping from its edges */
  +`<g transform="translate(450,330)"><rect x="-90" y="-40" width="180" height="80" fill="#e8dcc2"/><rect x="-90" y="-40" width="180" height="80" fill="none" stroke="#b0a488" stroke-width="1.5"/>`
  +Array.from({length:7},(_,k)=>`<line x1="-78" y1="${-30+k*9}" x2="78" y2="${-30+k*9}" stroke="${k%3===1?'#b31f2b':'#6a5a44'}" stroke-width="${k%3===1?1.6:1}" opacity="${k%3===1?.9:.55}"/>`).join('')
  +`</g>`
  +RG('riblood',[[0,BLOOD,.6],[1,'#000',0]])+`<ellipse cx="450" cy="372" rx="130" ry="14" fill="url(#riblood)"/>`
  +drip(390,368,26)+drip(510,368,20)
  +candleFlame(700,360,1.2)
  +frame();},
};
/* the ending arts reuse scene painters; a couple of aliases */
P.wake=P.dossier;

function paint(container,key,seed){
  const r=rng(seed||key);
  const fn=P[key]||P.title;
  container.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${fn.call(P,r)}</svg>`;
}

/* =====================================================================
   THE CALENDAR — a page-a-day almanac with a sun/moon disc, for the HUD.
   phase flips the disc; the current day glows; deadlines mark in blood.
   ===================================================================== */
function calendar(S){
  const day=S?S.day:1, night=S&&S.phase==='night';
  const W2=150, H2=30, pages=10, base=Math.max(1, day-4);
  let s=`<svg width="${W2}" height="${H2}" viewBox="0 0 ${W2} ${H2}" xmlns="http://www.w3.org/2000/svg">`;
  /* the disc */
  if(night){
    s+=RG('cmoon',[[0,'#c2ccdc',.9],[.7,'#7f9dc4',.4],[1,'#7f9dc4',0]])
      +`<circle cx="14" cy="15" r="13" fill="url(#cmoon)"/>`
      +`<circle cx="14" cy="15" r="8.5" fill="#c9d4e4"/><circle cx="17" cy="12" r="7" fill="#171216"/>`;
  } else {
    s+=RG('csun',[[0,'#ffe0a0',.95],[.7,'#e0b25a',.4],[1,'#e0b25a',0]])
      +`<circle cx="14" cy="15" r="13" fill="url(#csun)"/><circle cx="14" cy="15" r="7.5" fill="#f0c874"/>`;
  }
  /* the page strip */
  for(let i=0;i<pages;i++){
    const d=base+i, x=34+i*11.4, cur=d===day, done=d<day;
    s+=`<rect x="${x}" y="8" width="9.6" height="15" rx="1" fill="${done?'#2a1c12':'#0e0a0d'}" stroke="${cur?'#b31f2b':'#3a1c22'}" stroke-width="${cur?1.4:1}"/>`;
    if(done) s+=`<line x1="${x+1.5}" y1="12" x2="${x+8}" y2="12" stroke="#5a4430" stroke-width="1"/><line x1="${x+1.5}" y1="16" x2="${x+8}" y2="16" stroke="#5a4430" stroke-width="1"/>`;
    if(cur) s+=`<circle cx="${x+4.8}" cy="15.5" r="2" fill="#d8434c"/>`;
  }
  return s+`</svg>`;
}
/* a compact paper-stack glyph for the Dossier instrument (engine builds the rest) */
function dossier(S){
  const n=S?Object.keys(S.dossier.docs||{}).length:0;
  let s=`<svg width="26" height="22" viewBox="0 0 26 22">`;
  for(let i=0;i<Math.min(4,Math.max(1,n));i++)
    s+=`<rect x="${3+i*1.6}" y="${12-i*3}" width="18" height="8" rx="1" fill="#e6dcc2" stroke="#7a5a34" transform="rotate(${(i%2?2:-2)} 12 14)"/>`;
  return s+`</svg>`;
}
return { paint, calendar, dossier };
})();
