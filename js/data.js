/* =====================================================================
   THE UN-DEAD (DRACULA) — data.js
   The registries + ACT I (Castle Dracula) + ACT II (Whitby & the Demeter).
   Every node is a document. The Count is never a narrator; he is only
   inferred. Instruments: THE DOSSIER, THE CALENDAR (day/phase), FAITH,
   INFECTION (+ the two-way LINK).
   node: { region, narrator?, day?, phase?, title, text(str|fn), fxEnter?,
     choices:[ { t, pre?, cls?, req?(S,P), faith?, infect?, infectWho?,
       boxes?, day?, phase?, link?, council?, lose?, share?, learn?,
       fx?(S,P), go|end (str|fn) } ] }
   ===================================================================== */
const STORY = (() => {

const regions = {
  castle:  { name:'Castle Dracula — the Carpathians', act:1 },
  brides:  { name:'Castle Dracula — the far room',     act:1 },
  whitby:  { name:'Whitby — the East Cliff',           act:2 },
  demeter: { name:'The Demeter — run aground',         act:2 },
  asylum:  { name:'Seward’s Asylum — Purfleet',        act:3 },
  lucy:    { name:'Hillingham — Lucy’s room',          act:3 },
  tomb:    { name:'Kingstead — the Westenra tomb',     act:3 },
  dossier: { name:'The War Council — the record assembles', act:4 },
  carfax:  { name:'Carfax — the boxes of earth',       act:4 },
  bite:    { name:'Mina’s room — the sacrament',       act:4 },
  chase:   { name:'The Chase East',                    act:5 },
  sea:     { name:'The Black Sea — for Varna',         act:5 },
  borgo:   { name:'The Borgo Pass — sunset',           act:5 },
};
const ACTS=['Castle Dracula','Whitby & the Demeter','The Asylum','The Dossier','The Chase East'];

/* ---- THE CAST: the band, and the thing that leaves no record ---- */
const cast = {
  jonathan:{ name:'Jonathan Harker', role:'solicitor · the first narrator',
    note:'Sent to close a property sale, kept as a guest who was really a larder. He climbs down a castle wall on nothing but the will to see his Mina again, and he brings home the first pages of the record — and a head of white hair.' },
  mina:{ name:'Mina Murray', role:'the Dossier’s author · the heart',
    note:'Schoolmistress, Jonathan’s betrothed, and the one who does the thing that actually beats the Count: she types every scattered paper into one chronological manuscript, so the band can at last see the shape of the thing. Her mind is the band’s best weapon — which is exactly why the enemy comes for it.' },
  lucy:{ name:'Lucy Westenra', role:'the first taken · the tutorial-tragedy',
    note:'Mina’s dearest friend, courted by three good men in a single season, engaged to one. She sleepwalks, and pales, and the band does not believe soon enough. The book loses her twice — once to death, once to the tomb. A better hunt saves her the once.' },
  seward:{ name:'Dr. John Seward', role:'alienist · the rational holdout',
    note:'Runs the asylum next to Carfax, keeps his diary on wax cylinders, and is the last of them to believe — the scientist in him fights the evidence longest, which is precisely how the delay that kills Lucy gets its foothold.' },
  vanhelsing:{ name:'Abraham Van Helsing', role:'the source of FAITH & method',
    note:'Seward’s old teacher, from Amsterdam: a scientist who has looked past the edge of science and is not too proud to name what waits there. He asks the band to believe the impossible fast enough to act on it. He is right, and being right is not the same as being in time.' },
  arthur:{ name:'Arthur Holmwood', role:'Lucy’s betrothed · the giver of blood',
    note:'Lord Godalming. Gives the first transfusion, and — because it must be the hand that loved her — is the one who drives the mercy-stake into what Lucy becomes. Grief made load-bearing.' },
  quincey:{ name:'Quincey Morris', role:'the Texan · the last charge',
    note:'A quiet American with a bowie-knife and no need to be the cleverest man in the room. In the book he dies at the Borgo Pass with the Count’s dust on the wind and a smile on his face, and the child born after is named for him. The grail is bringing him through alive.' },
  renfield:{ name:'R. M. Renfield', role:'the barometer',
    note:'Seward’s patient: eats flies, then spiders, then birds — life to gather life — and worships a Master he calls near. His fits rise and fall with the Count’s nearness like a needle on a dial. When the buzzing in his cell climbs, so does the dread. He is the one honest instrument nobody built on purpose.' },
  dracula:{ name:'Count Dracula', role:'the gap in the record',
    note:'He keeps no diary. He sends no telegram. In four hundred pages he is barely present in his own voice — a shape cut out of everyone else’s testimony, inferred from a shaving-glass with no face in it, a ship with no crew, two small wounds, fifty boxes of his own graveyard earth. You never see him whole. That is the horror.' },
};

/* ---- THE DOCUMENTS: the master registry. Sharing to the Dossier is
   power and, once the link is open, a leak (sensitive papers reach him
   through Mina). ---- */
const docs = {
  doc_harker:  { hand:'Jonathan Harker', date:'3 May', type:'journal', title:'By the Borgo Pass',
    summary:'A calèche, a driver with a grip like iron, blue flames in the dark, a ring of wolves that parted at a raised hand. The road to the castle, and the first entry that would ever be read after.' },
  doc_glass:   { hand:'Jonathan Harker', date:'8 May', type:'journal', title:'The Shaving-Glass',
    summary:'The whole room stood in the glass behind me — the door, the wall — and no host, though he had just laid a hand on my shoulder. A man who throws a mirror out of a window has a reason. I have begun to be afraid in a new way.' },
  doc_boxes:   { hand:'Jonathan Harker', date:'30 May', type:'journal', sensitive:true, title:'Fifty Boxes of Earth',
    summary:'Great wooden boxes, filled with the castle’s own soil, are being crated for England — fifty of them, addressed to a ruined chapel at Carfax, Purfleet. He is not visiting England. He is moving house, and taking his grave with him.' },
  doc_brides:  { hand:'Jonathan Harker', date:'16 May', type:'journal', title:'The Far Room',
    summary:'Three women, and a thirst that dressed itself as sweetness, and a voice from the doorway that stopped them cold: this man is mine. I am, it seems, being kept.' },
  doc_wall:    { hand:'Jonathan Harker', date:'25 June', type:'journal', title:'Face-Down on the Wall',
    summary:'I saw the whole man emerge from a window and crawl DOWN the sheer face, head-first, his cloak spread like wings. Whatever else it teaches, it teaches the only road out of this place — the same wall, the same stones.' },
  doc_mina:    { hand:'Mina Murray', date:'24 July', type:'typed', title:'Letters from Whitby',
    summary:'No word from Jonathan in weeks. Lucy blooms and sleepwalks; three men proposed to her in a day. The little town keeps a churchyard seat above the harbour where the old men sit, and where Lucy’s feet keep carrying her by night.' },
  doc_dailygraph:{ hand:'The Dailygraph', date:'8 August', type:'', title:'The Wreck of the Schooner',
    summary:'A derelict Russian schooner drove into the harbour in the great storm, every sail set, no living soul aboard, the dead captain lashed to his own wheel with a crucifix in his hand. An immense dog leapt from the bow and vanished up the abbey steps.' },
  doc_demeter: { hand:'The Demeter', date:'log', type:'', title:'The Demeter’s Log',
    summary:'The captain’s last pages: the crew going one by one over ten nights, a tall thin stranger seen at midnight who was not on the manifest, the cargo only silver sand and boxes of earth. The last man alive tied himself to the wheel so that, dead, he would still bring her in.' },
  doc_lucy_sleep:{ hand:'Mina Murray', date:'11 August', type:'typed', title:'The Churchyard Seat',
    summary:'I found Lucy on the seat above the cliff, asleep, and something long and dark bent over her — a white face, two red points of eye. When I reached her it was gone. Two small red marks at her throat; I fear I pricked her with the safety-pin. I choose to believe it was the pin.' },
};

/* ======================================================================
   NODES — ACT I: CASTLE DRACULA (Jonathan Harker's journal, May–June)
   Near-solo isolation horror. Teach the loop with one narrator and dread.
   ====================================================================== */
const nodes = {

j_arrive:{ region:'castle', narrator:'jonathan', day:1, phase:'day', title:'The Guest',
  text:`You are Jonathan Harker, solicitor’s clerk, newly qualified, sent east across a map that got vaguer as you went until the last coach set you down in the dark of the Borgo Pass and a calèche took you the rest of the way — driven by a man whose eyes caught the lamplight red, whose hand shut on your arm like a trap, who stopped once to rake ash over a dancing blue flame in the snow.\n\nThe castle is vast and ruined and warm in exactly three rooms. Your host waits at the top of the stair, courteous, immensely old, dressed all in black without one speck of colour on him: <em>Count Dracula. Welcome to my house. Enter freely, and of your own will.</em>\n\nHis hand is cold as the dead. You have come to close the sale of a London property — a rambling old estate called Carfax — and to teach him the English a gentleman needs. He has waited a long time for a guest. He tells you so, and something in the way he says it makes the fire seem further off.`,
  choices:[
    { t:'Be the perfect clerk. Papers, deeds, the estate at Carfax — do the work you came to do, and watch him while you do it.', pre:'the correct guest',
      learn:'doc_harker', fx:S=>S.flags.observant=1, go:'j_dinner' },
    { t:'Ask, plainly, about the road — the wolves that ringed the coach and parted at his driver’s hand; the blue flames; the doors with no keys you have seen.', pre:'a clerk who notices too much',
      faith:1, learn:'doc_harker', fx:S=>S.flags.pressed=1, go:'j_dinner' },
    { t:'Enjoy it. A castle, a titled client, an adventure to write to Mina about. Nothing here is stranger than a foreign country.', pre:'tell yourself it is only abroad',
      learn:'doc_harker', go:'j_dinner' },
  ]},
j_dinner:{ region:'castle', narrator:'jonathan', day:2, phase:'night', title:'Children of the Night',
  text:S=>`He does not eat with you. He never eats with you. He sits by the fire and asks — hungrily, exactly, for hours — about England: the law of buying land, the running of an estate, how a stranger might live in London and be taken for no stranger at all. He wants the accent off his English. He wants to be, he says, no foreigner in your great crowded city where nobody would know his face.\n\nFar off, the wolves begin, a rising chord of them across the valley, and he lifts his head and listens with his whole body. <em>Listen to them — the children of the night. What music they make.</em>\n\n${S.flags.pressed?'When you ask why the villagers pressed a crucifix on you and wept, he only smiles, and does not answer, and the smile has too many teeth in it.':'You give him what he asks. It seems harmless — the law is the law — and yet each answer he takes and puts away somewhere, like a man loading a cart for a journey.'}`,
  choices:[
    { t:'Teach him well. The sooner Carfax is settled the sooner you go home to Mina — and a client is a client.', pre:'the work is the way out',
      fx:S=>S.flags.taught=1, go:'j_glass' },
    { t:'Hold back the useful details. Something is being provisioned here, and you would rather not be the quartermaster of it.', pre:'a clerk’s small mutiny',
      faith:1, fx:S=>S.flags.withheld=1, go:'j_glass' },
    { t:'Study him instead of answering. The cold hand, the hair on the palms, the breath, the way the candles throw everyone’s shadow but his.', pre:'begin the record in earnest',
      faith:1, learn:'doc_glass', fx:S=>S.flags.observant=1, go:'j_glass' },
  ]},
j_glass:{ region:'castle', narrator:'jonathan', day:3, phase:'day', title:'No Face in the Glass',
  text:`You are shaving by your own small glass when his voice says good morning at your shoulder — and the razor jumps, because the glass holds the whole room, the door, the grey morning light, and no Count, though his hand is settling on your shoulder now, cold through the cloth.\n\nYou have cut yourself. At the sight of the blood on your jaw his face changes — a spasm of something that is not hunger for food — and his hand goes for your throat, and brushes the little string of beads the woman at the inn hung on you, and he stops as if struck. <em>Take care how you cut yourself,</em> he says, quite gently, <em>it is more dangerous than you think in this country.</em> Then he opens the window and hurls your shaving-glass down to shatter on the stones a hundred feet below.\n\nYou try the doors, afterward, all of them, quietly. They are locked. You are not a guest. You are a thing being kept fresh.`,
  choices:[
    { t:'Keep the crucifix at your throat and your journal in shorthand he cannot read. Whatever this is, name it to yourself and write it down.', pre:'the record is the weapon', cls:'faith',
      faith:2, learn:'doc_glass', fx:S=>S.flags.crucifix=1, go:'j_prisoner' },
    { t:'Steady yourself with reasons: the glass slipped, the beads snagged, the doors stick in old castles. A sane man does not leap to the impossible.', pre:'the comfort that kills', cls:'reason',
      faith:-1, fx:S=>S.flags.rationalist=1, go:'j_prisoner' },
    { t:'Search the castle end to end while he sleeps by day — find the shape of your prison before you decide anything.', pre:'know the ground',
      learn:'doc_glass', go:'j_prisoner' },
  ]},
j_prisoner:{ region:'castle', narrator:'jonathan', day:5, phase:'night', title:'The Chapel of Earth',
  text:`By day he is not to be found; by night he is everywhere. You have the run of a few rooms and a great deal of time to be afraid in, and you use it: you go down, and down, to an old ruined chapel under the castle where the air is thick with turned soil.\n\nBoxes. Great coffin-shaped crates of raw wooden plank, and men of the Szgany — the travelling people who camp in the courtyard and answer only to him — filling them with the black earth of the place, nailing them shut, hauling them up for a long road west. You count them. There are fifty. Each one is labelled, in a careful clerk’s hand that is almost yours, for an estate you sold him yourself: <em>Carfax, Purfleet, near London.</em>\n\nHe is not going to England to live in a house. He is shipping his grave there, fifty times over, and you drew up the deed.`,
  choices:[
    { t:'Map all of it — the boxes, the count, the destination — and get it into the journal. If you never leave, the pages might.', pre:'fifty boxes, one address', cls:'faith',
      faith:1, learn:'doc_boxes', share:'doc_boxes', fx:S=>S.flags.mappedBoxes=1, go:'j_brides' },
    { t:'Find the Szgany and beg them to carry out a letter — bribe, plead, promise. Someone must be told before the boxes sail.', pre:'a message in a bottle',
      learn:'doc_boxes', fx:S=>S.flags.triedLetter=1, go:'j_brides' },
    { t:'Never mind the boxes — find the way DOWN. A prison has to have a flaw, and you mean to be standing in it.', pre:'the only question that matters',
      learn:'doc_boxes', go:'j_brides' },
  ]},
j_brides:{ region:'brides', narrator:'jonathan', day:7, phase:'night', title:'The Three',
  text:`You do not go back to your room. You fall asleep — you tell yourself you fall asleep — in a far chamber where the moonlight lies thick, and you wake to three women bending near, fair and dark, with hard bright eyes and lips too red, and a sweetness pouring off them that is the worst thing you have ever felt because part of you leans INTO it, wants the two sharp points to close, is ashamed and willing at once.\n\nAnd then the room goes cold, and he is there — flung between you and them with a fury that is almost love of a kind: <em>This man belongs to ME.</em> They laugh at him. He throws them something that moves in a bag, and does not cry like a child for long, and you understand, lying very still with your eyes shut, exactly what you are being saved for.`,
  choices:[
    { t:'Hold to Mina’s face and the crucifix and do NOT yield — not to the sweetness, not to the despair after. Write even this down.', pre:'the hurt is the compass', cls:'faith',
      faith:1, learn:'doc_brides', share:'doc_brides', fx:S=>S.flags.resisted=1, go:'j_escape' },
    { t:'You nearly went to them. Admit it to the page in your own shorthand — the shame of it, the pull of it — because a true record does not flatter the recorder.', pre:'the honest ledger',
      faith:1, learn:'doc_brides', fx:S=>S.flags.shaken=1, go:'j_escape' },
  ]},
j_escape:{ region:'castle', narrator:'jonathan', day:10, phase:'night', title:'The Wall',
  text:S=>`The boxes are loading. Once the last is gone, so is he — and so is any reason to keep you breathing. You have days, or hours.\n\nAnd you have seen the way. You watched him leave his own window one dusk and go DOWN the sheer wall face-first, cloak spread, fingers and toes finding the mortar-joints like a lizard, and the horror of it has curdled overnight into the one piece of practical knowledge you own: the wall can be climbed. The same stones. The same hundred-foot drop onto rock, in the dark, with no rope.\n\n${S.flags.crucifix?'The little crucifix is warm at your throat from your own pulse.':'Your hands are shaking. You have never in your life done a brave thing on purpose.'} Below you a river runs loud in the ravine, indifferent, free. Mina is at the other end of this wall. That is the whole of your argument with the drop.`,
  choices:[
    { t:'Climb. Out the window, onto the face, down into the dark — better the rocks than the three of them, and a solicitor who has read the ground can read a wall.', pre:'go down the way he goes down', cls:'faith',
      faith:1, learn:'doc_wall', share:'doc_wall', fx:S=>{S.flags.escaped=1;S.flags.jonathanWhole=1;}, go:'j_out' },
    { t:'First — find where he sleeps by day, and look your host in his gorged, sleeping face before you run. Know for certain what you are telling the world about.', pre:'see it with your own eyes',
      req:(S)=>S.faith>=2, learn:'doc_wall', fx:S=>{S.flags.escaped=1;S.flags.sawHimSleep=1;}, go:'j_out' },
    { t:'Wait. Rescue may come; the firm will wire; a solicitor does not fling himself off a castle in the night. Surely there is a sane way home.', pre:'the reasonable death', cls:'reason',
      req:(S)=>S.faith<2, go:'o_castle' },
  ]},
j_out:{ region:'castle', narrator:'jonathan', day:11, phase:'day', title:'A Head of White Hair',
  text:S=>`You do not remember most of it — the wall, the river, the miles of forest, the fever that took you at last in a hospital of the Sisters at Buda-Pesth where you lay for six weeks calling out things that made the good nurses cross themselves. ${S.flags.sawHimSleep?'You remember one thing with dreadful clarity: his face in the box at rest, bloated and young with fed blood, the mouth still smiling, and your own hand raising a shovel and not — quite — being able to bring it down.':'You remember the drop, and the cold, and then nothing you will let yourself keep.'}\n\nWhen the letter reaches her, Mina comes across a continent to the strange hospital and marries you in its chapel, and reads, at your bedside, the shorthand journal you thrust at her — <em>make of it what you will, only never let me hide it from you.</em> Your hair has gone white at the temples. You are out. You are alive.\n\nBut the boxes sailed while you climbed. Fifty graves are already crossing the sea to a house you sold him, and only you and a schoolmistress on the far side of Europe know it. The record has begun. Now it must find the others.`,
  choices:[
    { t:'Give Mina the journal, all of it, and let her begin to make it into something the world could be made to believe.', pre:'hand the first pages to the author', cls:'faith',
      faith:1, share:['doc_harker','doc_glass'], fx:S=>{S.narrator='mina';S.flags.handedOff=1;}, go:'rk_corrupt1' },
  ]},

/* ======================================================================
   ACT II — WHITBY & THE DEMETER (Mina's & Lucy's papers; the ship's log)
   Slow dread, dramatic irony: the player knows what came off the ship.
   ====================================================================== */
m_whitby:{ region:'whitby', narrator:'mina', day:12, phase:'day', title:'The East Cliff',
  text:`Rewind a little; the record must be kept in order. It is high summer at Whitby, weeks before the fever and the hospital, and you are Mina Murray — schoolmistress, keeping a journal to practise for when you and Jonathan are married and you can be useful to him.\n\nExcept there is no word from Jonathan. Weeks of nothing from the far side of the map, and a cold little worm of dread you write down and then are ashamed of. To fill the days there is Lucy — your dearest friend, blooming, careless, adored: three men proposed to her this season and she has taken the best of them, and cannot quite stop being sorry for the other two.\n\nAbove the harbour the ruined abbey stands against the sky, and below it in the churchyard is a green seat where the old sailors sit and lie about the sea. It is the most peaceful place in England. Lucy has taken to walking there in her sleep.`,
  choices:[
    { t:'Fret for Jonathan, and set down the silence honestly — a record is a record even when it frightens the one keeping it.', pre:'the cold worm, written down',
      learn:'doc_mina', share:'doc_mina', fx:S=>S.flags.minaKeeps=1, go:'m_storm' },
    { t:'Watch Lucy. The sleepwalking is worse — up and out of bed, feet bare, drawn to that seat above the cliff as if something called.', pre:'the friend, watched',
      faith:1, learn:'doc_mina', go:'m_storm' },
    { t:'Let it be summer. Sea-bathing, tea, Lucy’s laugh — grief and dread are borrowing trouble, and Jonathan will write when he writes.', pre:'borrow no trouble', cls:'reason',
      go:'m_storm' },
  ]},
m_storm:{ region:'whitby', narrator:'mina', day:14, phase:'night', title:'The Ship Out of the Storm',
  text:`The storm comes up out of a dead calm in an hour, the way the old men at the seat swore it never does, and half the town is on the pier with the coastguard when the searchlight finds her: a schooner under full sail, driving for the harbour mouth dead straight, as if a steady hand held her — and no hand does, because as she grounds on the sand and the light swings across her deck, the wheel turns with a dead man lashed to it, a crucifix strung through his fingers.\n\nAnd off the bow, before anyone can lay a hand on the wreck, an immense dog — a hound, a wolf, something — leaps to the sand and is gone up the hundred and ninety-nine steps toward the abbey and the churchyard, and no one ever finds it.\n\n<em>You</em> know what came off that ship. You have read no journal yet, you cannot know — and yet the reader of this record knows, and must sit inside your not-knowing while you write in your diary that it was a dreadful shipwreck and poor Lucy was so upset she walked in her sleep again.`,
  choices:[
    { t:'Go down to the wreck with the coroner’s crowd — see the captain, hear about the log they took from his coat.', pre:'toward the thing itself',
      learn:'doc_dailygraph', share:'doc_dailygraph', go:'d_log' },
    { t:'Stay with Lucy. She is white and trembling and half out of her wits, and she matters more than a Russian shipwreck.', pre:'the friend first',
      faith:1, learn:'doc_dailygraph', fx:S=>S.flags.stayedLucy=1, go:'m_sleepwalk' },
  ]},
d_log:{ region:'demeter', narrator:'log', day:15, phase:'day', title:'The Demeter’s Log',
  text:`They translate the log at the inquest, and the Dailygraph prints it, and you copy it into the record because it is the plainest testimony yet of a thing no one at the inquest will say out loud.\n\nThe schooner Demeter, out of Varna, cargo: silver sand and great wooden boxes of earth. Fair weather, and then — a man gone in the night, no trace. Then another. The crew whisper of a tall thin stranger, not of the manifest, seen on deck at midnight and then not there. They search the ship stem to stern and find only the boxes. One by one the sailors vanish over ten nights until the mate goes raving over the side and only the captain is left, who ties his own hands to the wheel with his beads so that living or dead he will bring his ship to land and not fail his trust.\n\nHe failed to save one soul aboard. He brought the cargo in exactly as promised. Fifty boxes, and the thing that travelled with them, are ashore in England now.`,
  choices:[
    { t:'Get every word of the log into the record — the stranger, the boxes, the ten nights. Someday someone will need to believe this.', pre:'the plainest testimony yet', cls:'faith',
      faith:1, learn:'doc_demeter', share:'doc_demeter', fx:S=>S.flags.hasLog=1, go:'m_sleepwalk' },
    { t:'A ghost story for a grieving crew. Note the wreck, spare the record the superstition, and go home to Lucy.', pre:'spare the record the ghosts', cls:'reason',
      faith:-1, go:'m_sleepwalk' },
  ]},
m_sleepwalk:{ region:'whitby', narrator:'mina', day:16, phase:'night', title:'Something at the Seat',
  text:S=>`You wake at midnight to Lucy’s bed cold and empty, and you run out coatless into the town and up toward the churchyard with your heart going like a hammer — and you find her on the green seat above the cliff, half-lying, and bending over her a long dark shape with a white face and two points of red where eyes would be. You cry out; the shape is gone, or was never there; only Lucy, asleep, cold, breathing too shallow, a little short of breath, with two tiny red punctures at the throat.\n\nYou tell yourself you did that — pricked her with the safety-pin as you pinned your shawl round her bare neck. ${S.flags.hasLog?'You have just copied out a ship’s log about a white-faced stranger and ten emptied berths, and still your mind reaches for the safety-pin, because the pin is bearable and the other thing is not.':'It must have been the pin. There is no other explanation a sensible woman can live inside.'}\n\nThis is the hinge of the whole tragedy to come, and it is disguised as a small domestic worry. What you do with it decides how much of the record the doctors will have when Lucy begins, in earnest, to die.`,
  choices:[
    { t:'Write it exactly as it was — the shape, the red eyes, the two wounds — and send it on. Better to be thought hysterical than to leave it out.', pre:'testify to the impossible', cls:'faith',
      faith:1, learn:'doc_lucy_sleep', share:'doc_lucy_sleep', fx:S=>S.flags.minaTestified=1, go:'a3_bridge' },
    { t:'Keep it private. Set it in your own diary, but do not alarm Lucy or her mother with talk of red-eyed shapes — you will only frighten a sick girl.', pre:'a kindness that keeps a secret',
      learn:'doc_lucy_sleep', go:'a3_bridge' },
    { t:'It was the pin. Write “the pin,” believe “the pin,” and let poor Lucy rest. There is a rational cause and you will hold to it.', pre:'the pin, and nothing but the pin', cls:'reason',
      faith:-1, fx:S=>S.flags.blamedPin=1, go:'a3_bridge' },
  ]},
a3_bridge:{ region:'whitby', narrator:'mina', day:17, phase:'day', title:'The Record Changes Hands',
  text:S=>`The summer breaks up the way summers do. Jonathan’s letter comes at last from a hospital of good Sisters in Buda-Pesth — alive, ill, changed — and you go to him across a continent, and marry him in the chapel there, and read the terrible shorthand journal he presses on you. ${S.flags.minaTestified?'And because you wrote down what you saw at the churchyard seat, you carry east with you a suspicion the shape of a key.':'You did not write down what you truly saw at the seat. You carry east with you only a wife’s fear and a safety-pin’s worth of denial.'}\n\nLucy goes home to Hillingham, and to her mother, and to the good weak heart that runs in the women of her family. She is engaged; she should be happy; she is fading. Her old suitor Dr. John Seward — who runs a lunatic asylum out at Purfleet, hard by a derelict estate called Carfax — is sent for, and is baffled, and does the one wise thing a baffled man can do.\n\nHe wires his old teacher in Amsterdam. The record is about to gain its two most important keepers: a scientist who will not lie to himself, and the man who taught him how.`,
  choices:[
    { t:'Hand the whole record forward — Jonathan’s journal, the log, the seat — toward the men who can act on it. Let the papers begin to find each other.', pre:'the documents seek their band', cls:'faith',
      faith:1, fx:S=>{S.narrator='seward';S.flags.act3=1;}, go:'rk_corrupt2' },
  ]},

};

return { regions, ACTS, cast, docs, nodes, endings:{} };
})();
