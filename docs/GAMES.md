# Games, points and tests

Everything is stored in the browser, in `play` inside `turkceyolu.v1`. Nothing is sent anywhere. All of it can be hidden in Options.

## Points (`js/core/game.js`)
- A right first answer: writing 3, ordering 2, choosing or pairing 1. A word remembered on its review day: 3 more. An old mistake repaired: 4 more.
- The same question earns once a day. Further rounds of the same set give 100%, 50%, 25% and then nothing for choosing.
- A choice made in under 0.9 seconds earns nothing. First finish of the daily quiz: 10. First pass of a checkpoint: 20. First finish of a story chapter: 10.
- Learners from before the games start with one point for every right answer they already had.

## Stars, ranks, badges
- Lesson: 1 = finished, 2 = test 75%, 3 = every rule right again on a later day (interval of 3 days, so never on day one). Unit: 1 = lessons finished, 2 = checkpoint 75%, 3 = three stars in every lesson.
- Six ranks from Çırak (0) to Usta (8,000). They show effort, not a language level. 23 badges; each is a rule in `G.badges`.
- Streak: one missed day in any seven is a rest day.

## Tests (`js/views/play.js`)
- Daily quiz: 10 questions, at least 6 written; old mistakes, due words, weak rules and lessons called hard come first.
- Checkpoint `#check-a1-3`: 15 questions for each of the 36 units, at least 8 written, pass mark 75%. Reading and listening use the texts of the unit.
- Placement `#place`: ten half-levels, four questions each, at most 25. An estimate. It records nothing except the chosen starting lesson.

## Games
- `js/games/arena.js` holds five games. A module gives tasks from the opened lessons: `{ k, step, lesson, ref, raw, draw }`. `raw` is a normal exercise item, so a mistake goes into the notebook.
- `data/play/cases.js`: texts for Hata Dedektifi. `data/play/story.js`: the city story. Game files load only when a game is opened.
- A challenge link holds short codes of the questions and the score, nothing else. If a sentence changes later, old links skip it.

## Checks
`node tools/check-games.js` checks answers, languages, story paths and link codes. It cannot judge whether a sentence sounds natural.
