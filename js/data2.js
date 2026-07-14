/* =====================================================================
   THE UN-DEAD (DRACULA) — data2.js
   ACT III — the Asylum & Lucy's Decline (the worked template: the Calendar
   clock, FAITH gating mad-but-effective action over reasonable-but-useless,
   a truth only the assembled Dossier reveals, INFECTION, and three
   feed-forward branches — save / lose / fumble; none a retry).
   ACT IV — the Band, the Dossier, and the BITE that opens the two-way link.
   ===================================================================== */
(() => {

Object.assign(STORY.docs, {
  doc_anemia:  { hand:'Dr. Seward', date:'5 Sept', type:'', title:'A Wasting Without Cause',
    summary:'Lucy fades by the morning after every bad night — pale, breathless, the lips and gums bloodless — yet there is no haemorrhage, no wound I will let myself weigh, nothing my science can name. She is being emptied, and the vessel is not cracked.' },
  doc_punctures:{ hand:'Van Helsing', date:'7 Sept', type:'', title:'The Two Small Wounds',
    summary:'At the throat, over the jugular, two punctures — small, white-edged, not healing. Ask what makes such marks and takes such blood and leaves the body whole, and you have asked the whole question. Do not, my friend, refuse the answer merely because it is monstrous.' },
  doc_vh_names:{ hand:'Van Helsing', date:'7 Sept', type:'', title:'The Thing We Will Not Name',
    summary:'I ask you to believe. There are things done in this world, old as the earth and dismissed as tales, that are nonetheless true, and one of them is at this girl’s throat by night. I will not write its name yet; I will only tell you the garlic is not superstition, and the sunset is a deadline.' },
  doc_garlic:  { hand:'Van Helsing', date:'8 Sept', type:'', title:'The Wreath of Garlic-Flowers',
    summary:'A wreath at the window, a wreath at the throat, the door sealed with the flower. Peasant nonsense, says the modern mind. The modern mind has not sat where I have sat. Where the garlic stands, the night is guarded. Where it is taken away — ' },
  doc_transfusions:{ hand:'Dr. Seward', date:'variis', type:'', title:'The Blood of Four Men',
    summary:'Arthur first, then myself, then the Professor, then the American — vein to vein, our lives poured into hers to buy days. It buys days. It is not a cure, and each pint we give is a pint the band does not carry into what comes next. A resource, and a sacrifice, spent and spent.' },
  doc_wreath_gone:{ hand:'Dr. Seward', date:'19 Sept', type:'', title:'The Wreath Removed',
    summary:'Mrs Westenra, meaning nothing but love, thought the strong smell bad for her daughter and took the flowers from the room in the night, and opened the window for air. The one guarded night became an open door. Kindness, unwarned, did what the enemy could not.' },
  doc_bloofer: { hand:'The Westminster Gazette', date:'25 Sept', type:'', title:'The Bloofer Lady',
    summary:'Small children on Hampstead Heath, gone missing an evening and found next morning, weak, with a little wound at the throat, telling the same tale: a beautiful “bloofer lady” who took them walking. The Heath is near a certain new-tenanted tomb. The band knows the face the children are describing.' },
  doc_tomb:    { hand:'Van Helsing', date:'26 Sept', type:'', title:'The Empty Tomb',
    summary:'By day the coffin holds her, changed — rosier in death than in life, the mouth redder. By night the coffin is empty and the Heath is not safe. What loved her must now do the hardest mercy in the record, and it must be the hand that was to have married her.' },
  doc_dossier: { hand:'Mina Harker', date:'29 Sept', type:'typed', title:'The Manuscript, Collated',
    summary:'Every diary, letter, telegram, log and clipping, typed out in triplicate and set in one chronological order, so that for the first time a single pair of eyes can pass down the whole and see the shape: a box of earth, a ship, a wasting girl, a house at Purfleet, one thing moving through all of it. The Dossier. The band can finally reason.' },
  doc_carfax:  { hand:'the band', date:'1 Oct', type:'', sensitive:true, title:'The Fifty Boxes Traced',
    summary:'Nine boxes lie in the ruined chapel at Carfax. The carriers’ books account for the rest, scattered as lairs across London — Bermondsey, Mile End, and a house in Piccadilly. He is safe only while a box of his own earth is safe. Deny him every one and he has nowhere to lie down.' },
  doc_renfield:{ hand:'Dr. Seward', date:'2 Oct', type:'', title:'Renfield’s Warning',
    summary:'My fly-eater is a barometer. His fits climb when the Master is near; tonight he is lucid, and terrified, and begs to be let out of this house before something is done through him that he cannot prevent — “the blood is the life,” he keeps saying, “and I would not have her blood on me.” We did not listen closely enough to whose.' },
  doc_bite:    { hand:'Dr. Seward', date:'3 Oct', type:'', title:'The Sacrament',
    summary:'While we were drawn off by Renfield dying of a broken skull, HE was in the Harkers’ room. We broke in to a thing I will carry to my grave: Mina forced to his opened breast, made to drink, so that she should be flesh of his flesh and cross when he chose to call her. When the Professor touched the Host to her brow, it seared her like a brand. She is bitten. The clock is now inside her.' },
  doc_hypnosis:{ hand:'Van Helsing', date:'4 Oct', type:'', sensitive:true, title:'The Hypnotic Link',
    summary:'The same channel that damns her can be made to serve. At the thresholds — dawn and dusk — I put her under, and through the link she reports his surroundings: the lap of water, the creak of a hull, running water and the dark of a hold. She is our compass to him. But a compass that points both ways: what she hears in council, he may hear through her.' },
});

Object.assign(STORY.nodes, {

/* ---------------- ACT III: THE ASYLUM & LUCY'S DECLINE ---------------- */
s_lucy_open:{ region:'asylum', narrator:'seward', day:18, phase:'day', title:'A Wasting Without Cause',
  text:`You are Dr. John Seward, and you keep your diary on wax cylinders because writing feels too slow for a mind that will not stop. You run this asylum at Purfleet; next door, over the wall, a derelict old estate called Carfax has just been bought by a foreigner nobody has seen. You have a wasting patient and a raving one, and you are beginning to suspect they are the same case.\n\nThe wasting one is Lucy — whom you yourself once asked to marry, and who chose better, and whom you would still cross the world for. She fails by the morning after every bad night: bloodless, breathless, no wound, no cause your medicine can find. You have poured every science you own into her and watched it run straight through.\n\nThe raving one is Renfield, who eats flies to eat their little lives, and whose fits — you have started, uneasily, to chart them — rise and fall as if tuned to something outside the walls. Tonight he is at the bars, listening east, whispering that his Master is coming.`,
  choices:[
    { t:'Chart Renfield as data, not madness — his fits may be the one honest instrument in the house, and they point somewhere.', pre:'the barometer, read', cls:'faith',
      faith:1, learn:['doc_anemia','doc_renfield'], go:'vh_arrive' },
    { t:'Wire Amsterdam. You are out of your depth and you know exactly whose depth this is: send for your old master, Van Helsing, tonight.', pre:'send for the one man who might believe it',
      faith:1, learn:'doc_anemia', fx:S=>S.flags.sentForVH=1, go:'vh_arrive' },
    { t:'Hold to the science. Anaemia has causes; you will find Lucy’s in the blood-work and the heart, not in a fly-eater’s ravings.', pre:'the rational holdout', cls:'reason',
      faith:-1, learn:'doc_anemia', go:'vh_arrive' },
  ]},
vh_arrive:{ region:'lucy', narrator:'vanhelsing', day:19, phase:'day', title:'What the Wounds Are',
  text:`Van Helsing comes from Amsterdam the way weather comes: suddenly, and rearranging everything. He examines Lucy in silence, lifts the ribbon at her throat, and goes very still at the two small white-edged punctures over the vein.\n\nHe will not name it. Not yet — <em>you would not believe me, my friend, and to be told and not believe is worse than not to be told.</em> But he gives orders that sound like a witch-doctor’s and mean the difference between the girl living and dying: a wreath of garlic-flowers at the window and about her neck, the room sealed, and blood — a strong young man’s blood, run vein to vein into hers, tonight, and probably again.\n\nSeward’s modern face is a study in embarrassment. Garlic. And the terrible thing, the thing the whole act will teach, is that the embarrassment is the enemy’s best ally: every hour the band spends being too reasonable to believe is an hour the thing at the window does not have to fight for.`,
  choices:[
    { t:'Believe him — wholly, and at once. He has seen past the edge of the science and you have not; act as if the impossible is simply true.', pre:'the leap the book’s men can’t make', cls:'faith',
      faith:2, learn:['doc_punctures','doc_vh_names'], share:['doc_punctures','doc_vh_names'], fx:S=>{S.infection.who='lucy';}, go:'l_night1' },
    { t:'Humour the old man. Hang the garlic to keep the peace, give the blood because blood at least is science — but reserve judgement.', pre:'half a believer is half a guard',
      faith:1, learn:['doc_punctures','doc_vh_names'], fx:S=>{S.infection.who='lucy';}, go:'l_night1' },
    { t:'Demand a rational diagnosis. Garlic-flowers are folklore; you will treat the anaemia and the weak heart and leave the ghosts to the Professor.', pre:'the reasonable, useless road', cls:'reason',
      faith:-1, fx:S=>{S.infection.who='lucy';}, go:'l_night1' },
  ]},
l_night1:{ region:'lucy', narrator:'seward', day:19, phase:'night', title:'The First Night’s Guard',
  onUnguarded:'l_day1',
  text:`Night. The thing comes if the room is open; it cannot, Van Helsing swears, cross a guarded threshold. Everything from here is a sequence of nights against a clock, and each night you must decide what a modern household is willing to do to keep a monster out — before it has fully admitted the monster exists.\n\nLucy lies white in the lamplight, already short of breath, already reaching in her sleep for the window. Outside, low and patient, a dog that is not a dog is worrying at the edges of the garden.\n\nWhat stands guard tonight?`,
  choices:[
    { t:'The garlic. Wreath at the window, wreath at the throat, the flower at every sash — exactly as the Professor ordered, superstition be damned.', pre:'the mad thing that works', cls:'faith',
      faith:1, fx:S=>{S.flags.guards=(S.flags.guards||0)+1;S.flags.garlicUsed=1;}, go:'l_day1' },
    { t:'Never leave her alone. One of you awake in that chair every hour till dawn — Arthur, then you, then the Professor, turn and turn about.', pre:'guard her with your own eyes',
      fx:S=>{S.flags.guards=(S.flags.guards||0)+1;S.flags.tiredBand=1;}, go:'l_day1' },
    { t:'Rest, iron, sea-air, a specialist from town. Treat the anaemia like anaemia and let the poor girl sleep with the window cracked for air.', pre:'the comforting, open door', cls:'reason',
      faith:-1, infect:2, go:'l_day1' },
  ]},
l_day1:{ region:'lucy', narrator:'seward', day:20, phase:'day', title:'The Blood of Four Men',
  text:S=>`Morning, and the ledger of the night: ${(S.flags.guards||0)>=1 && !S.flags.garlicSkipped?'the guard held, and she is no worse — a small victory, and small victories are the only kind on offer here.':'she is worse. Whiter, colder, the breath shallower, the marks at her throat a little more livid. The open window let something in.'}\n\nEither way she needs blood, and blood is the one medicine you all understand. Arthur bares his arm first — of course it is Arthur, it should be the man who loves her — and you run his young strength into her vein and watch the colour come back into her lips like dawn coming up, and under the transfusion her heart finds its beat again, steadies, holds.\n\nIt buys a day. Van Helsing’s face says what he will not: it only ever buys a day, and there are only so many arms in this room.`,
  choices:[
    { t:'Give the blood, gladly, and press Van Helsing at last for the truth of what you are fighting — you cannot guard against a thing unnamed.', pre:'buy the day; demand the name', cls:'faith',
      faith:1, learn:'doc_transfusions', share:'doc_transfusions', fx:S=>S.flags.bloodGiven=(S.flags.bloodGiven||0)+1, go:'l_night2' },
    { t:'Give the blood and hold your questions. One crisis at a time; keep the girl alive tonight and philosophise when she is stronger.', pre:'one crisis at a time',
      learn:'doc_transfusions', fx:S=>S.flags.bloodGiven=(S.flags.bloodGiven||0)+1, go:'l_night2' },
  ]},
l_night2:{ region:'lucy', narrator:'vanhelsing', day:20, phase:'night', title:'The Professor Must Go',
  onUnguarded:'l_mother',
  text:`Van Helsing is called back to Amsterdam for a single day — an old obligation, impossible to shed — and he is frightened to go, and frightened to show it. Before he leaves he does a careful, desperate thing: he makes the garlic-wreath himself, seals the room, and stands looking at it, and then looks at you with the whole weight of the act in his eyes.\n\nBecause here is the trap the record has been walking toward. The garlic will hold — <em>if it is left where it is.</em> And the one person certain to be in that room tonight is Lucy’s mother, a frightened, loving, dying woman who does not know what the flowers are for, who thinks a sick-room should smell of fresh air, and who has never once been told the truth because everyone has been protecting her from it.\n\nThe question is whether you have shared enough — with each other, with the household — to see the disaster coming before it happens.`,
  choices:[
    { t:'Warn Mrs Westenra plainly, and the maids too: these flowers are medicine, they save Lucy’s life, they must NOT be moved for any reason. Then set someone to see it done.', pre:'foresee the meddling; forestall it', cls:'faith',
      req:(S)=>S.faith>=3, faith:1, fx:S=>{S.flags.foreseen=1;S.flags.guards=(S.flags.guards||0)+1;}, go:'l_mother' },
    { t:'Trust the wreath. It is sealed and correct; better not to frighten a dying woman with talk of what walks at the window. The flowers will speak for themselves.', pre:'trust the seal, warn no one',
      go:'l_mother' },
    { t:'Privately doubt the whole business but leave the garlic up — no harm in flowers, and Van Helsing will be back tomorrow to resume his charms.', pre:'humour the absent professor', cls:'reason',
      faith:-1, go:'l_mother' },
  ]},
l_mother:{ region:'lucy', narrator:'seward', day:21, phase:'day', title:'The Kindest Mistake',
  fxEnter:S=>{ if(!S.flags.foreseen && !S.dossier.docs.doc_wreath_gone) S.dossier.docs.doc_wreath_gone={scope:'shared',leaks:false}; },
  text:S=>`${S.flags.foreseen
    ?`You warned them, and you set a watch on the flowers, and it saved the night. Mrs Westenra came in the small hours, wrinkled her nose at the smell, reached for the wreath — and the maid you had posted gently stopped her hand and told the kind lie you had prepared, and the garlic stayed, and the guarded night held. The reader of the record may exhale. It did not have to go the other way. That is the whole point: it did not have to.`
    :`It went the way it always goes when no one is warned. Mrs Westenra, loving her daughter to the end of her own failing heart, could not bear the reek of the flowers in a sick-room, and in the night she gathered up the wreath with her own hands and carried it out, and opened the window wide to give her girl some air. She meant nothing but tenderness. She unlatched the one guarded door in England and went back to bed proud of her nursing.`}\n\nEither way there is not much time now. Van Helsing is racing back from Amsterdam; Arthur’s father lies dying and pulls at him; the band is scattered thin exactly when it needs to close ranks. And the last night — the bad one — is coming on.`,
  choices:[
    { t:'Gather what remains of the band at Hillingham for the crisis you can feel building — and pray the guard, or the lack of it, has not already decided this.', pre:'close ranks for the last night',
      go:'l_night3' },
  ]},
l_night3:{ region:'lucy', narrator:'seward', day:21, phase:'night', title:'The Wolf at the Window',
  onUnguarded:'l_crisis',
  text:S=>`${S.flags.foreseen
    ?'The window is sealed, the garlic holds, and outside in the dark something enormous throws itself again and again at the glass and cannot come in — and toward dawn the worrying at the sashes stops, and the thing gives up this house, at least, this once.'
    :'It is a night to break a physician’s nerve. A great wolf — grey, impossible, its eyes catching the lamp — comes THROUGH the opened window in a burst of glass; Mrs Westenra’s poor heart stops at the sight of it and she is dead before she hits the floor; and by the time you fight your way in there is only Lucy, drained past what any transfusion can answer, and the marks at her throat gone wide and dark.'}\n\nYou give the last blood you dare. You do everything the science and the folklore between them can suggest. And in the grey of the morning Lucy opens her eyes and is, for a moment, herself — and thanks you, and asks for Arthur, and the thing that has been feeding on her makes one last use of her sweet mouth to try to draw him down to a kiss that would have finished them both, until Van Helsing sweeps him back.\n\nThen she is still. Whether that stillness is the end, or only the interval before the worse thing, is about to be decided by everything you have and have not done.`,
  choices:[
    { t:'Stand with Van Helsing at the bedside and face what the night has made — whatever it is.', pre:'read the verdict of the record',
      go:'l_crisis' },
  ]},
l_crisis:{ region:'lucy', narrator:'seward', day:22, phase:'day', title:'The Verdict',
  text:S=>{ const saveOK=S.faith>=4 && S.flags.foreseen && (S.flags.guards||0)>=2;
    return saveOK
    ? `She lives.\n\nSay it plainly, because the book cannot: Lucy Westenra opens her eyes on the morning of the twenty-second and is weak, and wretched, and grieving her mother — and ALIVE, and hers, the red gone out of her mouth and the wideness gone from the wounds, which have begun, at last, to close. You believed early enough. You shared enough to foresee the meddling and forestall it. The garlic held the guarded nights and the blood held the days and between them they held the line until the tide of the thing turned and let her go.\n\nVan Helsing weeps, which you have never seen. Arthur cannot speak. And something else has happened that the enemy did not intend: the band that saved her is now forewarned, and bonded, and RICH in the record — every night’s testimony written down — and it will carry that hard-won belief straight into the war that is coming for the rest of them.`
    : `She dies — and does not stay dead.\n\nLucy Westenra is buried from Hillingham in a week of black crape, and the record should close on her there, and does not, because within days the Westminster Gazette is printing an uneasy little story: children on Hampstead Heath, near the new tomb, gone missing an evening and coming back weak and frightened and marked at the throat, all telling the same tale of a beautiful “bloofer lady.”\n\nVan Helsing takes Seward to the tomb by day and shows him the coffin, and the changed thing in it, rosier dead than living; and by night shows him the coffin empty, and the small white shape drifting back across the graves with a child held carelessly against it. The kindest girl in the record is now the thing the record most needs to destroy — and the band’s belief, bought too late to save her, must now be spent on the mercy of ending her.`;},
  choices:(S)=>{ const saveOK=S.faith>=4 && S.flags.foreseen && (S.flags.guards||0)>=2;
    if(saveOK) return [
      { t:'Take the saved girl, and the bonded band, and the rich record, forward into the war for everyone else. Lucy lives; make it mean something.', pre:'the grail path runs through here', cls:'faith',
        share:['doc_transfusions','doc_garlic'], fx:S=>{S.flags.lucyLived=1;S.flags.lucyResolved=1;S.flags.act4=1;}, go:'rk_corrupt3' },
    ];
    return [
      { t:'Accept it, and prepare the band for the tomb. What Lucy has become must be released, and the knowledge of what you face begins here, in the worst possible classroom.', pre:'the tutorial in blood',
        learn:'doc_garlic', fx:S=>{ if(!S.lost.includes('lucy'))S.lost.push('lucy'); }, go:'l_bloofer' },
    ];
  }},
l_bloofer:{ region:'tomb', narrator:'vanhelsing', day:25, phase:'night', title:'The Bloofer Lady',
  text:`Van Helsing does not spare Seward, or Arthur, or the American — he cannot afford to, now. He lays the newspaper clippings on the table beside the diaries and the ship’s log and Jonathan Harker’s journal, and for the first time the separate papers are read together, and the shape stands up off the table and is unmistakable: the same thing that emptied the Demeter and wasted Lucy is walking the Heath in Lucy’s shape, taking children the way it took her.\n\nHe takes them to Kingstead, to the Westenra tomb, by daylight, and opens the coffin, and it is empty. They wait among the graves in the cold, and near midnight a white figure comes drifting home with a small child whimpering against its breast, and it has Lucy’s face, and Lucy’s voice call Arthur’s name with a wanton sweetness that is the single most horrible thing any of them will ever hear.\n\nThis is no longer medicine. This is the thing itself, and the band is looking straight at it, and there is a stake and a mallet in the Professor’s bag.`,
  choices:[
    { t:'Believe the whole shape of it now, out loud, together — the boxes, the ship, the wasting, the tomb — and do what belief demands.', pre:'the Dossier stands up off the table', cls:'faith',
      faith:1, learn:['doc_bloofer','doc_tomb'], share:['doc_bloofer','doc_tomb'], go:'l_staking' },
  ]},
l_staking:{ region:'tomb', narrator:'arthur', day:26, phase:'night', title:'The Mercy',
  text:`It has to be Arthur. Van Helsing is clear and merciless about this: the hand that was to have wed her must be the hand that frees her, or the mercy is not complete. The thing wearing Lucy’s beauty is sealed back in its coffin by the sacred wafer at the door, and by day, when it must lie still, the men come with the stake and the mallet and the prayer-book.\n\nWhat the record will not let you look away from is that this is not a battle. She does not fight. She lies there lovely and false, and Arthur sets the point over the still heart, and lifts the mallet, and — with the Professor reading the service loud and steady over the top of it so that the awful sounds have somewhere to go — brings it down, and holds, and does not stop though the thing screams and writhes, until it is over, and the writhing settles, and the face on the pillow is Lucy’s again, truly Lucy’s, at peace, as it has not been for weeks.\n\nAfterward no one can speak. But they are, all of them, changed: they have seen the enemy die, and they know now that it CAN, and grief has been forged into something that will not break easily. The band that walks out of that tomb is the band that will go after the Count himself.`,
  choices:[
    { t:'Hold firm; give her back to herself; take the terrible knowledge — it CAN be killed — into the war. It must be Arthur, and Arthur does not falter.', pre:'the hardest kindness in the record', cls:'faith',
      req:(S)=>S.faith>=3, faith:1, fx:S=>{S.flags.lucyResolved=1;S.flags.strongBand=1;}, go:'rk_corrupt3' },
    { t:'You cannot. When it comes to it, none of you can raise the mallet against her face — and the mercy goes undone tonight.', pre:'the flesh fails the faith', cls:'reason',
      go:'l_fumble' },
  ]},
l_fumble:{ region:'tomb', narrator:'seward', day:28, phase:'night', title:'The Undone Mercy',
  text:`It goes undone, and undone things do not wait quietly.\n\nThe stake stays in the bag. Arthur breaks down; Seward’s nerve fails with him; even Van Helsing, who is never wrong about what must be done, is for once too late to force it, and they leave the tomb sealed as best they can and go back to argue, and grieve, and blame — and while they argue, the bloofer lady walks two more nights, and two more children come home marked, and the guilt of that settles into the band like water into a hull.\n\nWhen at last, days later, they steel themselves and finish it, the mercy is joyless and the fellowship is cracked. They cross into the war against the Count himself divided, exhausted, and low — believing, now, but believing the way beaten men believe, which is not the same as the way the strong ones do. The record notes the date, and the cost, and moves on, because the thing itself is already loose in London and will not wait for them to heal.`,
  choices:[
    { t:'Finish it, late, and carry the cracked and lowered band into the war — worse off than you needed to be, and going on anyway.', pre:'the darker footing', cls:'reason',
      faith:-2, fx:S=>{S.flags.fumbled=1; S.flags.lucyResolved=1; if(!S.lost.includes('lucy'))S.lost.push('lucy');}, go:'rk_corrupt3' },
  ]},

/* ---------------- ACT IV: THE BAND, THE DOSSIER, THE BITE ---------------- */
b_council:{ region:'dossier', narrator:'mina', day:29, phase:'day', title:'The Manuscript, Collated',
  text:S=>`You are Mina again — Mina Harker now — and you do the thing that is your real weapon and the book’s real hero: you sit down at the typewriter with the whole chaotic drift of paper the hunt has generated, everyone’s diaries and letters and the ship’s log and the newspaper cuttings and Jonathan’s dreadful journal, and you TYPE it, in order, in triplicate, until the mess becomes a manuscript and the manuscript becomes a thing a single mind can read straight through.\n\nAnd read straight through, it confesses everything. ${S.flags.lucyLived?'You did it in time to save Lucy; she is downstairs, thin and alive, and the record is a chronicle of a rescue.':'You did it too late for Lucy; the record is, in part, her post-mortem — and it is precisely that grief, set in order, that lets the rest of you finally see the whole shape.'} A box of graveyard earth. A ship with no crew. A wasting girl. A house at Purfleet next to a doctor’s asylum. One patient thing moving through all of it toward London, needing only somewhere of its own to lie down by day.\n\nThe band assembles around your pages. For the first time they are not five frightened people with fragments. They are a hunt with a map.`,
  choices:[
    { t:'Put everything in the shared record, openly — every fear, every fact, no one holding back a page. The band can only reason from what it all can see.', pre:'assemble it; share it; reason', cls:'share',
      faith:1, learn:'doc_dossier', share:'doc_dossier', fx:S=>S.flags.dossierBuilt=1, go:'b_carfax' },
    { t:'Assemble it, but let the men keep the ugliest pages from you — the brides, the tomb, the worst of it. They will insist on protecting you, and you will let them, for now.', pre:'the protected author',
      learn:'doc_dossier', fx:S=>S.flags.shieldedEarly=1, go:'b_carfax' },
  ]},
b_carfax:{ region:'carfax', narrator:'band', day:30, phase:'night', title:'The Boxes Traced',
  text:`The Dossier gives the hunt its first offensive: find the boxes. He is powerful, and old, and quick — but he is also, the record proves, tethered. He must rest by day in his own consecrated earth, and there are only fifty crates of it, and every one you sanctify with the Host is a lair he can never use again. Deny him all fifty and the greatest predator in Europe has nowhere to lie down when the sun comes up.\n\nYou break into Carfax over the asylum wall in the dark — the smell of the place is the smell of the Demeter’s hold, of turned grave-earth — and you find them: nine great boxes, and forty-one gaps. The carriers’ own books, run down by daylight and lawyer’s persistence, will account for the rest: lairs seeded across London, and one bought house in Piccadilly at the city’s bright heart.\n\nAbove you, through the wall, Renfield is screaming.`,
  choices:[
    { t:'Sanctify the nine here and now — a wafer of the Host in each, the earth made useless to him — and get the carriers’ ledgers for the other forty-one.', pre:'nine lairs denied', cls:'faith',
      faith:1, boxes:9, learn:'doc_carfax', share:'doc_carfax', fx:S=>S.flags.carfaxDone=1, go:'b_renfield' },
    { t:'Leave the boxes for now and go to Renfield — that screaming is not madness, it is a warning, and warnings in this record are worth more than the man giving them.', pre:'heed the barometer',
      learn:['doc_carfax','doc_renfield'], go:'b_renfield' },
  ]},
b_renfield:{ region:'asylum', narrator:'seward', day:31, phase:'night', title:'The Door Named Renfield',
  text:`Renfield is lucid tonight, which is worse than his raving. He is at the bars, sane-eyed and desperate, and he begs — coherently, courteously, with a terrible dawning shame — to be let out of the house this very night, and will not say why, and when pressed only says that he would not have HER blood on his hands, and that he did not understand what he was letting in when he let it in.\n\nYou take it for a madman’s fit and leave him locked up, because he is a madman and the house is full of people you love, and this is the single worst clerical error in the record. Because Renfield is not a patient in this story. He is a door. He worshipped the thing, and invited it, lair by lair, life by life — and tonight, understanding at last what it means to do through him, he is trying to nail his own door shut and you are refusing to let him.\n\nThe band must decide, now, how much to expose the sharpest mind among you. Mina has been sitting up alone at night, pale, sleeping too heavily. The question is whether to keep her in the war-councils where her mind is worth all your swords — or to start closing the shutters around her “for her own protection.”`,
  choices:[
    { t:'Keep Mina in every council. Her mind is the best weapon the band owns and this is no time to blunt it — she stays in the room, hears everything, reasons with you.', pre:'her mind is worth your swords', cls:'faith',
      council:true, faith:1, mina:1, fx:S=>S.flags.minaIn=1, go:'b_bite' },
    { t:'Begin to shield her. Send her early to bed, keep the ugliest planning from her, guard her for her own sake — she will be hurt by it, and safer.', pre:'close the shutters around her', cls:'reason',
      council:false, mina:-1, fx:S=>S.flags.shieldMina=1, go:'b_bite' },
  ]},
b_bite:{ region:'bite', narrator:'seward', day:32, phase:'night', title:'The Sacrament',
  text:`It happens while your backs are turned, which is the only way it could. Renfield, trying at the last to stop it, is found on his cell floor with his skull broken, dying, gasping out the truth at last — that the Master came, and that he tried to bar the way and was swatted for it — and the whole band goes running to the madman while the actual disaster completes itself one floor above in the quietest room in the house.\n\nYou break the Harkers’ door and see the thing you will never unsee: Jonathan flung senseless across the bed, and beside him the Count, and Mina at his opened breast, forced to it, made to drink — a black baptism, a foul sacrament, deliberate and unhurried, so that she will be his, flesh of his flesh, and cross to him when he chooses to call. He turns and looks at you all with a red smile and is gone like smoke before a struck match, and Mina is left shrieking a shame that is not hers.\n\nWhen Van Helsing touches a fragment of the sacred Host to her forehead to bless her, it sears the skin like a brand, and she screams again, and the red mark stays. Unclean, it says. The clock of the turning is now inside the best of you, and it is running.`,
  choices:[
    { t:'Swear it — over Renfield’s body and Mina’s brand — that you will end him before that mark completes its work, and use the very link he has forced to hunt him down.', pre:'the vow at the worst hour', cls:'faith',
      faith:1, mina:1, infect:3, infectWho:'mina', link:true, learn:'doc_bite', share:'doc_bite',
      fx:S=>S.flags.vowed=1, go:'b_hypno' },
    { t:'Despair, for one black hour, at how far ahead of you he has always been — Lucy, the boxes, now Mina — before you can make yourself believe it can still be won.', pre:'the hour of the beaten',
      faith:-1, mina:-1, infect:3, infectWho:'mina', link:true, learn:'doc_bite', share:'doc_bite',
      fx:S=>S.flags.despaired=1, go:'b_hypno' },
  ]},
b_hypno:{ region:'dossier', narrator:'vanhelsing', day:33, phase:'day', title:'The Compass That Points Both Ways',
  text:`Van Helsing finds the mercy hidden inside the horror. The link the Count forced on Mina runs both ways: at the thresholds, at dawn and at dusk when the powers of such things turn, he can put her under, and through the channel that is slowly killing her she can report where HE is — not in words he gives her, but in what surrounds him, sensed through the blood-tie. He hypnotises her at first light and she speaks in a far, still voice of the lap of water, the creak of timber, the utter dark of a ship’s hold, running water beneath.\n\nHe has fled. Cornered in his London lairs, hunted from box to box, the Count has done the one thing that can still beat you: he has taken his last coffin of earth aboard a ship and sailed for home, for the Borgo Pass and the castle and the brides, where he is strongest and you are nothing — and Mina, damn the beautiful cruelty of it, is your only compass to a fleeing ship on a wide sea.\n\nBut the compass points both ways. Whatever Mina hears in your councils, he may hear through her. The band’s cruelest arithmetic is now on the table, and she is the one who states it first, and most clearly.`,
  choices:[
    { t:'Do the unbearable, and let Mina insist on it herself: keep her OUT of the war-councils from now on — so that what you plan cannot leak to him through her, even as you use the link to track him.', pre:'wound her to protect the plans — she demands it', cls:'faith',
      council:false, faith:1, mina:1, learn:['doc_hypnosis','doc_flight'], share:'doc_hypnosis',
      fx:S=>S.flags.minaOutOfCouncil=1, go:'rk_corrupt4' },
    { t:'Keep Mina in the room. She is the author of the Dossier and the sharpest of you; you cannot fight blind AND deaf. Risk that he hears — and hope you are faster than the leak.', pre:'keep your best mind — and the door open', cls:'share',
      council:true, learn:['doc_hypnosis','doc_flight'], share:'doc_hypnosis',
      fx:S=>S.flags.minaKept=1, go:'rk_corrupt4' },
  ]},

});
})();
