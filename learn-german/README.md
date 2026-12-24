# Learn German – flashcard app

German for English speakers. A copy of the main Vokabeln app, fully separate: its own name, icon,
storage and offline cache, so it can be installed next to the other apps on the same phone.

## Use it
1. Open https://kkp82.github.io/vokabeln/learn-german/ (or put this folder on any static HTTPS host).
2. iPhone (Safari): Share → "Add to Home Screen". Android / Chrome: menu → "Install app".
3. To move cards between devices: Settings → Export on one, Import on the other.

Locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## What's inside
- `lang/de-en.js`: Top 200 and the 2,500 most common German words (ranked by TV/movie subtitles)
  in lists of 200, plus topic lists (countries & languages, food & drink, travel/news/politics).
  Every word has an English meaning and an example sentence; nouns come with der/die/das.
- `verbs-de.js`: verb trainer (Präsens, Präteritum, Perfekt, Futur I, Konjunktiv II) for 60 common
  verbs, including strong, modal and separable verbs.
- `lang/de-en-dict.tsv`: about 30,000 German words with English meanings and genders for "Add word"
  (Wiktionary, CC BY-SA 4.0, see `lang/de-en-dict.LICENSE.txt`).
- `lang/de-words.txt`: offline spelling list (Wiktionary, CC BY-SA 4.0).
- `audio/`: recorded pronunciation of all words and verb forms, made with the text-to-speech model
  Supertonic 3 (see `audio/LICENSE.txt`). `audio.js` plays them and saves them for offline use (about
  21 MB). Words you add yourself are read by the voice of the device. After changing the word lists,
  run `scripts/build-audio.py`: it only records what is missing.

## Review timing
New words show up in the next session, then 1 → 3 → 7 → 14 → 30 → 60 → 120 days (`srs.js`).
