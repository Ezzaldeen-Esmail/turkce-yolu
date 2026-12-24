# Review system

Everything is stored in the browser (`localStorage`, key `turkceyolu.v1`). Old progress is read as it is; new fields are added next to it.

**Words and rules** (`plan` in `js/core/store.js`). Each has an interval `iv` in days and an `ease` (starts at 2.3; 2.0 for words missed more often than known).
- Right on or after the due day: 1 day, then 3, then interval × ease (at most 180). Ease +0.05, at most 2.8.
- Wrong: 1 day. Ease −0.2, at least 1.3, so hard items return more often.
- Right before the due day: counted, but the interval does not grow.
- A rule is reviewed by a set with at least three questions on it; 80% counts as right.
- Words saved by the earlier version keep their step (1, 3, 7, 14, 30 or 60 days) as their first interval.

**Mistakes** (`miss`). A missed question is kept with the answer given. It returns after 1, 3 and 7 days and leaves after three right answers on due days. A new miss starts it again. At most 300 are kept; the oldest go first.

**Mastery of a full lesson** needs all six: steps done; 70% with help; 70% alone; three of the four skills used; 75% in the test; every rule right again on a later day.

The numbers are ordinary spaced-repetition values chosen by us. They have not been tested on learners of this site.
