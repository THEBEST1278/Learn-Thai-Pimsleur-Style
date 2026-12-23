// The language this app teaches. Everything the engine (app.js) needs to know about Thai is here.
(function () {
  const api = {
    code: 'th',
    bcp47: 'th-TH',           // browser speech and speech recognition
    name: 'Thai',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's Thai voices, under their own names).
    speakers: { male: 'Niwat', female: 'Premwadee' },
    testPhrase: 'สวัสดีครับ',
    // Anything that is not a Thai letter, vowel or mark.
    notLetters: /[^\u0E00-\u0E7F]/g,
    // Thai text, for spotting it. Thai is written without spaces between words: a space is a pause.
    wordRe: /[\u0E00-\u0E7F]/,
    spaced: false,
    // Tones and vowels are always written, so there is no plainer way to print a phrase.
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without spaces, punctuation, the repeat sign or the polite ending.
    speechNorm: s => s.replace(/[\s.,!?ๆ]/g, '').replace(/(ครับ|ค่ะ|คะ|ค่า|คับ)$/, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-thai-sync.businessempire767.workers.dev',

    // The Letters tab: the Thai script. A letter's name is said and shown (กอ ไก่).
    letters: {
      tab: 'Letters',
      today: 'Five minutes to learn to read Thai.',
    },

    // Gendered words, written inline in the course text:
    //   {ครับ|ค่ะ}   the speaker's form: male | female (statements)
    //   {ครับ|คะ}    the same for questions
    //   {ผม|ฉัน}     "I"
    // The romanization uses the same marks: {khráp|khâ}. A listener's form would be {>to a man|to a woman};
    // Thai doesn't need one.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
