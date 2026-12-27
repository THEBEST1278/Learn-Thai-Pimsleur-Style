// Checks the course content for mistakes a person easily misses. Run after editing course.js,
// dialogues.js or lexicon.js:   node tools/check_course.js
//   - every phrase id is unique, every conversation belongs to a unit
//   - gender marks are well formed and the text and its pronunciation guide have the same ones
//   - every phrase the app can speak has its recording and word timings
//   - every spoken word (as the voice cuts it) has a meaning for the word card, or is a letter's name
// Exits with 1 if there is an error. Warnings are printed but don't fail.
global.window = {};
const LANG = require('../app/lang.js');
require('../app/course.js');
require('../app/dialogues.js');
require('../app/songs.js'); // adds each song's words as a unit
require('../app/lexicon.js');
require('../app/drills.js');
require('../app/texts.js');
require('../app/etymology.js');

const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
const marks = s => (s.match(/\{>?[^{}]*\}/g) || []).map(m => (m[1] === '>' ? '>' : '') + (m.split('|').length - 1));

function checkPair(where, th, rom, speakers) {
  if (!th) return err(where, `no ${LANG.name}`);
  for (const s of [th, rom || '']) {
    if ((s.match(/\{/g) || []).length !== (s.match(/\}/g) || []).length) err(where, `unbalanced braces in "${s}"`);
    for (const m of s.match(/\{>?[^{}]*\}/g) || []) if (m.split('|').length !== 2) err(where, `a gender mark needs exactly two forms: ${m}`);
  }
  if (rom && marks(th).join() !== marks(rom).join()) err(where, `the text and pronunciation have different gender marks: "${th}" / "${rom}"`);
  for (const [f, lf] of speakers) {
    const he = LANG.fillForms(th, f, lf), ro = rom ? LANG.fillForms(rom, f, lf) : null;
    // Thai has no spaces between words, so words can't be counted; the scripts must not be mixed up.
    if (!LANG.wordRe.test(he)) err(where, `no Thai letters: "${he}"`);
    if (ro != null && LANG.wordRe.test(ro)) err(where, `Thai letters in the romanization: "${ro}"`);
    if (rom === '') err(where, `no romanization: "${he}"`);
  }
}
const ALL4 = [[false, false], [false, true], [true, false], [true, true]];
const ids = new Set();
const unitKeys = new Set();
for (const unit of window.COURSE.units) {
  if (unitKeys.has(unit.key)) err(unit.key, 'unit key used twice');
  unitKeys.add(unit.key);
  for (const it of unit.items) {
    const where = `${unit.key}/${it.id}`;
    if (ids.has(it.id)) err(where, 'phrase id used twice');
    ids.add(it.id);
    if (!it.en) err(where, 'no English');
    checkPair(where, it.th, it.rom, ALL4);
    for (const p of it.parts || []) {
      checkPair(`${where} (part)`, p.th, p.rom, ALL4);
      const tail = s => LANG.fillForms(s, false, false).replace(/[?!.…]+$/, '').replace(/(ครับ|ค่ะ|คะ)$/, '').trim();
      if (!tail(it.th).endsWith(tail(p.th))) warn(where, `part "${p.th}" is not the end of the phrase (parts are built from the end)`);
    }
    for (const n of it.note || []) if (n.th) checkPair(`${where} (note)`, n.th, null, ALL4);
  }
}
for (const [key, d] of Object.entries(window.DIALOGUES)) {
  if (!unitKeys.has(key)) err(`dialogue ${key}`, 'no unit with this key');
  if (!d.scene) warn(`dialogue ${key}`, 'no scene');
  d.lines.forEach((l, i) => {
    if (!['A', 'B'].includes(l.who)) err(`dialogue ${key} line ${i + 1}`, 'who must be A or B');
    if (!l.en) err(`dialogue ${key} line ${i + 1}`, 'no English');
    checkPair(`dialogue ${key} line ${i + 1}`, l.th, l.rom, [[false, true], [true, false]]);
  });
}
for (const u of window.COURSE.units) if (!u.song && !window.DIALOGUES[u.key]) warn(u.key, 'no Talk conversation');
// Songs (songs.js): every lyric line like a phrase, and each gloss word really in its line.
for (const song of window.SONGS || []) {
  for (const sec of song.sections || []) sec.lines.forEach((l, i) => {
    const where = `song ${song.id} ${sec.name} line ${i + 1}`;
    if (!l.en) err(where, 'no English');
    checkPair(where, l.th, l.rom, [[false, false]]);
    for (const [en, he] of l.gloss || []) for (const w of [].concat(he)) if (!l.th.includes(w)) err(where, `gloss word ${w} (${en}) is not in the line`);
  });
}
// Short texts to read (texts.js): the lines like any phrase, and questions with one right answer first.
for (const t of window.TEXTS || []) {
  if (!unitKeys.has(t.after)) err(`text ${t.key}`, `no unit with the key ${t.after}`);
  t.lines.forEach(([th, rom, en], i) => {
    if (!en) err(`text ${t.key} line ${i + 1}`, 'no meaning');
    checkPair(`text ${t.key} line ${i + 1}`, th, rom, ALL4);
  });
  t.questions.forEach((q, i) => {
    if (q.length < 3 || new Set(q).size !== q.length) err(`text ${t.key} question ${i + 1}`, 'needs a right answer and different wrong ones');
    for (const o of q.slice(1)) if (typeof o === 'number' && !t.lines[o]) err(`text ${t.key} question ${i + 1}`, `no line ${o}`);
  });
}
// New sentences (drills.js): the same checks as phrases, and not a copy of a taught phrase.
const taught = new Set(window.COURSE.units.flatMap(u => u.items.map(it => LANG.fillForms(it.th, false, false).replace(/[.!?]$/, ''))));
for (const set of window.SENTENCES || []) {
  if (!unitKeys.has(set.unit)) err(`sentences ${set.unit}`, 'no unit with this key');
  if (set.items.length < 4) warn(`sentences ${set.unit}`, 'a set needs at least four sentences');
  set.items.forEach(([th, rom, en], i) => {
    const where = `sentences ${set.unit} #${i + 1}`;
    if (!en) err(where, 'no English');
    checkPair(where, th, rom, ALL4);
    if (taught.has(LANG.fillForms(th, false, false).replace(/[.!?]$/, ''))) warn(where, 'this is a taught phrase, not a new sentence');
  });
}
// Families (etymology.js): every word really has the family's piece in it.
for (const r of window.ROOTS || []) for (const [th, rom, en] of r.words) {
  if (!rom || !en) err(`family ${r.root}: ${th}`, 'needs a romanization and a meaning');
  if (!th.includes(r.root)) err(`family ${r.root}: ${th}`, 'does not contain the piece');
}
// Recordings, timings and the word card.
require('../app/audio-manifest.js');
require('../app/audio-timing.js');
require('../app/letters.js');
const fs = require('fs'), path = require('path');
const spoken = JSON.parse(require('child_process').execFileSync('node', [path.join(__dirname, 'list-texts.js')], { encoding: 'utf8' }));
for (const t of spoken) {
  const id = window.AUDIO[t];
  if (!id) { err('audio', `not recorded (run tools/generate_audio.py): ${t}`); continue; }
  for (const v of ['male', 'female']) if (!fs.existsSync(path.join(__dirname, '..', 'audio', v, id + '.mp3'))) err('audio', `no ${v} file for ${t}`);
  if (!window.TIMING[id]?.m || !window.TIMING[id]?.f) warn('audio', `no word timings: ${t}`);
}
const known = new Set([...Object.keys(window.LEXICON), ...Object.keys(window.ETYMOLOGY)]);
for (const u of window.COURSE.units) for (const it of u.items) for (const f of [false, true]) known.add(LANG.fillForms(it.th, f, false));
for (const r of window.ROOTS || []) for (const [th] of r.words) known.add(th);
const names = window.LETTERS.groups.flatMap(g => g.items.flatMap(i => [i.name, i.example?.th || ''])).concat(Object.values(require('../app/tones.js').SIGN_NAMES).map(n => n[0])).join(' ');
const used = new Map(); // word -> first phrase it is heard in
for (const t of spoken) for (const flat of Object.values(window.TIMING[window.AUDIO[t]] || {})) {
  let from = 0;
  for (let i = 0; i < flat.length; i += 4) {
    const to = i + 4 >= flat.length ? t.length : flat[i + 2];
    if (to <= 0) break;
    const w = t.slice(from, to).replace(LANG.notLetters, '');
    from = to;
    if (w && !used.has(w)) used.set(w, t);
  }
}
for (const [w, t] of used) if (!known.has(w) && !names.includes(w)) warn('lexicon.js', `no meaning for ${w} (heard in ${t})`);

for (const w of warnings) console.log('warning', w);
for (const e of errors) console.log('ERROR', e);
const n = window.COURSE.units.reduce((a, u) => a + u.items.length, 0);
console.log(`${window.COURSE.units.length} units, ${n} phrases, ${Object.keys(window.DIALOGUES).length} conversations, ${used.size} words; ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
