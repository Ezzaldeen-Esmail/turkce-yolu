# Lesson template

Reference: `data/a1/plus-2a.js` (A1 2A). A full lesson is added with `TY.enrich(id, {...})` in its own file, listed in `files` in `data/curriculum.js`. The original lesson stays in its unit file; its step links keep working.

| Step on the site | Field | What it must do |
|---|---|---|
| Start | `can`, `warm`, `intro` | Practical goals; 3 recall questions from earlier lessons; a short real situation, then “what did you notice?” before any rule |
| The rule | `rules`, `graded`, `later`, `slips` | One idea per card, each ending with a question. Meaning, when to use it and when not, form, exceptions. Then examples from simple to complex, one look-ahead phrase, typical mistakes |
| Words | `core`, `extra` | 10 to 15 key words with an inflected form and a partner word; the full list follows |
| Practise | `guided`, `practice` | About 10 questions with hints, then about 12 without, mostly written |
| Reading, Listening | `readMore`, `summary`, `dictation` | Main idea, word in context, short summary, dictation |
| Speaking, Writing | `mission`, `aloud`, `auto` | A task from the learner’s own life; read aloud; rule checks |
| Test | `test` | 12 new questions, none repeated from practice, plus 6 words |
| Review | `recall` | Say it first, then look |

Also set `min` (minutes) and `sittings`. For a lesson with more than about 40 words, `sets` splits the list into sittings (`from` and `to` are the first and last word; `opt: true` keeps a set out of the test).

`build` in a rule card is a list of words for -DA, or `{ ends, words: [[word, ending]], sep }` for any other ending with vowel harmony. The same reasons appear after a wrong `suf` answer.

## Question format
`[rule id, [type, ...]]`. Types: `mc suf fill order match tr fix build do tf`. An optional last object may hold:
- `hint`: `[en, ar]` or a list. A hint asks something; it never contains the answer.
- `no`: `{ 'wrong option': [en, ar] }`, why that option is wrong.
- `pr`: the Arabic prompt when the prompt is not Turkish. `see`: a simpler example. `skill`: groups similar questions. `stem`: the word before the gap, for -DA feedback.

## Before a lesson goes live
1. `node tools/check-lesson.js` reports 0 problems.
2. No exercise needs grammar from a later lesson. Later forms appear only as whole phrases, and are marked as such.
3. Every sentence is one somebody would really say in Türkiye.
4. Turkish is correct; English and Arabic say the same thing as the Turkish, and Arabic reads as Arabic, not as translated English.
5. Every wrong option is a mistake a learner would really make, and has a reason.
6. Every question has one right answer, or all right answers are listed.
7. Nothing is copied from the course book.
8. Audio is described as computer speech; self-checks are not called corrections.
9. Checked on a phone, in light and dark, in English, Arabic and both.
10. A Turkish teacher or native speaker has read it. Until then, say so.
