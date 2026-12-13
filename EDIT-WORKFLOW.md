# Submit Edit Now — workflow (Brad, 2026-12-12)

- Button on all THRONED/Jesus Said pages -> /correction
- Anyone submits: screenshot of error, note of fix needed, optional supporting picture of reason/contradicting details, optional name/contact.
- Stored in Supabase omega-team-room table `throned_verse_corrections`, status `pending-brad`. Anon insert-only; no public read.
- NO edit is made before Brad approval. No auto-reply promising a change.
- Glytch reviews each submission, double-checks against KJV Thompson standard, writes `glytch_assessment` (needs it / doesn't, with evidence), forwards to Brad either way for his confirm. That's all.
- Only after Brad confirms: clone-before-edit fix, verify, deploy.
