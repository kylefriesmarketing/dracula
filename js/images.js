/* DRACULA — generated stills manifest (blood-and-shadow sheets, sliced local).
   Procedural SVG in art.js is the fallback for any key not listed here.
   Drop assets/scenes/<key>.jpg to light one up; the loader prefers it. */
const IMAGES = (() => {
  const scenes = ['title','crate','ritual',
    'castle','brides','whitby','demeter','asylum','lucy','tomb',
    'dossier','carfax','bite','chase','sea','borgo',
    'end_sunlit','end_newcount','end_bookopen','end_author','end_circle','end_pale'];
  return { has:k=>scenes.includes(k), url:k=>`assets/scenes/${k}.jpg` };
})();
