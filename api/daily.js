// Public daily feed. Returns today's verse only — never the library,
// never an arbitrary date or verse lookup.
const { getDailyFeed } = require('./_engine');

module.exports = (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const offset = req.query && req.query.offset;
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return res.status(200).json(getDailyFeed(offset));
};
