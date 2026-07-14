# DRACULA — The Un-Dead

*A branching playable book of Bram Stoker's **Dracula**, for [THE SHELF](https://kylefriesmarketing.github.io/games/).*

**Play:** https://kylefriesmarketing.github.io/dracula/

You are not one hero. You are a **band** — a solicitor, his fiancée, a doctor, a professor, a lord, a
Texan — each keeping a diary, writing letters, sending telegrams, none of you seeing the whole picture.
Something has come to England by ship in a box of its own graveyard earth, and it is patient, and it is
ahead of you. The only way to beat it is to **pool your scattered papers into one record** — the
**Dossier** — until the pattern shows. The terrible catch: once the enemy has touched Mina, whatever the
band writes down, he may read over her shoulder. *The collaboration that saves you is the channel that
betrays you.*

The book loses Lucy. The book loses Quincey. The book scars Mina. **Argue with the book.**

---

## What makes it unique on the shelf

An **ensemble gothic-horror hunt assembled from documents** — the only relay-of-narrators game on the
shelf, and the only one whose *form is its source* (the novel is nothing but letters, journals,
telegrams, a ship's log — so every node literally **is** a document).

- **A relay of narrators, not one hero.** Play Jonathan in the castle, Mina and Lucy at Whitby, Seward at
  the asylum, the whole band on the hunt. No one character ever sees everything — only you, holding all
  the papers, do. Dramatic irony is the engine.
- **THE DOSSIER** — the signature. A chronological stack of dated papers in different hands. It grows as
  narrators write and share, and **the band can only do what the assembled record supports.**
- **Share-or-withhold, every diary.** Committing a document is power (the band sees more) and, once the
  link is open, a **leak** (the Count anticipates — the ruse at Galatz is his answer to your own
  carelessness) and sometimes a cruelty.
- **The Count leaves no record.** He is never a narrator — only inferred, from a shaving-glass with no
  face in it, a ship with no crew, two small wounds, fifty boxes of earth.

## The four instruments (the HUD)

- **THE DOSSIER** — assembled documents; gates every band action.
- **THE CALENDAR** — day/night + the clock. He is potent by night, helpless by day. The hunt runs against
  real deadlines: Lucy's nights, the fifty boxes, the ship to Varna, **sunset at the Borgo Pass.**
- **FAITH** — the will to believe the impossible *in time.* Low, the band hesitates and arrives too late
  (Lucy dies partly because they would not believe soon enough); high, they do the mad, necessary things.
- **INFECTION + the two-way LINK** — for the bitten (Lucy, then Mina), a turning meter. As it rises comes
  the telepathic link to the Count — a way to hunt him, and to be hunted. Race to cleanse Mina before it
  completes, using the very link that is killing her.

## The endings

Runs resolve by who is lost, whether the Count is destroyed, and the state of Mina's turning:

- **No One Lost** *(the grail)* — Lucy saved, Mina cleansed, Quincey through the last charge alive. The
  novel cannot do this. A masterful run can.
- **The Pass at Sunset** *(the canonical victory, at a price)* — the Count destroyed as the last light
  dies, but Quincey falls (and/or Lucy was lost along the way).
- **Mina's King** *(too slow)* — the turning completes; she is his.
- **The Count Endures** *(the hunt fails)* — he slips the chase to his native earth and wakes in a later
  century.
- **The Castle Keeps Him** *(Act I failure)* — Jonathan never escapes the Carpathians.
- **The Record Kept** *(the secret ending)* — earned across runs: seven years on, a child named Quincey,
  and the monstrous papers kept not as proof but as remembrance. *We ask none to believe us.*

## Copyright

Bram Stoker's *Dracula* (1897) is **public domain worldwide** — the novel, the characters, the whole
band, the castle, the Demeter, the brides. This game **adapts the novel and writes 100% original prose**,
with an **original blood-and-shadow gothic look**. It does not reference the Universal, Hammer, Coppola,
or Nosferatu designs, which are separate properties.

## Stack

Vanilla JS, zero dependencies, all content data-driven — mirrors NOBODY's lean stack.

```
index.html          title / game / outcome / Dossier gallery
css/style.css       blood-and-shadow theme; the document-stack UI; the Calendar almanac
js/data.js          Act I (Castle) + Act II (Whitby & the Demeter) + registries
js/data2.js         Act III (Lucy's Decline) + Act IV (the Dossier & the bite)
js/data3.js         Act V (the Chase East) + the endings + the Testaments
js/engine.js        the relay, the four instruments, share-or-withhold + the leak, persistence
js/art.js           gothic procedural SVG (generated stills preferred) + the Calendar almanac
js/audio.js         generative WebAudio — dread drone, wolves, Renfield's flies, Lucy's curdling theme
js/images.js        generated-stills manifest (SVG fallback when absent)
serve.ps1           local static server (PowerShell)
```

Press <kbd>~</kbd> for the reading-lamp (debug), <kbd>d</kbd> to open the Dossier, <kbd>m</kbd> to mute.
Headless reachability soak: `window.__drSoak(600)`.

*The dog is ashore, the boxes are landed, and something is reading the diaries.*
