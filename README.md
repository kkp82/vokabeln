# Vokabeln – flashcard app

A small installable web app (PWA). No server, no account needed: cards and progress live on the device
(browser storage). Works offline after the first visit.

## Use it
1. Put this folder on any static web host with HTTPS (e.g. GitHub Pages or Netlify).
2. Open the address on the phone or laptop.
   - iPhone (Safari): Share → "Zum Home-Bildschirm".
   - Android / Chrome / Edge: menu → "App installieren".
3. To move cards between devices: Settings → Export on one, Import on the other.

To try it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Storage and backups
Everything lives in the browser of this one device. Cards and the daily log are in IndexedDB (database
`vokabeln`, one record per card, `Store` in `app.js`): every answer writes only the cards that changed.
Settings and backups are in localStorage. Until December 2026 the cards were one large text there; the app
copies them over at the first start, reads the copy back and compares it, and keeps the old text for a week.
If the database can't be read, the app says so and does not start with an empty state.

The daily backups (Settings) are gone too if the browser clears the whole site, e.g. when the phone runs low
on space. The app asks for persistent storage (`navigator.storage.persist`) and reminds you once a week to save
a file outside the app (`saveFile`). "Import" in Settings reads it back, with the learning plan if the file
holds more learned words than the app. If the cards are missing at start but backups exist, `load()` restores
the newest daily one instead of starting over. localStorage holds about 5 MB; when it is full, the oldest
backups are dropped first.

## Sync between devices, also the online backup (optional)
Settings → "Abgleich und Online-Sicherung" keeps the progress of several devices the same through a private GitHub
repository (`cloud.js`; what is shared: `cloudState` in `app.js`). Setup: create a private repository
`vokabeln-sicherung` and a fine-grained token that may only access this repository ("Contents: Read and write"), then
paste the token on each device. Both links in the app are pre-filled. The token stays on the device; it is in no
export, backup or upload. Public repositories are refused.
- **When:** at start, when the app comes back to the front, under a minute after a change, after a round, and when
  the app is put away. Studying never waits for it and works offline.
- **How it merges** (`merge` in `cloud.js`): both sides are compared with their last common state. For a card reviewed on
  both, the later review sets the schedule. Answers of one day add up. Changes to the learning plan from both sides are combined. Deletions and edits carry over; a card deleted
  here but changed there stays. Without a common state (new device, lost storage) both sides are united, so an empty
  device never removes anything.
- **Reset or restore on purpose** counts for all devices (`newEpoch` in `app.js`); what was learned elsewhere after that is kept.
- **Older states:** every upload is a commit. "Ältere Stände" shows the last one of each day.
- Sound, typing or flipping, direction and the AI key are per device.

## Review timing
New words show up in the next session, then 1 → 3 → 7 → 14 → 30 → 60 → 120 days.
"Again" restarts the card and repeats it at the end of the session; if you stop before that, it is
still due the same day. After four misses in one session it waits until tomorrow. "Hard" keeps the gap,
"Easy" skips a step. Logic is in `srs.js`.
A new day starts at midnight, local time. An app left open notices this by itself (`checkNewDay` in `app.js`).
Due dates count by calendar day, also after travelling to another time zone (`daysUntil` in `srs.js`).

## Sent too early
On the phone the return key sits next to the space bar. If only the article is typed and the answer has more
(`onlyArticle` in `srs.js`), or only a pronoun or "no" in the verb trainer (`onlyPronoun` in `app.js`), nothing
is graded: the app adds the space and you go on typing.

## Copying a word after a mistake
After a wrong answer (also "Weiß nicht", or a slip you count as a mistake) the word has to be typed correctly once,
with article and accents, before the next card comes (`#cf` in `renderBack`, `app.js`). It is always the word you are
learning, also when the translation was asked; in a gap sentence it is the form from the gap. Not in "Nur umdrehen".

## Goal of the day
10 new words, 20 verb forms and all reviews due today. The home screen shows what is left of each and one bar for
everything together (`dayGoal` in `app.js`). Each part counts up to its full number only.
Every word met for the first time today counts, also your own and extra ones, and every verb form you answered,
right or wrong. A review counts once the card is no longer due today; a new word you missed comes back the same day
and then counts as a review too. The first two numbers can be changed in Settings. They were set once on every
device in December 2026 (`startDayGoals`). A round in the verb trainer holds the forms still missing for the goal.

