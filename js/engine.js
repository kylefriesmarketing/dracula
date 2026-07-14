/* =====================================================================
   THE UN-DEAD (DRACULA) — engine.js
   The instruments: THE DOSSIER (assembled documents; gates action),
   THE CALENDAR (day/night + the clock), FAITH (0-6; the will to believe
   in time), INFECTION (the bitten one's turning + the two-way LINK).
   A relay of narrators, authored in the novel's order. The Count is never
   a narrator — only inferred. Cross-run: the Dossier is remembered; the
   grail is losing no one; the secret is THE RECORD KEPT.
   ===================================================================== */
(() => {
const NODES=STORY.nodes, ENDINGS=STORY.endings, REGIONS=STORY.regions, DOCS=STORY.docs;
const K_P='dracula_persist', K_R='dracula_run';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const NARR={ jonathan:'Jonathan Harker · journal', mina:'Mina Murray · journal',
  lucy:'Lucy Westenra · diary', seward:'Dr. Seward · phonograph diary',
  vanhelsing:'Van Helsing · memorandum', band:'the band · assembled papers',
  log:'the Demeter · ship’s log', news:'the Dailygraph · column',
  telegram:'by telegram', arthur:'Arthur Holmwood', quincey:'Quincey Morris',
  editor:'You · the Editor · Whitby, 1903', redink:'the Red Ink · a hand not living',
  count:'the Count · a memory in the blood' };

/* ---------------- persistence ---------------- */
function defP(){ return { runs:0, endings:{}, testaments:[], deeds:{}, docsSeen:{},
  luciaSaved:false, quinceyLived:false, minaCleansed:false, recordKept:false,
  bestKept:0, lastTitle:null, lastKind:null, lastDossier:[] }; }
function loadP(){ try{ const p=JSON.parse(localStorage.getItem(K_P));
  if(p){ const d=defP(); const o=Object.assign(d,p); o.deeds=p.deeds||{}; o.docsSeen=p.docsSeen||{}; return o; } }catch(e){}
  return defP(); }
function saveP(){ localStorage.setItem(K_P, JSON.stringify(P)); }
let P=loadP();

function newRun(){ return { node:'ed_crate', day:1, phase:'day', narrator:'editor',
  editor:{origin:null}, stats:{insight:1,nerve:1,mercy:1,will:1},
  corruption:0, fracture:0, canon:{}, bloodMemory:0, minaTrust:3,
  dossier:{docs:{}}, faith:1, infection:{who:null,level:0},
  link:{open:false, minaInCouncil:true}, boxes:{total:50, sterilized:0},
  lost:[], flags:{}, route:[] }; }
let S=null, lastCorr=0;
function saveRun(){ if(S) localStorage.setItem(K_R, JSON.stringify(S)); }
function clearRun(){ localStorage.removeItem(K_R); }
function loadRun(){ try{ return JSON.parse(localStorage.getItem(K_R)); }catch(e){ return null; } }

const fmt=t=>String(typeof t==='function'?t(S,P):t);

function show(id){ ['title-screen','game-screen','ending-screen','gallery']
  .forEach(s=>$(s).classList.toggle('hidden', s!==id)); }

/* the Count's nearness — drives the dread drone and Renfield's flies */
function nearness(){
  if(!S) return 0;
  const reg=NODES[S.node]?NODES[S.node].region:'title';
  let n=0;
  if(S.phase==='night') n+=2;
  if(['castle','brides','carfax','bite','tomb','borgo'].includes(reg)) n+=1;
  if(S.infection&&S.infection.level) n+=Math.min(2,Math.ceil(S.infection.level/3));
  if(S.flags.countNear) n+=2;
  if(S.flags.countAtSea||S.flags.countDormant) n-=3;
  return clamp(n,0,6);
}

/* ---------------- documents: assemble & the leak ---------------- */
function addDoc(id, scope){
  if(!DOCS[id]) return;
  const cur=S.dossier.docs[id];
  const sc = scope||'shared';
  if(!cur){ S.dossier.docs[id]={scope:sc, leaks:false}; }
  else if(sc==='shared'){ cur.scope='shared'; }
  P.docsSeen[id]=1;
  /* the two-way door: a shared paper, with Mina in council and the link open, leaks */
  if(sc==='shared' && S.link.open && S.link.minaInCouncil && DOCS[id].sensitive){
    S.dossier.docs[id].leaks=true;
    S.flags.leakCount=(S.flags.leakCount||0)+1;
  }
}

/* ---------------- title: the record grows ---------------- */
function titleScreen(){
  show('title-screen');
  paintScene($('title-art'),'title','r'+P.runs);
  AUDIO.setScene('title',1,'night');
  $('btn-continue').classList.toggle('hidden', !loadRun());
  const el=$('title-song');
  if(!P.runs){
    el.innerHTML='<span class="muse">A crate has come to Whitby under a dead man’s signature — the hunters’ own journals, letters, telegrams, and a final set of pages no one remembers writing. The pages are changing. Names disappear. Red sentences surface overnight in a hand that belongs to no living person. Mina Harker has summoned you to reconstruct what truly happened, and to decide what the book should become — before it finishes becoming <em>him</em>. Every page is evidence. Every correction feeds him.</span>';
  } else {
    const vv=P.testaments.slice(-4).map(v=>`<span class="verse">${v}</span>`).join('');
    el.innerHTML='<span class="muse">The manuscript remembers —</span>'+vv;
  }
}
$('btn-begin').onclick=()=>{ S=newRun(); show('game-screen'); render(S.node); };
function migrate(s){ if(!s) return s;
  if(!s.dossier) s.dossier={docs:{}};
  if(!s.editor) s.editor={origin:null};
  if(!s.stats) s.stats={insight:1,nerve:1,mercy:1,will:1};
  if(s.corruption===undefined) s.corruption=0;
  if(s.fracture===undefined) s.fracture=0;
  if(s.bloodMemory===undefined) s.bloodMemory=0;
  if(s.minaTrust===undefined) s.minaTrust=3;
  if(!s.canon) s.canon={};
  return s; }
$('btn-continue').onclick=()=>{ const r=loadRun(); if(!r) return titleScreen();
  S=migrate(r); show('game-screen'); render(S.node); };

/* ---------------- galleries ---------------- */
let galleryReturn='title';
$('gallery-close').onclick=()=>{ if(galleryReturn==='game'&&S){ show('game-screen'); render(S.node); } else titleScreen(); };

function docCard(id, state){
  const d=DOCS[id]; if(!d) return '';
  const st=state||{scope:'shared'};
  const cls=['doc-card', d.type||'', st.scope==='private'?'private':'', st.leaks?'leaks':''].filter(Boolean).join(' ');
  return `<div class="${cls}">${st.leaks?'<span class="doc-leak-tag">he may know this</span>':''}
    <div class="doc-head"><span class="doc-hand">${d.hand}</span><span class="doc-date">${d.date}</span></div>
    <div class="doc-title">${d.title}</div>
    <div class="doc-sum">${d.summary}</div>
    <div class="doc-scope">${st.scope==='private'?'held privately — not yet in the record':'in the assembled record'}</div></div>`;
}
function openDossier(fromGame){
  galleryReturn=fromGame?'game':'title';
  let h='';
  if(S && Object.keys(S.dossier.docs).length){
    const ids=Object.keys(S.dossier.docs);
    const shared=ids.filter(i=>S.dossier.docs[i].scope==='shared').length;
    const leaks=ids.filter(i=>S.dossier.docs[i].leaks).length;
    h+=`<div class="doss-intro">Mina’s achievement: every scrap set in order, so the band may at last see the shape of the thing. <b>${ids.length}</b> documents assembled — ${shared} in the shared record${leaks?`, <span style="color:var(--blood-lt)">${leaks} of them the enemy may now read</span>`:''}. The band can only do what the record supports.</div>`;
    h+=`<div class="doc-stack">`+ids.map(i=>docCard(i,S.dossier.docs[i])).join('')+`</div>`;
  } else {
    const seen=Object.keys(P.docsSeen);
    h+=`<div class="doss-intro">The remembered record — every document you have ever recovered, across all your readings of the case. <b>${seen.length}</b> of ${Object.keys(DOCS).length} papers known. Begin the hunt to assemble them anew.</div>`;
    h+= seen.length?`<div class="doc-stack">`+seen.map(i=>docCard(i,{scope:'shared'})).join('')+`</div>`
      :`<div class="doss-intro" style="font-style:italic">Nothing recovered yet. Open the record.</div>`;
  }
  $('gallery-title').textContent='The Dossier';
  $('gallery-body').innerHTML=h;
  show('gallery');
}
$('btn-dossier').onclick=()=>openDossier(false);

$('btn-band').onclick=()=>{
  const lost=(S&&S.lost)||(P.lastLost||[]);
  let h=`<div class="gallery-sub">The band that assembles against the thing in the dark — and the ones the hunt has cost. Loss is remembered; the record keeps its dead.</div>`;
  h+=Object.entries(STORY.cast).map(([k,c])=>{
    const dead=(S&&S.lost&&S.lost.includes(k));
    return `<div class="cast-entry${dead?' dead':''}"><div class="cast-name">${c.name}${dead?' †':''}</div><div class="cast-role">${c.role}</div><div class="cast-note">${c.note}</div></div>`;}).join('');
  $('gallery-title').textContent='The Band & the Lost';
  $('gallery-body').innerHTML=h;
  galleryReturn='title'; show('gallery');
};
$('btn-outcomes').onclick=()=>{
  const ids=Object.keys(ENDINGS);
  const got=ids.filter(i=>P.endings[i]).length;
  let h='';
  h+=`<div class="gallery-sub">${got} of ${ids.length} fates the Editor can choose for the manuscript. The book loses Lucy, and Quincey, and marks Mina — reconstruct it whole and you open the deepest note, <b>The Author at the End</b>.</div>`;
  const grail=[['luciaSaved','Lucy saved from the tomb'],['quinceyLived','Quincey through the last charge alive'],['minaCleansed','Mina cleansed before the turning'],['recordKept','The Author at the End — the true secret']];
  h+=`<div class="grid-cells" style="margin-bottom:1.4em">`+grail.map(([f,t])=>
    `<div class="cell ${P[f]?'k-secret':'locked'}"><span class="ek">${P[f]?'achieved':'unearned'}</span>${t}</div>`).join('')+`</div>`;
  h+=`<div class="grid-cells">`+ids.map(i=>{ const e=ENDINGS[i];
    const K={death:'a body taken',lost:'an unquiet close',survive:'a fate, at a price',true:'the honest book',secret:'past the last page'}[e.kind]||e.kind;
    return P.endings[i]
      ? `<div class="cell k-${e.kind}"><span class="ek">${K}</span>${e.title}</div>`
      : `<div class="cell locked">— unread —</div>`; }).join('')+`</div>`;
  const DD=window.DEEDS||[], earned=DD.filter(d=>P.deeds[d.id]).length;
  h+=`<div class="gallery-sub" style="margin-top:1.6em">The Testaments — ${earned} of ${DD.length} deeds of the hunt. Earned once, kept forever.</div>`;
  h+=`<div class="grid-cells">`+DD.map(d=>P.deeds[d.id]
    ? `<div class="cell k-secret"><span class="ek">done</span>${d.name}<span class="deed-note">${d.note}</span></div>`
    : `<div class="cell locked">— undone —</div>`).join('')+`</div>`;
  $('gallery-title').textContent='How the Record Closes';
  $('gallery-body').innerHTML=h;
  galleryReturn='title'; show('gallery');
};

/* ---------------- scene painter: image first, SVG fallback ------------ */
function paintScene(el, key, seed){
  if (typeof IMAGES!=='undefined' && IMAGES.has(key)){
    const cur=el.querySelector('img.scene-img');
    if(cur && cur.dataset.key===key) return;
    const img=document.createElement('img');
    img.className='scene-img'; img.dataset.key=key; img.alt='';
    img.style.opacity='0';
    img.onerror=()=>ART.paint(el,key,seed);
    const reveal=()=>{ setTimeout(()=>{img.style.opacity='1';},30);
      setTimeout(()=>{[...el.children].forEach(c=>{if(c!==img)c.remove();});},1000); };
    img.onload=reveal; img.src=IMAGES.url(key); el.appendChild(img);
    if(img.complete&&img.naturalWidth>0) reveal();
  } else ART.paint(el, key, seed);
}

/* ---------------- rail: five acts ---------------- */
function paintRail(){
  const reg=REGIONS[NODES[S.node].region]||{act:1};
  const act=reg.act===undefined?1:reg.act; S.lastAct=act;
  const numeral=['❦','I','II','III','IV','V','❦'][act]||'·';
  const toplab=act===0?'OPEN':act===6?'CLOSE':'ACT';
  let s=`<svg viewBox="0 0 44 520" preserveAspectRatio="xMidYMin meet">`;
  s+=`<text x="22" y="26" text-anchor="middle" font-size="7.5" fill="#6f5f58" font-family="sans-serif" letter-spacing="1.5">${toplab}</text>`;
  s+=`<text x="22" y="47" text-anchor="middle" font-size="18" fill="#b31f2b" font-family="sans-serif" font-weight="800">${numeral}</text>`;
  STORY.ACTS.forEach((c,i)=>{
    const y=86+i*76, on=i+1===act, done=i+1<act;
    s+=`<circle cx="22" cy="${y}" r="${on?6:4}" fill="${on?'#b31f2b':done?'#5c2028':'none'}" stroke="${on?'#b31f2b':'#3a1c22'}" stroke-width="1.5"/>`;
    if(i<STORY.ACTS.length-1) s+=`<line x1="22" y1="${y+8}" x2="22" y2="${y+68}" stroke="#241016" stroke-width="1.5"/>`;
    if(on) s+=`<circle cx="22" cy="${y}" r="10" fill="none" stroke="#b31f2b" stroke-width="1" opacity=".4"><animate attributeName="r" values="8;12;8" dur="3.4s" repeatCount="indefinite"/></circle>`;
  });
  $('clock-rail').innerHTML=s+`</svg>`;
}

/* ---------------- HUD ---------------- */
function hudDossier(){
  const ids=Object.keys(S.dossier.docs);
  const n=ids.length, leaks=ids.filter(i=>S.dossier.docs[i].leaks).length;
  let bars='';
  for(let i=0;i<8;i++){ const on=i<n; const leak=i<leaks;
    bars+=`<i class="${on?(leak?'leak':'on'):''}" style="height:${8+i*1.5}px"></i>`; }
  return `<div class="doss-row" role="button" tabindex="0" title="THE DOSSIER — the assembled documents. The band can only do what the collected record supports. Click to read it." aria-label="The Dossier: ${n} documents assembled">
    <span class="dlab">dossier</span><div class="doss-stack">${bars}</div>
    <div class="doss-count">${n}<span>docs</span></div></div>`;
}
function hudCalendar(){
  const mode=S.phase==='night'?'night':'day';
  return `<div class="cal-row" role="img" aria-label="Day ${S.day}, ${mode}" title="THE CALENDAR — the clock. Dracula is potent by night, constrained by day. The hunt runs against real deadlines: Lucy’s nights, the fifty boxes, the ship to Varna, sunset at the Pass.">
    <div class="cal-head">${ART.calendar(S)}<span class="cal-day">day <b>${S.day}</b></span></div>
    <span class="cal-mode ${mode}">${S.phase==='night'?'★ night — he walks':'☀ day — he rests'}</span></div>`;
}
function pips(n){ return Array.from({length:6},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join(''); }
function hudFaith(){
  const f=clamp(S.faith,0,6);
  return `<div class="gauge-row faith-row${f<=2?' low':''}" role="img" aria-label="Faith ${f} of 6" title="FAITH — the band’s will to believe the impossible in time. Low, they hesitate and arrive too late; high, they do the mad, necessary things — the garlic, the transfusion, the stake.">
    <span class="gico">✝</span><span class="glab">faith</span><div class="pips">${pips(f)}</div></div>`;
}
function hudInfection(){
  if(!S.infection.who) return '';
  const lvl=clamp(S.infection.level,0,6);
  const who=S.infection.who==='lucy'?'Lucy':'Mina';
  let tag='';
  if(S.link.open) tag=`<div class="link-tag ${S.link.minaInCouncil?'leaking':''}">the link is open${S.link.minaInCouncil?' — she is in the room':''}</div>`;
  return `<div class="gauge-row infect-row${lvl>=4?' high':''}" role="img" aria-label="${who}'s turning ${lvl} of 6" title="INFECTION — the turning meter for the bitten. As it rises comes the two-way telepathic link to the Count — a way to hunt him, and to be hunted. Reach him before it completes.">
    <span class="gico">🩸</span><span class="glab">turning · <b>${who}</b></span><div class="pips">${pips(lvl)}</div></div>${tag}`;
}
function hudRedInk(){
  const c=clamp(S.corruption,0,100), pct=Math.round(c);
  const lvl = c>=80?'high':c>=45?'mid':'';
  const fr = S.fracture>0?`<span class="frac" title="FRACTURE — incompatible truths held at once. High Fracture opens paradox routes but makes the finale unstable.">✕${S.fracture}</span>`:'';
  const bm = S.bloodMemory>0?`<div class="bm-row${S.bloodMemory>=4?' full':''}" title="BLOOD MEMORY — how deep you have drunk of the red. Each memory is the Count's own POV — a true advantage and a deep taint. At the fourth you have Inherited, and read his marginal notes.">${'●'.repeat(S.bloodMemory)}${'○'.repeat(4-S.bloodMemory)}<span>blood memory</span></div>`:'';
  return `<div class="redink-row ${lvl}" role="img" aria-label="The Red Ink corruption ${pct} of 100${S.bloodMemory?', blood memory '+S.bloodMemory+' of 4':''}" title="THE RED INK — how much of the manuscript the Count has authored. Accepting his corrections, drinking blood memory, and speaking his invitations raise it. High Red Ink closes the clean endings and opens the predator's.">
    <div class="ri-head"><span class="ri-lab">the red ink</span>${fr}</div>
    <div class="ri-bar"><div class="ri-fill" style="width:${pct}%"></div></div>${bm}</div>`;
}
const ORIGIN_NAME={archivist:'The Archivist',physician:'The Physician',solicitor:'The Solicitor',occultist:'The Occultist'};
function hudStats(){
  const s2=S.stats, cell=(k,g,t)=>`<span class="stat" title="${t}"><b>${g}</b>${s2[k]}</span>`;
  const org=ORIGIN_NAME[S.editor.origin]?`<span class="origin-tag" title="Your Editor's training — it changes what you notice, what tempts you, and which corrections your hand can make.">${ORIGIN_NAME[S.editor.origin]}</span>`:'';
  return `<div class="stats-wrap">${org}<div class="stats-row" role="img" aria-label="Insight ${s2.insight}, Nerve ${s2.nerve}, Mercy ${s2.mercy}, Will ${s2.will} of 7">
    ${cell('insight','I','INSIGHT — expose corruptions, read testimony, construct deductions.')}${cell('nerve','N','NERVE — enter dangerous memories, withstand the dark.')}${cell('mercy','M','MERCY — preserve humanity, cure, spare, gain trust.')}${cell('will','W','WILL — reject compulsion, revoke invitations, perform seals.')}</div></div>`;
}
function paintHUD(){
  let h=`<div class="hud-panel">${hudDossier()}<div class="hud-sep"></div>${hudCalendar()}<div class="hud-sep"></div>${hudRedInk()}<div class="hud-sep"></div>${hudFaith()}`;
  if(S.infection.who) h+=`<div class="hud-sep"></div>${hudInfection()}`;
  if(S.editor&&S.editor.origin) h+=`<div class="hud-sep"></div>${hudStats()}`;
  h+=`</div>`;
  $('hud').innerHTML=h;
  const ri=$('hud').querySelector('.redink-row');
  if(ri && S.corruption>lastCorr) ri.classList.add('rose');
  lastCorr=S.corruption;
  const dr=$('hud').querySelector('.doss-row');
  if(dr){ dr.onclick=()=>openDossier(true);
    dr.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();openDossier(true);} }; }
}

/* ---------------- render ---------------- */
function render(nodeId){
  const n=NODES[nodeId];
  if(!n){ console.error('missing node',nodeId); return titleScreen(); }
  S.node=nodeId;
  if(n.day!==undefined) S.day=n.day;
  if(n.phase) S.phase=n.phase;
  if(n.narrator) S.narrator=n.narrator;
  if(n.fxEnter) n.fxEnter(S,P);
  const reg=REGIONS[n.region]||{name:n.region,act:1};
  if(!S.route) S.route=[];
  if(S.route[S.route.length-1]!==n.region) S.route.push(n.region);
  $('game-screen').classList.toggle('night', S.phase==='night');
  $('game-screen').classList.toggle('inkbeat', n.narrator==='redink'||n.narrator==='count');
  paintScene($('scene-art'), n.region, nodeId+P.runs);
  AUDIO.setScene(n.region, nearness(), S.phase);
  paintRail(); paintHUD();
  $('region-name').textContent=reg.name;
  $('narrator-line').textContent=NARR[S.narrator]||'';
  $('node-title').textContent=fmt(n.title);
  $('node-text').innerHTML=fmt(n.text);
  const box=$('choices'); box.innerHTML='';
  const list=typeof n.choices==='function'?n.choices(S,P):n.choices;
  list.forEach(c=>{
    if(c.req && !c.req(S,P)) return;
    const b=document.createElement('button'); b.className='choice'+(c.cls?' '+c.cls:'');
    b.innerHTML=(c.pre?`<span class="c-pre">${c.pre}</span>`:'')+fmt(c.t);
    b.onclick=()=>choose(c);
    box.appendChild(b);
  });
  $('text-panel').scrollTop=0;
  saveRun();
}

function applyDeltas(c){
  if(c.faith!==undefined) S.faith=clamp(S.faith+c.faith,0,6);
  if(c.corrupt) S.corruption=clamp(S.corruption+c.corrupt,0,100);
  if(c.fracture) S.fracture=clamp(S.fracture+c.fracture,0,5);
  if(c.memory) S.bloodMemory=clamp(S.bloodMemory+c.memory,0,4);
  if(c.mina) S.minaTrust=clamp(S.minaTrust+c.mina,0,6);
  ['insight','nerve','mercy','will'].forEach(k=>{ if(c[k]!==undefined) S.stats[k]=clamp(S.stats[k]+c[k],0,7); });
  if(c.canon) Object.keys(c.canon).forEach(g=>{ S.canon[g]=c.canon[g]; });
  if(c.origin) S.editor.origin=c.origin;
  if(c.infect!==undefined){ if(c.infectWho) S.infection.who=c.infectWho;
    S.infection.level=clamp(S.infection.level+c.infect,0,6); }
  if(c.boxes) S.boxes.sterilized=clamp(S.boxes.sterilized+c.boxes,0,S.boxes.total);
  if(c.day) S.day+=c.day;
  if(c.phase) S.phase=c.phase;
  if(c.link!==undefined) S.link.open=!!c.link;
  if(c.council!==undefined) S.link.minaInCouncil=!!c.council;
  if(c.lose){ (Array.isArray(c.lose)?c.lose:[c.lose]).forEach(k=>{ if(!S.lost.includes(k)) S.lost.push(k); }); }
  if(c.share){ (Array.isArray(c.share)?c.share:[c.share]).forEach(id=>addDoc(id,'shared')); }
  if(c.learn){ (Array.isArray(c.learn)?c.learn:[c.learn]).forEach(id=>addDoc(id,'private')); }
}

function choose(c){
  applyDeltas(c);
  if(c.fx) c.fx(S,P);
  saveP();
  const endId=typeof c.end==='function'?c.end(S,P):c.end;
  if(endId) return ending(endId);
  let goId=typeof c.go==='function'?c.go(S,P):c.go;
  if(!goId) return titleScreen();
  render(goId);
}

/* ---------------- endings ---------------- */
function tally(e){
  const lost=S.lost.length;
  let t=`day ${S.day} · `;
  if(lost===0) t+='no one lost'; else t+=`${lost} lost: ${S.lost.map(k=>STORY.cast[k]?STORY.cast[k].name.split(' ')[0]:k).join(', ')}`;
  t+=` · ${Object.keys(S.dossier.docs).length} documents · the Red Ink at ${Math.round(S.corruption)}`;
  if(S.boxes.sterilized>0) t+=` · ${S.boxes.sterilized}/50 boxes sterilised`;
  let gold='';
  if(e.kind==='true'||e.kind==='secret'){
    if(!S.lost.includes('lucy')) gold+='✦ Lucy Westenra lives — the tomb never claimed her. ';
    if(!S.lost.includes('quincey')) gold+='✦ Quincey Morris rode through the last charge and stood up after. ';
    if(S.flags.minaClean) gold+='✦ The scar faded from Mina’s brow.';
  }
  return t+(gold?`<span class="gold">${gold}</span>`:'');
}
function ending(id){
  const e=ENDINGS[id];
  if(!e){ console.error('missing ending',id); return titleScreen(); }
  P.runs++; P.endings[id]=(P.endings[id]||0)+1;
  P.lastTitle=e.title; P.lastKind=e.kind;
  P.lastLost=S.lost.slice();
  P.lastDossier=Object.keys(S.dossier.docs).slice(0,40);
  if(e.verse && P.testaments[P.testaments.length-1]!==e.verse) P.testaments.push(e.verse);
  if(P.testaments.length>12) P.testaments=P.testaments.slice(-12);
  /* persistent margins: the manuscript remembers what prior Editors chose */
  const MARGIN={
    e_stake:'The last reader BURNED it, and named the host true. The ash was clean.',
    e_empty:'The last reader burned it blind — and something walked away from the fire.',
    e_sunlit:'The last reader PUBLISHED it honest, and he dissolved into argument.',
    e_publishedlie:'The last reader published him whole. Do not trust the printed edition.',
    e_newcount:'The last reader COMPLETED it. The last reader is why you are here.',
    e_rededitor:'The last reader took the pen — and turned it against him.',
    e_mercy:'The last reader CURED her. She remembers now, and is free.',
    e_borrowed:'The last reader cured what they could. The dawn was borrowed.',
    e_circle:'The last reader BOUND him in contradiction. Do not simplify this book.',
    e_uninvited:'The last reader REFUSED every word. The mystery is sealed, unsolved.',
    e_bookclosed:'The last reader CLOSED it and kept the key. It is watched.',
    e_bookopen:'The last reader turned the final page. The last reader is still turning it.',
    e_author:'The last reader knew the hand at last — it was every reader’s, and theirs.'};
  if(!P.margins) P.margins=[];
  if(MARGIN[id]){ const hand = (S.corruption>=60||e.kind==='death')?'a fine dark-red hand':'a previous Editor';
    P.margins.push({t:MARGIN[id], hand}); if(P.margins.length>8) P.margins=P.margins.slice(-8); }
  /* grail flags (flag-based now the endings are the Editor's rituals) */
  if(S.flags.lucyLived) P.luciaSaved=true;
  if(S.flags.quinceyGuarded && !S.lost.includes('quincey')) P.quinceyLived=true;
  if(S.flags.minaClean) P.minaCleansed=true;
  if(!P.editorsPast) P.editorsPast=[];
  if(S.editor && S.editor.origin && P.editorsPast.indexOf(S.editor.origin)<0) P.editorsPast.push(S.editor.origin);
  const kept=Object.keys(S.dossier.docs).length;
  P.bestKept=Math.max(P.bestKept||0, kept);
  /* the testaments / deeds */
  const newDeeds=[];
  (window.DEEDS||[]).forEach(d=>{ if(!P.deeds[d.id]){ let ok=false;
    try{ ok=d.check(S,P,id); }catch(err){}
    if(ok){ P.deeds[d.id]=1; newDeeds.push(d); } } });
  /* the secret unlock: The Author at the End */
  if(id==='e_author') P.recordKept=true;
  saveP(); clearRun();
  AUDIO.sting(e.kind);
  paintScene($('ending-art'), e.art, id+P.runs);
  AUDIO.setScene(e.art, e.kind==='death'?5:1, e.kind==='true'||e.kind==='secret'?'day':'night');
  $('ending-kind').textContent={death:'the manuscript takes a body',lost:'an unquiet closing',
    survive:'a fate chosen, at a price',true:'the honest book',secret:'past the last page'}[e.kind]||e.kind;
  $('ending-kind').className='k-'+e.kind;
  $('ending-title').textContent=e.title;
  $('ending-text').innerHTML=fmt(e.text);
  $('ending-tally').innerHTML=tally(e);
  $('ending-verse').textContent=e.verse||'';
  const dd=$('ending-deeds');
  if(dd) dd.innerHTML=newDeeds.map(d=>`<span class="deed-chip" title="${d.note.replace(/"/g,'&quot;')}">✦ ${d.name}</span>`).join('');
  if(newDeeds.length) setTimeout(()=>AUDIO.sting('deed'), 900);
  /* the door to the true secret ending: many rituals witnessed + the grail known */
  const recordReady=(e.kind==='true'||e.kind==='survive') && P.luciaSaved && P.minaCleansed && P.quinceyLived
    && Object.keys(P.endings).length>=6 && !P.recordKept && id!=='e_author';
  let rb=$('btn-record'); if(rb) rb.remove();
  if(recordReady){
    rb=document.createElement('button'); rb.id='btn-record'; rb.className='menu-btn blood';
    rb.style.marginBottom='10px';
    rb.textContent='Enter the Red Reading Room — the future-dated page is still unread';
    rb.onclick=()=>{ if(!S) S=newRun(); ending('e_author'); };
    $('btn-again').parentNode.insertBefore(rb,$('btn-again'));
  }
  const sh=$('btn-share');
  if(sh){ sh.textContent='⎘ Keep the Record';
    sh.onclick=async()=>{
      const text=`“${e.title}” — ${e.verse||'a hunt assembled from scattered papers.'}\n\nDRACULA — The Un-Dead, playable:\nhttps://kylefriesmarketing.github.io/dracula/`;
      try{
        if(navigator.share){ await navigator.share({title:'DRACULA — The Un-Dead', text}); }
        else{ await navigator.clipboard.writeText(text); sh.textContent='Copied for the record ✓';
          setTimeout(()=>{sh.textContent='⎘ Keep the Record';},2200); }
      }catch(err){}
    };
  }
  show('ending-screen');
}
$('btn-again').onclick=titleScreen;

/* ---------------- debug (~) & mute (m) & keys ---------------- */
document.addEventListener('keydown',e=>{
  const inField=e.target&&e.target.matches&&e.target.matches('input,select,textarea');
  if(!inField){
    if(!$('game-screen').classList.contains('hidden') && /^[1-9]$/.test(e.key)){
      const b=[...document.querySelectorAll('#choices .choice')][+e.key-1];
      if(b){ b.focus(); b.click(); return; }
    } else if(!$('ending-screen').classList.contains('hidden') && e.key==='Enter'){
      return $('btn-again').click();
    } else if(!$('game-screen').classList.contains('hidden') && (e.key==='d'||e.key==='D')){
      return openDossier(true);
    }
  }
  if(e.key==='`'||e.key==='~'){
    const d=$('debug-panel'); d.classList.toggle('hidden');
    if(d.classList.contains('hidden')) return;
    d.innerHTML=`<b>~ the reading-lamp</b>
      <div class="dbg-row">node <select id="dbg-node">${Object.keys(NODES).map(k=>`<option ${S&&S.node===k?'selected':''}>${k}</option>`).join('')}</select>
      <button id="dbg-go">go</button></div>
      <div class="dbg-row">day <input id="dbg-day" size="2" value="${S?S.day:1}">
      phase <select id="dbg-phase"><option ${S&&S.phase==='day'?'selected':''}>day</option><option ${S&&S.phase==='night'?'selected':''}>night</option></select>
      faith <input id="dbg-faith" size="1" value="${S?S.faith:1}">
      infect <input id="dbg-infect" size="1" value="${S?S.infection.level:0}"></div>
      <div class="dbg-row">who <input id="dbg-who" size="5" value="${S&&S.infection.who||''}">
      boxes <input id="dbg-boxes" size="2" value="${S?S.boxes.sterilized:0}">
      link <input id="dbg-link" size="1" value="${S&&S.link.open?1:0}">
      council <input id="dbg-council" size="1" value="${S&&S.link.minaInCouncil?1:0}">
      <button id="dbg-apply">apply</button></div>
      <div class="dbg-row">endings <select id="dbg-end">${Object.keys(ENDINGS).map(k=>`<option>${k}</option>`).join('')}</select>
      <button id="dbg-endgo">see</button>
      <button id="dbg-wipe" title="wipe all persistence">wipe</button></div>`;
    $('dbg-go').onclick=()=>{ if(!S){S=newRun();show('game-screen');} render($('dbg-node').value); };
    $('dbg-apply').onclick=()=>{ if(!S)return;
      S.day=Math.max(1,+$('dbg-day').value||1); S.phase=$('dbg-phase').value;
      S.faith=clamp(+$('dbg-faith').value||0,0,6); S.infection.level=clamp(+$('dbg-infect').value||0,0,6);
      S.infection.who=$('dbg-who').value||null; S.boxes.sterilized=clamp(+$('dbg-boxes').value||0,0,50);
      S.link.open=$('dbg-link').value==='1'; S.link.minaInCouncil=$('dbg-council').value==='1';
      render(S.node); };
    $('dbg-endgo').onclick=()=>{ if(!S){S=newRun();} ending($('dbg-end').value); };
    $('dbg-wipe').onclick=()=>{ localStorage.removeItem(K_P); localStorage.removeItem(K_R); P=loadP(); S=null; titleScreen(); };
  } else if(e.key==='m' && !e.target.matches('input,select')) AUDIO.toggleMute();
});

/* ---------------- soak harness (headless reachability) ---------------- */
window.__drSoak=function(runs){
  runs=runs||400;
  const seen={}, endHit={}, errs=[]; let stuck=0, maxSteps=0;
  for(let i=0;i<runs;i++){
    S=newRun(); let steps=0, ok=true;
    while(steps++<400){
      const n=NODES[S.node];
      if(!n){ errs.push('missing node '+S.node); ok=false; break; }
      seen[S.node]=1;
      if(n.day!==undefined) S.day=n.day; if(n.phase) S.phase=n.phase; if(n.narrator) S.narrator=n.narrator;
      if(n.fxEnter) try{n.fxEnter(S,P);}catch(e){errs.push('fxEnter '+S.node+' '+e.message);}
      let list=typeof n.choices==='function'?n.choices(S,P):n.choices;
      list=(list||[]).filter(c=>!c.req||c.req(S,P));
      if(!list.length){ stuck++; errs.push('dead node '+S.node); ok=false; break; }
      const c=list[(Math.random()*list.length)|0];
      try{ applyDeltas(c); if(c.fx) c.fx(S,P); }catch(e){ errs.push('choose '+S.node+' '+e.message); }
      const endId=typeof c.end==='function'?c.end(S,P):c.end;
      if(endId){ if(!ENDINGS[endId]){errs.push('missing ending '+endId);} endHit[endId]=(endHit[endId]||0)+1; break; }
      let goId=typeof c.go==='function'?c.go(S,P):c.go;
      if(!goId){ break; }
      if(!NODES[goId]){ errs.push('bad go target '+goId+' from '+S.node); ok=false; break; }
      S.node=goId;
    }
    maxSteps=Math.max(maxSteps,steps);
  }
  S=null;
  return { runs, nodesSeen:Object.keys(seen).length, totalNodes:Object.keys(NODES).length,
    endingsHit:Object.keys(endHit).length, totalEndings:Object.keys(ENDINGS).length,
    endHit, stuck, maxSteps, errs:errs.slice(0,40), errCount:errs.length };
};

titleScreen();
})();
