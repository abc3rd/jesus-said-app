# Jesus Said → THRONED architecture

## Foundation

The words of Jesus are the foundation. The full Jesus Said verse library is
the private engine. The public never receives the whole library.

## Flow

```text
Private verse library (api/_verses.js, server-only)
  -> Jesus Said verse engine (api/_engine.js, server-only)
  -> GET /api/daily (today's verse only, Eastern date)
  -> Jesus Said app (index.html)
  -> THRONED app (hope-and-humor.html, throned.omegaui.com) — Hope and Humor — Dethroning the Crap
```

## Public rules

- Daily only: one verse, cross-references, a quiet reflection, an
  affirmation, a hilarious note, and maybe a joke.
- No public library, search, browse, favorites library, arbitrary verse
  lookup, or arbitrary date lookup.
- `offset` on `/api/daily` changes only the hilarious note/joke. It never
  changes or reveals another verse.
- Hope and Humor — Dethroning the Crap: inspiring quotes, hilarious notes
  & maybe a few jokes.
- The paperless bathroom book for the commode phone. Bathrooms are never
  paperless.
- Greeting mood check-in (good / neutral / rough) is stored only on the
  phone. Responses are supportive suggestions, never directions, demands,
  coordination, or a reference guide.
- Daily Reflections schedule: Steps by month in order, January Step One
  through December Step Twelve. Ideas are paraphrased in our own words,
  never quoted from AA literature.
- Group-conscience mentality: we listen first, everybody matters, nobody
  is in charge, principles before personalities.
- Correlating Bible cross-references and a 12-month Bible reading plan
  (one chapter a day) ride with the daily verse.
- Morning meditation on the throne, inspirational feel-good share urgency
  ("share it today — somebody may need this hope before noon"), and a
  personal note for the calendar day that returns on the same date next
  year (phone-only storage).
- "Holy Sh*t" manifesto in Brad's voice: grace showing up where nobody
  expected it, daily only, paperless bathroom book, take what helps.

## Privacy note

Browser code must never import `api/_verses.js` or `api/_engine.js`.
Only the serverless daily endpoint may read the library, and it returns
one daily payload.
