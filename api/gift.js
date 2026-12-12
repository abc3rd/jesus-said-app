// Server-only gated gift. Secret token + claim link live in Vercel env vars
// (GIFT_TOKEN, GIFT_LINK) — never in public HTML or this repo.
const crypto = require('crypto');
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const token = (req.query && req.query.gift) || '';
  const expected = process.env.GIFT_TOKEN || '';
  const link = process.env.GIFT_LINK || '';
  const ok = expected.length >= 20 && link &&
    token.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  if (!ok) { res.status(404).json({ error: 'not found' }); return; }
  res.status(200).json({
    link,
    win: Math.random() < 0.5 ? 0 : 1,
    mode: 'Family gift link',
    copy: 'Family: one card is 100% off ($0 today, then $25/mo), the other is 75% off ($7.50 today, then $50/mo). Pick one.',
    fine: 'Family gift: $0 today, then $25/mo if you pick the 100% card. 75% card: $7.50 today, then $50/mo.',
    winLabel: '100% OFF<small>Family gift</small>',
    winText: 'You got the 100% family gift. Merry Christmas, we love you.',
    claimText: 'Claim family gift — $0 today, then $25/mo'
  });
};
