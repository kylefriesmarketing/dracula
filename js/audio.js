/* =====================================================================
   THE UN-DEAD (DRACULA) — audio.js. Generative WebAudio. No files.
   A dread drone (church-organ/cello) rises with the Count's NEARNESS and
   with night. Wolves carry on the wind at the castle and the Pass.
   Renfield's flies BUZZ swells as the Master draws near — the barometer.
   Lucy's theme curdles from warm to wrong. A heartbeat under the blood.
   setScene(key, nearness 0-6, phase 'day'|'night')
   ===================================================================== */
const AUDIO = (() => {
let ctx=null, master=null, lp=null, current=null;
let muted=false; try{ muted=localStorage.getItem('dracula_muted')==='1'; }catch(e){}
let near=0, night=false, motifTimer=null, pulseTimer=null, howlTimer=null, flyNodes=null;

const CFG = {
  title:   { noise:'wind', nf:['lowpass',420,.7], root:36, drone:[0,7,12],  organ:1, wolves:1 },
  castle:  { noise:'wind', nf:['bandpass',260,.5],root:33, drone:[0,1,7],   organ:1, wolves:1, deep:1 },
  brides:  { noise:'none', nf:['lowpass',380,.8], root:40, drone:[0,3,7,10],lucy:0, sweetwrong:1 },
  whitby:  { noise:'sea',  nf:['lowpass',360,.8], root:38, drone:[0,5],     bells:1 },
  demeter: { noise:'sea',  nf:['lowpass',300,.9], root:34, drone:[0,1],     deep:1, bells:1 },
  asylum:  { noise:'none', nf:['bandpass',300,.5],root:37, drone:[0,1],     flies:1, deep:1 },
  lucy:    { noise:'none', nf:['lowpass',420,.8], root:41, drone:[0,4,7],   lucy:1, heartbeat:1 },
  tomb:    { noise:'wind', nf:['lowpass',220,.9], root:31, drone:[0,12],    deep:1, hollow:1, bells:1 },
  dossier: { noise:'none', nf:['lowpass',540,.6], root:43, drone:[0,7],     warm:1, type:1 },
  carfax:  { noise:'wind', nf:['bandpass',200,.6],root:30, drone:[0,1],     deep:1, flies:1 },
  bite:    { noise:'none', nf:['lowpass',260,.9], root:32, drone:[0,1,6],   deep:1, cold:1 },
  chase:   { noise:'wind', nf:['bandpass',380,.5],root:35, drone:[0,7],     wolves:1, drive:1 },
  sea:     { noise:'sea',  nf:['lowpass',420,.8], root:36, drone:[0,7,12],  bells:1 },
  borgo:   { noise:'wind', nf:['bandpass',300,.5],root:38, drone:[0,7],     wolves:1, resolve:1 },
  crate:   { noise:'wind', nf:['lowpass',420,.7], root:38, drone:[0,7],     warm:1, type:1 },
  ritual:  { noise:'none', nf:['lowpass',300,.8], root:34, drone:[0,1,7],   organ:1, deep:1 },
  end_sunlit:  { noise:'none', nf:['lowpass',600,.6], root:45, drone:[0,7,12], warm:1, resolve:1 },
  end_newcount:{ noise:'none', nf:['lowpass',240,.9], root:31, drone:[0,1,7], deep:1, organ:1 },
  end_bookopen:{ noise:'none', nf:['lowpass',220,.9], root:29, drone:[0,1,6], deep:1 },
  end_author:  { noise:'none', nf:['lowpass',540,.6], root:43, drone:[0,7,12], warm:1, resolve:1 },
  end_circle:  { noise:'wind', nf:['lowpass',260,.8], root:34, drone:[0,1,7], deep:1, hollow:1 },
  end_pale:    { noise:'none', nf:['lowpass',560,.6], root:47, drone:[0,4,7], warm:1, resolve:1, bright:1 },
};
const midiHz=m=>440*Math.pow(2,(m-69)/12);

function ensure(){ if(ctx) return true;
  try{ ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain(); master.gain.value=muted?0:.5;
    lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2000;
    lp.connect(master); master.connect(ctx.destination); return true;
  }catch(e){ return false; } }
function noiseBuf(){ const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);
  let last=0;
  for(let i=0;i<d.length;i++){ const w=Math.random()*2-1; d[i]=(last+.02*w)/1.02; last=d[i]; d[i]*=3.5; }
  return b; }
function stopCurrent(){
  [motifTimer,pulseTimer,howlTimer].forEach(t=>{if(t)clearTimeout(t);});
  motifTimer=pulseTimer=howlTimer=null;
  flyNodes=null;
  if(!current) return;
  const t=ctx.currentTime;
  current.gains.forEach(g=>{try{g.gain.setTargetAtTime(0,t,.6);}catch(e){}});
  const dead=current;
  setTimeout(()=>dead.nodes.forEach(n=>{try{n.stop?n.stop():n.disconnect();}catch(e){}}),2200);
  current=null;
}
function osc(type,f,g0,dest){ const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.value=f;g.gain.value=0;
  g.gain.setTargetAtTime(g0,ctx.currentTime,1.8);
  o.connect(g);g.connect(dest);o.start(); return {o,g}; }
function bell(f,v=.12,d=2.2,t='sine'){ if(!ctx||muted) return;
  const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime;
  o.type=t;o.frequency.value=f;
  g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(v,now+.02);
  g.gain.exponentialRampToValueAtTime(.0001,now+d);
  o.connect(g);g.connect(lp);o.start(now);o.stop(now+d+.1); }
function organChord(root){ if(!ctx||muted) return; /* the dread drone swells */
  [0,7,12].forEach(iv=>bell(midiHz(root-12+iv),.03+near*.006,3.4,'sawtooth')); }
function wolfHowl(root){ if(!ctx||muted) return;
  const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime;
  o.type='sawtooth';
  const f0=midiHz(root+7+Math.random()*3);
  o.frequency.setValueAtTime(f0*.6,now);
  o.frequency.linearRampToValueAtTime(f0,now+.6);
  o.frequency.linearRampToValueAtTime(f0*.94,now+1.6);
  o.frequency.linearRampToValueAtTime(f0*.5,now+2.6);
  const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=700; bp.Q.value=6;
  g.gain.setValueAtTime(0,now);
  g.gain.linearRampToValueAtTime(.05,now+.5);
  g.gain.linearRampToValueAtTime(0,now+2.6);
  o.connect(bp);bp.connect(g);g.connect(lp);o.start(now);o.stop(now+2.8); }
function heartbeat(root){ if(!ctx||muted) return; /* lub-dub under the blood */
  const kick=(t,v)=>{ const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime+t;
    o.type='sine'; o.frequency.setValueAtTime(midiHz(root-24),now); o.frequency.exponentialRampToValueAtTime(midiHz(root-30),now+.14);
    g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(v,now+.02);g.gain.exponentialRampToValueAtTime(.0001,now+.24);
    o.connect(g);g.connect(master);o.start(now);o.stop(now+.3); };
  kick(0,.12); kick(.32,.08); }
function lucyMotif(root,curdle){ /* a warm solo that goes cold as she turns */
  if(!ctx||muted) return;
  const seq=[0,4,7,4,2,0]; const warmth=Math.max(0,1-curdle);
  seq.forEach((n,i)=>setTimeout(()=>{
    const f=midiHz(root+12+n)*(1 - curdle*.02*(i%2)); /* detune sour as it curdles */
    bell(f,.045*warmth+.02,2.2,curdle>.5?'sawtooth':'triangle');
  },i*360)); }
function scheduleMotif(cfg,root){
  if(motifTimer) clearTimeout(motifTimer);
  const go=()=>{ if(!current) return;
    if(cfg.organ||cfg.resolve||near>=3) organChord(root);
    if(cfg.lucy) lucyMotif(root, cfg.cold?1:Math.min(1,near/6));
    if(cfg.heartbeat) heartbeat(root);
    if(cfg.type){ [0,0,0,7].forEach((iv,i)=>setTimeout(()=>bell(midiHz(root+24+iv),.02,.12,'square'),i*180)); }
    if(cfg.bells && Math.random()<.4) bell(midiHz(root-12),.09,3.2,'sine');
    if(cfg.resolve){ [0,7,12,16].forEach((n,i)=>setTimeout(()=>bell(midiHz(root+n),.05,3,'triangle'),i*300)); }
    motifTimer=setTimeout(go, Math.max(5200, 11000 - near*900 - (night?1400:0) + Math.random()*4000));
  };
  motifTimer=setTimeout(go,1600);
}
function scheduleHowls(cfg,root){
  if(!cfg.wolves) return;
  const go=()=>{ if(!current) return;
    if(night||near>=2){ wolfHowl(root); if(Math.random()<.4) setTimeout(()=>wolfHowl(root),900); }
    howlTimer=setTimeout(go, Math.max(6000, 14000 - near*1200 + Math.random()*8000));
  };
  howlTimer=setTimeout(go, 3000+Math.random()*4000);
}
function startFlies(cfg,root){ /* Renfield's barometer: a buzz that swells with nearness */
  if(!cfg.flies) return;
  const src=ctx.createBufferSource(); src.buffer=noiseBuf(); src.loop=true;
  const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=900+near*220; bp.Q.value=7;
  const g=ctx.createGain(); g.gain.value=0;
  src.connect(bp);bp.connect(g);g.connect(lp);
  g.gain.setTargetAtTime(.006+near*.012, ctx.currentTime, 2.5);
  /* a slow tremolo — the swarm breathing */
  const lfo=ctx.createOscillator(),lg=ctx.createGain();
  lfo.type='sine'; lfo.frequency.value=5+near; lg.gain.value=.004+near*.006;
  lfo.connect(lg);lg.connect(g.gain);lfo.start();
  src.start();
  current.nodes.push(src,lfo); current.gains.push(g);
}
function setScene(key, nearness, phase){
  near=Math.max(0,Math.min(6, nearness||0)); night=(phase==='night');
  if(!ensure()) return;
  if(ctx.state==='suspended') ctx.resume();
  const cfg=CFG[key]||CFG.title;
  stopCurrent();
  const root=cfg.root;
  lp.frequency.setTargetAtTime(cfg.warm||cfg.type?2800:cfg.deep?800-near*40:1600-near*80,ctx.currentTime,1.4);
  const nodes=[],gains=[];
  cfg.drone.forEach((iv,ix)=>{ const f=midiHz(root+iv);
    const a=osc(cfg.warm?'triangle':cfg.organ?'sawtooth':'sine',f,(ix===0?.055:.026)*(cfg.deep?1.2:1),lp);
    a.o.detune.value=ix%2?6:-6; nodes.push(a.o); gains.push(a.g);
    if(cfg.deep||cfg.organ){ const b2=osc('sine',f/2,.04,lp); nodes.push(b2.o); gains.push(b2.g); } });
  if(cfg.noise!=='none'){
    const src=ctx.createBufferSource(); src.buffer=noiseBuf(); src.loop=true;
    const f=ctx.createBiquadFilter(),g=ctx.createGain(); g.gain.value=0;
    f.type=cfg.nf[0];f.frequency.value=cfg.nf[1];f.Q.value=cfg.nf[2];
    src.connect(f);f.connect(g);g.connect(lp);
    g.gain.setTargetAtTime((cfg.noise==='sea'?.08:.05)+near*.01+(night?.02:0),ctx.currentTime,2.4);
    const lfo=ctx.createOscillator(),lg=ctx.createGain();
    lfo.frequency.value=cfg.noise==='sea'?.06:.09; lg.gain.value=cfg.nf[1]*.5;
    lfo.connect(lg);lg.connect(f.frequency);lfo.start();
    src.start(); nodes.push(src,lfo); gains.push(g);
  }
  current={nodes,gains};
  startFlies(cfg,root);
  if(pulseTimer) clearInterval(pulseTimer);
  pulseTimer=setInterval(()=>{ if(near>=2||night) organChord(root); }, Math.max(6000,10000-near*700));
  scheduleMotif(cfg,root);
  scheduleHowls(cfg,root);
}
function sting(kind){
  if(!ctx||muted) return;
  if(kind==='death') { bell(midiHz(27),.34,4.2,'sawtooth'); setTimeout(()=>bell(midiHz(28),.2,3.6),300); }
  else if(kind==='lost') [0,-3,-5].forEach((n,i)=>setTimeout(()=>bell(midiHz(48+n),.12,2.8),i*420));
  else if(kind==='survive') [0,7,12].forEach((n,i)=>setTimeout(()=>bell(midiHz(50+n),.11,2.6,'triangle'),i*220));
  else if(kind==='true') { /* the one clean bell of the closed record */
    [0,7,12,16,19,24].forEach((n,i)=>setTimeout(()=>bell(midiHz(43+n),.1,3.4,'triangle'),i*230));
    setTimeout(()=>bell(midiHz(67),.12,4.4,'sine'),1600); }
  else if(kind==='secret') { setTimeout(()=>bell(midiHz(67),.13,5,'sine'),200);
    [0,7,12,16,19].forEach((n,i)=>setTimeout(()=>bell(midiHz(43+n),.07,3.4,'triangle'),i*260)); }
  else if(kind==='deed') [12,19,24].forEach((n,i)=>setTimeout(()=>bell(midiHz(55+n),.07,1.6,'triangle'),i*130));
  else bell(midiHz(55),.06,.8);
}
function toggleMute(){ muted=!muted;
  try{ localStorage.setItem('dracula_muted', muted?'1':'0'); }catch(e){}
  if(master) master.gain.setTargetAtTime(muted?0:.5,ctx.currentTime,.2);
  return muted; }
return { setScene, sting, toggleMute };
})();
