# Kocia Szkoła: how it's built

Working notes, so a new session can start without reading all the code. The rules (offline, never losing progress, provider's side, correct Polish) are in the root `CLAUDE.md` and still apply. If these notes and the code disagree, trust the code and fix the notes.

## Files

| File | What it holds |
|---|---|
| `index.html` | The empty screens and sheets, and the `<script>` list. Script order sets the unit order within each home section. |
| `game.js` | Everything that runs: saving, spaced review, home, lessons, exercise types, feedback, settings |
| `cats.js` | `COATS` (one coat per teacher), moods and the cat drawing |
| `style.css` | All styles |
| `content/common.js` | Load first. `UNITS`, `CASES`, `SCENES` (labels such as "W sklepie"), `GLOSSARY`, and a comment describing **every item type and its fields** |
| `content/rules.js` | `RULES`: the longer "In more detail" English text for each `rule` name |
| `content/guides.js` | `GUIDES`: the English guide tab of the cheat sheet, by unit id |
| `content/*.js` | One unit per file |
| `check.mjs` | Checks the data and the offline lists, and writes `CONTENT.md` |
| `CONTENT.md` | Generated list of every sentence, good for proofreading. Never edit it by hand. |

These are plain scripts sharing globals, not modules, so the page also opens straight from its file.

## What a unit looks like

`UNITS.push({ id, group, title, en, blurb, blurbEn, cat, sheet, items })`

- `group`: `case`, `life`, `food` or `med`. Leave it out for grammar.
- `cat`: `name`, `coat`, and the name in all seven cases (`forms`).
- `sheet` (the Ściąga): `rule`, `ruleEn`, `table`, exactly 3 `examples`, and at least 4 `when` situations. One of these opens each lesson, in turn.
- `items`: at least 30, at least half with a `when` scene. Recent units have 84.

Item types: `pick`, `ask`, `case`, `mistake`, `why`, `sort`, `count`, `story`. A lesson is 10 items, with a limit per type (`LIMIT` in `game.js`), so mix the types.

New items come in random order, except those marked `first: 1`, `first: 2` and so on. Each step is a lesson of its own, in file order, before the rest of the unit. Months and seasons uses this to teach the names before the endings.

Each answer shows three explanations: `why` (short, Polish), `whyEn` (short, English) and the `RULES` text for its `rule`. A rule can be shared between units, so its text must be true for every item using it. Reuse a rule that fits before adding one.

## Adding a lesson

1. Write `content/NN-name.js`. Use a new id prefix: `rod bie dop mie nar prz lic mpr owo war mso pie nab spi slo dan del sla wyw bad lec` and others are taken, so search first.
2. Add a `GUIDES` entry (5 or more sections) and `RULES` text for each new rule name.
3. Give the teacher a new coat in `cats.js`.
4. Add the file in three places: `index.html` here, `FILES` in `../sw.js`, and `data-files` in `../index.html`.
5. Update the number of cats and the descriptions in `index.html`, `../index.html` and `../README.md`. Take the topic off the "Wkrótce więcej" card (`soon` in `game.js`).
6. Run `node kocia-szkola/check.mjs --write` from the repository root.

## Food words

The eight food units are all in `content/jedzenie.js`, as plain lists of words with their English. They're about translation only: no cases or endings. The item types `meaning` and `word`, the lesson order (`chooseWords`) and the word-list cheat sheet work from `unit.words`. Pictures are in `content/jedzenie-obrazki.js`; a word without one shows its name alone. If two words could both be right for one picture, name one in the other's skip list.

## Writing questions

- Only one option may be right. If Polish accepts two forms (z dwiema / z dwoma siostrami, dwóm / dwom), never offer the other as wrong. Mention it in `why` instead.
- `trigger` is the word that forces the form. It must appear in the prompt as a whole word, and is highlighted after the answer.
- `base` is shown in brackets after the blank: the dictionary form, or a digit for numbers.
- In `mistake`, `bad` is a single word that appears once, and it's the only error in the sentence.
- Use `hint` and `hintEn` when the sentence alone doesn't settle the answer.
- Prompts can't repeat anywhere in the game.
- Explanations are short, friendly and plain. The English uses British spelling.
- Cheat-sheet tables have equal-width columns. With four columns on a phone, words longer than about 9 letters break in the middle, so use short cells and look at a screenshot.

## Saved data

`localStorage`, each key starting with `kocia-szkola:`.

- `progress`: `{ itemId: { box 0-5, due, seen, missed } }`. Loading keeps only these four fields.
- `fish`, `settings`, `reports` (mistakes a player reported), `turns` (which situation comes next), `terms` (grammar words already translated).

A right answer moves an item up a box: 10 minutes, then 1, 3, 7 and 21 days. A wrong one goes back to box 0 and returns later in the same lesson.

## Testing

Globals such as `UNITS`, `startLesson([item], unit)`, `record` and `task` can be used from the browser console or a script, so every item can be opened at every screen size in seconds.

- Playwright may want a browser version that isn't installed. `chromium.launch({ channel: 'chrome' })` uses the installed Chrome.
- To test an update, serve a copy of `main`, play a little, copy the new files over it, then open the menu, wait for the download and open the game again. Copy with `cp -Rp`: without the original dates the old files look newer, the server answers "not modified" and the update never arrives.
- For the offline test, check that the server really stopped. One left over from an earlier run can still answer on the same port.
- Compare item ids with `main`: none may disappear.
- In landscape, exercises scroll. That's expected.
