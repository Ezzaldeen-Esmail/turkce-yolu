# Türkçe Yolu

A Turkish learning website for A1 to C1, explained in English and Arabic. By [Python Reference](https://www.youtube.com/@Python-ezz).

It is plain HTML, CSS and JavaScript. There is no server, no account, no API key and nothing to install or build.

## What is ready

| Level | Lessons | Status |
|---|---|---|
| A1 | 18 | Complete |
| A2 | 18 | Complete |
| B1 | 18 | Complete |
| B2 | 18 | Complete |
| C1 | 36 | Complete |

A1 contains 856 words with example sentences and 26 grammar points. A2 adds 614 words and 26 grammar points. B1 adds 495 words and 23 grammar points, B2 adds 309 words and 21 grammar points, and C1 adds 616 words and 40 grammar points. The B2 list covers the course book’s own word lists plus about 50 extra topic words. The book’s word list for C1 unit 7 repeats the list of unit 6, so the words of that unit are extra art words. Each lesson (18 per level, 36 in C1) has a reading, a dialogue, a role-play and a writing task, each level has six exams, and nine kinds of practice cover them all.

## Try it on your computer

Unzip the folder and double-click `index.html`.

## Publish it with GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `turkce-yolu`.
2. Choose **Add file**, then **Upload files**. Drag in everything **inside** this folder, so that `index.html` is at the top of the repository. Commit.
3. Open **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/turkce-yolu/`.

All paths are relative, so any repository name works. If the page stays empty, check that the `data`, `js`, `css` and `assets` folders were uploaded too.

## Folders

```
index.html            page shell and script list
css/base.css          colours, type, buttons, light and dark themes
css/app.css           layout of each section
js/core/              data registry, progress, speech, exercises, shared pieces
js/views/             one file per group of pages
js/app.js             navigation, name, links, start-up
data/curriculum.js    all 108 lessons, A1 to C1
data/a1/ … data/c1/   lessons, words and exam material of each level
assets/               logo and the Rubik font
```

## Common changes

- **Links:** `TY.site` at the top of `js/app.js`.
- **Logo:** replace `assets/logo-192.png` and `assets/favicon.png`.
- **Colours:** the variables at the top of `css/base.css`.
- **A translation or sentence:** edit the text in the folder of its level, for example `data/b1/`. Words are in `vocab.js`, lessons in `unit1.js`, `unit2.js` and so on.
- **A new level:** put its files in a new folder in `data/`, list them under `files` in `data/curriculum.js` and set `ready: true`. Add `upTo: 6` to open only units 1 to 6.

## Full lessons, real life, mistakes
- `data/a1/plus-*.js` and `data/a2/plus-*.js` hold the full lessons: all 18 of A1 and all 18 of A2. All 18 of B1 and all 18 of B2 are done too (`data/b1/plus-*.js`, `data/b2/plus-*.js`). Units 1 to 3 of C1 are done as well (`data/c1/plus-*.js`); units 4 to 12 still have the shorter lessons. Check your work with `node tools/check-lesson.js` and `node tools/check-models.js`. How to write the next one: `docs/LESSON-TEMPLATE.md`.
- `data/life/` holds the 12 real-life conversations, each with a role-play.
- `data/life/` holds the real-life situations. How reviews and the mistake notebook work: `docs/REVIEW-SYSTEM.md`.
- `node tools/check-lesson.js` checks full lessons and situations. `node tools/audit.js` measures all lessons and writes `docs/lesson-audit.csv`.

## Progress

Progress is saved in the visitor's own browser. Clearing browser data deletes it. **Options** has a button to save a copy and load it on another device.

## Listening

Dialogues are read by the Turkish voice of the visitor's browser. If the device has no Turkish voice, the site says so and shows the transcript. No book recordings are included.

## Content and copyright

The lesson order, topics, grammar points and vocabulary follow the course books the site was planned from (Yeni İstanbul A1 and A2, and the B1, B2 and C1 course books). Lessons give the book pages to open.

All readings, dialogues, example sentences, explanations, exercises and exams were written for this site with AI help. They are supplementary and are not copied from the books. The site is not connected with the publishers, and its exams are not official.

The content has not yet been checked by a Turkish teacher. Please report mistakes.

Font: Rubik, SIL Open Font License (`assets/fonts/OFL-LICENSE.txt`).