## Goal for the year
In 2027 the bar under "Fortschritt" shows the goal for the year: 3,000 words met for the first time that year
and at the 30-day step or above. The marker shows where the bar should be today. It stays at 0 for the first 25 days
(1 + 3 + 7 + 14, the time a word needs to get there) and then rises evenly to 3,000 on 31 December.
On 1 January the number of new words per day is set to 10 once. Numbers are in `YEAR_GOAL` in `srs.js`.

## Gap sentences
"Oft falsch" and "Stolpersteine" have a button "Mit Sätzen üben": the word is asked as a sentence with a
gap, a different sentence each time. In Settings this can also be switched on for daily learning (off by
default): words you got wrong at least twice, until you know them three times in a row.
Logic is in `gaps.js`. The first sentence is the card's own example; `lang/es-gaps.js` has better ones
where that example is missing or too short, `lang/es-gaps-more.js` adds further ones for the first 400 words
and the added ones. The gap is marked by `[ ]`.

## Languages
Each language pair is one file in `lang/` (word list, articles, special letters, gender rules).
`es-de.js` = Spanish for German speakers (Top 200). `de-en.js` = German for English speakers (starter deck).
Add a pair by copying a file, adding a `<script>` line in `index.html` and listing it in `sw.js`.
The language is chosen in Settings; each pair keeps its own cards.

## Colours
Cards of nouns have a light blue (el) or red (la) background. Words you got wrong in their last 5 reviews
get a stronger one, golden yellow if they are not nouns. There are three strengths (1, 2, 3 or more mistakes);
the colour fades as you get better. The first meeting with a new word does not count, answers in extra
practice do. A noun asked in German stays white until the answer is shown, because the colour would give the
article away. "Stolpersteine" lists the 8 hardest words by the same measure (`level` and `difficulty` in `srs.js`).

## Checking new words
- Offline: spelling and accents from a Spanish word list (`lang/es-words.txt`, built from the
  LibreOffice Spanish dictionary, MPL 1.1 – see `lang/es-words-LICENSE.txt`), the article from the
  word ending, and the Top-200 list.
- Optional: an Anthropic API key in Settings adds a full AI check (spelling, gender, plural, example
  sentence). The key stays on the device.

## Verb trainer
Verbs and conjugation rules are in `verbs.js`, the gap sentences in `verb-sentences.js` (one line per
sentence, format explained at the top). Two modes: fill the gap in a sentence, or a form on its own.
Mistakes are counted per verb and tense and make that pair come up more often.

## Grammar and lessons
"Grammatik" on the home screen has short rules with examples and gap sentences (`lang/es-grammar.js`, format at the
top). Sentences you got wrong come first. The counts are stored with those of the verb trainer, so they are synced;
they don't count towards the goal of the day. A wrong ending or the other word of a pair ("tu" for "tú") is a mistake here.
Further words that no other list had are the topic "Lektionen" (`lang/es-lessons.js`). It is
in the learning plan right after the own words unless switched off (`addNew` in `app.js`).
`lang/es-podcast.js` has a lesson for each of the first 100 episodes of a podcast and ten with the common phrases, one for every ten
episodes. They are listed under "Themen" in a
section of their own and are not in the learning plan unless switched on there one by one.

## Pronunciation
`audio/` holds recordings of all Spanish words, sentences and verb forms the app reads aloud (Latin
American accent), made with the text-to-speech model Supertonic 3 (see `audio/LICENSE.txt`). `audio.js`
plays them and saves them for offline use (about 105 MB). Your own words, edited sentences and other languages
are read by the voice of the device. After changing word lists or sentences, run
`scripts/build-audio.py`: it only records what is missing.

The settings show the version that is running. Raise `VERSION` in `app.js` together with `CACHE` in `sw.js`.

## Wörterbuch / Dictionary

`lang/es-de-dict.tsv` (about 32,000 Spanish words with German translations) is built from FreeDict's
`spa-deu` (Ding es-de, GPL v2+) and `deu-spa` (Wiktionary via DBnary, CC BY-SA 3.0).
See `lang/es-de-dict.LICENSE.txt`. It suggests translations and articles when you add a word,
in both directions, and works offline.

Expressions of several words ("dispuesto a", "tener ganas de", "a lo mejor") are in `lang/es-phrases.txt`, one per line,
format at the top. With a verb after them ("dispuesto a llegar") `phrases.js` puts the translation together
("bereit anzukommen") and also offers the expression alone. For anything else that is not in the list the app shows
the meaning of the parts it knows.
