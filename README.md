# Learn Thai by Ear

*เรียนภาษาไทยด้วยหู*

A free, audio-first course in **Thai** for English speakers. It works like Pimsleur and Anki combined:
**you learn by listening and speaking, with no reading required at the start.**

**Start learning:** https://thebest1278.github.io/Learn-Thai-Pimsleur-Style/

This is a copy of the original [Learn Thai by Ear](https://github.com/NewhopeLaw/learn-thai) by NewhopeLaw,
the course all its sister courses in [the language hub](https://thebest1278.github.io/Language-Hub/) were
built from. The lessons, voices, colours and logo are the original's. What this copy changes: it teaches
Thai only, it runs on the sister courses' newer engine, and it adds word families, a nursery rhyme and
tongue twisters, a Today card and a short guide, a recording page for native speakers and an Anki deck.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From day one: Listen › Hear the tone.** Five minutes.
4. **From week two: Letters.** Five minutes on the Thai script.

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

The app has these parts:

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards: *What does this mean?* (Thai → English, trains the ear) and *How do you say…?* (English → Thai, trains the mouth). New words come one unit at a time; due cards come back just before you'd forget them. Rate each one Again / Good / Easy, or turn on Auto to listen hands-free.
- **Talk** is a Pimsleur-style lesson for each unit (about 20–30 minutes, no buttons needed), built around a conversation between Niwat and Premwadee ([app/dialogues.js](app/dialogues.js)):
  1. Opening conversation at natural speed.
  2. Breakdown and reverse building: each line explained, then repeated from its last piece backwards.
  3. Anticipation: say the line (or its meaning) in the pause before the answer.
  4. Graduated interval recall: lines come back at growing intervals, and a few from the previous lesson open the next.
  5. Closing conversation at natural speed.

- **Letters** is the same kind of flashcards for the Thai script ([app/letters.js](app/letters.js)): all 44 consonants, 28 vowels and the 4 tone marks, in small groups (by consonant class, then vowel pairs). Each one pops up big on screen while a Thai voice says its name and the narrator gives its sound, key word and class. Two cards each: *What is this letter?* (see it, say its name: reading) and *Which letter is this?* (hear the name, picture it: writing). Auto mode keeps going hands-free, so the phone can sit on the desk showing each letter as it is named.

- **Song** teaches a rhyme line by line ([app/songs.js](app/songs.js)): key words first (they also join Words as a unit), then each line built from the end, "what comes next?" chaining, and the whole thing spoken. *Dear Moon* (จันทร์เจ้าเอ๋ย) and four tongue twisters are traditional and free for everyone. The four worship songs are words only: their lyrics belong to their writers, so the lesson teaches the vocabulary and the lyrics are read at the source.

- **Words › Families** ([app/etymology.js](app/etymology.js)): Thai builds long words from short ones. *ใจ*, heart, is in *ดีใจ* (happy) and *เข้าใจ* (to understand).

- **Listen** is practice the app marks for you; nothing is self-rated.
  - *Hear the tone:* one word plays, in either voice. Name its tone, or pick which of two or three look-alike words it was (มา / ม้า / หมา). The answer shows the spelling that gives that tone.
  - *Tricky sounds:* pairs that differ in one sound only (p / ph, short / long vowel, n / ng, the cut-off k / t / p at the end).
  - *New sentences:* sentences that are not taught anywhere in the course, built from words already learned ([app/drills.js](app/drills.js)). Listen, pick the meaning. A set opens when its unit's words are learned; so far Units 1 to 30 have sets.

- **Letters › Sounds** is flashcards for the sound each letter makes, where Learn asks for its name. A consonant or vowel comes up; say its sound, tap the card to turn it over, and the voice says it the way Thai children learn it (ก = กอ). A consonant's card also shows what it becomes at the end of a syllable (ส: s at the start, t at the end); a vowel's card has an example word. The part that makes the sound stands out (a vowel without the อ it is written around, the same vowel inside its example word, a consonant in its key word) and lights up while it is said; tap the letter or the word to hear it again. Rate yourself Again / Got it: a missed card comes back before the round ends and more often afterwards. Each round brings six new letters. Under the Start button every sound is listed group by group, like the letter list under Learn: tap a row to hear it, or press Practise to go through one group in full.

- **Letters › Tones** shows how the spelling gives the tone ([app/tones.js](app/tones.js)). In every example the first consonant is coloured by its class, the tone mark has its own colour and a dead ending is underlined, with the sum underneath: *low class + mái èek = falling tone*. It has the tone chart as tappable words, sets of words that differ in one written part (ไก่ / ไข่ / ไม่), and a quiz: see a word, say which tone its spelling gives. The same breakdown appears on a letter's card (the tones that letter gives) and when a one-syllable word is tapped in the follow-along text.

- **Letters › Read** is reading practice on phrases already learned by ear: the phrase appears in Thai script only, you read it aloud and pick its meaning, then the recording plays with the text lit word by word. Shortest phrases first; reviews on the same spaced schedule as Words.

### Inside a phrase drill

Optional extras:
- **Microphone check:** speech recognition confirms whether your answer sounded right (Chrome/Edge).
- **Hands-free mode:** no rating buttons, for walking or driving.
- **Follow along:** while Thai plays, the Thai text and its romanization are shown with the word being spoken lit up (on by default, in Settings). It stays hidden whenever seeing it would give away the answer. Tap any word in it to hear just that word, from its own recording (tap it again for slow) (in a lesson this pauses it; press ▶ to carry on). A card pops up with the word's meaning; words with a dotted underline also show where they come from, e.g. แม่น้ำ (river) = แม่ "mother, the main one" + น้ำ "water" (`app/etymology.js`; the pieces are only the origin, the meaning to learn is the whole word). Tap the big letter on a letter card, or in a Letters lesson once its name has been said, to hear the name again.
- **Gendered politeness:** the course teaches ครับ/ค่ะ and ผม/ฉัน to match you.


## The course

58 units in two stages, more than 900 phrases, with a Talk lesson for each. A1 (Units 1 to 30) is
travel-shaped: greetings, numbers and money, phone, getting around, hotel and food, people, time and
weather, health, culture and faith. A2 (Units 31 to 57) adds the grammar patterns (already, will, -ing,
ever, can, should, want, counting words, but, because, if), everyday topics and a tone workout on
ไม้ใหม่ไม่ไหม้ไหม. The [reading lessons](lessons/) explain the script and the tone rules, and there is a
[printable worksheet](printables/) for each of the first 55 units.

## Anki deck

The whole course is also an [Anki](https://apps.ankiweb.net/) deck with the same audio, for extra review:
[download it](https://github.com/THEBEST1278/Learn-Thai-Pimsleur-Style/releases/download/anki/Learn-Thai-by-Ear.apkg).
`tools/make_anki.py` builds it; a GitHub job rebuilds it whenever the course changes.

## Project layout

```
index.html        the app
record.html       the recording page for native speakers
app/lang.js       everything the engine needs to know about Thai
app/course.js     units and phrases  <- add material here
app/dialogues.js  the Talk conversations
app/drills.js     new sentences for Listen
app/texts.js      short texts to read, with questions (Letters › Read)
app/write.js       the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js       the pad they are written on, and how it checks them (tools/check_write.js)
app/letters.js    consonants, vowels, tone marks
app/tones.js      tone from spelling: the rules, the chart, tone and sound pairs
app/etymology.js  where words come from, and the word families
app/lexicon.js    what each spoken word means (the word card)
app/songs.js      rhymes, tongue twisters and song vocabulary
app/app.js        the engine: player, scheduling, speech, drills, sync
audio/            the recordings, both voices
lessons/          the reading lessons (Markdown, built by GitHub Pages)
printables/       worksheets, one PDF per unit
tools/            audio, checks, recordings, the Anki deck
worker/           the sync server (Cloudflare)
```

GitHub Pages serves everything from `main`, so pushing a change publishes it.

### Changing the course

Words that change with the speaker are written with both forms, a man's then a woman's:

```js
{ id: 'hello-polite', en: 'hello, politely', th: 'สวัสดี{ครับ|ค่ะ}', rom: 'sa-wàt-dii {khráp|khâ}' },
```

After a change:

```
pip install edge-tts pythainlp python-crfsuite
python tools/generate_audio.py     # records what is new, in both voices, with word timings
node tools/check_course.js         # finds missing recordings, meanings and broken forms
node tools/check_tones.js          # compares each word's spelling with its romanized tone
sh tools/bump.sh                   # new version number, so open apps update themselves
```

### Sync

Progress is saved in the browser and, through a personal link, on a small server (`worker/`): no accounts,
no passwords. Anyone who knows a link's name can open it.

### Native speaker recordings

Wherever a native speaker has recorded a phrase, the app plays them instead of the computer voice
([docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md)). None yet.

## License

[CC BY-SA 4.0](LICENSE). Original course Copyright (c) 2026 NewhopeLaw.
