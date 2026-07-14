/* =====================================================================
   THE UN-DEAD (DRACULA) — data3.js
   ACT V — the Chase East: sterilising the boxes, the sea-flight on the
   Czarina Catherine, hypnosis at the thresholds, the overland race, and
   the Borgo Pass at sunset. Then: the endings (§9) and the Testaments.
   The leak bites here — sensitive papers shared with the link open and
   Mina in-council let the Count anticipate.
   ===================================================================== */
(() => {

Object.assign(STORY.docs, {
  doc_flight:  { hand:'the band', date:'5 Oct', type:'', title:'He Has Fled by Sea',
    summary:'Run to earth in London, every lair but one denied him, the Count has shipped his last box of earth aboard a vessel out of Doolittle’s Wharf and sailed for the Black Sea and home. Beaten in the open, he runs for the ground where he is strongest and we are nothing.' },
  doc_galatz:  { hand:'the band', date:'28 Oct', type:'', title:'The Ruse — Galatz',
    summary:'He knew our plan before we reached the port — the box was landed not at Varna where we waited but at Galatz, far up the coast, and forwarded inland by boat and Szgany cart. Somewhere our own record spoke against us. The lost days are days the turning gained on Mina.' },
  doc_piccadilly:{ hand:'the band', date:'3 Oct', type:'', sensitive:true, title:'The Piccadilly House',
    summary:'The house at the bright heart of the city, deeds and keys and heaps of gold. We cornered him here in daylight — and he laughed, and went through the window into the crowd, and was gone, leaving only the certainty that he now had nowhere left in England to lie down. That certainty is what drove him to the ship.' },
  doc_borgo:   { hand:'Van Helsing', date:'6 Nov', type:'', sensitive:true, title:'The Plan at the Pass',
    summary:'Intercept the cart on the road below the castle before the sun goes down. In his box, by day, he is helpless; after sunset he wakes at his full strength on his own ground and we are lost. Everything — Mina, the record, the seven years to come — turns on reaching the cart while the light still holds.' },
});

Object.assign(STORY.nodes, {

c_open:{ region:'chase', narrator:'band', day:34, phase:'day', title:'Run Him to Earth',
  text:`The Dossier turns predatory. You know what he is, where he sleeps, how he is tethered, and now, through Mina at the thresholds, roughly where he runs. The plan writes itself out of the assembled record: deny him every box of earth you can still reach on English soil, so that when he flees he flees toward fewer and fewer places he can safely lie — and then chase the ship itself across a continent and take him on the road below his own castle, in daylight, before he can wake at full strength on home ground.\n\nMina, banished from the councils or sitting pale within them, submits twice a day to the hypnosis, and the far still voice reports water, and timber, and the dark of a hold, steady as a compass. She is your map. She is also getting worse. Every reading costs her, and every day the mark on her brow is a shade more livid, and the whole race now has two clocks: his ship, and her blood.`,
  choices:[
    { t:'Sanctify every box you can still reach in England, methodically, house by house — Bermondsey, Mile End, all of them — before you leave to chase the ship.', pre:'deny him the ground', cls:'faith',
      faith:1, boxes:31, learn:'doc_piccadilly', share:'doc_piccadilly', fx:S=>S.flags.methodical=1, go:'c_piccadilly' },
    { t:'Split up and move fast — cover more of the city in less time, sanctify what you can, and accept that a few lairs will slip through so long as you make the port ahead of him.', pre:'speed over thoroughness', cls:'reason',
      boxes:20, learn:'doc_piccadilly', share:'doc_piccadilly', fx:S=>S.flags.hasty=1, go:'c_piccadilly' },
  ]},
c_piccadilly:{ region:'carfax', narrator:'band', day:35, phase:'day', title:'Cornered in the Light',
  text:`Piccadilly, in the flat gold light of afternoon, is where you come closest to finishing it on English soil. You have his own keys and his own gold spread on the floor of the house he bought at the heart of the city, and you have him — actually him, cornered among the boxes, in daylight, when he is weakest.\n\nAnd it is not enough. He gathers himself and goes straight through the window into the roar of the London crowd, untouchable in the press of ordinary people, and turns once at the last to promise you all, with that red unhurried smile, that your girls shall yet be his and you shall be his creatures — and then he is gone, and you are left holding the one fact that matters: he has no lair left in England now. You have made the whole country too hot to sleep in. There is nothing left for him but the ship, and home.`,
  choices:[
    { t:'Sanctify the last reachable boxes and confirm it — every English lair denied — then make for the docks. He has to run now, and running, he can be followed.', pre:'the country made too hot', cls:'faith',
      faith:1, boxes:9, fx:S=>S.flags.cornered=1, go:'c_flight' },
    { t:'Never mind the last few boxes — get to the wharf NOW, before his ship clears the river, and learn its name and heading while the trail is warm.', pre:'the trail is warm; run',
      fx:S=>{S.flags.cornered=1;}, go:'c_flight' },
  ]},
c_flight:{ region:'sea', narrator:'band', day:36, phase:'day', title:'The Czarina Catherine',
  fxEnter:S=>{ S.flags.countAtSea=1; },
  text:S=>`The wharf gives you the name: the <em>Czarina Catherine</em>, sailed on the tide for Varna on the Black Sea with a single great box in her hold, consigned to a name that is one of his hundred. By land you can just beat a ship to the Black Sea if nothing goes wrong; so you go, all of you, east across Europe by train and carriage, Mina and her compass with you.\n\n${(S.flags.leakCount||0)>=1
    ? 'And something has gone wrong — quietly, and from inside. When you reach Varna and wait for the ship, she does not come. He landed the box not at Varna but at Galatz, far up the coast, and had it away inland before you understood the misdirection. He knew your plan. Somewhere in the record you kept in front of Mina, the enemy read over her shoulder, and the lost days are days her turning has been gaining all along.'
    : 'You gambled that a mind kept out of the councils could not betray them, and the gamble holds: the ship makes for exactly where the Dossier said she would, and you are waiting, and the trail stays true. He does not know precisely where you are. For once, you are the ones reading over a shoulder.'}`,
  choices:[
    { t:'Hold to the link — hypnotise Mina at every dawn and dusk and let her failing blood steer the whole hunt up the last rivers toward the castle.', pre:'her blood is the compass', cls:'faith',
      req:(S)=>S.link.open, faith:1, infect:1,
      fx:S=>{ if((S.flags.leakCount||0)>=1){ /* the ruse cost days and blood */ if(!S.dossier.docs.doc_galatz) S.dossier.docs.doc_galatz={scope:'shared',leaks:false}; S.infection.level=Math.min(6,S.infection.level+1);} },
      go:'c_race' },
    { t:'Trust the Dossier’s reasoning over the girl’s trances — spare Mina the hypnosis and chase the ship on the record’s cold logic alone.', pre:'spare her; reason it out', cls:'reason',
      fx:S=>S.flags.sparedHypnosis=1, go:'c_race' },
  ]},
c_race:{ region:'chase', narrator:'band', day:38, phase:'night', title:'The Race Up the Rivers',
  text:S=>`The last stretch is a nightmare of speed and cold: a river-launch up half-frozen water, horses foundering on mountain roads, the band split into three parties by Mina’s twice-daily readings — one by boat, one by rail, one riding to cut the road below the Borgo Pass — each racing the sinking sun of the year toward the same cart.\n\nAnd Mina is going out like a lamp. ${S.infection.level>=5?'She sleeps by day now and can barely be roused for the dusk hypnosis; the mark on her brow is livid; when she speaks in the trance the voice is less and less her own, and Van Helsing watches her with a stake in his bag that he prays he will not have to consider using.':'The turning has slowed under Van Helsing’s care and her own ferocious will — she holds, thin and grey and fighting, useful to the last, refusing to be only a victim in her own record.'}\n\nThe wolves run alongside the sledges in the dusk. Somewhere ahead, on a cart, in a box, the oldest and patientest killer in Europe is being hurried home by his own people, and the sun that pins him helpless is going down a little earlier every evening.`,
  choices:(S)=>{
    if(S.infection.level>=6) return [
      { t:'She is gone before you reach him — the trance does not end at dusk, and the eyes that open are not hers.', pre:'the compass becomes the north', cls:'blood',
        fx:S=>{S.flags.minaTurned=1; if(!S.lost.includes('mina'))S.lost.push('mina');}, end:'e_minaKing' },
    ];
    return [
      { t:'Read the ground through her one last time, believe what she gives you, and drive all three parties onto the Borgo road to meet the cart before sunset.', pre:'the last readings; the final road', cls:'faith',
        faith:1, learn:'doc_borgo', share:'doc_borgo', fx:S=>S.flags.onBorgoRoad=1, go:'c_borgo' },
    ];
  }},
c_borgo:{ region:'borgo', narrator:'band', day:40, phase:'day', title:'The Last Ray of Light',
  text:S=>`The Borgo Pass, and the light already going amber and low. You come onto the road in a converging rush — Van Helsing and Mina from the height, the riders from the south, the boat-party scrambling up from the river — and there on the mountain track is the cart, and the great box on it, and the Szgany drivers whipping the horses for the castle gate and the sunset that will free their Master.\n\nIt becomes a running fight in the snow against desperate men who do not know, most of them, what they are dying to protect. Quincey Morris and Jonathan Harker force the cart to a halt with knife and will; the drivers close in; the sun stands on the peaks and begins, visibly, to go.\n\nInside the box, under the lid, in his own earth, he is waking as the light dies — you can feel it, the whole band can feel it, the air going wrong the way it went wrong on the Demeter and at Lucy’s window. It comes down to seconds now, and blades, and how much you brought to this road: how ready the band is, how whole, how much of the record stands behind the two men at the lid.`,
  choices:(S)=>{
    const out=[];
    if(S.faith>=4 && S.boxes.sterilized>=40) out.push(
      { t:'The whole band at once — Jonathan’s kukri and Quincey’s bowie together at throat and heart in the same breath, and the others close around Quincey’s flank to keep the drivers’ knives off him.', pre:'take the box together; guard the Texan', cls:'faith',
        fx:S=>{ S.flags.countDestroyed=1; S.boxes.sterilized=50;
          if(S.infection.level<6){S.flags.minaClean=1;} S.flags.quinceyGuarded=1; },
        end:(S)=> (S.flags.lucyLived && S.flags.minaClean && !S.lost.includes('lucy') && !S.lost.includes('quincey')) ? 'e_none' : 'e_pass' });
    out.push(
      { t:'Strike NOW, whatever the cost — throat and heart before the last ray leaves the peaks, and let the drivers’ knives fall where they fall.', pre:'end him; count the price after', cls:'blood',
        fx:S=>{ S.flags.countDestroyed=1; S.boxes.sterilized=Math.min(50,S.boxes.sterilized+1);
          if(S.infection.level<6){S.flags.minaClean=1;}
          if(!S.lost.includes('quincey'))S.lost.push('quincey'); },
        end:'e_pass' });
    if(S.faith<4 || S.boxes.sterilized<40) out.push(
      { t:'You are half a step too slow, and too few, and too little of his cursed earth denied him — the last of the sun slides off the peaks before the lid comes up, and the thing inside opens its eyes at full strength, on its own ground, in the dark.', pre:'under-prepared; the light loses the race', cls:'reason',
        fx:S=>{S.flags.countEscaped=1;S.flags.countDormant=1;}, end:'e_endures' });
    return out;
  }},

});

/* ======================================================================
   THE ENDINGS (§9). Routed by who is lost, whether the Count is
   destroyed, and the state of Mina's turning.
   ====================================================================== */
Object.assign(STORY.endings, {

e_castle:{ kind:'death', art:'castle', title:'The Castle Keeps Him',
  verse:'…and the record ends with a young solicitor’s last unfinished entry, and the boxes sailed without a soul in England the wiser.',
  text:`You do not climb.\n\nA solicitor does not fling himself off a castle wall into a black ravine in the night; there will be a letter, a rescue, a reasonable way home — and reasonable is exactly the wrong religion in this country, and it kills you as surely as the drop you were afraid of. The Szgany finish loading the last of the fifty boxes; the courtyard empties; and one evening the three women come, unhurried now, with all the time in the world, and the doorway stays empty of the one voice that used to say <em>this man is mine</em> — because he no longer needs you kept, and has gone on ahead to England, to a house you sold him.\n\nThe journal breaks off mid-sentence, in shorthand, in a hand growing wild. No Mina reads it in a hospital chapel. No band assembles around it. The pages stay in the castle with your bones, and the thing they might have warned the world about is already ashore in Whitby, stepping off a dead ship as a great black dog, with nobody, anywhere, keeping the record. The hunt that could have stopped him never even learns his name.`},

e_endures:{ kind:'lost', art:'chase', title:'The Count Endures',
  verse:'…and the sun slid from the peaks, and the lid rose, and the children of the night outlasted the men who came for him.',
  text:S=>`Half a step. In the end it comes down to half a step and one box of earth too many left un-sanctified behind you, and the light goes off the peaks a heartbeat before the blades reach the lid.\n\nHe wakes. On his own ground, at his full and ancient strength, in the falling dark, with wolves at his call and his own people around him — and the running fight in the snow stops being a hunt and becomes a rout. ${S.lost.length?'You do not all come off the mountain.':'You come off the mountain alive, most of you, which is its own kind of mercy and its own kind of defeat.'} He does not even trouble to finish you. He simply goes up the road to the castle gate and is gone, back into the earth and the centuries, to sleep off the inconvenience of you and wake in some later, brighter, more crowded age with the whole patient appetite intact.\n\nMina lives, and is not cleansed; the mark stays faint on her brow for the rest of her days, and on certain evenings she goes very still and far away, and no one asks where. The Dossier is complete and proves everything and saves no one. You assembled the whole terrible truth of him — and were one box, one belief, one half-step short of the only line that mattered. The children of the night are still making their music. They can afford to wait. He taught them how.`},

e_minaKing:{ kind:'death', art:'bite', title:'Mina’s King',
  verse:'…and the turning finished before the hunt did, and the band lost the very soul the whole long chase was FOR.',
  text:`You were too slow for the one clock you could not afford to lose to.\n\nThe boxes, the ship, the ruse at Galatz, the foundering horses — every delay was a day the mark on Mina’s brow drank down, and somewhere on the last frozen road the turning simply finishes its work before you finish yours. The dusk hypnosis does not end at dusk. Van Helsing bends to rouse her and the eyes that open are calm, and red-lit, and amused, and not hers, and the far voice that used to report water and timber now reports — kindly, in Mina’s stolen music — how close you came, and how it will not be close enough.\n\nYou may still reach the cart. You may still take the Count on the road. But it is ash in your hands whatever you do, because the person the entire hunt existed to save is standing on the wrong side of it now, his, flesh of his flesh, the author of your record become the sweetest weapon in his hand. Jonathan will not raise a blade against her face. Neither, in the end, can any of you. The band that set out to save one bitten woman by destroying a monster has destroyed neither, and lost her, and the record — her record, in her own careful type — closes in a hand that is no longer entirely the hand that began it.`},

e_pass:{ kind:'survive', art:'borgo', title:'The Pass at Sunset',
  verse:'…and the great knife went home as the last light died, and the Count crumbled to dust on the wind — and the price of it lay in the snow with a smile on his face.',
  text:S=>`The blades go home together in the last red instant of the day.\n\nJonathan’s heavy kukri sweeps through the throat and Quincey’s bowie drives into the heart in the same breath, and for one held moment the whole ancient thing in the box is still — and then, as the sun leaves the peaks, the body crumbles, the way a thing centuries dead should have crumbled centuries ago, to dust and a drift of grave-earth taken by the mountain wind, and the red goes out of the eyes, and over it all passes a look that the reader of the record will argue about forever: not rage. Peace. As if, at the very end, some part of him had wanted this too.\n\n${S.lost.includes('quincey')
    ? 'And there in the trampled snow lies the price. Quincey Morris took a Szgany knife in the side forcing the cart to a halt, and he goes down smiling, one hand reaching to touch the fading mark on Mina’s forehead as it clears at last to clean skin — <em>it was worth this, to see that</em> — and dies there on the mountain among people who would every one of them have died in his place and were not, this time, quick enough.'
    : 'And the mark clears from Mina’s brow to clean skin as the dust scatters — she is loosed, cleansed, herself.'}\n\n${S.lost.includes('lucy')?'It is the book’s own ending, then: triumph bought at exactly the price the book charged — Lucy in her grave, and now a good man in the snow, and the survivors carrying the record home to remember them by. ':'You saved Lucy, and cleansed Mina, and still the mountain took its toll. '}The Count is ended; the hunt is won; and the winning cost precisely what winning against such a thing was always going to cost. The band goes down the pass in the dark, fewer, and free.`},

e_none:{ kind:'true', art:'borgo', title:'No One Lost',
  verse:'Sing the record entire, and sing it standing: the band held whole, the girl was saved, the woman was cleansed, and the Texan rode down the mountain alive — the book could not do it, and you did.',
  text:S=>`Everything the story charges, you refused to pay.\n\nThe blades go home in the last of the light and the Count crumbles to dust on the mountain wind, exactly as in the book — but this is not the book, because you brought the whole band to this road: ${S.flags.methodical?'every box of his cursed earth sanctified behind you, ':''}the record complete and shared and never once let leak, Faith high enough to move fast when the reasonable men of the book hesitated, and the two blades guarded on every side by companions who had learned, over a hard autumn, exactly how to keep each other alive.\n\nAnd so — impossibly, against the poem of it — the snow at the Borgo Pass holds no one. Quincey Morris gets up, swearing, from a knife-graze that in a slower band would have been mortal, and is the first to see the mark clear from Mina’s brow to clean, unbranded skin. Lucy Westenra, saved from the tomb an age ago and a continent away, is alive in England to hear the telegram. Jonathan’s hair is still white and his hand is steady. Van Helsing sits down in the snow and laughs, or weeps; at his age the two have merged.\n\nThe band that set out to lose everything the way the book insisted comes down the mountain in the dark with all its lamps still lit — every one of them, all the way home. The record will note the date. It will not, for once, note a grave. Some hunts are won clean. This one, in your telling, was.`},

e_record:{ kind:'secret', art:'dossier', title:'The Record Kept',
  verse:'We want no proofs; we ask none to believe us. Seven years on, a child named Quincey, and a monstrous pile of papers kept — not to convince the world, but to remember, together, that it was true.',
  text:`Seven years pass, which is the ending past all the endings — the one the book only points to and never quite sings.\n\nThere is a boy now, sturdy and dark-eyed, and they have named him Quincey, for the man who was, in the book, supposed to have died. On a bright ordinary afternoon Jonathan takes down the great untidy bundle that is the whole record of that autumn — the diaries and the letters and the ship’s log and the newspaper cuttings and Mina’s patient triplicate type — and he notices, turning it over, a thing he had never quite let himself notice before: that in the whole towering mass of it there is hardly one document that is not a copy, hardly one original page; nothing a court would look at twice; no proof at all of anything. And Van Helsing, an old man now with the boy on his knee, only smiles and says the thing that closes the whole matter for good: <em>we want no proofs; we ask none to believe us.</em>\n\nBecause that was never what the record was for. The stake ended the Count, but the stake is not what beat him. What beat him was this — the scattered, frightened, private papers of six ordinary people, gathered by one woman’s hands into a single thing that could be read and remembered, so that the terror they came through would not be lost, or doubted into nothing, or borne alone. He kept no record. That was his weakness and his loneliness and, in the end, his death. They kept one, together, out of love, and it outlasted him, and it is the only monument any of them ever wanted: not that the world should believe, but that they should remember, and that Mina — cleansed, whole, the keeper of the record — should be the one to hand it down.\n\nThe lamp is still lit over the papers. Close the book gently. It was all true, and it is all kept.`},

});

/* ======================================================================
   THE TESTAMENTS — deeds of the hunt. Earned once, judged at every
   ending. check(S, P, endId) → truthy to earn.
   ====================================================================== */
window.DEEDS = [
  { id:'the_log', name:'The Demeter’s Last Log',
    note:'Copy every word of the dead captain’s log into the record — the stranger, the boxes, the ten emptied berths. The plainest testimony, kept whole.',
    check:(S)=>!!S.flags.hasLog },
  { id:'testified', name:'Testify to the Impossible',
    note:'Write down the red-eyed shape at Lucy’s throat exactly as it was, and send it on — better thought hysterical than leave the truth out of the record.',
    check:(S)=>!!S.flags.minaTestified },
  { id:'gave_blood', name:'The Blood of the Band',
    note:'Open a vein for Lucy when there was still a Lucy to save. A resource and a sacrifice, given gladly.',
    check:(S)=>(S.flags.bloodGiven||0)>=1 },
  { id:'anticipated', name:'Anticipated the Garlic',
    note:'Foresee the mother’s kindest mistake before it happened, warn the household, and guard the wreath. The disaster the book could not stop, forestalled.',
    check:(S)=>!!S.flags.foreseen },
  { id:'saved_lucy', name:'Lucy Lives',
    note:'Believe early, share enough, guard the nights — and keep Lucy Westenra out of the tomb entirely. The whole Bloofer-Lady hunt, skipped.',
    check:(S)=>!!S.flags.lucyLived },
  { id:'the_mercy', name:'It Must Be Arthur’s Hand',
    note:'When Lucy was lost, do the hardest mercy in the record rightly — the betrothed’s hand, the steady prayer, no faltering. Grief forged, not shattered.',
    check:(S)=>!!S.flags.strongBand },
  { id:'the_dossier', name:'The Manuscript, Collated',
    note:'Type the whole scattered drift of paper into one chronological record, so a single mind can finally see the shape of the thing. Mina’s true weapon.',
    check:(S)=>!!S.flags.dossierBuilt },
  { id:'the_link', name:'The Compass at the Threshold',
    note:'Turn the enemy’s own channel against him — hypnotise Mina at dawn and dusk and steer the whole hunt by the blood-tie that was killing her.',
    check:(S)=>S.link.open && !S.flags.sparedHypnosis && (S.flags.onBorgoRoad||S.flags.countDestroyed) },
  { id:'awful_logic', name:'The Awful Logic',
    note:'Keep Mina out of the war-councils to keep the plans from the Count — wounding your sharpest mind exactly when you needed her, because she insisted it was right.',
    check:(S)=>!!S.flags.minaOutOfCouncil && !(S.flags.leakCount>=1) },
  { id:'all_fifty', name:'All Fifty Boxes',
    note:'Sanctify every last crate of his cursed earth — the nine at Carfax, the scattered lairs, the box on the cart. Leave him nowhere in the world to lie down.',
    check:(S,P,endId)=>(endId==='e_pass'||endId==='e_none') && S.boxes.sterilized>=50 },
  { id:'quincey_lived', name:'The Texan Rode Home',
    note:'Guard Quincey Morris’s flank through the last charge and bring him down the mountain alive — the death the book was surest of, refused.',
    check:(S,P,endId)=>!!S.flags.quinceyGuarded && !S.lost.includes('quincey') },
  { id:'mina_clean', name:'The Scar Faded',
    note:'Destroy the Count before the turning completed, and watch the brand of the Host clear from Mina’s brow to clean skin. Cleansed, whole, hers.',
    check:(S)=>!!S.flags.minaClean },
  { id:'no_one_lost', name:'The Whole Band Home',
    note:'Bring every lamp down the Borgo Pass still lit — Lucy saved, Mina cleansed, Quincey alive, no grave to note. The grail. The book could not.',
    check:(S,P,endId)=>endId==='e_none' },
  { id:'record_kept', name:'The Record Kept',
    note:'Past the last page: seven years on, a child named Quincey, and the monstrous papers kept not as proof but as remembrance. We ask none to believe us.',
    check:(S,P,endId)=>endId==='e_record' },
];
})();
