# Exam Quick Review (TR)

Static keyword-card site for last-minute study. Open `index.html` in a browser (no build step or server). Progress is stored in localStorage.

Pick an exam first; the choice is remembered and progress is kept per exam. The header link switches exams.

- **Oyun** (start screen) — a one-sentence question and two real options, in rounds of 10; right answers advance by themselves, missed ones come back. Past mistakes and must-know cards come first. Keys: 1, 2, space.
- **Keyword** — one line per question: trigger → answer; tap for why, trap and syntax. Answers can be hidden, and the list searched.
- **Kart** — flashcards; missed cards come back a few cards later. Keys: space, 1, 2.
- **Test** — up to 55 random questions with instant feedback. Keys: 1-9, Enter.
- **Yanlışlar** — cards missed on the first try (kept even after you learn them), plus the ones marked wrong in the original mock exam.
- Filters: section, must-know (★), my exam mistakes, not yet known, doubtful answers (⚠).

## Add an exam or cards
Each exam is a folder in `exams/`; the folder name is its id (do not rename it, progress is stored under it):
- `exam.json` — `title`, `logo` (file name, optional), `size` (questions per test), `sections` (number → name)
- `*cards*.json` — one or more card files; copy the fields from an existing one
- `short_questions.json` (optional) — one-sentence versions of long questions for the game, by the card's `key`

Then:
```
node tools/build-cards.js
node --test tests/cards.test.js
```
The build merges everything into `cards.js`, joins duplicate questions and flags conflicting answers.

## Previous question bank
`questions/s1.js` to `s7.js` and `notes.js` belong to the earlier mock exam and are no longer loaded (`node tests/validate.js` still checks them).
