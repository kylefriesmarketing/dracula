# DRACULA — The Red Ink

*A gothic detective novel where the book itself is Dracula's final body. For [THE SHELF](https://kylefriesmarketing.github.io/games/).*

**Play:** https://kylefriesmarketing.github.io/dracula/

> Every page is evidence. Every correction feeds him.

It is 1903. A sealed crate arrives at Whitby under a dead man's signature — the hunters' own journals,
letters, telegrams, and phonograph cylinders from the year they believed they destroyed Count Dracula,
reunited at last. But the pages are changing. Names disappear from telegrams. Testimony contradicts
itself. **Red sentences surface overnight in a hand that belongs to no living person.**

You are **the Editor**, summoned by Mina Harker to reconstruct what truly happened — because the
hunters preserved too much of him (his words, his rules, his titles), and the collected manuscript has
become an incomplete vessel. Every reader imagines him. Every editor accepts a version of him. **Every
accepted version gives that version strength.** Reconstruct the manuscript (the 1897 hunt), resist THE
RED INK, and at the last page decide what the book becomes — before it finishes becoming *him*.

## The signature mechanic — THE RED INK

The manuscript is a stateful antagonist. At the seams of the hunt it rewrites itself, and you must
choose how to edit it — knowing that *to correct him is to touch him*:

- **Substitution** — one word changes a supernatural rule (*"He **could** not cross the threshold"* → *"He **would** not."*)
- **Omission** — a witness's name is lifted clean out of a telegram, and with it a way out of the story.
- **Impersonation** — Dracula writes a courteous margin note in Mina's exact hand.
- **Insertion** — a new sentence invites *you*, the reader, to speak his name aloud.

For each, you **Accept** (the red stands — corruption rises, sometimes with a real benefit), **Correct**
(restore the truth — costs, and feeds him a little), or **Conceal** (seal the page — safe, but you lose
what's inside). The **Red Ink** meter tracks how much of the book he has authored; high Red Ink closes
the clean endings and opens the predator's.

## The instruments

- **THE RED INK** — corruption (0–100). The star. Accepting his edits, drinking blood memory, and
  speaking his invitations raise it.
- **THE DOSSIER** — the assembled documents; gates what the reconstruction supports.
- **THE CALENDAR** — the day/night clock of the manuscript's story (Lucy's nights, the fifty boxes, the
  ship to Varna, sunset at the Borgo Pass).
- **FAITH**, **INFECTION + the two-way link**, and the Editor's four stats — **Insight, Nerve, Mercy,
  Will** — set by your **origin** (Archivist · Physician · Solicitor · Occultist).

## The finale — the Editor's ritual

The 1897 hunt is *the manuscript's story*; how it resolves (No One Lost, the Pass at Sunset, Mina's
King, the hunt that failed) becomes the inner outcome you carry to the last page. There, back in 1903,
you choose the book's fate — **Burn · Publish · Bind · Cure · Complete · Close** — and the ending you
get depends on that method, the Red Ink, your canon, and your stats. Thirteen endings, including:

- **The Sunlit Archive** — publish honest and entire, and dissolve him in a chorus of true witnesses.
- **The Mercy of Mina** — cure the book like a patient; she keeps her memory without keeping him.
- **The Circle Unbroken** — bind him inside his own contradictions, held motionless forever.
- **The Published Lie** / **A body taken** — publish him corrupted, or complete the book and become the New Count.
- **The Book Is Open** — reach the last page unprepared, and the manuscript addresses the reader directly.
- **The Author at the End** *(secret)* — read the book enough times, in enough hands, to recognise the
  one hand behind all the red.

## Copyright

Bram Stoker's *Dracula* (1897) is **public domain worldwide**. This game tells an **original** story
(the 1903 Editor frame, the Red Ink, the ritual) with **100% original prose** and an original
blood-and-shadow gothic look. It references no film design (Universal, Hammer, Coppola, Nosferatu).

## Stack

Vanilla JS, zero dependencies, all content data-driven — mirrors NOBODY's lean stack.

```
index.html          title / game / outcome / Manuscript gallery
css/style.css       blood-and-shadow theme; the Red Ink meter; the document-stack; the almanac
js/data.js          Act I (Castle) + Act II (Whitby & the Demeter) + registries
js/data2.js         Act III (Lucy's Decline) + Act IV (the Dossier & the bite)
js/data3.js         Act V (the Chase East) + the hunt outcomes + the Testaments
js/data4.js         the RED INK layer — the Editor, origins, corruption events, the ritual, the endings
js/engine.js        the relay, the instruments, share-or-withhold + the leak, corruption, persistence
js/art.js           gothic procedural SVG + the Calendar almanac
js/audio.js         generative WebAudio — dread drone, wolves, Renfield's flies, Lucy's curdling theme
```

Press <kbd>~</kbd> for the reading-lamp (debug), <kbd>d</kbd> to open the Manuscript, <kbd>m</kbd> to
mute. Headless reachability soak: `window.__drSoak(600)`.

*The crate is open, the pages are drying, and something has already read the book you are still editing.*
