# Learn Spanish – flashcard app

Spanish for English speakers. A copy of the main Vokabeln app, fully separate: its own name, icon,
storage and offline cache, so it can be installed next to the other apps on the same phone.

## Use it
1. Open https://kkp82.github.io/vokabeln/learn-spanish/ (or put this folder on any static HTTPS host).
2. iPhone (Safari): Share → "Add to Home Screen". Android / Chrome: menu → "Install app".
3. To move cards between devices: Settings → Export on one, Import on the other.

Locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## What's inside
- `lang/es-en.js`: Top 200, the 3,800 most common words in lists of 200, book and TV-series lists and
  topic lists (countries, travel, food, politics, media), all with English meanings and examples.
- `verbs.js`: verb trainer (presente, indefinido, imperfecto, perfecto, futuro, condicional, subjuntivo).
- `lang/es-en-dict.tsv`: about 29,000 Spanish words with English meanings for "Add word"
  (Wiktionary, CC BY-SA 4.0, see `lang/es-en-dict.LICENSE.txt`).
- `lang/es-words.txt`: offline spelling list (LibreOffice Spanish dictionary, MPL 1.1).

## Review timing
New words show up in the next session, then 1 → 3 → 7 → 14 → 30 → 60 → 120 days (`srs.js`).
