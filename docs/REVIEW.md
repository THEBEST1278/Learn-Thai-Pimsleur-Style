# Checking the Thai: a guide for native speakers

The course comes from the original Learn Thai by Ear. Its phrases are in [app/course.js](../app/course.js)
and the conversations in [app/dialogues.js](../app/dialogues.js).

## What to look for

1. **Would a Thai speaker actually say it this way?** The course teaches polite everyday Thai.
2. **The polite words**, written like `{ครับ|ค่ะ}`: a man's form, then a woman's.
3. **The romanization**: `k t p` without a puff of air, `kh th ph` with one, doubled vowels long, and the
   tones `à` low, `â` falling, `á` high, `ǎ` rising.
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After a change, run `python tools/generate_audio.py` and `node tools/check_course.js`.

## Please check these first

They are new in this copy, and no native speaker has seen them yet:

| Where | What |
|---|---|
| [app/songs.js](../app/songs.js) | *จันทร์เจ้าเอ๋ย*: the wording (there are several versions) and the translation |
| [app/songs.js](../app/songs.js) | the four tongue twisters and their translations |
| [app/etymology.js](../app/etymology.js) | the twelve word families at the end of the file |
| [app/lexicon.js](../app/lexicon.js) | the word meanings at the end of the file, from ตัด on |
