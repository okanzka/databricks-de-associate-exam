# DE Associate – Quick Review (TR)

Static keyword-card site for last-minute study. Open `index.html` in a browser (no build step or server). Progress is stored in localStorage.

- **Oyun** (start screen) — a one-sentence question and two real options, in rounds of 10; right answers advance by themselves, missed ones come back. Past mistakes and must-know cards come first. Keys: 1, 2, space.
- **Keyword** — one line per question: trigger → answer; tap for why, trap and syntax. Answers can be hidden, and the list searched.
- **Kart** — flashcards; missed cards come back a few cards later. Keys: space, 1, 2.
- **Test** — up to 55 random questions with instant feedback. Keys: 1-9, Enter.
- Filters: section, must-know (★), my exam mistakes, not yet known, doubtful answers (⚠).

## Add cards
Put `databricks_<name>_cards.json` in `questions/`, then:
```
node tools/build-cards.js
node --test tests/cards.test.js
```
`questions/short_questions.json` holds one-sentence versions of long questions for the game, by the card's `key`.

The build merges all card files into `cards.js`, joins duplicate questions and flags conflicting answers.

## Previous question bank
`questions/s1.js` to `s7.js` and `notes.js` belong to the earlier mock exam and are no longer loaded (`node tests/validate.js` still checks them).
