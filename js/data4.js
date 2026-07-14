/* =====================================================================
   THE UN-DEAD → DRACULA: THE RED INK — data4.js  (the Editor layer)
   Wraps the 1897 hunt (data.js–data3.js) as "the manuscript." You are
   THE EDITOR, 1903: a sealed crate at Whitby holds the hunters' papers,
   and the pages are changing. Reconstruct the manuscript, resist THE RED
   INK (substitution/omission/impersonation/insertion — accept/correct/
   conceal), and at the last page choose the manuscript's fate.
   Every page is evidence. Every correction feeds him.
   ===================================================================== */
(() => {

Object.assign(STORY.regions, {
  crate:  { name:'Whitby, 1903 — the sealed crate', act:0 },
  ritual: { name:'The Last Page — the Editor decides', act:6 },
});

Object.assign(STORY.docs, {
  doc_crate:    { hand:'shipping office', date:'1903', type:'telegram', title:'The Whitby Crate',
    summary:'Shipped from Varna under the signature of a man six years dead. Contents: the hunters’ compiled journals, letters, telegrams, phonograph cylinders — and a bound set of final pages in no catalogued hand. Consigned, the manifest says, to “the first willing reader.”' },
  doc_summons:  { hand:'Mina Harker', date:'1903', type:'typed', title:'Mina’s Summons',
    summary:'We divided the originals years ago so that no one complete account could become a map. They have come back together, and they are not as we left them. I need an Editor — someone who can tell his hand from ours — before the book finishes becoming a body. Come to Whitby. Read carefully. Correct nothing you do not understand.' },
  doc_threshold:{ hand:'the Red Ink', date:'—', type:'', sensitive:true, title:'The Threshold Page',
    summary:'Jonathan’s castle journal, altered overnight: “He could not cross the threshold” now reads, in wet red, “He would not.” One word turns a law into a courtesy — a locked door into an open invitation waiting to be spoken.' },
  doc_erased:   { hand:'the Red Ink', date:'—', type:'telegram', title:'The Erased Witness',
    summary:'A Whitby coastguard’s telegram from the night of the wreck — but the name of the man who saw the great dog come ashore has been lifted clean out of the paper, leaving a pale scar. A witness who cannot be named cannot be believed, or found, or saved.' },
  doc_minahand: { hand:'“Mina Harker”', date:'—', type:'', sensitive:true, title:'A Note in Her Hand',
    summary:'A margin note in Mina’s exact handwriting, courteous and unhurried, addressed to you by your work: “Editor — you read more truly than they did. Restore my page. I would be understood.” Mina swears on the cylinders she never wrote it. The hand is hers. The patience is not.' },
  doc_invitation:{ hand:'the Red Ink', date:'—', type:'', sensitive:true, title:'The Inserted Line',
    summary:'A sentence that was not there yesterday, set at the foot of the page in a fine dark red: “Reader — say his name once, aloud, and you will see the whole of it clearly.” An invitation. The manuscript is a room, and a room can be entered by anyone foolish enough to answer it.' },
  doc_future:   { hand:'?', date:'dated next year', type:'', title:'The Future-Dated Page',
    summary:'A page at the very back of the manuscript, in a hand you have come to know intimately, describing this reading — your reading — and dated a year from now. It records which fate you chose. It was written before you chose it. Someone has already read the book you are still editing.' },
});

Object.assign(STORY.nodes, {

/* ---------------- THE EDITOR — prologue (Whitby, 1903) ---------------- */
ed_crate:{ region:'crate', narrator:'editor', day:1, phase:'day', title:'The Sealed Crate',
  text:`It is 1903, and you are the Editor — a specialist in disputed documents, summoned by telegram to a cold upper room above the Whitby harbour where a shipping crate stands open on a deal table under a single lamp.\n\nSix years ago a handful of people privately decided that Count Dracula had been destroyed, and compiled everything they knew of him into one manuscript, and then, frightened of what they had made, divided the originals among trusted hands so that no single complete account could ever become a map for future evil. The crate before you holds them all again — reunited, shipped from Varna under the signature of a man who has been dead since the Borgo Pass.\n\nThe papers are the hunters’ own: Jonathan Harker’s journal, the Demeter’s log, Seward’s cylinders, Mina’s typescript, the telegrams and clippings. And bound at the back, a set of final pages in a hand no one will claim.\n\nYou have edited forgeries, palimpsests, and deathbed confessions. You have never before felt a document watching you read it.`,
  choices:[
    { t:'Open Mina Harker’s letter first. Whatever this is, she summoned you into it, and a good Editor learns the commission before touching the evidence.', pre:'read the commission',
      learn:['doc_crate','doc_summons'], go:'ed_origin' },
    { t:'Go straight to the pages at the back — the ones in the hand no one will claim. The anomaly is always where the truth and the danger both live.', pre:'straight to the anomaly',
      corrupt:6, learn:['doc_crate','doc_future'], fx:S=>S.flags.readBackFirst=1, go:'ed_origin' },
  ]},
ed_origin:{ region:'crate', narrator:'editor', day:1, phase:'day', title:'Whose Eyes You Read With',
  text:`<div class="origin-portraits"><figure><img src="assets/origins/archivist.jpg" alt="" onerror="this.style.display='none'"><figcaption>Archivist</figcaption></figure><figure><img src="assets/origins/physician.jpg" alt="" onerror="this.style.display='none'"><figcaption>Physician</figcaption></figure><figure><img src="assets/origins/solicitor.jpg" alt="" onerror="this.style.display='none'"><figcaption>Solicitor</figcaption></figure><figure><img src="assets/origins/occultist.jpg" alt="" onerror="this.style.display='none'"><figcaption>Occultist</figcaption></figure></div>Before you turn a single page in earnest, be honest with yourself about the eyes you bring to it. An Editor is never neutral; the reader decides what the manuscript becomes. Mina, wisely, asked what you are.\n\nName yourself in the flyleaf, and choose the training you trust — it will change what you notice, what tempts you, and which corrections your hand is steady enough to make.`,
  choices:[
    { t:'THE ARCHIVIST. Order, provenance, the tells of a forger. You read for what has been moved, added, or removed.', pre:'insight · “Palimpsest” — once a day, reveal one original line free',
      origin:'archivist', insight:1, fx:S=>S.flags.passArchivist=1, go:'ed_begin' },
    { t:'THE PHYSICIAN. Blood before symbol. You read a page the way you read a patient — for what is alive in it, and what is dying.', pre:'mercy · “Pulse of the Living” — see whether a witness is infected or unharmed',
      origin:'physician', mercy:1, fx:S=>S.flags.passPhysician=1, go:'ed_begin' },
    { t:'THE SOLICITOR. Thresholds, names, exact wording. You read a page as a contract, and you know a door when the law describes one.', pre:'will · “Exact Wording” — invitations show precisely what is being granted',
      origin:'solicitor', will:1, fx:S=>S.flags.passSolicitor=1, go:'ed_begin' },
    { t:'THE OCCULTIST. You have seen the red ink before, somewhere you do not discuss. You can read it without flinching — which is its own kind of danger.', pre:'nerve · “Read the Red” — inspect one corruption a night without taint',
      origin:'occultist', nerve:1, corrupt:4, fx:S=>S.flags.passOccultist=1, go:'ed_begin' },
  ]},
ed_begin:{ region:'crate', narrator:'editor', day:1, phase:'day', title:'The First Red Sentence',
  text:(S,P)=>{
    const obs={ archivist:'As an Archivist you notice at once what an ordinary reader never would: the page order has been changed — recently, deliberately — by a hand that already knew the final paragraph.',
      physician:'As a Physician you notice what the red ink does when you bring it near the lamp: it darkens and clots, slowly, the way living blood clots, not the way a dye dries.',
      solicitor:'As a Solicitor you read the shipping papers before anything else, and one clause stops you cold: ownership of the crate and all its contents transfers, on first reading, to “the first willing reader.”',
      occultist:'As an Occultist you have felt this before, in rooms you do not discuss, and you feel it now: a second heartbeat, faint but perfectly steady, somewhere down inside the crate.' }[S.editor.origin]||'';
    const margin = (P&&P.margins&&P.margins.length)
      ? `In the margin of the flyleaf, in ${P.margins[P.margins.length-1].hand} that is not yours, a note left by a previous reading of this same crate:\n<span class="doc-quote">${P.margins[P.margins.length-1].t}</span>\n` : '';
    return `${margin}Mina’s charge is precise and terrible: the manuscript is an incomplete vessel. The hunters preserved too much of him — his words, his habits, his rules, his titles — and every reader who imagines him, every editor who accepts a version of him, gives that version strength. He cannot invent facts; he can only distort an ambiguity, an omission, a belief. He is weakest when several honest people hold different truths without surrendering judgement. He wants, more than resurrection, to be the accepted author of his own legend.\n\n${obs}\n\nYou turn to the first page of Jonathan Harker’s journal to begin — and a sentence you did not read a moment ago is drying on the paper in fine red ink, and the room is very quiet, and Mina, downstairs, is not the one who wrote it. One canon question stands over the whole book, and how you answer it decides which Dracula you will be reading. You must decide which becomes true.`; },
  choices:[
    { t:'“He was DESTROYED at the Pass.” Read the manuscript as a memory of a dead thing — powerful only in what belief keeps alive.', pre:'canon · a memory',
      canon:{fate:'destroyed'}, will:1, fx:S=>S.flags.canon_destroyed=1, go:'j_arrive' },
    { t:'“He ESCAPED, and the destruction was staged.” Read it as the account of a returning sovereign, still abroad, still moving.', pre:'canon · a return',
      canon:{fate:'escaped'}, nerve:1, corrupt:6, fx:S=>S.flags.canon_escaped=1, go:'j_arrive' },
    { t:'“He was DIVIDED — several vessels, several truths.” Hold the account as plural, and let no single version stabilise.', pre:'canon · a plurality',
      canon:{fate:'divided'}, insight:1, fracture:1, fx:S=>S.flags.canon_divided=1, go:'j_arrive' },
  ]},

/* ---------------- THE RED INK — corruption events at the act seams ---------------- */
rk_corrupt1:{ region:'castle', narrator:'redink', day:11, phase:'night', title:'Substitution',
  fxEnter:S=>{ if(!S.dossier.docs.doc_threshold) S.dossier.docs.doc_threshold={scope:'shared',leaks:false}; },
  text:`You have reconstructed the castle chapter — Jonathan’s imprisonment, the wall, the boxes — and closed it for the night. By lamplight, before you seal your work, you notice the page has edited itself.\n\nWhere the journal read <del class="ink-old">He could not cross the threshold uninvited</del>, it now reads, in a fresh wet crimson: <span class="ink">He would not cross the threshold uninvited.</span>\n\nOne word. <em>Could</em> to <em>would</em>. A law becomes a courtesy; a thing barred becomes a thing merely declining, for now, to enter — waiting only to be asked. This is the first move of the game the manuscript is playing: change the rules by which you will later judge everything, one verb at a time.`,
  choices:[
    { t:'Palimpsest: lift the page beneath the page. The original verb is still there under the red, and you set it back at no cost — the law restored, whole, untouched by him.', pre:'✦ archivist · restore for nothing', cls:'faith',
      req:(S)=>S.editor.origin==='archivist', insight:1, faith:1, canon:{threshold:'rule'}, fx:S=>{S.flags.restored_threshold=1;S.flags.palimpsest=1;}, go:'m_whitby' },
    { t:'Read the Red: you inspect the altered verb without flinching and without taint, and you SEE which reading is his — then restore the true one, clear-eyed and uncorrupted.', pre:'✦ occultist · read without taint', cls:'faith',
      req:(S)=>S.editor.origin==='occultist', insight:1, faith:1, canon:{threshold:'rule'}, fx:S=>{S.flags.restored_threshold=1;S.flags.readRed=1;}, go:'m_whitby' },
    { t:'Let the red stand. Perhaps it is truer — perhaps the threshold was never a wall but a manners, and knowing that is worth having.', pre:'accept · the rule bends', cls:'blood',
      corrupt:12, insight:1, canon:{threshold:'will'}, fx:S=>S.flags.accepted_red_sentence=1, go:'m_whitby' },
    { t:'Restore “could not.” Ink over the red in your own hand and set the law back where the witnesses left it. (To correct him is to touch him.)', pre:'correct · restore the law', cls:'faith',
      req:(S)=>S.stats.insight>=1, corrupt:4, faith:1, canon:{threshold:'rule'}, fx:S=>S.flags.restored_threshold=1, go:'m_whitby' },
    { t:'Seal the page unread-further. Do not engage the red at all tonight; wax it shut and lose the use of anything inside it until you understand it.', pre:'conceal · seal it', cls:'share',
      req:(S)=>S.stats.will>=1, faith:1, fx:S=>{S.flags.page_castle_sealed=1;}, go:'m_whitby' },
    { t:'DRINK the memory. The verb is still wet. Put your tongue to the red and go down into whatever the ink remembers — a real advantage, and a deep taint, and his voice for company.', pre:'✦ blood memory · enter the red', cls:'blood', go:'bm_castle' },
  ]},
rk_corrupt2:{ region:'whitby', narrator:'redink', day:17, phase:'night', title:'Omission',
  fxEnter:S=>{ if(!S.dossier.docs.doc_erased) S.dossier.docs.doc_erased={scope:'shared',leaks:false}; },
  text:`You move to the Whitby chapter — the storm, the dead ship, the great dog on the abbey steps — and a telegram in the file has gone wrong in a way that takes you a cold moment to name.\n\nA coastguard sent word the night of the wreck, and named the man who stood beside him and watched the black shape bound ashore. That name is <span class="ink">not there.</span> Not struck out — <del class="ink-old">lifted</del>, cleanly, leaving a pale healed scar in the paper where the letters used to be. A witness with no name cannot testify, cannot be found, cannot be protected. The omission does not lie about anything. It simply removes a person from the story, and with them, a door out of it.`,
  choices:[
    { t:'Pulse of the Living: you can tell a living name from a dead one. This witness was not erased — he was TAKEN; the scar in the paper is where his infection was hidden. Name him back, and mark him for the cure.', pre:'✦ physician · name and mark him', cls:'faith',
      req:(S)=>S.editor.origin==='physician', mercy:1, fx:S=>{S.flags.witness_saved=1;S.flags.markedForCure=1;}, go:'s_lucy_open' },
    { t:'Palimpsest: the lifted name still ghosts the fibres of the page. Cross-reference the harbour rolls and lift it straight back — no cost, no doubt.', pre:'✦ archivist · restore for nothing', cls:'faith',
      req:(S)=>S.editor.origin==='archivist', insight:1, fx:S=>S.flags.witness_saved=1, go:'s_lucy_open' },
    { t:'Accept the gap. One unnamed witness is a loose end; a tidier manuscript is a stronger one, and you have testimony enough.', pre:'accept · let him vanish', cls:'blood',
      corrupt:12, fx:S=>S.flags.witness_lost=1, go:'s_lucy_open' },
    { t:'Restore the name. Cross-reference the harbour rolls, the inquest, the other hands, and write the man back into the record where he stood.', pre:'correct · name him back', cls:'faith',
      req:(S)=>S.stats.insight>=2, corrupt:5, mercy:1, fx:S=>S.flags.witness_saved=1, go:'s_lucy_open' },
    { t:'Seal the telegram. You cannot restore what you cannot verify tonight; protect the page and go on without the witness for now.', pre:'conceal · seal it', cls:'share',
      req:(S)=>S.stats.will>=1, fx:S=>S.flags.page_whitby_sealed=1, go:'s_lucy_open' },
    { t:'DRINK the memory. Where the name was lifted, the paper is stained; taste the stain and ride it back to the deck of the Demeter — see the crossing from the wrong side of it.', pre:'✦ blood memory · enter the red', cls:'blood', go:'bm_demeter' },
  ]},
rk_corrupt3:{ region:'dossier', narrator:'redink', day:28, phase:'night', title:'Impersonation',
  fxEnter:S=>{ if(!S.dossier.docs.doc_minahand) S.dossier.docs.doc_minahand={scope:'shared',leaks:false}; },
  text:`You have set the whole of Lucy’s chapter in order, and the assembling of it has cost you — the tomb, the mercy, the grief in Seward’s flat recorded voice. And now, in the margin of the page where you stopped, there is a note in Mina Harker’s handwriting.\n\nIt is unmistakably her hand — the schoolmistress’s clean upright letters, the very hand that typed the manuscript into being. It reads: <span class="ink">Editor — you read more truly than they ever did. Restore my page; unseal me; I would be understood before the end. — M.</span>\n\nYou take it downstairs. Mina reads it, and goes white, and swears on the wax cylinders and on her husband’s life that she did not write it. The hand is hers to the last serif. The patience in it is not. He is in her handwriting now, which means he can be in her voice, which means from this page forward you cannot fully trust any instruction the manuscript gives you in a friend’s hand.`,
  choices:[
    { t:'Pulse of the Living: you hold the note up to the lamp and read it as a physician reads a patient. It has no pulse. Whatever wrote this, it is not alive and it is not Mina. Dismiss it — certain, and untainted.', pre:'✦ physician · it has no pulse', cls:'faith',
      req:(S)=>S.editor.origin==='physician', will:1, mina:1, fx:S=>S.flags.knows_impersonation=1, go:'b_council' },
    { t:'Read the Red: you have known his hand from hers since the crate; the forgery is obvious to an eye trained on the crimson. Refuse it flatly, without doubt and without taking a drop of taint.', pre:'✦ occultist · his hand, not hers', cls:'faith',
      req:(S)=>S.editor.origin==='occultist', insight:1, mina:1, fx:S=>S.flags.knows_impersonation=1, go:'b_council' },
    { t:'Read it as Mina’s, and do as it asks — unseal her pages. If some fragment of her is speaking through the red, perhaps mercy is to listen.', pre:'accept · it is her, mostly', cls:'blood',
      corrupt:15, mina:-2, canon:{redink:'fragment'}, fx:S=>{S.flags.trusted_false_hand=1; if(S.infection.who)S.infection.level=Math.min(6,S.infection.level+1);}, go:'b_council' },
    { t:'Name it a forgery to Mina’s face — gently, certainly. This is not her hand doing her thinking. Teach yourself, now, to read voice beneath handwriting.', pre:'correct · this is not her', cls:'faith',
      req:(S)=>S.stats.insight>=2||S.stats.will>=2, corrupt:5, will:1, insight:1, mina:1, fx:S=>S.flags.knows_impersonation=1, go:'b_council' },
    { t:'Seal every page in Mina’s hand until the hunt is done. Painful — you lose your best witness’s testimony, and she will feel the silence — but he cannot impersonate a page no one is reading.', pre:'conceal · seal her hand', cls:'share',
      req:(S)=>S.stats.will>=1, mina:-1, fx:S=>S.flags.mina_sealed=1, go:'b_council' },
    { t:'DRINK the memory. The note is written in blood, not ink; taste it, and go where it takes you — into the room where he first bent over a sleeping woman, and know what he knows.', pre:'✦ blood memory · enter the red', cls:'blood', go:'bm_lucy' },
  ]},
rk_corrupt4:{ region:'carfax', narrator:'redink', day:34, phase:'night', title:'Insertion',
  fxEnter:S=>{ if(!S.dossier.docs.doc_invitation) S.dossier.docs.doc_invitation={scope:'shared',leaks:false}; },
  text:`The manuscript is nearly whole now, and it knows it, and it makes its boldest move: a sentence that was not on the page yesterday, set at the foot of Van Helsing’s memorandum in a fine, patient, dark red hand.\n\n<span class="ink">Reader — say his name once, aloud, in this room, and you will see the whole of it clearly.</span>\n\nIt is not a lie. That is what makes it lethal. Speak the name and the entire shape of the thing would very likely open to you — the finale, the ritual, the true host, everything the hunters half-saw — because the manuscript is a room, and a room is entered by the reader who answers the invitation inside it. To read him is to invite him. The offer is enormous, and precise, and free, and the only cost is the one you cannot see yet.`,
  choices:[
    { t:'Exact Wording: the clause grants entry only to a reader who SPEAKS the name; you read it as the contract it is, speak nothing whatsoever, and cite the omission aloud instead — revoking the invitation by the letter of its own law. Nothing is given.', pre:'✦ solicitor · revoke by the letter', cls:'faith',
      req:(S)=>S.editor.origin==='solicitor', will:1, faith:1, fx:S=>{S.flags.refused_invitation=1;S.flags.revoked_by_law=1;}, go:'c_open' },
    { t:'Read the Red: you take in the whole shape of the invitation with your eyes alone, silently, giving no voice and therefore no permission — a controlled reading that costs you only a little, and tells you much.', pre:'✦ occultist · read it silent', cls:'faith',
      req:(S)=>S.editor.origin==='occultist', corrupt:6, insight:1, fx:S=>S.flags.refused_invitation=1, go:'c_open' },
    { t:'Say it. Once, aloud, into the lamplit room — and let the whole of the manuscript open to you, whatever it costs.', pre:'accept · speak the name', cls:'blood',
      corrupt:22, insight:1, fx:S=>{S.flags.invite_self=1; S.flags.spoke_name=1;}, go:'c_open' },
    { t:'Refuse it. Do not answer the page. An invitation only counts if the reader gives it, and you give nothing — you close your mouth and read on in silence.', pre:'refuse · give nothing', cls:'faith',
      req:(S)=>S.stats.will>=2, faith:1, fx:S=>S.flags.refused_invitation=1, go:'c_open' },
    { t:'Strike the sentence out. Ink over it entirely, deny it ever stood — a correction, and corrections feed him a little, but better a fed enemy than an invited one.', pre:'correct · strike it out', cls:'faith',
      req:(S)=>S.stats.insight>=1, corrupt:6, will:1, fx:S=>S.flags.struck_invitation=1, go:'c_open' },
    { t:'DRINK the memory. This is the deepest red in the whole book; put your mouth to it and let him show you, from the inside, what he is and what he wants — the last thing any Editor should know, and the most useful.', pre:'✦ blood memory · enter the red', cls:'blood', go:'bm_intent' },
  ]},

/* ---------------- BLOOD MEMORY — the Count's rare POV, drunk from the red ---------------- */
bm_castle:{ region:'castle', narrator:'count', phase:'night', title:'A Memory in the Stone',
  text:`The taste is iron and something older, and then the upper room is gone and you are inside the ink, and the ink remembers being blood, and the blood remembers <em>him</em> — and for the first time in four hundred pages the account has a voice that is not testimony but the thing itself, courteous and unhurried, speaking as if it had all the time there has ever been:\n\n<em>The young solicitor was patient with me, and I was patient with him; patience is the only virtue I have kept. You think the threshold barred me. It never barred me. A threshold is a courtesy — I do not come in because I am not yet invited, and there is a great difference between cannot and will not, which the boy never learned and which you, Editor, are clever enough to feel in your teeth right now. You read more truly than he did. That is why I am showing you this. To be read closely is the nearest thing to being loved that I have left.</em>\n\nYou could drown in the patience of it. Somewhere very far away, your own pulse is answering his.`,
  choices:[
    { t:'Surface — and keep what he showed you. You understand thresholds now the way he does: not as walls, but as permissions, and permissions can be read exactly.', pre:'the taint, and the truth of it', cls:'blood',
      corrupt:16, memory:1, insight:1, canon:{threshold:'rule'}, fx:S=>S.flags.mem_threshold=1, go:'m_whitby' },
  ]},
bm_demeter:{ region:'demeter', narrator:'count', phase:'night', title:'The Hold of the Demeter',
  text:`You go down into the stain and come up on a heaving deck at night, in the memory, on the wrong side of it — his side — and the courteous voice narrates the crossing the way a man might narrate a tidy piece of book-keeping:\n\n<em>I took them one at a time, over ten nights, not from hunger — I am seldom hungry — but from tidiness; a ship arrives more cleanly with no one aboard to explain it. The captain lashed himself to his wheel with his crucifix and I let him, because a thing that keeps its trust is worth arriving beside. You are missing a witness, Editor. The coastguard I lifted from your telegram — his name was <span class="ink">Billington</span>, and he saw me come ashore, and I left him breathing precisely so that the fear would have somewhere to live and spread. Take his name. I give it freely. Everything I give, I give freely; that is the whole trick of me.</em>`,
  choices:[
    { t:'Surface — with the name he gave you. Write Billington back into the record, and mark that the gift itself was the snare.', pre:'the witness, and the price', cls:'blood',
      corrupt:16, memory:1, nerve:1, fx:S=>{S.flags.witness_saved=1;S.flags.mem_demeter=1;}, go:'s_lucy_open' },
  ]},
bm_lucy:{ region:'lucy', narrator:'count', phase:'night', title:'The Window, from Inside',
  text:`This memory is warmer, and worse. You are at the sickroom window in the blood-dark, and the voice is gentle now, and gentleness in that mouth is the most frightening thing you have ever heard:\n\n<em>Lucy came to me in her sleep — which is to say she came willingly, which is the only way I ever take anyone. I never break a door. I am always, always invited; the invitation is simply not always spoken by the part of a person that keeps the diary. This is the truth your hunters could not bear and so wrote around: the bite is not an assault. It is a welcome, extended by the sleeper and regretted by the waker. You are a merciful reader, Editor — I can feel it, it is your best thing — and so I will let mercy tell you the rest: everyone I have ever taken, I was let in.</em>\n\nHe is flattering the kindest thing in you in order to use it. You can feel that too, and it does not help.`,
  choices:[
    { t:'Surface — carrying what the bite really is. Mercy, weaponised, is still knowledge; hold it, and refuse the use he meant you to make of it.', pre:'the welcome, and the wound', cls:'blood',
      corrupt:16, memory:1, mercy:1, fx:S=>S.flags.mem_bite=1, go:'b_council' },
  ]},
bm_intent:{ region:'carfax', narrator:'count', phase:'night', title:'What He Wants',
  text:S=>`This is the deepest red in the book, and going into it feels less like tasting and more like being swallowed. There is no scene this time — only the voice, very close, addressing you by the only name that matters, the one on the shipping papers:\n\n<em>You want to know what I am. I will tell you, because telling you is how I reach you; every honest answer I give is a hand laid on your shoulder. I do not want to live again — living was tedious and cold and full of small men. I want to be READ. A body dies; a story, believed, does not. Every reader is a threshold, Editor, and you have been turning my pages for hours, and each turn is a door you hold politely open. I am not in the crate. I am in the reading. I am in you now, a little, and I will tell you the last useful thing precisely because it is too late for it to save you: the host the book is growing toward is</em> — and he tells you, plainly, and the knowing sits in you like a stone.${S.bloodMemory>=3?' You have drunk all four now. His marginal notes have stopped being a foreign hand; you read them the way you read your own.':''}`,
  choices:[
    { t:'Surface — with the whole shape of him in your mouth, and the host named. The most useful thing an Editor can know, and the most dangerous to have learned this way.', pre:'the host, and the hook in it', cls:'blood',
      corrupt:20, memory:1, insight:1, fx:S=>{S.flags.mem_host=1; if(S.bloodMemory>=4)S.flags.inherited=1;}, go:'c_open' },
  ]},

/* ---------------- THE MANUSCRIPT'S STORY RESOLVES — outcome nodes ---------------- */
o_castle:{ region:'ritual', narrator:'editor', day:11, phase:'night', title:'The Manuscript Breaks Early',
  text:`The reconstruction fails in the first chapter. In the account you have assembled, Jonathan Harker never comes down the castle wall — he is kept, and used, and lost, and the band that should have formed around his warning never forms at all. The boxes reach England unopposed. The manuscript you hold is a fragment of a hunt that never happened: a young solicitor’s journal breaking off mid-sentence, and then a long, patient, red silence in a single hand.\n\nThere is far less here than there should be. But there is still a book on the table, and it is still becoming something, and you are still the one deciding what.`,
  choices:[{ t:'Close the fragment and face the choice the crate was always driving toward.', pre:'to the last page', fx:S=>S.flags.inner='castle', go:'pale_child' }]},
o_endures:{ region:'ritual', narrator:'editor', day:40, phase:'night', title:'The Hunt That Failed',
  text:`The manuscript’s story ends the way the world quietly fears all such stories end: half a step too slow. In the account you have reconstructed, the hunters reach the Borgo Pass a heartbeat after the sun leaves the peaks, and the thing in the box wakes at full strength on its own ground, and slips them, and goes back into the earth and the centuries to sleep off the inconvenience of being hunted.\n\nHe was never destroyed. The manuscript records a defeat dressed as an ending — which is exactly the sort of ambiguity he lives inside. And now the reunited book of that failure sits open in front of you, more nearly a body than ever, and asks to be finished.`,
  choices:[{ t:'Close the account and decide what becomes of it.', pre:'to the last page', fx:S=>S.flags.inner='endures', go:'pale_child' }]},
o_minaking:{ region:'ritual', narrator:'editor', day:40, phase:'night', title:'The Bride in the Record',
  text:`In the story you have assembled, the hunters were too slow for the one clock they could not afford, and Mina’s turning finished before their hunt did. The manuscript’s Mina — the one who typed it, the one whose hand the red ink learned — became his, on the last frozen road, and the record closes in a hand that is no longer entirely hers.\n\nWhich makes the living Mina downstairs, who summoned you, either the most important witness alive or the most dangerous document in the crate. You are no longer certain the woman who wrote your commission is only a woman. The manuscript is nearly finished. So, perhaps, is she.`,
  choices:[{ t:'Close the account and decide what becomes of it — and of her.', pre:'to the last page', fx:S=>S.flags.inner='minaking', go:'pale_child' }]},
o_pass:{ region:'ritual', narrator:'editor', day:40, phase:'day', title:'The Pass at Sunset',
  text:S=>`In the account you have reconstructed, the blades go home in the last red instant of the day, and the Count crumbles to dust on the Borgo wind — the hunt is WON, exactly as the hunters believed it was. ${S.lost.includes('quincey')?'It cost them Quincey Morris, dead in the snow with the Count’s dust settling on him and a smile on his face. ':''}${S.lost.includes('lucy')?'It cost them Lucy, an age before, in the tomb. ':''}A costly victory, faithfully recorded, and true as far as it goes.\n\nAnd yet the book of that victory is what came back to Whitby in a dead man’s crate, rewriting itself in red — which means the destruction the hunters won was not the end of him. It was the beginning of this. The account is closed. The manuscript is not.`,
  choices:[{ t:'Close the hunters’ victory and decide what their book becomes now.', pre:'to the last page', fx:S=>S.flags.inner='pass', go:'pale_child' }]},
o_none:{ region:'ritual', narrator:'editor', day:40, phase:'day', title:'The Honest Hunt',
  text:`The account you have reconstructed is the one the hunters could not quite achieve and you, reading truly, have managed to preserve whole: no one lost. Lucy saved from the tomb, Mina cleansed before the turning, Quincey down the mountain alive, the Count ended clean at the Pass. Every lamp still lit.\n\nIt is the honest book — the fullest, truest, least corrupted version of the hunt that the crate could yield. Which makes what you do with it now the most consequential editorial decision of your life, because an honest, complete, powerful account of Dracula is precisely the vessel he has been trying, for six years and one long red night, to become.`,
  choices:[{ t:'Close the honest hunt and decide, carefully, what such a book should become.', pre:'to the last page', fx:S=>{S.flags.inner='none'; S.flags.huntGrail=1;}, go:'pale_child' }]},

/* ---------------- THE PALE CHILD — the host the book is growing toward ---------------- */
pale_child:{ region:'lucy', narrator:'editor', day:40, phase:'night', title:'The Child at Whitby',
  text:S=>`Near the bottom of the crate, in a hand you cannot place, there is one more account you had almost missed — and it is the one that finally tells you what the manuscript has been FOR.\n\nAfter it was all over, a child was found near Whitby. No one agrees on an age. No one has a name. There is a small white scar at the throat, healed wrong, and the child does not sleep, and does not eat, and in bright light the shadow does not quite keep up with the feet. The parish took them in and then, quietly, stopped writing about them.\n\nThe book has been growing toward a body this whole time — you have felt it, page by red page — and here, at last, is a body: small, patient, and waiting to be told what it is. Because that is the terrible mechanism of the whole affair, Editor, and you understand it now completely: the child will become whatever the accepted account SAYS the child is. You are still holding the pen. What do you write this child to be?`,
  choices:[
    { t:'A VICTIM. An ordinary bitten child, wronged and salvageable — someone to be protected, and cured if you can manage it, and never, ever used.', pre:'read the child as a person', cls:'faith',
      mercy:1, mina:1, canon:{child:'victim'}, fx:S=>S.flags.child_seen=1, go:'ck_fate' },
    { t:'A FRAGMENT. A splinter of him wearing a child’s shape — no person at all, only a piece of the thing, to be unmade cleanly with the rest of him.', pre:'read the child as a thing', cls:'blood',
      corrupt:8, canon:{child:'fragment'}, fx:S=>S.flags.child_seen=1, go:'ck_fate' },
    { t:'A VESSEL — but a free one. Not him, and not his: the inheritance without the inheritor, a new thing that could grow up to be anything at all, if someone denies him the naming of it.', pre:'read the child as a beginning', cls:'faith',
      will:1, canon:{child:'vessel'}, fx:S=>S.flags.child_seen=1, go:'ck_fate' },
  ]},

/* ---------------- THE CANON CHALLENGE — the book contests your truth ---------------- */
ck_fate:{ region:'ritual', narrator:'editor', day:40, phase:'night', title:'The Contradiction',
  text:S=>{ const f=S.canon.fate;
    const c = f==='destroyed' ? 'a page you had not seen surfaces from the back of the manuscript — dated AFTER the Pass, in his patient hand — and in it he speaks not as the memory of a dead thing but as a living one, abroad, and amused. The canon you fixed as DESTROYED is contradicted by the book itself.'
      : f==='escaped' ? 'a page surfaces that you had somehow read past — a sober, cross-checked eyewitness account of the body crumbling to dust at the Borgo Pass. The canon you fixed as ESCAPED is contradicted, flatly, by testimony you cannot easily wave away.'
      : 'the book has been straining, all this while, toward a single stable version of him — his edit, not yours — and the plurality you chose to hold is thinning toward one clear, singular, powerful Count. To keep him DIVIDED is no longer a choice you made once; it is a weight you must go on holding.';
    return `Before the last page, the manuscript makes its final move against you: it CHALLENGES the truth you settled at the very start.\n\nAt the foot of the reconstruction, ${c}\n\nAn Editor's oldest temptation and his oldest duty meet exactly here. You may defend the truth you made and hold the account stable. You may revise it, honestly, at the cost of everything you built on the old reading. Or you may let both truths stand at once — incompatible, unresolved — which is the single thing he can least abide, and the single thing most likely to make the finale come apart in your hands.`; },
  choices:(S)=>{ const f=S.canon.fate, other = f==='escaped'?'destroyed':'escaped';
    return [
    { t:'DEFEND the canon. The truth you made stands; set the contradicting page aside and hold the account exactly where you fixed it.', pre:'hold the line', cls:'faith',
      will:1, fx:S=>S.flags.defended_canon=1, go:'ed_ritual' },
    { t:'REVISE it, honestly. Let the new evidence overturn the old and re-fix the canon — the more truthful act, and the more expensive, for it unsettles everything built downstream.', pre:'let the evidence win', cls:'share',
      corrupt:6, fx:S=>{ if(f!=='divided') S.canon.fate=other; S.flags.revised_canon=1; }, go:'ed_ritual' },
    { t:'HOLD BOTH. Let the two truths stand together, contradictory and unstabilised — power against him now, and a finale that may fracture at the seams.', pre:'raise the Fracture', cls:'blood',
      fracture:2, corrupt:4, fx:S=>{S.flags.plural_held=1; S.canon.fate='divided';}, go:'ed_ritual' },
  ]; }},

/* ---------------- THE RITUAL — the Editor's last page ---------------- */
ed_ritual:{ region:'ritual', narrator:'editor', day:40, phase:'night', title:'What the Book Becomes',
  text:S=>{ const c=Math.round(S.corruption);
    const voice = S.canon.fate==='divided' ? 'When the book murmurs — and it murmurs now, faintly, in the lull between the lamp’s hisses — it murmurs in the PLURAL, several voices that do not quite agree, which is the one music he can least abide.'
      : S.canon.fate==='escaped' ? 'When the book speaks — and it speaks now, low and courteous — it speaks as a SOVEREIGN returning, certain of its welcome, already counting the rooms of the house it means to have.'
      : 'When the book speaks — and it speaks now, quiet as a voice remembered from a burned decade — it speaks as the MEMORY of a dead thing, powerful only in exactly the measure that your belief keeps it alive.';
    return `It is done. You have read the manuscript to its end and reconstructed it as truly as your eyes and your training allowed, and now it lies whole on the table under the lamp — warm, somehow, and heavier than paper, and waiting.\n\nThe Red Ink stands at <em>${c}</em>. ${c>=70?'The book is more his than yours now; the crimson runs through half its sentences, and it is difficult to remember which corrections were the hunters’ and which were invitations.':c>=40?'His hand is through a good part of it; there are pages you are no longer certain you can trust, including some you wrote.':'The book is mostly the hunters’ own; the red is contained, a thread rather than a flood.'} ${voice} ${S.flags.spoke_name?'And you spoke his name, once, in this room — so he knows the shape of the reader deciding his fate. ':''}${S.flags.huntGrail?'The account is honest and whole, which is a power in itself, and a temptation. ':''}${S.bloodMemory>=4?'You have drunk all four memories; his hand and yours are no longer quite distinguishable on the page, and to Complete the book would not be a leap but a step you have half-taken already. ':S.bloodMemory>0?'The memories you drank sit in you, useful and heavy — you know things about him no honest reader should. ':''}\n\n${S.minaTrust>=5?'Mina is on the stairs, and she meets your eye, and there is trust in it — steady, hard-won, unmistakable. She chose the right Editor, and she has watched you prove it, and whatever you decide she will stand at your shoulder for.':S.minaTrust<=2?'Mina is on the stairs, and she will not quite meet your eye. Somewhere in the long reading you lost her — a page sealed against her, a forgery believed over her word, a shutter closed for her own good — and she knows it, and so do you, and the distance is in the room with you now.':'Mina is on the stairs, watching, reserving her judgement, waiting to see what you make of the thing she trusted you with.'} Van Helsing’s fragments and Seward’s cylinders are spread around you. The crate is empty. Only the decision remains, and it is entirely yours, because the manuscript is a vessel built from belief and you are the last believer holding the pen. What does the book become?`; },
  choices:(S)=>{
    const c=S.corruption, out=[];
    out.push({ t:'BURN it. Every page, the originals, the red, the crate — commit the whole vessel to the fire and let the fire have the last word.', pre:'the destroying hand', cls:'blood',
      end:(S)=> (S.flags.inner==='none'||S.flags.inner==='pass') ? 'e_stake' : 'e_empty' });
    out.push({ t:'PUBLISH it. Set it in honest type, every contradiction intact, and put it into the world where no institution can bury it and no single reader can own it.', pre:'the witnessing hand', cls:'share',
      end:(S)=> (c<40 && Object.keys(S.dossier.docs).length>=18 && !S.flags.invite_self) ? 'e_sunlit' : 'e_publishedlie' });
    if(S.fracture>=1 || S.stats.insight>=3) out.push(
      { t:'BIND it. Do not destroy him and do not free him — trap him inside the manuscript’s own contradictions, several incompatible truths holding him still forever.', pre:'the keeper’s hand', cls:'faith',
        end:(S)=> (c>=70 || S.fracture>=4) ? 'e_bookopen' : 'e_circle' });
    if(S.fracture>=2) out.push(
      { t:'Keep him PLURAL. Refuse to resolve him at all — preserve and even sharpen every contradiction, so that no single Dracula can ever cohere from a record that will not agree with itself.', pre:'the unstabilising hand', cls:'faith',
        fx:S=>S.flags.kept_plural=1, end:'e_plural' });
    if(S.flags.minaClean || S.stats.mercy>=3 || S.infection.who==='mina') out.push(
      { t:'CURE it. Treat the book as a patient, not a prisoner — draw the infection out of the pages and out of Mina, and let her keep her memory without keeping him.', pre:'the healing hand', cls:'faith',
        end:(S)=> (S.flags.minaClean && S.minaTrust>=4) ? 'e_mercy' : 'e_borrowed' });
    if(S.canon.child==='vessel' && (S.stats.will>=2 || S.stats.mercy>=3)) out.push(
      { t:'Give the book to the CHILD. Not the fire, not the press, not your own hand — write the whole inheritance into the small pale host near Whitby, and then deny him the naming of it, so the power passes on but the person stays their own.', pre:'the sovereign hand', cls:'faith',
        fx:S=>S.flags.child_crowned=1, end:'e_pale' });
    if(c>=40 || S.stats.will<=1 || S.flags.invite_self) out.push(
      { t:'COMPLETE it. Give the book the last thing it needs — a willing reader — and finish becoming its author. Take the pen the whole way.', pre:'the inheriting hand', cls:'blood',
        end:(S)=> (S.stats.insight>=4 && S.stats.mercy>=4) ? 'e_rededitor' : 'e_newcount' });
    if(S.stats.will>=3) out.push(
      { t:'CLOSE it. Choose no fate. Revoke every invitation, seal the crate, read no further word — and leave the mystery unresolved and unfed in the dark.', pre:'the refusing hand', cls:'faith',
        end:(S)=> S.flags.refused_invitation ? 'e_uninvited' : 'e_bookclosed' });
    return out;
  }},

});

/* ---------------- THE RED INK ENDINGS ---------------- */
Object.assign(STORY.endings, {
e_sunlit:{ kind:'true', art:'end_sunlit', title:'The Sunlit Archive',
  verse:'Published honest and entire, contradictions and all — and no single Dracula could stand in a book that held too many true witnesses at once.',
  text:`You publish it, and you publish it <em>honest</em> — every contradiction left standing, every witness allowed to disagree, the red passages set in plain type beside the black so any reader can see exactly where a hand not living tried to author the truth.\n\nIt should have been his triumph: a complete, powerful, widely-read account of Count Dracula, exactly the vessel he spent six years trying to become. Instead it is his undoing, because you gave the world not a single authoritative Dracula but a dozen honest, arguing ones — destroyed and escaped and divided, feared and pitied and doubted — and he cannot stabilise into a body inside a book that refuses to agree with itself. He wanted authorship. You gave him a chorus. He dissolves into footnotes and marginal debate, powerless as any much-discussed ghost, while the men and women who suffered him are believed at last, in daylight, on the record, forever. The best thing an Editor can do to a lie is print the truth beside it and let readers hold both.`},
e_stake:{ kind:'survive', art:'borgo', title:'The Last Stake',
  verse:'You knew the true vessel, and you burned it — and much testimony burned with it, and the ash was clean.',
  text:S=>`Because the manuscript’s hunt ended with the true host identified — ${S.flags.inner==='none'?'the honest, whole account named him past all doubt':'the Pass at sunset named him'} — you know exactly what you are killing when you feed the book to the fire, and you do it without hesitation.\n\nThe originals, the cylinders, the red pages, the crate — all of it goes up in the cold Whitby grate while Mina holds your arm and Van Helsing’s fragments curl to ash, and something in the flames makes a sound that is almost a word and then is nothing. The vessel is destroyed with the body it was trying to grow. It is a true stake through a true heart, six years late and one continent removed, driven at last through paper.\n\nAnd the cost is the cost the hunters always paid: so much is lost with him. The testimony, the proof, the names — gone, unbelievable now, a fireside story with no evidence behind it. You saved the world from the book by burning the only record that the danger was ever real. The living will call it superstition. Let them. You know what you burned, and you know it is out.`},
e_empty:{ kind:'lost', art:'castle', title:'The Empty Castle',
  verse:'You burned every page without ever naming the host — and the manuscript died, and the living vessel, wherever it waits, did not.',
  text:`You burn it — all of it — but you burn it blind, because the account you reconstructed never truly identified the host: the hunt failed, or broke early, or ended with Mina in the record and the truth unrecoverable. So the fire takes the paper and only the paper.\n\nThe manuscript dies in the grate. The <em>vessel</em> does not, because you never learned which body, which name, which pale patient or willing reader it was quietly growing toward while you argued with its margins. Somewhere — Whitby, or Varna, or a printing office, or a room like this one — the living thing the book was becoming simply stops becoming a book, and goes on becoming something else, unnamed and unhunted and now unrecorded.\n\nYou have destroyed the map and left the country intact. It is not nothing; a map is dangerous. But you will spend the rest of your life not knowing what walked away from the fire you were so sure had ended it, and on certain nights you will take out a clean sheet of paper and watch it, and wait to see if it reddens.`},
e_mercy:{ kind:'true', art:'lucy', title:'The Mercy of Mina',
  verse:'You treated the book as a patient and not a prison — and Mina kept her memory without keeping him.',
  text:`You refuse both the fire and the printing press. Instead, with Seward’s medicine and the Physician’s eye and a great deal of patience, you treat the manuscript the way you would treat the woman it is tangled with: as something living and hurt, to be drawn clean rather than destroyed.\n\nBecause the hunt’s Mina was cleansed in the account — the scar cleared, the turning halted — you have a true template for what her health looks like, and you edit toward it, page by page, drawing the red out of the sentences the way the hunters drew the poison out of her blood, refusing at every step to erase her memory to do it. It is slow, and it is merciful, and it works. What is left when you finish is not a weapon and not a prisoner and not a bestseller. It is a true, quiet, humane account, and a woman downstairs who remembers everything that was done to her and is, nonetheless, entirely herself — free, and knowing, and no one’s vessel.\n\nMina reads the last clean page and weeps, not from grief. Some cures are only survival. This one is more.`},
e_borrowed:{ kind:'survive', art:'lucy', title:'Borrowed Dawn',
  verse:'A partial cure, a weakened enemy, a dawn you did not quite earn but were given anyway.',
  text:`You choose to cure rather than destroy, though the manuscript’s hunt never fully cleansed its Mina and you have no perfect template to edit toward. So you do what physicians do when there is no cure, only care: you draw out what red you can, ease what you cannot, and refuse to make the wound worse in the name of a clean victory.\n\nIt is not enough to end him and it is not nothing. The vessel is weakened — starved of the honest authorship it needed, denied the fire that would have made it a martyr, tended instead into something diminished and slow. He does not die. He recedes, the way an illness recedes when it cannot be cured but can be outlived, into a long remission you will never quite trust. Mina keeps most of herself. The Pale Child, if there is one, sees a morning. Everyone lives who can be made to live, and no one is quite saved, and the dawn that comes up over the Whitby harbour is borrowed, not owned — but it is dawn, and you are all in it, and for now that is the whole of the victory.`},
e_pale:{ kind:'true', art:'end_pale', title:'The Pale Sovereign',
  verse:'You wrote the inheritance into the child and denied him the naming of it — and a small pale sovereign walked out of the book to become no one’s Count but their own.',
  text:`You do the thing no hunter in the record ever imagined, because no hunter ever held the pen: you neither destroy the inheritance nor take it. You GIVE it — carefully, deliberately — to the small pale host near Whitby, and in the same stroke you deny him the one thing that would have made the gift his: the naming of it.\n\nThe power passes. The child stops being a body waiting to be told what it is, and becomes instead a person who happens to be able to do impossible things — strong, and strange, and unaged, and entirely unowned. Not Dracula. Not his heir. Not a victim, and not a weapon. A new thing the world has no word for yet and no claim on, because you were careful to leave the last page of them blank so that they could write it themselves.\n\nThey do not thank you; they do not know to. One grey morning the parish simply finds the cottage empty and the child gone — not taken, not dead: departed, on their own small sovereign feet, out of the book and off the edge of every account, to go and find out what a person like that becomes when nobody has decided it for them beforehand. The manuscript, its whole patient purpose spent into a living thing that refuses to be a legend, goes quiet at last. You gave the terror a childhood. It may be the strangest mercy in the record, and it is entirely yours.`},
e_circle:{ kind:'survive', art:'end_circle', title:'The Circle Unbroken',
  verse:'You did not kill him and you did not free him — you bound him inside his own contradictions, several true things holding one lie still.',
  text:`You neither burn the book nor publish it. You <em>bind</em> it — and this is the subtlest editing of all, because you do it by refusing to resolve him. You keep the account deliberately plural: destroyed and escaped and divided all at once, several incompatible truths held in careful tension, each one true enough to be real and each one contradicting the others so completely that he can never stabilise into a single body inside them.\n\nHe is trapped, not in a grave, but in a paradox — a thing that cannot be, held motionless by the exact quantity of honest disagreement it takes to make being impossible. The bound manuscript goes into a sealed box, and the box into a vault, and the vault into the keeping of someone who understands that it must never be simplified, never clarified, never edited toward a single clean story, because a single clean story is precisely the body he is waiting for.\n\nThe circle is unbroken. He is not gone. He is <em>held</em> — and holding is what you have instead of an ending.`},
e_plural:{ kind:'survive', art:'end_circle', title:'No Single Dracula',
  verse:'You held him plural to the very last, and no single Count could rise from a record that refused, on principle, to agree with itself.',
  text:`You do the hardest and least satisfying thing an Editor can do: you refuse, on principle, to decide.\n\nYou keep the account deliberately, permanently plural — destroyed and escaped and divided all at once, every contradiction preserved and even sharpened — so that the manuscript can never be read as one coherent story about one coherent Count. And because he is a vessel built from belief, and belief cannot pour itself into a shape that will not hold still, he cannot cohere. There is no single Dracula left to fear, to hunt, to worship, or to become — only a scholarly argument that will run forever, several mutually limiting versions of him holding each other motionless by exactly the quantity of honest disagreement it takes to make being impossible.\n\nIt is not a victory anyone can toast, because nothing is resolved and nothing is quite safe and the vigilance never ends: the plurality must be actively held, run after run, keeper after keeper, or it will slump back toward one. But he is held — not in a grave, not in a fire, but in a permanent, load-bearing contradiction — and you were the one who understood, at the last, that the surest way to defeat a thing that wants to be the single author of its own legend is to make certain the legend never, ever agrees on him.`},
e_publishedlie:{ kind:'death', art:'dossier', title:'The Published Lie',
  verse:'You printed him — but the red was in the type, and every copy carried a little of his authorship out into the reading world.',
  text:`You publish, and it is a triumph, and that is the tragedy. Because the Red Ink was too deep in the manuscript when you sent it to the press — his corrections accepted, his invitations answered, his single stabilised version of himself running through the spine of the book — you have not published the honest, arguing chorus that would have dissolved him. You have published <em>him</em>: one authoritative, compelling, widely-believed Dracula, exactly the vessel he wanted, reproduced now in every printing.\n\nThe book sells. Of course it sells. And every reader who finishes it imagines him a little more completely, and every imagining is a threshold, and belief is the one border he was always able to cross. He does not return in a castle or a crate. He returns in the reading — a stable, canonical, beloved Count, growing more real and more powerful with each new edition, authored at last, by you, into a permanence no stake could ever have given him. You wanted the world to believe the truth. You taught it, instead, to believe him.`},
e_newcount:{ kind:'death', art:'end_newcount', title:'The New Count',
  verse:'You completed the book by becoming its author — and the author of that legend is what he always needed the reader to become.',
  text:`You take the pen the whole way. The Red Ink is deep in you by now — accepted correction by accepted correction, invitation by answered invitation — and when the manuscript asks for the last thing it needs, a willing reader to finish becoming its author, you understand the offer completely and you accept it anyway, because understanding was never the same as being able to refuse.\n\nYou complete the book. You give it the ending it wanted, in your own steady editorial hand, and in the giving you stop being the Editor and start being the thing the Editor was always, secretly, being recruited to replace. Dracula does not return. He does not need to. He has done the only thing he ever truly wanted, which was to make authorship itself the vessel — and you are the author now, elegant and patient and courteous, already thinking about the next crate, the next reader, the next specialist in disputed documents who will climb the stairs to a cold room and feel, for the first time, a manuscript watching them read. The cycle does not end. It changes hands. The hands are yours.`},
e_rededitor:{ kind:'survive', art:'dossier', title:'The Red Editor',
  verse:'You completed it — but with insight and mercy both intact, and became a new kind of author: neither his heir nor his hunter.',
  text:`You complete the book — you take the pen all the way — but you come to the last page carrying two things the manuscript did not expect a willing reader to keep: your Insight whole, and your Mercy whole. And so what you become when you finish is not what it was recruiting for.\n\nHe wanted an heir: a predator-author to run the cycle again, crate after crate, reader after reader. What he gets instead is a Red Editor — something new, something that reads the red without being ruled by it and writes with the authority he coveted but toward ends he would never choose. You do not resurrect him. You do not free him. You <em>revise</em> him, from inside the authorship he handed you, into a legend that warns instead of tempts, that disperses instead of gathers, that ends its readers safely out the far side of the book instead of keeping them. You are no longer entirely human and you are nothing he would recognise as a son. You are the author now, and the first thing you author is his defeat, written in a hand that used to be his and is, from tonight, unmistakably your own.`},
e_uninvited:{ kind:'lost', art:'carfax', title:'The Uninvited',
  verse:'You refused every invitation and read no final word — and he cannot manifest, and the mystery is never solved, and the crate stays shut forever.',
  text:`You close it. You choose no fate at all, which is the one move the manuscript never accounts for, because it is built to be finished and you simply refuse to finish it. You revoke every invitation — spoken, written, inherited — you seal the crate with your own wax and Van Helsing’s fragments and Mina’s steady hands, and you read not one word more.\n\nHe cannot manifest. An invitation only counts if the reader gives it, and you give nothing, ever again — not acceptance, not correction, not even the attention of a turned page. The vessel stays a vessel, incomplete, unfed, sealed in the dark of a vault no one will open because you leave instructions, in plain unred ink, that no one ever should.\n\nAnd the cost is the truth. The mystery is never solved. No one is ever quite sure what he was, or whether he is destroyed, or merely waiting, or already elsewhere. You have traded the answer for the safety, and you will die not knowing, and so will everyone you protected by refusing to know. Some doors are best left unopened. You leave one closed, and spend the rest of your life with your hand against it, listening, and never once turning the knob.`},
e_bookclosed:{ kind:'survive', art:'asylum', title:'The Book Is Closed',
  verse:'High will, the archive sealed, no fate completed — a stable containment, and an unresolved danger kept quietly at bay.',
  text:`You close it, and you have the discipline to make the closing hold. Not destroyed, not published, not bound, not cured, not completed — sealed, and watched, and left. You have the Will for it: the hardest editorial act is to stop, to leave a compelling document unfinished on purpose, to sit with an open question rather than answer it wrongly for the comfort of an answer.\n\nThe manuscript goes into a locked archive under your own keeping. You visit it. You check the seals. You note, in a private ledger, whether the red has spread, and mostly it has not, because a book no one reads has no reader to feed on. It is a containment, not a victory — a danger managed rather than ended, held at the exact tension between destroying evidence you might one day need and freeing a thing you could never take back. You will keep it all your life, and hand the keeping on, carefully, to someone you trust to understand that the book is closed and must stay closed. Not every story gets an ending. Some get a keeper, and a locked drawer, and a watchful, unresolved peace.`},
e_bookopen:{ kind:'death', art:'end_bookopen', title:'The Book Is Open',
  verse:'You reached the final page with nothing stable prepared — and the manuscript became the last threshold, and he addressed the reader directly.',
  text:`You try for a binding you have not earned. The Red Ink is too deep, the account too corrupted, your preparation too thin — and when you attempt to hold him in contradiction, the contradictions collapse, because a mind this far into his authorship can no longer tell which truths are incompatible and which are merely his, arranged to look like disagreement.\n\nThe binding fails on the last page. And the last page, failing, does the thing the manuscript has been building toward since the crate came off the ship: it stops being about Dracula and becomes a threshold directly. The final sentence is addressed to <em>you</em> — not the Editor, not the character, but the reader holding the book, in a courteous dark red hand — and it thanks you, by name, for the reading, and welcomes you, and asks you to turn the page.\n\nThere is another page. There was not, a moment ago. It is warm. Every page is evidence. Every correction fed him. And you are, you understand at last, exactly where the crate was addressed all along: the first willing reader, at the open threshold, with your hand already moving to turn.`},
e_author:{ kind:'secret', art:'end_author', title:'The Author at the End',
  verse:'You had read the book so many times, in so many hands, that you finally recognised the one hand behind them all — and it was every Editor’s, and it was yours.',
  text:`This is the room past all the rooms — the Red Reading Room, which only opens to an Editor who has closed the book enough times, in enough ways, to stop being frightened of it and start being <em>curious</em> in the particular way the manuscript has always rewarded.\n\nYou go to the future-dated page at the very back — the one in the hand you finally know, the one that describes this reading and was written a year before it — and you read it through, and you understand. The hand is not Dracula’s. It never was. It is the Editor’s. Every Editor’s. Every reader who ever climbed the stairs to the cold room and felt watched and picked up the pen and decided, out of belief and testimony and repetition, which version of the terror became true — <em>they</em> wrote the red. He never authored the book. The readers did, run after run, hand after hand, each one certain the crimson was his and never once recognising their own. He was only ever the shape their attention took. The most patient thing in the story was not the Count. It was the book, waiting to be understood by someone who had read it enough times to see themselves in it.\n\nYou take the pen. You write the last sentence yourself, in plain black ink, and it is a true one, and it holds. The manuscript closes — closes properly, for the first time in six years — because it has finally been read by someone who knows what reading is. You did not defeat him. You <em>finished</em> him: understood the book so completely that there was no longer any ambiguity left for him to live inside. The lamp burns steady. The crate is only a crate. And the page you have written stays black, and stays true, and stays yours.`},
});

/* the old hunt endings are now interior outcomes routed through the ritual */
['e_castle','e_endures','e_minaKing','e_pass','e_none','e_record'].forEach(k=>{ if(STORY.endings[k]) delete STORY.endings[k]; });

/* ---------------- RED INK testaments ---------------- */
if(window.DEEDS){ window.DEEDS.push(
  { id:'named_yourself', name:'Whose Eyes You Read With',
    note:'Name your Editor and choose a training — Archivist, Physician, Solicitor, or Occultist. The reader is never neutral.',
    check:(S)=>!!(S.editor&&S.editor.origin) },
  { id:'restored_truth', name:'The Corrector’s Steady Hand',
    note:'Correct the Red Ink rather than accept it — restore a stolen word, name an erased witness, or strike an invitation out.',
    check:(S)=>!!(S.flags.restored_threshold||S.flags.witness_saved||S.flags.knows_impersonation||S.flags.struck_invitation) },
  { id:'read_clean', name:'The Uncorrupted Reading',
    note:'Reach the last page with the Red Ink below 20 — the book still mostly the hunters’ own, the crimson a thread and not a flood.',
    check:(S)=>S.corruption<20 && !!S.flags.inner },
  { id:'refused_name', name:'Gave Nothing to the Page',
    note:'Refuse the inserted invitation — do not speak his name into the room, however clearly it would have shown you the whole of him.',
    check:(S)=>!!S.flags.refused_invitation },
  { id:'the_honest_book', name:'The Honest Book',
    note:'Publish the manuscript entire and uncorrupted, contradictions intact — and dissolve him in a chorus of true witnesses.',
    check:(S,P,endId)=>endId==='e_sunlit' },
  { id:'the_red_editor', name:'A New Kind of Author',
    note:'Complete the book with Insight and Mercy both whole — take the pen the whole way and become neither his heir nor his hunter.',
    check:(S,P,endId)=>endId==='e_rededitor' },
  { id:'the_author_end', name:'The Author at the End',
    note:'Read the book enough times, in enough hands, to recognise the one hand behind all the red — and find it was every reader’s, and yours.',
    check:(S,P,endId)=>endId==='e_author' },
  { id:'pale_sovereign', name:'The Pale Sovereign',
    note:'Read the child at Whitby as a free vessel, and at the last page give them the inheritance without the name — so the power passes on but the person stays their own.',
    check:(S,P,endId)=>endId==='e_pale' },
  { id:'right_editor', name:'The Right Editor',
    note:'Keep Mina Harker’s trust to the end — never seal her out, never believe his forgery over her word — so that at the last page she meets your eye. She chose you; prove her right.',
    check:(S)=>S.minaTrust>=5 },
  { id:'no_single', name:'No Single Dracula',
    note:'Hold the account plural to the very end — raise the Fracture, refuse to resolve him, and keep any single Count from cohering out of a record that will not agree with itself.',
    check:(S,P,endId)=>endId==='e_plural' },
  { id:'blood_read', name:'The Blood Read',
    note:'Drink at least one memory from the red — take his own POV into you, the one voice the record never otherwise gives, at the cost of the taint it carries.',
    check:(S)=>S.bloodMemory>=1 },
  { id:'inherited', name:'Inherited',
    note:'Drink all four memories. His marginal notes are no longer a foreign hand; you read them as your own — the deepest taint, and the deepest knowledge, in the book.',
    check:(S)=>S.bloodMemory>=4 }
); }

})();
