# Jesus Said → Hope and Humor architecture

## Foundation

The words of Jesus are the foundation. The full Jesus Said verse library is
the private engine. The public never receives the whole library.

## Flow

```text
Private verse library (api/_verses.js, server-only)
  -> Jesus Said verse engine (api/_engine.js, server-only)
  -> GET /api/daily (today's verse only, Eastern date)
  -> Jesus Said app (index.html)
  -> Hope and Humor app (hope-and-humor.html)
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

## Privacy note

Browser code must never import `api/_verses.js` or `api/_engine.js`.
Only the serverless daily endpoint may read the library, and it returns
one daily payload.
