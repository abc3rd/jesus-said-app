# Thompson KJV Red-Letter Standard — Jesus Said / THRONED

Brad's rule (2026-12-12): all Bible verses and cross-references correlate with
*The Thompson Chain-Reference Bible*, King James Version (Zondervan), word-for-word
in the red letters (words of Jesus).

## Sole verse source
- `api/_verses.js` is the ONLY verse library. The older corrupted library
  (1,955 entries, 193 exact, Luke 24:93 nonexistent) is retired 2026-12-12 and
  must never be served again. History is preserved in git/base copies.
- EN text: KJV 1769 standardized (public domain US), eBible.org eng-kjv `\wj`
  red-letter markup as working reference. Brad's physical Thompson copy is final
  authority on edition-variance verses.
- 2,029 entries = complete 2,028-verse red-letter corpus + Revelation 16:15
  (edition variance, flagged in data; wording exact KJV).
- ES: Reina-Valera 1909 (public domain). GR: Greek Textus Receptus (public domain).
  Entries whose verse is only partly red-letter may omit ES/GR rather than include
  narration; UI falls back safely.

## Cross-references (per-verse system, 2026-12-13)
- Brad norm: cross-references are a great guess at correlation, a matter of
  opinion, not truth. Verse text is truth/ultimate. UI/API label:
  "Suggested cross-references — correlations for study; the verse above is
  exact KJV red-letter." Never present cross-references as verified truth
  or Thompson apparatus.
- `api/_crossrefs.js`: top 3 suggested cross-references for every one of the
  2,029 library entries (6,087 references, all validated as existing verses).
  Source: OpenBible.info Bible Cross References (CC-BY,
  https://www.openbible.info/labs/cross-references/), compiled primarily from
  the public-domain Treasury of Scripture Knowledge, ranked by reader votes;
  gaps filled from incoming/adjacent-verse links in the same dataset.
- Thompson-margin overrides from Brad's own photos (factual references he
  supplied; chain numbers/apparatus NOT reproduced): John 8:12 ->
  1 John 2:10, John 10:27, John 12:35; John 15:17 -> John 15:12, John 13:34,
  1 John 3:23. Override source is marked in the data per entry.
- Monthly sets are theme references only (`themeReferences`), labeled theme,
  never the verse's cross-references.
- Non-red-letter references are cross-references only, never words of Jesus.

## Verification (2026-12-12)
- 2,028/2,028 red-letter entries exact word-for-word; Revelation 16:15 exact
  KJV full verse, flagged.
- Zero narration, zero wrong references, zero duplicates, zero missing.
- John 15:17: "These things I command you, that ye love one another."
